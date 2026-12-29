# -*- coding: utf-8 -*-
"""
Shared builder for the A2 Listening and B1 decks.

Writes lesson YAML files, registers them in content/manifest.yaml and
synthesizes every clip with Chirp 3 HD (no fallback voices).

Card lines are pipe-separated:
  listening:  greek | english | question | answer | note
              In greek, " / " separates the turns of a two-person dialogue.
  vocabulary: greek | english | pos | grammar | example_el | example_en | note
              grammar is ";"-separated:
                noun      plural ; accusative singular
                verb      third person singular ; first person plural ; verb type
                adjective the three gender forms

Dialogues are read by two voices (Leda and Charon) and joined with ffmpeg.
Re-running `generate_audio_assets.py --force` on a listening unit would replace
them with a single voice; rebuild them with the deck script instead.
"""
import subprocess
import sys
import tempfile
import time
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import yaml

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR))

from server.tts_service import generate_audio_filename, synthesize_greek_chirp  # noqa: E402

AUDIO_DIR = BASE_DIR / "audio"
CONTENT_DIR = BASE_DIR / "content"
VOICES = ("el-GR-Chirp3-HD-Leda", "el-GR-Chirp3-HD-Charon")
TURN_PAUSE_SECONDS = 0.45


def nfc(text):
    return unicodedata.normalize("NFC", text.strip())


def rows(block, width):
    for line in block.strip().splitlines():
        parts = [nfc(p) for p in line.split("|")]
        if len(parts) > width or len(parts) < width - 1:
            raise ValueError(f"Expected {width} fields, got {len(parts)}: {line}")
        yield parts + [""] * (width - len(parts))


def listening_card(card_id, parts, kind, function):
    greek, english, question, answer, note = parts
    turns = greek.split(" / ")
    if len(turns) > 1:
        greek = "\n".join(f"– {t}" for t in turns)
        english = " / ".join(english.split(" / "))
    card = {
        "id": card_id,
        "greek": greek,
        "english": english,
        "notes": note,
        "gender_or_pos": f"listening · {kind}",
        "listening_question": question,
        "listening_answer": answer,
        "audio": generate_audio_filename(greek),
        "status": "pending_tts",
        "keg_communicative_function": function,
    }
    return card


def vocabulary_card(card_id, parts, function):
    greek, english, pos, grammar, example_el, example_en, note = parts
    fields = [g.strip() for g in grammar.split(";")] if grammar else []
    info = {"part_of_speech": pos}
    if pos.startswith("noun") and len(fields) == 2:
        info.update(plural=fields[0], accusative_singular=fields[1])
    elif pos.startswith("verb") and len(fields) == 3:
        info.update(third_person_singular=fields[0], first_person_plural=fields[1], verb_type=fields[2])
    elif pos.startswith("adjective") and fields:
        info.update(forms=fields[0])
    elif fields:
        raise ValueError(f"Unexpected grammar for {pos}: {greek} -> {grammar}")
    return {
        "id": card_id,
        "greek": greek,
        "english": english,
        "notes": note,
        "gender_or_pos": pos,
        "audio": generate_audio_filename(greek),
        "status": "pending_tts",
        "example_el": example_el,
        "example_en": example_en,
        "example_audio": generate_audio_filename(example_el),
        "grammatical_info": info,
        "keg_communicative_function": function,
    }


def _tts(text, voice):
    for attempt in range(6):
        try:
            audio = synthesize_greek_chirp(text, voice)
            if not audio:
                raise RuntimeError(f"Empty audio for: {text}")
            return audio
        except Exception:
            if attempt == 5:
                raise
            time.sleep(2 ** attempt)


def _synthesize_clip(text):
    """Writes the clip for `text` unless it already exists. Returns 1 if written."""
    out = AUDIO_DIR / generate_audio_filename(text)
    if out.exists() and out.stat().st_size > 0:
        return 0
    lines = text.split("\n")
    if len(lines) == 1:
        out.write_bytes(_tts(text, VOICES[0]))
        return 1
    with tempfile.TemporaryDirectory() as tmp:
        inputs, filters = [], []
        for i, line in enumerate(lines):
            turn = Path(tmp) / f"{i}.mp3"
            turn.write_bytes(_tts(line.lstrip("– "), VOICES[i % 2]))
            inputs += ["-i", str(turn)]
            pad = f"apad=pad_dur={TURN_PAUSE_SECONDS}" if i < len(lines) - 1 else "anull"
            filters.append(f"[{i}:a]{pad}[a{i}]")
        chain = "".join(f"[a{i}]" for i in range(len(lines)))
        graph = ";".join(filters) + f";{chain}concat=n={len(lines)}:v=0:a=1[out]"
        joined = Path(tmp) / "joined.mp3"
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-y", *inputs, "-filter_complex", graph,
             "-map", "[out]", "-ar", "24000", "-ac", "1", "-b:a", "48k", str(joined)],
            check=True,
        )
        out.write_bytes(joined.read_bytes())
    return 1


def build(units):
    """units: dicts with id, order, title, description, notes, cards."""
    texts = {c[k] for u in units for c in u["cards"] for k in ("greek", "example_el") if c.get(k)}
    print(f"{sum(len(u['cards']) for u in units)} cards, {len(texts)} clips needed")
    with ThreadPoolExecutor(max_workers=4) as pool:
        written = sum(pool.map(_synthesize_clip, sorted(texts)))
    print(f"Synthesized {written} new clips")

    manifest_path = CONTENT_DIR / "manifest.yaml"
    known = {u["id"] for u in yaml.safe_load(manifest_path.read_text(encoding="utf-8"))["units"]}
    new_entries = []

    for unit in units:
        for card in unit["cards"]:
            for key in ("audio", "example_audio"):
                if card.get(key) and not (AUDIO_DIR / card[key]).stat().st_size:
                    raise RuntimeError(f"Missing audio for {card['id']}")
            card["status"] = "verified"
        lesson = {
            "unit_id": unit["id"],
            "lesson_id": "lesson-01",
            "title": unit["title"],
            "description": unit["description"],
            "lesson_status": "not_started",
            "lesson_notes": unit["notes"],
            "entries": unit["cards"],
        }
        target = CONTENT_DIR / unit["id"] / "lesson-01.yaml"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(
            yaml.dump(lesson, allow_unicode=True, sort_keys=False, width=100), encoding="utf-8"
        )
        if unit["id"] not in known:
            new_entries.append({
                "id": unit["id"],
                "title": unit["title"],
                "description": unit["description"],
                "order": unit["order"],
                "lessons": [{"id": "lesson-01", "file": f"{unit['id']}/lesson-01.yaml", "title": unit["title"]}],
            })

    if new_entries:
        text = manifest_path.read_text(encoding="utf-8").rstrip("\n") + "\n"
        text += yaml.dump(new_entries, allow_unicode=True, sort_keys=False)
        yaml.safe_load(text)
        manifest_path.write_text(text, encoding="utf-8")
    print(f"Wrote {len(units)} units ({len(new_entries)} newly registered)")

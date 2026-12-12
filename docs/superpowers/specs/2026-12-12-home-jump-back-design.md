# Home page: jump back in

Status: approved 2026-12-12.

## Why

The landing page and tabs confuse users. The home page should get someone back to where they were, quickly and obviously.

Found while running the app:

- "Continue where you left off" is overwritten by any study session. Tapping the play button (all cards) turns it into "Lesson unit-00-A: Modern Greek Mastery". `StudySession` guesses a unit from the first card's ID, so mixed sessions look like a lesson.
- Resuming always starts at card 1.
- At 375×812 the page is about 41,000 px tall and the first lesson card is about 3,400 px down.
- There are five tabs, a separate play button and a gear, with three overlapping ways to start studying.

## Goals

- One tap from opening the app to the exact card you stopped on.
- Switch between recent things without searching.
- On a phone, Resume and Recent are visible without scrolling.

## Non-goals

Changes to the card study screen's layout, spaced repetition, the editor's features, or lesson content. Pinned favourites. Syncing across devices.

## Anti-goals

- A session silently replacing your place with something you did not choose.
- A home page that grows back into a long list of everything.

## Approaches

| Approach | Trade-off | Verdict |
|---|---|---|
| Resume plus a short recent list | Suits switching between 8 tracks; needs a small history | **Picked** |
| One Resume button | Simpler; studying anything else replaces your place | Rejected |

For remembering a session:

| Approach | Trade-off | Verdict |
|---|---|---|
| Save what you chose (lesson, track, practice set) plus the card; rebuild from the deck | Small, and follows content edits | **Builder's choice** |
| Save the list of card IDs | Exact replay, but large (up to 3,626 IDs) and goes stale | Rejected |

## Design

### Home

```
┌ JUMP BACK IN ────────────────┐
│ KEG-A2 Speaking 3            │
│ Card 14 of 30      [▶ Resume]│
├ RECENT ──────────────────────┤
│ Klik A1 Unit 5      card 8 › │
│ Due for review     12 left › │
├──────────────────────────────┤
│ 3-day streak · 5 of 15 min › │
│ [ Search lessons or words ]  │
├ ALL TRACKS ──────────────────┤
│ KEG A1                 40% › │
│ …one row per track           │
└──────────────────────────────┘
```

- **Jump back in:** the most recent place.
- **Recent:** up to four earlier places. One tap resumes.
- **Today line:** streak and study time; tapping it opens Stats. The full study-time panel moves to Stats.
- **Search:** results replace the track rows.
- **New learner:** Jump back in becomes "Start here", pointing to the first lesson of the first track.

### Track view

Tapping a track row shows only that track's lessons, using today's lesson cards, with the status filter and "Study whole track". Back (button or phone gesture) returns to Home. Groups, the duplicate filter pills and expand/collapse all go away.

### Navigation

- Tabs: **Home · Practice · Stats**, on desktop and phone.
- The gear stays. Deck Editor and Help open from inside Settings.
- The header "Quick Study" button and the phone play button are removed. "Study all cards" stays in Practice.
- Keyboard shortcuts keep their current keys.

### What gets remembered

Per learner, the five most recent places, newest first, one entry per thing:

- what you chose: a lesson, a track, a practice set, or all cards
- its title, the card you were on, your position and the total

Rules:

- Resume rebuilds the cards from the current deck and opens at the saved card. If that card is no longer in the set (marked learned, edited out), it opens at the same position.
- Practice sets such as "Due for review" are rebuilt live, so their contents can differ from last time.
- A finished session stays in the list and offers "Start again".
- Shuffled order is not saved. Resume opens the same card in normal order.
- Mixed sessions are no longer treated as a lesson, so they also stop showing a lesson label or offering to update a lesson's status.
- The old single "last lesson" record becomes the first entry, unless it is the overwritten "all cards" kind.
- Resetting or deleting a learner clears the history.

## Constraints

- Works offline in the static PWA; storage stays in `localStorage` with the existing IndexedDB mirror (`greek_deck_` key prefix).
- Keeps the current look (dark theme, track colours).

## Left to the builder

- Split `Dashboard.tsx` (about 1,400 lines) into Home and track view; put the history logic in its own module.
- Add Vitest as a dev dependency to test the history logic. The project has no test runner today.
- Exact spacing, copy and row styling.

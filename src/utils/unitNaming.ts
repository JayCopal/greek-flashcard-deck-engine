import { Unit } from '../types/schema';

export interface ParsedLessonCode {
  group: string;       // e.g. "KEG-A1", "Klik-A1", "Klik-A2", "KEG-A2-P1"
  orderNum: number;    // e.g. 0, 1, 2, 5
  suffix: string;      // e.g. "A", "B"
  formatted: string;   // e.g. "KEG-A1-01-A", "KlikA1-05-B"
  lessonLabel: string; // e.g. "Lesson KEG-A1-01-A", "Lesson KlikA1-05-B"
  groupName: string;   // e.g. "Ελληνομάθεια Α1 (KEG-A1)", "Κλικ στα Ελληνικά Α1 (Klik-A1)"
}

// Backwards compatibility alias
export type ParsedUnitCode = ParsedLessonCode;

/**
 * Normalizes group tags to standard curriculum group identifiers (e.g. "KEG-A1", "Klik-A1", "Klik-A2").
 * Identifies how the lesson was created (KEG official framework vs Klik textbook) and the CEFR level.
 */
export function normalizeGroupTag(rawGroup: string, orderNum?: number): string {
  const norm = rawGroup.trim().toLowerCase().replace(/[-_]/g, '');
  if (norm === 'og' || norm === 'oga1' || norm === 'kega1' || norm === 'keg1') return 'KEG-A1';
  if (norm === 'oga2') return 'KEG-A2-P1';
  if (norm === 'kega2wrp1' || norm === 'kega2wr1' || norm === 'kegwr1' || norm === 'kegwriting1' || norm === 'wr1' || norm === 'kegwritingp1') return 'KEG-A2-WR-P1';
  if (norm === 'kega2wrp2' || norm === 'kega2wr2' || norm === 'kegwr2' || norm === 'kegwriting2' || norm === 'wr2' || norm === 'kegwritingp2') return 'KEG-A2-WR-P2';
  if (norm === 'kega2sp' || norm === 'keg2sp' || norm === 'a2sp' || norm === 'sp' || norm === 'speaking') return 'KEG-A2-SP';
  if (norm === 'kega2wr' || norm === 'kegwr' || norm === 'writing') return 'KEG-A2-WR-P1';
  if (norm === 'kega2p1' || norm === 'kega21' || norm === 'keg2p1' || norm === 'keg21' || norm === 'a2p1' || norm === 'a21') return 'KEG-A2-P1';
  if (norm === 'kega2p2' || norm === 'kega22' || norm === 'keg2p2' || norm === 'keg22' || norm === 'a2p2' || norm === 'a22') return 'KEG-A2-P2';
  if (norm === 'kega2' || norm === 'keg2') return 'KEG-A2-P1';
  if (norm === 'kega2ls' || norm === 'unitls') return 'KEG-A2-LS';
  if (norm === 'kegb1' || norm === 'unitb1') return 'KEG-B1';
  if (norm === 'cyp' || norm === 'cypexam' || norm === 'cyprus') return 'CYP-Exam';
  if (norm === 'klika1' || norm === 'klik1') return 'Klik-A1';
  if (norm === 'klika2' || norm === 'klik2') return 'Klik-A2';
  if (norm === 'klikb1') return 'Klik-B1';
  if (norm === 'klikb2') return 'Klik-B2';
  if (norm.startsWith('klik')) {
    const rest = norm.slice(4).toUpperCase();
    return `Klik-${rest}`;
  }
  if (norm === 'a1') {
    if (orderNum !== undefined && orderNum >= 100) return 'Klik-A1';
    return 'KEG-A1';
  }
  if (norm === 'a2') {
    if (orderNum !== undefined && orderNum >= 200) return 'Klik-A2';
    return 'KEG-A2-P1';
  }
  return rawGroup.toUpperCase();
}

/**
 * Intelligent parser that extracts group, numeric order, and suffix.
 * Examples:
 * - "KEG-A1-01-A" -> group: "KEG-A1", orderNum: 1, suffix: "A", formatted: "KEG-A1-01-A"
 * - "OG-01-A" -> group: "KEG-A1", orderNum: 1, suffix: "A", formatted: "KEG-A1-01-A"
 * - "KlikA1-05-B" -> group: "Klik-A1", orderNum: 5, suffix: "B", formatted: "KlikA1-05-B"
 * - "Klik-A1-05-B" -> group: "Klik-A1", orderNum: 5, suffix: "B", formatted: "Klik-A1-05-B"
 * - 1 or "unit-01" -> group: "KEG-A1", orderNum: 1, suffix: "A", formatted: "KEG-A1-01-A"
 * - 101 or "unit-101" -> group: "Klik-A1", orderNum: 1, suffix: "A", formatted: "KlikA1-01-A"
 */
export function parseLessonCode(orderOrId: string | number | undefined, fallbackIndex = 1): ParsedLessonCode {
  if (orderOrId === undefined || orderOrId === null) {
    const padded = String(fallbackIndex).padStart(2, '0');
    return {
      group: 'KEG-A1',
      orderNum: fallbackIndex,
      suffix: 'A',
      formatted: `KEG-A1-${padded}-A`,
      lessonLabel: `Lesson KEG-A1-${padded}-A`,
      groupName: getGroupTitle('KEG-A1'),
    };
  }

  const raw = String(orderOrId).trim();

  // Pattern 1: Explicit group prefix: <Group>-<number>-<suffix> or <Group>-<number><suffix>
  // e.g. "KEG-A1-01-A", "OG-01-A", "KlikA1-05-B", "Klik-A1-05-B", "A1-01-A", "KEG-A2-P1-00-A", "KEG-A2-P2-01-A"
  const prefixMatch = raw.match(/^([A-Za-z0-9]+(?:[-_][A-Za-z0-9]+)*)[-_](\d+)[-_]?([A-Za-z])?$/i);
  if (prefixMatch) {
    const rawGroup = prefixMatch[1];
    const orderNum = parseInt(prefixMatch[2], 10);
    const suffix = (prefixMatch[3] || 'A').toUpperCase();
    const group = normalizeGroupTag(rawGroup, orderNum);
    const padded = String(orderNum).padStart(2, '0');

    // Retain clean formatted tag: KEG-A1-XX-A for KEG-A1, KlikA1-XX-A / Klik-A1-XX-A for Klik, KEG-A2-P1-XX-A, KEG-A2-WR-P1-XX-A, etc.
    let prefixForFormatted: string;
    if (group === 'KEG-A1') {
      prefixForFormatted = 'KEG-A1';
    } else if (group === 'KEG-A2-P1') {
      prefixForFormatted = 'KEG-A2-P1';
    } else if (group === 'KEG-A2-P2') {
      prefixForFormatted = 'KEG-A2-P2';
    } else if (group === 'KEG-A2-WR-P1') {
      prefixForFormatted = 'KEG-A2-WR-P1';
    } else if (group === 'KEG-A2-WR-P2') {
      prefixForFormatted = 'KEG-A2-WR-P2';
    } else if (group === 'KEG-A2-SP') {
      prefixForFormatted = 'SP';
    } else if (group === 'KEG-A2-LS' || group === 'KEG-B1') {
      prefixForFormatted = group;
    } else if (group === 'CYP-Exam') {
      prefixForFormatted = 'CYP';
    } else if (group === 'Klik-A1') {
      prefixForFormatted = rawGroup.toLowerCase().includes('-') ? 'Klik-A1' : 'KlikA1';
    } else if (group === 'Klik-A2') {
      prefixForFormatted = rawGroup.toLowerCase().includes('-') ? 'Klik-A2' : 'KlikA2';
    } else {
      prefixForFormatted = rawGroup;
    }

    const formatted = `${prefixForFormatted}-${padded}-${suffix}`;
    return {
      group,
      orderNum,
      suffix,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle(group),
    };
  }

  // Pattern 2a-sp: A2 Speaking unit ID format (e.g. "unit-sp-01", "unit_sp_01", "unit-a2-sp-01")
  const a2spUnitMatch = raw.match(/^unit[-_](?:a2[-_]?)?sp[-_](\d+)([A-Za-z])?$/i);
  if (a2spUnitMatch) {
    const num = parseInt(a2spUnitMatch[1], 10);
    const suf = (a2spUnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `SP-${padded}-${suf}`;
    return {
      group: 'KEG-A2-SP',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A2-SP'),
    };
  }

  // Pattern 2-wr1: A2 Writing Part 1 unit ID format (e.g. "unit-wr1-01", "unit_wr1_01", "unit-a2-wr1-01", "unit-a2-wr-p1-01")
  const a2wr1UnitMatch = raw.match(/^unit[-_](?:a2[-_]?)?(?:wr1|wr[-_]?p1)[-_](\d+)([A-Za-z])?$/i);
  if (a2wr1UnitMatch) {
    const num = parseInt(a2wr1UnitMatch[1], 10);
    const suf = (a2wr1UnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A2-WR-P1-${padded}-${suf}`;
    return {
      group: 'KEG-A2-WR-P1',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A2-WR-P1'),
    };
  }

  // Pattern 2-wr2: A2 Writing Part 2 unit ID format (e.g. "unit-wr2-01", "unit_wr2_01", "unit-a2-wr2-01", "unit-a2-wr-p2-01")
  const a2wr2UnitMatch = raw.match(/^unit[-_](?:a2[-_]?)?(?:wr2|wr[-_]?p2)[-_](\d+)([A-Za-z])?$/i);
  if (a2wr2UnitMatch) {
    const num = parseInt(a2wr2UnitMatch[1], 10);
    const suf = (a2wr2UnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A2-WR-P2-${padded}-${suf}`;
    return {
      group: 'KEG-A2-WR-P2',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A2-WR-P2'),
    };
  }

  // Pattern 2a: A2 Part 2 unit ID format (e.g. "unit-a2p2-01", "unit-a2-p2-01", "unit_a2p2_01")
  const a2p2UnitMatch = raw.match(/^unit[-_]a2[-_]?p2[-_](\d+)([A-Za-z])?$/i);
  if (a2p2UnitMatch) {
    const num = parseInt(a2p2UnitMatch[1], 10);
    const suf = (a2p2UnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A2-P2-${padded}-${suf}`;
    return {
      group: 'KEG-A2-P2',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A2-P2'),
    };
  }

  // Pattern 2b: A2 Part 1 unit ID format (e.g. "unit-a2-01", "unit_a2_01", "unit-a2-00", "unit-a2p1-01")
  const a2UnitMatch = raw.match(/^unit[-_]a2(?:[-_]?p1)?[-_](\d+)([A-Za-z])?$/i);
  if (a2UnitMatch) {
    const num = parseInt(a2UnitMatch[1], 10);
    const suf = (a2UnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A2-P1-${padded}-${suf}`;
    return {
      group: 'KEG-A2-P1',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A2-P1'),
    };
  }

  // Pattern 2b: Cyprus Exam unit ID format (e.g. "unit-cyp-01", "unit_cyp_01")
  const cypUnitMatch = raw.match(/^unit[-_]cyp[-_](\d+)([A-Za-z])?$/i);
  if (cypUnitMatch) {
    const num = parseInt(cypUnitMatch[1], 10);
    const suf = (cypUnitMatch[2] || 'A').toUpperCase();
    const padded = String(num).padStart(2, '0');
    const formatted = `CYP-${padded}-${suf}`;
    return {
      group: 'CYP-Exam',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('CYP-Exam'),
    };
  }

  // Pattern 2: Legacy unit-XX ID format
  const unitIdMatch = raw.match(/^unit[-_](\d+)([A-Za-z])?$/i);
  if (unitIdMatch) {
    const num = parseInt(unitIdMatch[1], 10);
    const suf = (unitIdMatch[2] || 'A').toUpperCase();
    if (num >= 200) {
      const mappedNum = num - 200;
      const padded = String(mappedNum).padStart(2, '0');
      const formatted = `KlikA2-${padded}-${suf}`;
      return {
        group: 'Klik-A2',
        orderNum: mappedNum,
        suffix: suf,
        formatted,
        lessonLabel: `Lesson ${formatted}`,
        groupName: getGroupTitle('Klik-A2'),
      };
    }
    if (num >= 100) {
      const mappedNum = num - 100;
      const padded = String(mappedNum).padStart(2, '0');
      const formatted = `KlikA1-${padded}-${suf}`;
      return {
        group: 'Klik-A1',
        orderNum: mappedNum,
        suffix: suf,
        formatted,
        lessonLabel: `Lesson ${formatted}`,
        groupName: getGroupTitle('Klik-A1'),
      };
    }
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A1-${padded}-${suf}`;
    return {
      group: 'KEG-A1',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A1'),
    };
  }

  // Pattern 3: Legacy numeric order
  const numericMatch = raw.match(/^(\d+)([A-Za-z])?$/);
  if (numericMatch) {
    const num = parseInt(numericMatch[1], 10);
    const suf = (numericMatch[2] || 'A').toUpperCase();
    if (num >= 200) {
      const mappedNum = num - 200;
      const padded = String(mappedNum).padStart(2, '0');
      const formatted = `KlikA2-${padded}-${suf}`;
      return {
        group: 'Klik-A2',
        orderNum: mappedNum,
        suffix: suf,
        formatted,
        lessonLabel: `Lesson ${formatted}`,
        groupName: getGroupTitle('Klik-A2'),
      };
    }
    if (num >= 100) {
      const mappedNum = num - 100;
      const padded = String(mappedNum).padStart(2, '0');
      const formatted = `KlikA1-${padded}-${suf}`;
      return {
        group: 'Klik-A1',
        orderNum: mappedNum,
        suffix: suf,
        formatted,
        lessonLabel: `Lesson ${formatted}`,
        groupName: getGroupTitle('Klik-A1'),
      };
    }
    const padded = String(num).padStart(2, '0');
    const formatted = `KEG-A1-${padded}-${suf}`;
    return {
      group: 'KEG-A1',
      orderNum: num,
      suffix: suf,
      formatted,
      lessonLabel: `Lesson ${formatted}`,
      groupName: getGroupTitle('KEG-A1'),
    };
  }

  return {
    group: 'KEG-A1',
    orderNum: fallbackIndex,
    suffix: 'A',
    formatted: raw,
    lessonLabel: `Lesson ${raw}`,
    groupName: getGroupTitle('KEG-A1'),
  };
}

// Backwards compatibility alias
export const parseUnitCode = parseLessonCode;

/**
 * Returns human-friendly group title for a group ID
 */
export function getGroupTitle(group: string): string {
  const norm = group.trim().toLowerCase().replace(/[-_]/g, '');
  if (norm === 'kega2wrp1' || norm === 'kega2wr1' || norm === 'kegwr1' || norm === 'kegwriting1' || norm === 'wr1' || norm === 'kegwritingp1') {
    return 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 1 (KEG-A2 Writing P1: Core Framework)';
  }
  if (norm === 'kega2wrp2' || norm === 'kega2wr2' || norm === 'kegwr2' || norm === 'kegwriting2' || norm === 'wr2' || norm === 'kegwritingp2') {
    return 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 2 (KEG-A2 Writing P2: Playbooks & Mock Exams)';
  }
  if (norm === 'kega2p1' || norm === 'kega21' || norm === 'keg2p1' || norm === 'keg21' || norm === 'a2p1' || norm === 'a21' || norm === 'kega2' || norm === 'keg2' || norm === 'oga2') {
    return 'Ελληνομάθεια Α2 - Μέρος 1: Βασικό Επίπεδο (KEG-A2 Part 1: Core Essentials)';
  }
  if (norm === 'kega2p2' || norm === 'kega22' || norm === 'keg2p2' || norm === 'keg22' || norm === 'a2p2' || norm === 'a22') {
    return 'Ελληνομάθεια Α2 - Μέρος 2: Θεματική Επέκταση (KEG-A2 Part 2: Comprehensive Expansion)';
  }
  if (norm === 'kega2sp' || norm === 'keg2sp' || norm === 'a2sp' || norm === 'sp' || norm === 'speaking') {
    return 'Ελληνομάθεια Α2 - Προφορικά (KEG-A2 Speaking)';
  }
  if (norm === 'kega2wr' || norm === 'kegwr' || norm === 'writing') {
    return 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 1 (KEG-A2 Writing P1: Core Framework)';
  }
  if (norm === 'kega2ls') return 'Ελληνομάθεια Α2 - Κατανόηση Προφορικού Λόγου (KEG-A2 Listening)';
  if (norm === 'kegb1') return 'Ελληνομάθεια Β1 - Πολιτογράφηση (KEG-B1)';
  if (norm === 'cypexam' || norm === 'cyp' || norm === 'cyprus') return 'Εξετάσεις Πολιτογράφησης Κύπρου (CYP-Exam)';
  if (norm === 'kega1' || norm === 'keg1' || norm === 'oga1' || norm === 'og') return 'Ελληνομάθεια Α1 (KEG-A1)';
  if (norm === 'klika1' || norm === 'klik1') return 'Κλικ στα Ελληνικά Α1 (Klik-A1)';
  if (norm === 'klika2' || norm === 'klik2') return 'Κλικ στα Ελληνικά Α2 (Klik-A2)';
  if (norm === 'klikb1' || norm === 'klik1b1') return 'Κλικ στα Ελληνικά Β1 (Klik-B1)';
  if (norm === 'klikb2' || norm === 'klik1b2') return 'Κλικ στα Ελληνικά Β2 (Klik-B2)';
  return `${group} Curriculum`;
}

// Backwards compatibility alias
export const getTrackTitle = getGroupTitle;

/**
 * Formats a lesson label, e.g. "Lesson OG-01-A", "Lesson KlikA1-05-B"
 */
export function formatLessonLabel(item: Unit | { order: string | number; id?: string } | string | number | undefined): string {
  if (typeof item === 'object' && item !== null) {
    const parsed = parseLessonCode((item as any).order || (item as any).id);
    return parsed.lessonLabel;
  }
  const parsed = parseLessonCode(item);
  return parsed.lessonLabel;
}

// Backwards compatibility alias
export const formatUnitLabel = formatLessonLabel;

/**
 * Extracts the thematic unit or textbook chapter context from a unit's title.
 * Examples:
 * - "Χαιρετισμοί & Γνωριμία (Greetings & Introductions)" -> "Unit: Χαιρετισμοί & Γνωριμία"
 * - "Κλικ στα Ελληνικά Α1: Σελίδες 87-110 (Ενότητα 4: Από το πρωί...)" -> "Unit: Ενότητα 4"
 */
export function extractUnitContext(title: string, _order?: string | number): string {
  if (!title) return '';

  // Check for textbook "Ενότητα X"
  const enotitaMatch = title.match(/Ενότητα\s*\d+[^:)]*/i);
  if (enotitaMatch) {
    return enotitaMatch[0].trim();
  }

  // Check for introductory unit
  if (/Εισαγωγική Ενότητα/i.test(title)) {
    return 'Εισαγωγική Ενότητα';
  }

  // Check for exam / rubrics unit
  if (/Γλώσσα Εξετάσεων/i.test(title) || /Μάθημα 0/i.test(title)) {
    return 'Οδηγίες & Rubrics';
  }

  // For core thematic units, use clean Greek title
  const parenMatch = title.match(/^([^(]+)/);
  if (parenMatch) {
    return parenMatch[1].trim();
  }

  return title;
}

export interface GroupAccentStyles {
  borderLeft: string;
  borderLeftHover: string;
  pillBg: string;
  badgeBg: string;
  badgeIconColor: string;
  dotColor: string;
  hoverGlow: string;
  titleHover: string;
}

/**
 * Returns consistent, distinctive accent colors for each curriculum group
 * to visually distinguish lesson cards across groups without interfering with mastery colors.
 */
export function getGroupAccentStyles(group: string): GroupAccentStyles {
  const norm = group.trim().toLowerCase().replace(/[-_]/g, '');

  if (norm.startsWith('klika1') || norm === 'klik1') {
    return {
      borderLeft: 'border-l-indigo-500',
      borderLeftHover: 'hover:border-l-indigo-400',
      pillBg: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
      badgeBg: 'bg-indigo-950/70 text-indigo-300 border-indigo-700/50',
      badgeIconColor: 'text-indigo-400',
      dotColor: 'bg-indigo-400',
      hoverGlow: 'hover:shadow-indigo-500/10',
      titleHover: 'group-hover:text-indigo-300',
    };
  }

  if (norm.startsWith('klika2') || norm === 'klik2') {
    return {
      borderLeft: 'border-l-purple-500',
      borderLeftHover: 'hover:border-l-purple-400',
      pillBg: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
      badgeBg: 'bg-purple-950/70 text-purple-300 border-purple-700/50',
      badgeIconColor: 'text-purple-400',
      dotColor: 'bg-purple-400',
      hoverGlow: 'hover:shadow-purple-500/10',
      titleHover: 'group-hover:text-purple-300',
    };
  }

  if (norm.startsWith('klikb') || norm.startsWith('klik1b')) {
    return {
      borderLeft: 'border-l-violet-500',
      borderLeftHover: 'hover:border-l-violet-400',
      pillBg: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
      badgeBg: 'bg-violet-950/70 text-violet-300 border-violet-700/50',
      badgeIconColor: 'text-violet-400',
      dotColor: 'bg-violet-400',
      hoverGlow: 'hover:shadow-violet-500/10',
      titleHover: 'group-hover:text-violet-300',
    };
  }

  if (norm === 'kega2ls') {
    return {
      borderLeft: 'border-l-cyan-500',
      borderLeftHover: 'hover:border-l-cyan-400',
      pillBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
      badgeBg: 'bg-cyan-950/70 text-cyan-300 border-cyan-700/50',
      badgeIconColor: 'text-cyan-400',
      dotColor: 'bg-cyan-400',
      hoverGlow: 'hover:shadow-cyan-500/10',
      titleHover: 'group-hover:text-cyan-300',
    };
  }

  if (norm === 'kegb1') {
    return {
      borderLeft: 'border-l-fuchsia-500',
      borderLeftHover: 'hover:border-l-fuchsia-400',
      pillBg: 'bg-fuchsia-500/15 text-fuchsia-300 border-fuchsia-500/30',
      badgeBg: 'bg-fuchsia-950/70 text-fuchsia-300 border-fuchsia-700/50',
      badgeIconColor: 'text-fuchsia-400',
      dotColor: 'bg-fuchsia-400',
      hoverGlow: 'hover:shadow-fuchsia-500/10',
      titleHover: 'group-hover:text-fuchsia-300',
    };
  }

  if (norm.startsWith('kega2sp') || norm === 'keg2sp' || norm === 'a2sp' || norm === 'sp' || norm === 'speaking') {
    return {
      borderLeft: 'border-l-rose-500',
      borderLeftHover: 'hover:border-l-rose-400',
      pillBg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
      badgeBg: 'bg-rose-950/70 text-rose-300 border-rose-700/50',
      badgeIconColor: 'text-rose-400',
      dotColor: 'bg-rose-400',
      hoverGlow: 'hover:shadow-rose-500/10',
      titleHover: 'group-hover:text-rose-300',
    };
  }

  if (norm.startsWith('kega2wrp1') || norm === 'wr1') {
    return {
      borderLeft: 'border-l-amber-500',
      borderLeftHover: 'hover:border-l-amber-400',
      pillBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      badgeBg: 'bg-amber-950/70 text-amber-300 border-amber-700/50',
      badgeIconColor: 'text-amber-400',
      dotColor: 'bg-amber-400',
      hoverGlow: 'hover:shadow-amber-500/10',
      titleHover: 'group-hover:text-amber-300',
    };
  }

  if (norm.startsWith('kega2wrp2') || norm === 'wr2') {
    return {
      borderLeft: 'border-l-violet-500',
      borderLeftHover: 'hover:border-l-violet-400',
      pillBg: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
      badgeBg: 'bg-violet-950/70 text-violet-300 border-violet-700/50',
      badgeIconColor: 'text-violet-400',
      dotColor: 'bg-violet-400',
      hoverGlow: 'hover:shadow-violet-500/10',
      titleHover: 'group-hover:text-violet-300',
    };
  }

  if (norm.startsWith('kega2p2') || norm === 'keg2p2' || norm === 'a2p2' || norm === 'a22') {
    return {
      borderLeft: 'border-l-teal-500',
      borderLeftHover: 'hover:border-l-teal-400',
      pillBg: 'bg-teal-500/15 text-teal-300 border-teal-500/30',
      badgeBg: 'bg-teal-950/70 text-teal-300 border-teal-700/50',
      badgeIconColor: 'text-teal-400',
      dotColor: 'bg-teal-400',
      hoverGlow: 'hover:shadow-teal-500/10',
      titleHover: 'group-hover:text-teal-300',
    };
  }

  if (norm.startsWith('kega2') || norm === 'keg2' || norm.startsWith('oga2') || norm.startsWith('a2p1') || norm === 'a21') {
    return {
      borderLeft: 'border-l-emerald-500',
      borderLeftHover: 'hover:border-l-emerald-400',
      pillBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
      badgeBg: 'bg-emerald-950/70 text-emerald-300 border-emerald-700/50',
      badgeIconColor: 'text-emerald-400',
      dotColor: 'bg-emerald-400',
      hoverGlow: 'hover:shadow-emerald-500/10',
      titleHover: 'group-hover:text-emerald-300',
    };
  }

  if (norm.startsWith('cyp') || norm === 'cyprus') {
    return {
      borderLeft: 'border-l-amber-500',
      borderLeftHover: 'hover:border-l-amber-400',
      pillBg: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
      badgeBg: 'bg-amber-950/70 text-amber-300 border-amber-700/50',
      badgeIconColor: 'text-amber-400',
      dotColor: 'bg-amber-400',
      hoverGlow: 'hover:shadow-amber-500/10',
      titleHover: 'group-hover:text-amber-300',
    };
  }

  // Default / KEG-A1 (Centre for Greek Language A1)
  return {
    borderLeft: 'border-l-sky-500',
    borderLeftHover: 'hover:border-l-sky-400',
    pillBg: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
    badgeBg: 'bg-sky-950/70 text-sky-300 border-sky-700/50',
    badgeIconColor: 'text-sky-400',
    dotColor: 'bg-sky-400',
    hoverGlow: 'hover:shadow-sky-500/10',
    titleHover: 'group-hover:text-sky-300',
  };
}

export interface GroupMetadata {
  id: string;
  shortLabel: string;
  name: string;
  greekTitle: string;
  subtitle: string;
  levelBadge: string;
  description: string;
  gradientBg: string;
  accentBorder: string;
  accentBorderActive: string;
  accentText: string;
  accentBg: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  dotColor: string;
  progressGradient: string;
  glowEffect: string;
}

/**
 * Returns comprehensive presentation metadata for curriculum groups
 * used on the landing page showcase, headers, and navigation.
 */
export function getGroupMetadata(group: string): GroupMetadata {
  const norm = group.trim().toLowerCase().replace(/[-_]/g, '');

  if (norm.startsWith('klika1') || norm === 'klik1') {
    return {
      id: 'Klik-A1',
      shortLabel: 'Klik-A1',
      name: 'Κλικ στα Ελληνικά Α1 (Klik-A1)',
      greekTitle: 'Κλικ στα Ελληνικά Α1 (Klik-A1)',
      subtitle: 'Επίσημο Εγχειρίδιο • Ενότητες 1–12 (σελ. 8–180)',
      levelBadge: 'Klik-A1',
      description: 'Πλήρες δομημένο πρόγραμμα εκμάθησης βασισμένο στο επίσημο βιβλίο Κλικ στα Ελληνικά Α1.',
      gradientBg: 'from-indigo-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-indigo-500/30',
      accentBorderActive: 'border-indigo-400 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-500/20',
      accentText: 'text-indigo-400',
      accentBg: 'bg-indigo-500/10',
      badgeBg: 'bg-indigo-500/20',
      badgeBorder: 'border-indigo-500/40',
      badgeText: 'text-indigo-300',
      dotColor: 'bg-indigo-400',
      progressGradient: 'from-indigo-500 to-cyan-400',
      glowEffect: 'hover:shadow-indigo-500/15',
    };
  }

  if (norm === 'kega2ls') {
    return {
      id: 'KEG-A2-LS',
      shortLabel: 'KEG-A2 Listening',
      name: 'Ελληνομάθεια Α2 - Κατανόηση Προφορικού Λόγου (KEG-A2 Listening)',
      greekTitle: 'Ελληνομάθεια Α2 - Κατανόηση Προφορικού Λόγου (KEG-A2 Listening)',
      subtitle: 'Ανακοινώσεις, Μηνύματα & Διάλογοι (120 Κάρτες)',
      levelBadge: 'KEG-A2 Listening',
      description: 'Άκουσε πρώτα, απάντησε και μετά δες το κείμενο. 120 ηχητικά αποσπάσματα με ήχο Chirp-3 HD.',
      gradientBg: 'from-cyan-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-cyan-500/30',
      accentBorderActive: 'border-cyan-400 ring-2 ring-cyan-500/40 shadow-lg shadow-cyan-500/20',
      accentText: 'text-cyan-400',
      accentBg: 'bg-cyan-500/10',
      badgeBg: 'bg-cyan-500/20',
      badgeBorder: 'border-cyan-500/40',
      badgeText: 'text-cyan-300',
      dotColor: 'bg-cyan-400',
      progressGradient: 'from-cyan-500 to-sky-400',
      glowEffect: 'hover:shadow-cyan-500/15',
    };
  }

  if (norm === 'kegb1') {
    return {
      id: 'KEG-B1',
      shortLabel: 'KEG-B1',
      name: 'Ελληνομάθεια Β1 - Πολιτογράφηση (KEG-B1)',
      greekTitle: 'Ελληνομάθεια Β1 - Πολιτογράφηση (KEG-B1)',
      subtitle: 'Λεξιλόγιο, Γραμματική & Ακουστική Κατανόηση (280 Κάρτες)',
      levelBadge: 'KEG-B1',
      description: 'Προετοιμασία γλώσσας Β1 για την πολιτογράφηση: 8 θεματικά μαθήματα και 2 μαθήματα ακρόασης (280 κάρτες με ήχο Chirp-3 HD).',
      gradientBg: 'from-fuchsia-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-fuchsia-500/30',
      accentBorderActive: 'border-fuchsia-400 ring-2 ring-fuchsia-500/40 shadow-lg shadow-fuchsia-500/20',
      accentText: 'text-fuchsia-400',
      accentBg: 'bg-fuchsia-500/10',
      badgeBg: 'bg-fuchsia-500/20',
      badgeBorder: 'border-fuchsia-500/40',
      badgeText: 'text-fuchsia-300',
      dotColor: 'bg-fuchsia-400',
      progressGradient: 'from-fuchsia-500 to-pink-400',
      glowEffect: 'hover:shadow-fuchsia-500/15',
    };
  }

  if (norm.startsWith('kega2wrp1') || norm === 'wr1') {
    return {
      id: 'KEG-A2-WR-P1',
      shortLabel: 'KEG-A2 WR P1',
      name: 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 1 (KEG-A2 Writing P1: Core Framework)',
      greekTitle: 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 1 (KEG-A2 Writing P1: Core Framework)',
      subtitle: 'Γραπτή Έκφραση • Αποκωδικοποίηση, Συνδετικές Λέξεις & Δομή (60 Κάρτες)',
      levelBadge: 'KEG-A2 WR P1',
      description: 'Συστηματική προετοιμασία γραπτού λόγου ΚΕΓ Α2: αποκωδικοποίηση θεμάτων, φόρμουλες επιστολών, χρονικοί & αιτιολογικοί σύνδεσμοι, και ορθογραφία (60 κάρτες με ήχο Chirp-3 HD).',
      gradientBg: 'from-amber-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-amber-500/30',
      accentBorderActive: 'border-amber-400 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/20',
      accentText: 'text-amber-400',
      accentBg: 'bg-amber-500/10',
      badgeBg: 'bg-amber-500/20',
      badgeBorder: 'border-amber-500/40',
      badgeText: 'text-amber-300',
      dotColor: 'bg-amber-400',
      progressGradient: 'from-amber-500 to-yellow-400',
      glowEffect: 'hover:shadow-amber-500/15',
    };
  }

  if (norm.startsWith('kega2wrp2') || norm === 'wr2') {
    return {
      id: 'KEG-A2-WR-P2',
      shortLabel: 'KEG-A2 WR P2',
      name: 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 2 (KEG-A2 Writing P2: Playbooks & Mock Exams)',
      greekTitle: 'Ελληνομάθεια Α2 - Γραπτά: Μέρος 2 (KEG-A2 Writing P2: Playbooks & Mock Exams)',
      subtitle: 'Θεματικά Playbooks & Προσομοιώσεις Εξετάσεων (58 Κάρτες)',
      levelBadge: 'KEG-A2 WR P2',
      description: 'Πλήρη σενάρια γραπτών εξετάσεων ΚΕΓ Α2: προσκλήσεις, αγγελίες, δικαιολογήσεις απουσίας, ταξιδιωτικές αφηγήσεις και χρονομετρημένες προσομοιώσεις Task 1 & Task 2 (58 κάρτες με ήχο Chirp-3 HD).',
      gradientBg: 'from-violet-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-violet-500/30',
      accentBorderActive: 'border-violet-400 ring-2 ring-violet-500/40 shadow-lg shadow-violet-500/20',
      accentText: 'text-violet-400',
      accentBg: 'bg-violet-500/10',
      badgeBg: 'bg-violet-500/20',
      badgeBorder: 'border-violet-500/40',
      badgeText: 'text-violet-300',
      dotColor: 'bg-violet-400',
      progressGradient: 'from-violet-500 to-purple-400',
      glowEffect: 'hover:shadow-violet-500/15',
    };
  }

  if (norm.startsWith('kega2p2') || norm === 'keg2p2' || norm === 'a2p2' || norm === 'a22') {
    return {
      id: 'KEG-A2-P2',
      shortLabel: 'KEG-A2 Part 2',
      name: 'Ελληνομάθεια Α2 - Μέρος 2 (KEG-A2 Part 2: Comprehensive Expansion)',
      greekTitle: 'Ελληνομάθεια Α2 - Μέρος 2 (KEG-A2 Part 2: Comprehensive Expansion)',
      subtitle: 'Πλήρης Επέκταση • Θεματικό Λεξιλόγιο, Διάλογοι & Περιστάσεις (360 Κάρτες)',
      levelBadge: 'KEG-A2 Part 2',
      description: 'Ολοκληρωμένη θεματική επέκταση για τις εξετάσεις ΚΕΓ Α2: κατοικία, αγορές, υγεία, εργασία, ταξίδια, έθιμα και περιβάλλον (360 κάρτες με ήχο Chirp-3 HD).',
      gradientBg: 'from-teal-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-teal-500/30',
      accentBorderActive: 'border-teal-400 ring-2 ring-teal-500/40 shadow-lg shadow-teal-500/20',
      accentText: 'text-teal-400',
      accentBg: 'bg-teal-500/10',
      badgeBg: 'bg-teal-500/20',
      badgeBorder: 'border-teal-500/40',
      badgeText: 'text-teal-300',
      dotColor: 'bg-teal-400',
      progressGradient: 'from-teal-500 to-emerald-400',
      glowEffect: 'hover:shadow-teal-500/15',
    };
  }

  if (norm.startsWith('kega2sp') || norm === 'keg2sp' || norm === 'a2sp' || norm === 'sp' || norm === 'speaking') {
    return {
      id: 'KEG-A2-SP',
      shortLabel: 'KEG-A2 SP',
      name: 'Ελληνομάθεια Α2 - Προφορικά (KEG-A2 Speaking)',
      greekTitle: 'Ελληνομάθεια Α2 - Προφορικά (KEG-A2 Speaking)',
      subtitle: 'Διάδραση & Παραγωγή Προφορικού Λόγου (SP-01 έως SP-06)',
      levelBadge: 'KEG-A2 SP',
      description: 'Προσομοίωση προφορικών εξετάσεων ΚΕΓ με διπλές απαντήσεις υποψηφίου και ήχο Chirp-3 HD (240 κάρτες).',
      gradientBg: 'from-rose-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-rose-500/30',
      accentBorderActive: 'border-rose-400 ring-2 ring-rose-500/40 shadow-lg shadow-rose-500/20',
      accentText: 'text-rose-400',
      accentBg: 'bg-rose-500/10',
      badgeBg: 'bg-rose-500/20',
      badgeBorder: 'border-rose-500/40',
      badgeText: 'text-rose-300',
      dotColor: 'bg-rose-400',
      progressGradient: 'from-rose-500 to-pink-400',
      glowEffect: 'hover:shadow-rose-500/15',
    };
  }

  if (norm.startsWith('kega2p1') || norm === 'kega21' || norm === 'keg2p1' || norm === 'keg21' || norm.startsWith('oga2') || norm.startsWith('a2p1') || norm === 'a21' || norm === 'kega2' || norm === 'keg2') {
    return {
      id: 'KEG-A2-P1',
      shortLabel: 'KEG-A2 Part 1',
      name: 'Ελληνομάθεια Α2 - Μέρος 1 (KEG-A2 Part 1: Core Essentials)',
      greekTitle: 'Ελληνομάθεια Α2 - Μέρος 1 (KEG-A2 Part 1: Core Essentials)',
      subtitle: 'Βασικό Επίπεδο • Γραμματικά Θεμέλια, Λεξιλόγιο & Οδηγίες (450 Κάρτες)',
      levelBadge: 'KEG-A2 Part 1',
      description: 'Βασική προετοιμασία επιπέδου Α2 για τις εξετάσεις του ΚΕΓ: Αόριστος, Παρατατικός, Μέλλοντας, Υποτακτική και εξεταστικές οδηγίες (450 κάρτες με ήχο Chirp-3 HD).',
      gradientBg: 'from-emerald-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-emerald-500/30',
      accentBorderActive: 'border-emerald-400 ring-2 ring-emerald-500/40 shadow-lg shadow-emerald-500/20',
      accentText: 'text-emerald-400',
      accentBg: 'bg-emerald-500/10',
      badgeBg: 'bg-emerald-500/20',
      badgeBorder: 'border-emerald-500/40',
      badgeText: 'text-emerald-300',
      dotColor: 'bg-emerald-400',
      progressGradient: 'from-emerald-500 to-teal-400',
      glowEffect: 'hover:shadow-emerald-500/15',
    };
  }

  if (norm.startsWith('klika2') || norm === 'klik2') {
    return {
      id: 'Klik-A2',
      shortLabel: 'Klik-A2',
      name: 'Κλικ στα Ελληνικά Α2 (Klik-A2)',
      greekTitle: 'Κλικ στα Ελληνικά Α2 (Klik-A2)',
      subtitle: 'Ενδιάμεσο Επίπεδο • Προχωρημένο Λεξιλόγιο',
      levelBadge: 'Klik-A2',
      description: 'Εγχειρίδιο Κλικ στα Ελληνικά Α2 με εμβάθυνση στη γραμματική και πλούσιο λεξιλόγιο.',
      gradientBg: 'from-purple-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-purple-500/30',
      accentBorderActive: 'border-purple-400 ring-2 ring-purple-500/40 shadow-lg shadow-purple-500/20',
      accentText: 'text-purple-400',
      accentBg: 'bg-purple-500/10',
      badgeBg: 'bg-purple-500/20',
      badgeBorder: 'border-purple-500/40',
      badgeText: 'text-purple-300',
      dotColor: 'bg-purple-400',
      progressGradient: 'from-purple-500 to-fuchsia-400',
      glowEffect: 'hover:shadow-purple-500/15',
    };
  }

  if (norm.startsWith('cyp') || norm === 'cyprus') {
    return {
      id: 'CYP-Exam',
      shortLabel: 'CYP-Exam',
      name: 'Εξετάσεις Πολιτογράφησης Κύπρου (CYP-Exam)',
      greekTitle: 'Εξετάσεις Πολιτογράφησης Κύπρου (CYP-Exam)',
      subtitle: 'Προετοιμασία Εξετάσεων Πολιτογράφησης',
      levelBadge: 'CYP-Exam',
      description: 'Ειδική εξεταστική ύλη και πρακτικές ασκήσεις για τις εξετάσεις πολιτογράφησης της Κυπριακής Δημοκρατίας.',
      gradientBg: 'from-amber-950/70 via-slate-900/90 to-slate-900/90',
      accentBorder: 'border-amber-500/30',
      accentBorderActive: 'border-amber-400 ring-2 ring-amber-500/40 shadow-lg shadow-amber-500/20',
      accentText: 'text-amber-400',
      accentBg: 'bg-amber-500/10',
      badgeBg: 'bg-amber-500/20',
      badgeBorder: 'border-amber-500/40',
      badgeText: 'text-amber-300',
      dotColor: 'bg-amber-400',
      progressGradient: 'from-amber-500 to-orange-400',
      glowEffect: 'hover:shadow-amber-500/15',
    };
  }

  // Default / KEG-A1 (Centre for Greek Language A1)
  return {
    id: 'KEG-A1',
    shortLabel: 'KEG-A1',
    name: 'Ελληνομάθεια Α1 (KEG-A1)',
    greekTitle: 'Ελληνομάθεια Α1 (KEG-A1)',
    subtitle: 'Βασικό Επίπεδο • Θεματικές Ενότητες 00–12',
    levelBadge: 'KEG-A1',
    description: 'Επίσημο πρόγραμμα εκμάθησης ΚΕΓ Α1 με βασικές θεματικές ενότητες, καθημερινό λεξιλόγιο και δομημένες κάρτες.',
    gradientBg: 'from-sky-950/70 via-slate-900/90 to-slate-900/90',
    accentBorder: 'border-sky-500/30',
    accentBorderActive: 'border-sky-400 ring-2 ring-sky-500/40 shadow-lg shadow-sky-500/20',
    accentText: 'text-sky-400',
    accentBg: 'bg-sky-500/10',
    badgeBg: 'bg-sky-500/20',
    badgeBorder: 'border-sky-500/40',
    badgeText: 'text-sky-300',
    dotColor: 'bg-sky-400',
    progressGradient: 'from-sky-500 to-teal-400',
    glowEffect: 'hover:shadow-sky-500/15',
  };
}


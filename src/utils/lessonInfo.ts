import { Lesson, Unit } from '../types/schema';
import { extractUnitContext, getGroupTitle, parseLessonCode } from './unitNaming';

export interface ParsedLessonInfo {
  primaryTitle: string;
  subtitle?: string;
  groupLabel: string;
  unitContext: string;
  pageRange?: string;
  isTextbook: boolean;
  isExpansion: boolean;
  expansionTarget?: string;
}

/**
 * Intelligent parser that extracts clean Greek title, subtitle, textbook page ranges,
 * group metadata, and thematic unit context without repeating titles.
 */
export function parseLessonInfo(unit: Unit, primaryLesson?: Lesson): ParsedLessonInfo {
  const code = parseLessonCode(unit.order || unit.id);
  const isTextbook = code.group.toLowerCase().startsWith('klik') || 
    String(unit.order).toUpperCase().startsWith('10') || 
    Number(unit.order) >= 100 ||
    unit.id.startsWith('unit-1');
  const isExpansion = Boolean(
    unit.is_expansion || 
    code.suffix !== 'A' || 
    unit.id.endsWith('b') || 
    unit.id.endsWith('c') || 
    String(unit.order).toUpperCase().endsWith('B') ||
    String(unit.order).toUpperCase().endsWith('C')
  );
  const expansionTarget = unit.expansion_of || (isExpansion ? `${code.group}-${String(code.orderNum).padStart(2, '0')}-A` : undefined);

  // Extract page ranges if present (e.g., "Pages 25-41" or "Σελίδες 25-41")
  const combinedText = `${unit.title} ${primaryLesson?.title || ''}`;
  const pageMatch = combinedText.match(/(?:Pages|Σελίδες)\s*([\d\s–-]+)/i);
  const pageRange = pageMatch ? pageMatch[1].trim() : undefined;

  const rawTitle = primaryLesson?.title || unit.title;
  const unitContext = extractUnitContext(unit.title, unit.order);

  if (isTextbook) {
    let clean = rawTitle;
    clean = clean.replace(/\s*\((?:Pages|Σελίδες)[^)]+\)/i, '').trim();
    clean = clean.replace(/^Κλικ στα Ελληνικά [^:]+:\s*(?:Σελίδες\s*[\d\s–-]+)?\s*\(?/i, '').replace(/\)$/, '').trim();

    return {
      primaryTitle: clean,
      subtitle: primaryLesson?.description || (isExpansion ? 'Grammar patterns, sentence syntax & accusative expressions' : undefined),
      groupLabel: getGroupTitle(code.group),
      unitContext,
      pageRange: pageRange ? `pp. ${pageRange}` : undefined,
      isTextbook: true,
      isExpansion,
      expansionTarget,
    };
  }

  // Core thematic units: format "Greek Title (English Subtitle)"
  const parenMatch = rawTitle.match(/^([^(]+)\s*\(([^)]+)\)$/);
  if (parenMatch) {
    return {
      primaryTitle: parenMatch[1].trim(),
      subtitle: parenMatch[2].trim(),
      groupLabel: getGroupTitle(code.group),
      unitContext,
      isTextbook: false,
      isExpansion: false,
    };
  }

  return {
    primaryTitle: rawTitle,
    subtitle: primaryLesson?.description,
    groupLabel: getGroupTitle(code.group),
    unitContext,
    isTextbook: false,
    isExpansion: false,
  };
}

export function unitMatchesQuery(unit: Unit, query: string): boolean {
  const q = query.toLowerCase().trim();
  if (!q) return true;
  const code = parseLessonCode(unit.order || unit.id);
  const parsed = parseLessonInfo(unit, unit.lessons[0]);
  return (
    [unit.title, parsed.primaryTitle, parsed.subtitle ?? '', parsed.unitContext, code.formatted, code.group, String(unit.order)]
      .some((text) => text.toLowerCase().includes(q)) ||
    unit.lessons.some((l) =>
      l.entries.some((e) => e.greek.toLowerCase().includes(q) || e.english.toLowerCase().includes(q))
    )
  );
}

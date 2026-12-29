import { CardSRSData, Unit } from '../types/schema';
import { getUnitGroup } from './places';
import { getGroupTitle } from './unitNaming';

export interface Track {
  id: string;
  name: string;
  lessonsCount: number;
  cardsCount: number;
  learnedCardsCount: number;
  masteryPercentage: number;
  audioPercentage: number;
}

const ORDER = [
  'KEG-A1', 'OG-A1', 'Klik-A1', 'Klik-A2', 'KEG-A2-P1', 'KEG-A2-P2',
  'KEG-A2-WR-P1', 'KEG-A2-WR-P2', 'KEG-A2-LS', 'KEG-A2-SP', 'KEG-B1', 'CYP-Exam',
];

const rank = (id: string) => {
  const i = ORDER.indexOf(id);
  return i === -1 ? ORDER.length : i;
};

export function getTracks(units: Unit[], srsMap: Record<string, CardSRSData>): Track[] {
  const groups = new Map<string, Unit[]>();
  for (const unit of units) {
    const id = getUnitGroup(unit);
    groups.set(id, [...(groups.get(id) ?? []), unit]);
  }

  return Array.from(groups, ([id, groupUnits]) => {
    const cards = groupUnits.flatMap((u) => u.lessons.flatMap((l) => l.entries));
    const learned = cards.filter((c) => srsMap[c.id]?.isLearned).length;
    const verified = groupUnits.reduce((n, u) => n + (u.verified_entries || 0), 0);
    const total = groupUnits.reduce((n, u) => n + (u.total_entries || 0), 0) || cards.length;
    return {
      id,
      name: getGroupTitle(id),
      lessonsCount: groupUnits.length,
      cardsCount: cards.length,
      learnedCardsCount: learned,
      masteryPercentage: cards.length ? Math.round((learned / cards.length) * 100) : 0,
      audioPercentage: total ? Math.round((verified / total) * 100) : 0,
    };
  }).sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));
}

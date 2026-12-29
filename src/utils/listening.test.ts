import { describe, expect, it } from 'vitest';
import { CardEntry, Unit } from '../types/schema';
import { isListeningCard } from './listening';
import { getTracks } from './tracks';
import { getGroupMetadata, getGroupTitle, parseLessonCode } from './unitNaming';

const card = (extra: Partial<CardEntry> = {}): CardEntry => ({
  id: 'c1', greek: 'Καλημέρα.', english: 'Good morning.', audio: 'a.mp3', status: 'verified', ...extra,
});

describe('isListeningCard', () => {
  it('is true for a card with a listening question and audio', () => {
    expect(isListeningCard(card({ listening_question: 'What time is it?' }))).toBe(true);
  });

  it('is false for an ordinary card', () => {
    expect(isListeningCard(card())).toBe(false);
  });

  it('is false without audio, so the text is never hidden with nothing to hear', () => {
    expect(isListeningCard(card({ listening_question: 'What time is it?', audio: null }))).toBe(false);
  });
});

describe('the listening and B1 tracks', () => {
  it.each([
    ['KEG-A2-LS-01-A', 'unit-ls-01', 'KEG-A2-LS'],
    ['KEG-B1-03-A', 'unit-b1-03', 'KEG-B1'],
  ])('%s and %s belong to the same track', (order, id, group) => {
    expect(parseLessonCode(order).group).toBe(group);
    expect(parseLessonCode(id).group).toBe(group);
    expect(parseLessonCode(id).formatted).toBe(order);
  });

  it.each([
    ['KEG-A2-LS', 'KEG-A2 Listening', 'bg-cyan-400'],
    ['KEG-B1', 'KEG-B1', 'bg-fuchsia-400'],
  ])('%s has its own badge and colour on the home page', (group, badge, dot) => {
    expect(getGroupMetadata(group)).toMatchObject({ id: group, levelBadge: badge, dotColor: dot });
  });

  it('have readable names', () => {
    expect(getGroupTitle('KEG-A2-LS')).toContain('Listening');
    expect(getGroupTitle('KEG-B1')).toContain('Β1');
  });

  it('sort after the other A2 papers, B1 before the Cyprus exam', () => {
    const unit = (id: string, order: string): Unit => ({ id, order, title: id, lessons: [] });
    const ids = getTracks(
      [unit('unit-cyp-01', 'CYP-01-A'), unit('unit-b1-01', 'KEG-B1-01-A'), unit('unit-ls-01', 'KEG-A2-LS-01-A'), unit('unit-sp-01', 'SP-01-A')],
      {},
    ).map((t) => t.id);
    expect(ids).toEqual(['KEG-A2-LS', 'KEG-A2-SP', 'KEG-B1', 'CYP-Exam']);
  });
});

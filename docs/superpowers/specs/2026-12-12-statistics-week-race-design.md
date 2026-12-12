# Statistics page: race last week

## Intent
The statistics page is hard to read. It should be easy to understand and let the
learner compete with their own past, using study time kept over the weeks.

**Not wanted:** new tracking or storage changes, competing with other people, new
kinds of badges, losing the learner's ranks, badges or daily chart.

## Approaches
1. **Race only.** Simplest, but ranks, badges and the daily chart disappear.
2. **Race plus "More" (chosen).** Same simple first screen; the extras stay one click away.
3. **Two tabs (Progress, Achievements).** Room for extras, but more navigation.

## The page, top to bottom

```
THIS WEEK            1h 20m · 64 cards
  This week  ▓▓▓▓▓▓▓░░░
  Last week  ▓▓▓▓▓▓▓▓▓▓   1h 45m · 90 cards
  25m 1s to beat last week
  By Saturday last week you had 1h 30m
  [ Study now ]

LAST 8 WEEKS   ▂ ▅ ▃ ▇ ▆ ▄ █ ▅
Best week 3h 10m · All time 22h · Words learned 140

▸ More: daily chart, rank, badges
```

- **Race.** Measured in study time; cards reviewed is shown beside it. Weeks start Monday.
- **Fair comparison.** "By <weekday> last week" counts last week's Monday through the
  same weekday. Only daily totals are stored, so it includes that whole day.
- **Race states.** Behind: time needed to beat it. Ahead: how far ahead. No study
  last week: race the best week instead. No history at all: invite a first session.
- **Weekly bars.** Up to 8 weeks, starting no earlier than the first recorded week.
  Missed weeks in between show as empty. Each bar's date and time can be read.
- **More.** Closed by default. Holds the existing daily chart (7 / 14 days, goal line,
  day details), the rank card with XP, and the badges.
- **Words learned** is the current count. There is no history of when words were
  learned, so it is not part of the race.

## What leaves the page
- The top "Today's Study Time" card, the "Time Machine" popup, the motivational
  banner and the four comparison cards. Home already shows today's time.
- Deck upkeep (deck banner, Reload, Export PWA, total cards, presentations, audio
  coverage, pending audio, needs review) moves to a "Deck health" section in the
  Editor. Presentations is a learner figure that is dropped from view, not moved.
  As today, Export only works with the local backend, so it is hidden in the
  installed or offline app.

## Constraints and left to the builder
- React, Tailwind and the existing dark style; readable on a phone.
- Weekly figures come from a pure function over the saved daily records, with
  Vitest tests (week boundaries, each race state, gaps).
- The page updates when the learner or their progress changes.
- Component split, spacing and exact wording.

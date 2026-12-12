import { useEffect, useState } from 'react';
import { getActiveUser } from './userStorage';

const EVENTS = [
  'greek_deck_user_change',
  'greek_deck_progress_change',
  'greek_deck_daily_change',
  'greek_deck_places_change',
  'greek_deck_learning_time_change',
  'greek_deck_prefs_change',
];

/** The active learner, re-rendering the caller whenever their stored data changes. */
export function useLearner() {
  const [activeUser, setActiveUser] = useState(getActiveUser);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const update = () => {
      setActiveUser(getActiveUser());
      setVersion((v) => v + 1);
    };
    EVENTS.forEach((name) => window.addEventListener(name, update));
    return () => EVENTS.forEach((name) => window.removeEventListener(name, update));
  }, []);

  return { activeUser, version };
}

import { CardEntry } from '../types/schema';

/**
 * A listening card is heard first: the Greek stays hidden until the flip.
 * Without audio there is nothing to hear, so it behaves as an ordinary card.
 */
export function isListeningCard(card: CardEntry | undefined): boolean {
  return Boolean(card?.listening_question && card.audio);
}

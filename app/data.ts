import { Deck } from './types';
import vocabularyData from './vocabulary.json';

// We cast the imported JSON to the Deck[] type to ensure type safety in the rest of the app
export const DECKS: Deck[] = vocabularyData as Deck[];
export interface Card {
  id: string;
  frontText: string;
  frontLanguage: string;
  backText: string;
  backLanguage: string;
  context?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  categoryLabel: string;
}

export interface Deck {
  id: string;
  title: string;
  description: string;
  icon: string;
  totalCards: number;
  masteredCards: number;
  cards: Card[];
  color: string;
}

export type ViewState = 'HOME' | 'PRACTICE';
export type CardState = 'QUESTION' | 'ANSWER';

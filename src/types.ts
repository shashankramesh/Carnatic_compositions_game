export interface Composition {
  id: string;
  title: string;
  raga: string;
  tala: string;
  /** Null when the composer isn't confirmed yet; the card is then greyed out. */
  composer: string | null;
  /** The composer's signature word as it appears in the lyrics. */
  mudra?: string | null;
  /** Optional: kriti, varnam, etc. */
  category?: string;
  /** A missing or null clue means there's no word for that section yet. */
  clues?: {
    pallavi?: string | null;
    anupallavi?: string | null;
    charanam?: string | null;
  };
  difficulty?: 1 | 2 | 3;
  sources?: string[];
  /** Notes on fields still to be checked. Not shown in the game. */
  review?: string[];
}

export type CardKind = "tala" | "raga" | "composer" | "mudra" | "charanam" | "anupallavi" | "pallavi";

export interface Card {
  kind: CardKind;
  label: string;
  /** Undefined when the song has no data for this card (e.g. no anupallavi). */
  value?: string | null;
}

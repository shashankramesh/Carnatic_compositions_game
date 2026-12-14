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
  /**
   * Lyric (sahityam) clues, shown hardest first. Clue 1 is from the charanam,
   * clue 2 from the anupallavi and clue 3 from the pallavi. Missing or null
   * means there's no word for it yet.
   */
  clues?: {
    sahityam1?: string | null;
    sahityam2?: string | null;
    sahityam3?: string | null;
  };
  difficulty?: 1 | 2 | 3;
  sources?: string[];
  /** Notes on fields still to be checked. Not shown in the game. */
  review?: string[];
}

export type CardKind = "tala" | "raga" | "composer" | "mudra" | "sahityam1" | "sahityam2" | "sahityam3";

export interface Card {
  kind: CardKind;
  label: string;
  /** Undefined when the song has no data for this card (e.g. no anupallavi). */
  value?: string | null;
}

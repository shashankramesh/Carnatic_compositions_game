import type { Card, Composition } from "./types";

/** Builds the 6 cards for a song, broad to specific. */
export function buildCards(song: Composition, rand: () => number = Math.random): Card[] {
  const useMudra = Boolean(song.mudra?.trim()) && rand() < 0.5;
  const clues = song.clues ?? {};
  return [
    { kind: "tala", label: "Tala", value: song.tala },
    { kind: "raga", label: "Raga", value: song.raga },
    useMudra
      ? { kind: "mudra", label: "Mudra", value: song.mudra }
      : { kind: "composer", label: "Composer", value: song.composer },
    { kind: "sahityam1", label: "Sahityam clue 1", value: clues.sahityam1 },
    { kind: "sahityam2", label: "Sahityam clue 2", value: clues.sahityam2 },
    { kind: "sahityam3", label: "Sahityam clue 3", value: clues.sahityam3 },
  ];
}

export function shuffle<T>(items: T[], rand: () => number = Math.random): T[] {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface DeckStore {
  get(): string[] | null;
  set(ids: string[]): void;
}

/**
 * Draws the next song id from a shuffled deck so no song repeats until all
 * have been played. Ids no longer in the dataset are skipped.
 */
export function drawNext(
  allIds: string[],
  store: DeckStore,
  avoid?: string,
  rand: () => number = Math.random,
): string {
  const valid = new Set(allIds);
  let deck = (store.get() ?? []).filter((id) => valid.has(id));
  if (deck.length === 0) {
    deck = shuffle(allIds, rand);
    // Don't start a fresh deck with the song that was just played.
    if (deck.length > 1 && deck[0] === avoid) deck.push(deck.shift()!);
  }
  const next = deck.shift()!;
  store.set(deck);
  return next;
}

export function localStorageDeck(key = "carnatic-play-deck"): DeckStore {
  return {
    get() {
      try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as string[]) : null;
      } catch {
        return null;
      }
    },
    set(ids) {
      try {
        localStorage.setItem(key, JSON.stringify(ids));
      } catch {
        /* storage unavailable: deck just won't persist */
      }
    },
  };
}

/** Returns a list of problems with the dataset; empty means it's valid. */
export function validate(songs: Composition[]): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const s of songs) {
    const where = s.id || s.title || "(unnamed)";
    for (const f of ["id", "title", "raga", "tala"] as const) {
      if (!s[f] || typeof s[f] !== "string") errors.push(`${where}: missing ${f}`);
    }
    if (seen.has(s.id)) errors.push(`${where}: duplicate id`);
    seen.add(s.id);
    for (const [section, word] of Object.entries(s.clues ?? {})) {
      if (word && word.trim().split(/\s+/).length > 3)
        errors.push(`${where}: ${section} clue is more than 3 words`);
    }
    const squash = (t: string) => t.toLowerCase().replace(/\s+/g, "");
    for (const [key, word] of Object.entries(s.clues ?? {})) {
      if (word && squash(s.title).includes(squash(word)))
        errors.push(`${where}: ${key} clue appears in the title`);
    }
  }
  return errors;
}

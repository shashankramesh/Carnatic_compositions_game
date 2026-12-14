import { describe, expect, it } from "vitest";
import data from "./data/compositions.json";
import { buildCards, drawNext, validate, type DeckStore } from "./game";
import type { Composition } from "./types";

const song: Composition = {
  id: "x", title: "Test Song", raga: "Kalyani", tala: "Adi", composer: "Tyagaraja",
  mudra: "tyAgarAja", clues: { sahityam3: "word", sahityam2: null },
};

const memStore = (): DeckStore & { ids: string[] | null } => ({
  ids: null,
  get() { return this.ids; },
  set(ids) { this.ids = ids; },
});

describe("buildCards", () => {
  it("always makes 6 cards, composer or mudra but never both", () => {
    for (const r of [0.1, 0.9]) {
      const cards = buildCards(song, () => r);
      expect(cards).toHaveLength(6);
      const kinds = cards.map((c) => c.kind);
      expect(kinds.includes("composer") !== kinds.includes("mudra")).toBe(true);
    }
  });
  it("falls back to composer when there is no mudra", () => {
    const cards = buildCards({ ...song, mudra: null }, () => 0);
    expect(cards[2]).toMatchObject({ kind: "composer", value: "Tyagaraja" });
  });
  it("leaves missing clues empty", () => {
    const cards = buildCards({ ...song, clues: undefined });
    expect(cards.slice(3).every((c) => !c.value)).toBe(true);
  });
});

describe("drawNext", () => {
  it("plays every song once before repeating", () => {
    const ids = ["a", "b", "c", "d"];
    const store = memStore();
    const drawn = ids.map(() => drawNext(ids, store));
    expect(new Set(drawn).size).toBe(4);
  });
  it("skips ids no longer in the dataset", () => {
    const store = memStore();
    store.ids = ["gone", "b"];
    expect(drawNext(["a", "b"], store)).toBe("b");
  });
});

describe("dataset", () => {
  it("passes validation", () => {
    expect(validate(data as Composition[])).toEqual([]);
  });
});

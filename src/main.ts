import "./style.css";
import data from "./data/compositions.json";
import { buildCards, drawNext, localStorageDeck } from "./game";
import type { Card, Composition } from "./types";

const songs = data as Composition[];
const byId = new Map(songs.map((s) => [s.id, s]));
const deck = localStorageDeck();

const grid = document.getElementById("grid")!;
const counter = document.getElementById("counter")!;
const answer = document.getElementById("answer")!;
const showBtn = document.getElementById("show") as HTMLButtonElement;
const resetBtn = document.getElementById("reset") as HTMLButtonElement;

let current: Composition;
let cards: Card[] = [];
let revealed: boolean[] = [];
let shown = false;

const hasValue = (c: Card) => Boolean(c.value && c.value.trim());

function deal(): void {
  const id = drawNext(songs.map((s) => s.id), deck, current?.id);
  current = byId.get(id)!;
  cards = buildCards(current);
  revealed = cards.map(() => false);
  shown = false;
  render();
}

function render(): void {
  grid.replaceChildren(
    ...cards.map((card, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card";
      const empty = !hasValue(card);
      if (empty) btn.classList.add("empty");
      if (revealed[i]) btn.classList.add("flipped");
      btn.disabled = empty || revealed[i];
      btn.setAttribute(
        "aria-label",
        empty ? `${card.label}: no clue for this song` : revealed[i] ? `${card.label}: ${card.value}` : `Reveal ${card.label}`,
      );
      btn.innerHTML = `
        <span class="card-inner">
          <span class="face front"><span class="label"></span><span class="hint"></span></span>
          <span class="face back"><span class="label"></span><span class="value"></span></span>
        </span>`;
      btn.querySelectorAll(".label").forEach((el) => (el.textContent = card.label));
      btn.querySelector(".hint")!.textContent = empty ? "no clue for this song" : "tap to reveal";
      const valueEl = btn.querySelector(".value")!;
      valueEl.textContent = hasValue(card) ? card.value! : "—";
      if ((card.value ?? "").length > 18) valueEl.classList.add("long");
      btn.addEventListener("click", () => {
        revealed[i] = true;
        render();
      });
      return btn;
    }),
  );

  const available = cards.filter(hasValue).length;
  const used = cards.filter((c, i) => hasValue(c) && revealed[i]).length;
  counter.textContent = shown ? "" : `Clues used: ${used} of ${available}`;

  answer.hidden = !shown;
  if (shown) {
    const links = (current.sources ?? [])
      .map((url) => {
        let host = url;
        try {
          host = new URL(url).hostname.replace(/^www\./, "");
        } catch {}
        return `<a href="${encodeURI(url)}" target="_blank" rel="noopener">${host}</a>`;
      })
      .join(" · ");
    answer.innerHTML = `
      <p class="answer-kicker">It was</p>
      <h2></h2>
      <p class="answer-meta"></p>
      ${links ? `<p class="answer-sources">Source: ${links}</p>` : ""}`;
    answer.querySelector("h2")!.textContent = current.title;
    answer.querySelector(".answer-meta")!.textContent = [
      current.composer ?? "Composer unconfirmed",
      current.raga,
      current.tala,
      current.category,
    ]
      .filter(Boolean)
      .join(" · ");
  }
  showBtn.disabled = shown;
}

showBtn.addEventListener("click", () => {
  revealed = cards.map(() => true);
  shown = true;
  render();
});
resetBtn.addEventListener("click", deal);

deal();

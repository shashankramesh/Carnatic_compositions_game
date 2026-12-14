# Carnatic Play

A clue-card guessing game for Carnatic compositions. Six face-down cards (tala, raga,
composer or mudra, and Sahityam clues 1 to 3: one lyric word each from the charanam, anupallavi and pallavi) give clues.
Flip them one at a time and try to name the song.

## Run it

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

- **Show composition** flips every card and shows the answer with source links.
- **Reset** deals a new song. Songs don't repeat until the whole deck has been played.
- A greyed-out card means that song has no clue for it yet.

## Data

Songs live in `src/data/compositions.json`. `npm test` checks the dataset (id, title, raga and tala present,
unique ids) and the game logic.

## Publish on GitHub Pages

`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
In the repo's Settings → Pages, set **Source** to **GitHub Actions**. The site will be at
`https://<your-username>.github.io/Carnatic_compositions_game/`.

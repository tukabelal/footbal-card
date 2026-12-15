# Football Player Card

**[Live demo: tukabelal.github.io/footbal-card](https://tukabelal.github.io/footbal-card/)**

![Two player cards side by side, one purple and one green](docs/screenshot.png)

A player card built with Next.js. One component renders every player: the name, photo, numbers, stat pills, skill bars and the whole colour scheme come from a single data object, so a new player means a new object in a data file, not new markup.

## What is on the card

- Player photo, name, country flag and club badge
- Shirt number and sport label
- Stats: matches, goals, assists, passes
- Speed, strength and endurance bars, each with its own fill percentage
- Theme: card background, the two dark panels, the number panel, the skill bar colour, three border colours, and badge size

## How it works

`src/data/players.js` holds one object per player. `src/components/PlayerCard.jsx` reads it and renders the card. `PlayerCard.module.css` holds the styles, scoped to the component, and the colours arrive as CSS custom properties set on the card root, so nothing leaks into the global stylesheet.

```js
{
  id: "sophia-carter",
  name: "Sophia",
  lastName: "Carter",
  image: asset("/girl.png"),
  flag: asset("/france.png"),
  badge: asset("/pngwing.com.png"),
  country: "France",
  number: "7",
  sport: "AMERICAN FOOTBALL",
  stats: { matches: 200, goals: 150, assists: 210, passes: 245 },
  skills: [{ label: "Speed", value: 92 }, { label: "Strength", value: 75 }, { label: "Endurance", value: 89 }],
  theme: {
    background: "linear-gradient(to right, #5b1ca8, #e8e0f3)",
    panel: "#0c013b",
    numberPanel: "#5b1ca8",
    skillBar: "#a764ee",
    border: "#a764ee",
    nameBorder: "#652f9e",
    pillBorder: "#5b1ca8",
  },
}
```

| File | What it does |
| --- | --- |
| `src/data/players.js` | One object per player, theme included |
| `src/components/PlayerCard.jsx` | The card component |
| `src/components/PlayerCard.module.css` | Card styles, scoped to the component |
| `src/lib/asset.js` | Prefixes `public/` paths with the base path used on GitHub Pages |
| `src/pages/index.js` | Renders one card per player |

## Built with

- Next.js 15 (pages router), exported as static files
- React 19
- CSS Modules

## Run it locally

Needs Node 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

```bash
npm run build   # static export into out/
```

The live demo is that export, published from the `gh-pages` branch.

## What I would do next

- Describe the player object with TypeScript, so a missing stat or theme key fails at build time.
- Replace the placeholder sentence on the card with a real one-line description per player.
- Run the badge and flag images through `next/image` once they are optimised; they are large files for the size they render at.

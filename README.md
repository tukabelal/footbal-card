# Football Player Card

A football player card built with Next.js. Every value on the card comes from props, so the same component renders a different player with a different theme.

## What is on the card

- Player photo, name, country flag and club badge
- Shirt number and sport label
- Stats: matches, goals, assists, passes
- Speed, strength and endurance bars
- Theme props: seven background colors, border color, width, height and margins

## How it works

The card is one component that takes a single props object:

| Prop | What it sets |
| --- | --- |
| `name`, `lastname` | Player name |
| `image`, `flag`, `badge` | Images loaded from `public/` |
| `country`, `sports`, `number` | Text on the card |
| `matches`, `goals`, `assists`, `passes` | Stat values |
| `backgroundColor` through `backgroundColor7` | The layered background |
| `borderColor`, `width`, `height`, `marginLeft`, `marginLeft2` | Card shape and placement |

The look of the card is driven by props rather than fixed CSS, so a new player or a new theme means passing different values, not writing new styles.

## Built with

- Next.js 15 (pages router)
- React 19
- CSS Modules

## Run it locally

Needs Node 18 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## What I would do next

- Move the card out of `pages/` and into `components/`, so it is a component rather than a route.
- Describe the props with TypeScript or `propTypes`.
- Keep players in one data array and map over it, instead of one hardcoded card.

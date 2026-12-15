import { asset } from "@/lib/asset";

const skills = [
  { label: "Speed", value: 92 },
  { label: "Strength", value: 75 },
  { label: "Endurance", value: 89 },
];

// One object per player. The card reads this and nothing else, so a new player
// is a new object here, and a new colour scheme is a new theme object.
export const players = [
  {
    id: "sophia-carter",
    name: "Sophia",
    lastName: "Carter",
    image: asset("/girl.png"),
    flag: asset("/france.png"),
    country: "France",
    badge: asset("/pngwing.com.png"),
    number: "7",
    sport: "AMERICAN FOOTBALL",
    tagline: "A high-scoring player who also creates chances for teammates.",
    stats: { matches: 200, goals: 150, assists: 210, passes: 245 },
    skills,
    theme: {
      background: "linear-gradient(to right, #5b1ca8, #e8e0f3)",
      panel: "#0c013b",
      numberPanel: "#5b1ca8",
      skillBar: "#a764ee",
      border: "#a764ee",
      nameBorder: "#652f9e",
      pillBorder: "#5b1ca8",
    },
  },
  {
    id: "olivia-nathan",
    name: "Olivia",
    lastName: "Nathan",
    image: asset("/girl2.png"),
    flag: asset("/france.png"),
    country: "France",
    badge: asset("/—Pngtree—club football league sport team_6543953.png"),
    badgeWidth: "85px",
    badgeHeight: "75px",
    number: "13",
    sport: "HOCKEY",
    tagline: "A hockey player with strong scoring and playmaking numbers.",
    stats: { matches: 300, goals: 220, assists: 510, passes: 300 },
    skills,
    theme: {
      background: "linear-gradient(to right, rgb(7, 120, 21), #e8e0f3)",
      panel: "rgb(8, 54, 13)",
      numberPanel: "rgb(7, 120, 21)",
      skillBar: "rgb(7, 120, 21)",
      border: "green",
      nameBorder: "green",
      pillBorder: "green",
    },
  },
];

// Rosetta Hardscapes blocks, offered through RCM Alabama (Rick, 2026-12-01). Wording follows
// Rick's message and the Kit Out Rosetta offer sheet. Product photos are RCM Alabama's; see
// docs/MEDIA-CREDITS.md.

export type Hardscape = {
  name: string;
  tag: string;
  text: string;
  uses: string[];
  /** File in public/images/hardscapes, without extension. */
  photo: string;
  alt: string;
};

export const hardscapes: Hardscape[] = [
  {
    name: "Kodah",
    tag: "Snapped-limestone look",
    text: "Large-format blocks with the look of snapped limestone and the strength of wet-cast concrete.",
    uses: ["Retaining walls", "Freestanding and privacy walls", "Garden walls", "Raised beds", "Fire features"],
    photo: "kodah-raised-bed",
    alt: "Raised garden bed built from tan Kodah blocks with a snapped-limestone face, planted with hydrangeas",
  },
  {
    name: "Heartwood",
    tag: "Wood grain in concrete",
    text: "Real wood-grain texture cast in concrete: the warm look of timber that never rots.",
    uses: ["Garden walls", "Landscape features", "Seating walls"],
    photo: "heartwood-wall",
    alt: "Wall of brown Heartwood blocks with a cast wood-grain texture",
  },
  {
    name: "Grand Ledge",
    tag: "Bold ledgestone",
    text: "A bold, large-scale ledgestone profile for walls that need to hold back a lot of ground.",
    uses: ["Large retaining walls", "Commercial-grade features", "Terraced yards"],
    photo: "grand-ledge-wall",
    alt: "Long Grand Ledge retaining wall terracing a backyard below a house",
  },
  {
    name: "Fire pit kits and outdoor living",
    tag: "Built from Kodah block",
    text: "Kodah fire pit kits with a heavy-duty steel fire ring, plus seating walls, fireplace surrounds and custom outdoor kitchens built to match your walls.",
    uses: ["Fire pits", "Seating walls", "Fireplace surrounds", "Outdoor kitchens and grill islands"],
    photo: "kodah-fire-pit",
    alt: "Round Kodah block fire pit with a wood fire, in front of a Kodah wall",
  },
];

export const hardscapeUses = [
  { title: "Foundation prep", text: "Retaining walls and level, well-drained ground ready for a container to sit on." },
  { title: "Backyard hardscapes", text: "Retaining, garden and privacy walls, raised beds and terraces." },
  { title: "Outdoor living", text: "Fire pits, seating walls, fireplace surrounds and outdoor kitchens." },
];

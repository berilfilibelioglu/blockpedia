/**
 * Draws the visitor's blocky explorer as a pixel-art SVG.
 * Every "pixel" is a 1×1 rect; the SVG is then scaled up with crisp edges.
 *
 *   <AvatarSprite avatar={avatar} />            full body
 *   <AvatarSprite avatar={avatar} headOnly />   only the head (navbar)
 */

/** Makes a hex color darker (amount < 0) or lighter (amount > 0) for simple shading */
function shade(hex, amount) {
  const num = parseInt(hex.slice(1), 16);
  const clamp = (v) => Math.max(0, Math.min(255, v));
  const r = clamp((num >> 16) + amount);
  const g = clamp(((num >> 8) & 0xff) + amount);
  const b = clamp((num & 0xff) + amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, "0")}`;
}

/*
 * The head is a 8×9 grid. Row 0 is the space above the head (for spikes and the crown).
 * Letters: H = hair, S = skin, E = eye, B = blush, M = mouth, . = empty
 */
const FACE = [
  "........",
  "SSSSSSSS",
  "SSSSSSSS",
  "SSSSSSSS",
  "SSSSSSSS",
  "SSESSESS",
  "SBSSSSBS",
  "SSSMMSSS",
  "SSSSSSSS",
];

// Hair is drawn on top of the face; "H" cells replace whatever is below
const HAIR = {
  spiky: [
    "H.H.H.HH",
    "HHHHHHHH",
    "HHHHHHHH",
    "HH....HH",
    "H......H",
  ],
  short: [
    "........",
    "HHHHHHHH",
    "HHHHHHHH",
    "H......H",
  ],
  long: [
    "........",
    "HHHHHHHH",
    "HHHHHHHH",
    "HH....HH",
    "H......H",
    "H......H",
    "H......H",
    "H......H",
    "H......H",
  ],
  fringe: [
    "........",
    "HHHHHHHH",
    "HHHHHHHH",
    "HHHHH..H",
    "HHH....H",
  ],
  buzz: [
    "........",
    "HHHHHHHH",
  ],
};

/** Builds the list of colored head pixels for an avatar */
function headPixels(avatar) {
  const colors = {
    S: avatar.skin,
    E: avatar.eyes,
    B: shade(avatar.skin, -28),
    M: shade(avatar.skin, -70),
    H: avatar.hairColor,
  };

  // start with the face, then paint the hair over it
  const grid = FACE.map((row) => [...row]);
  (HAIR[avatar.hairStyle] || HAIR.short).forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === "H") grid[y][x] = "H";
    });
  });

  const pixels = [];
  grid.forEach((row, y) =>
    row.forEach((cell, x) => {
      if (cell !== ".") pixels.push({ x, y, color: colors[cell] });
    })
  );

  // accessories are painted last
  if (avatar.accessory === "glasses") {
    [[1, 5], [3, 5], [4, 5], [6, 5]].forEach(([x, y]) => pixels.push({ x, y, color: "#1e1e1e" }));
  }
  if (avatar.accessory === "headband") {
    for (let x = 0; x < 8; x++) pixels.push({ x, y: 3, color: "#e0352b" });
    pixels.push({ x: 7, y: 4, color: "#e0352b" });
  }
  if (avatar.accessory === "crown") {
    [[1, 0], [3, 0], [4, 0], [6, 0]].forEach(([x, y]) => pixels.push({ x, y, color: "#fcd34d" }));
    for (let x = 1; x < 7; x++) pixels.push({ x, y: 1, color: "#fcd34d" });
    pixels.push({ x: 3, y: 1, color: "#e0352b" }, { x: 4, y: 1, color: "#4ee6e0" });
  }

  return pixels;
}

function Pixels({ pixels, offsetX = 0, offsetY = 0 }) {
  return pixels.map((p, i) => (
    <rect key={i} x={p.x + offsetX} y={p.y + offsetY} width="1" height="1" fill={p.color} />
  ));
}

export default function AvatarSprite({ avatar, headOnly = false, className = "", title }) {
  const head = headPixels(avatar);
  const label = title || `${avatar.name}'s explorer`;

  if (headOnly) {
    return (
      <svg viewBox="0 0 8 9" className={className} shapeRendering="crispEdges" role="img" aria-label={label}>
        <Pixels pixels={head} />
      </svg>
    );
  }

  // Body layout (width 16): arm 4 | torso 8 | arm 4. Head sits on the torso.
  const sleeve = shade(avatar.shirt, -25);
  const shoes = shade(avatar.pants, -45);

  return (
    <svg viewBox="0 0 16 33" className={className} shapeRendering="crispEdges" role="img" aria-label={label}>
      <Pixels pixels={head} offsetX={4} />

      {/* torso + belt */}
      <rect x="4" y="9" width="8" height="11" fill={avatar.shirt} />
      <rect x="6" y="9" width="4" height="1" fill={avatar.skin} />
      <rect x="4" y="20" width="8" height="1" fill={shade(avatar.pants, -25)} />

      {/* arms: sleeve on top, skin below, darker on the inner edge */}
      <rect x="0" y="9" width="4" height="4" fill={sleeve} />
      <rect x="12" y="9" width="4" height="4" fill={sleeve} />
      <rect x="0" y="13" width="4" height="8" fill={avatar.skin} />
      <rect x="12" y="13" width="4" height="8" fill={avatar.skin} />
      <rect x="3" y="13" width="1" height="8" fill={shade(avatar.skin, -25)} />
      <rect x="12" y="13" width="1" height="8" fill={shade(avatar.skin, -25)} />

      {/* legs + shoes */}
      <rect x="4" y="21" width="4" height="10" fill={avatar.pants} />
      <rect x="8" y="21" width="4" height="10" fill={shade(avatar.pants, -15)} />
      <rect x="4" y="31" width="4" height="2" fill={shoes} />
      <rect x="8" y="31" width="4" height="2" fill={shoes} />

      {/* long hair falls over the shoulders */}
      {avatar.hairStyle === "long" && (
        <>
          <rect x="4" y="9" width="1" height="3" fill={avatar.hairColor} />
          <rect x="11" y="9" width="1" height="3" fill={avatar.hairColor} />
        </>
      )}
    </svg>
  );
}

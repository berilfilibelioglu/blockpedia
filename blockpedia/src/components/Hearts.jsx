/** Shows health as pixel hearts: 2 HP = 1 heart. Very strong mobs are capped at 20 hearts. */
const MAX_HEARTS = 20;

// 7×6 pixel heart shape ("X" = filled pixel)
const HEART_PIXELS = [".XX.XX.", "XXXXXXX", "XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];

function Heart({ type }) {
  // type: "full" | "half" – a half heart is red on the left and dark on the right
  return (
    <svg viewBox="0 0 7 6" className="h-5 w-5" shapeRendering="crispEdges" aria-hidden="true">
      {HEART_PIXELS.flatMap((row, y) =>
        [...row].map((pixel, x) =>
          pixel === "X" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={type === "half" && x > 3 ? "#5a1b17" : "#e0352b"} />
          ) : null
        )
      )}
      <rect x="1" y="1" width="1" height="1" fill="#ffd0cc" />
    </svg>
  );
}

export default function Hearts({ hp }) {
  if (typeof hp !== "number") return null;

  const fullHearts = Math.floor(hp / 2);
  const hasHalf = hp % 2 === 1;
  const shownFull = Math.min(fullHearts, MAX_HEARTS);
  const hidden = fullHearts - shownFull;

  return (
    <div className="flex flex-wrap items-center gap-0.5" aria-label={`${hp} health points`}>
      {Array.from({ length: shownFull }, (_, i) => <Heart key={i} type="full" />)}
      {hasHalf && shownFull < MAX_HEARTS && <Heart type="half" />}
      {hidden > 0 && <span className="ml-2 font-pixel text-lg">+{hidden} more</span>}
    </div>
  );
}

import { usePlayer } from "../context/PlayerContext";

const PARTICLE_COLORS = ["#5b8c32", "#7cbd4b", "#8b5a2b", "#fcd34d", "#4ee6e0"];

/** Little square pieces that fly out of the button (like breaking a block) */
function burstParticles(x, y) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 12; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    particle.style.background = PARTICLE_COLORS[i % PARTICLE_COLORS.length];
    particle.style.setProperty("--dx", `${(Math.random() - 0.5) * 90}px`);
    particle.style.setProperty("--dy", `${(Math.random() - 0.8) * 80}px`);
    document.body.appendChild(particle);
    setTimeout(() => particle.remove(), 650);
  }
}

/** Star button that adds/removes an entry from the visitor's inventory (favorites). */
export default function FavoriteButton({ category, entry, small = false, className = "" }) {
  const { isFavorite, toggleFavorite } = usePlayer();
  const active = isFavorite(category, entry.id);

  function handleClick(event) {
    const added = toggleFavorite(category, entry);
    if (added) {
      const box = event.currentTarget.getBoundingClientRect();
      burstParticles(box.left + box.width / 2, box.top + box.height / 2);
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={active ? `Remove ${entry.name} from inventory` : `Add ${entry.name} to inventory`}
      title={active ? "Remove from inventory" : "Add to inventory"}
      className={`mc-btn ${active ? "bg-gold! text-ink! [text-shadow:none]!" : ""} ${small ? "px-2 py-0.5 text-sm" : "px-4 py-2"} ${className}`}
    >
      {active ? "★" : "☆"}
      {!small && <span className="ml-2">{active ? "In inventory" : "Add to inventory"}</span>}
    </button>
  );
}

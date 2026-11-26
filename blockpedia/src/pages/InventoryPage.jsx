import { Link } from "react-router-dom";
import { usePlayer, MAX_FAVORITES } from "../context/PlayerContext";
import { CATEGORIES } from "../data/categories";
import PageHeader from "../components/PageHeader";
import EntryImage from "../components/EntryImage";
import { EmptyState } from "../components/StatusViews";

/** The visitor's saved favorites, shown as a 9-column inventory grid. Saved in localStorage. */
export default function InventoryPage() {
  const { favorites, toggleFavorite, clearFavorites } = usePlayer();

  // Always draw all slots; empty ones stay grey
  const slots = Array.from({ length: MAX_FAVORITES }, (_, i) => favorites[i] || null);

  function handleClear() {
    if (window.confirm("Empty your whole inventory?")) clearFavorites();
  }

  return (
    <>
      <PageHeader icon="🎒" title="Inventory" text="Your favorite mobs, blocks, items, biomes and structures. Press ☆ on any page to add it here." />

      <section className="mc-panel p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-pixel text-2xl">
            Slots used: {favorites.length} / {MAX_FAVORITES}
          </h2>
          {favorites.length > 0 && (
            <button onClick={handleClear} className="mc-btn px-3 py-1 text-sm">🗑️ Empty all</button>
          )}
        </div>

        <div className="mx-auto grid max-w-3xl grid-cols-9 gap-1 sm:gap-2">
          {slots.map((fav, i) =>
            fav ? (
              <Link
                key={`${fav.category}-${fav.id}`}
                to={`/${fav.category}/${fav.id}`}
                title={fav.name}
                className="mc-slot group relative grid aspect-square place-items-center p-1 hover:bg-white/40"
              >
                <EntryImage src={fav.image} alt={fav.name} pixelArt={CATEGORIES[fav.category]?.pixelArt} className="h-full w-full" />
                <span className="pointer-events-none absolute -top-9 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap border-2 border-[#2b0f5e] bg-[#100010] px-2 py-0.5 font-pixel text-sm text-white group-hover:block">
                  {fav.name}
                </span>
              </Link>
            ) : (
              <div key={`empty-${i}`} className="mc-slot aspect-square" aria-hidden="true" />
            )
          )}
        </div>
      </section>

      {favorites.length === 0 ? (
        <div className="mt-6">
          <EmptyState title="Your inventory is empty">
            <p>Go explore and press the ☆ button on things you like.</p>
            <Link to="/mobs" className="mc-btn mc-btn-green mt-4 inline-block px-4 py-2">Explore mobs</Link>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {favorites.map((fav) => (
            <li key={`${fav.category}-${fav.id}`} className="mc-panel flex items-center gap-3 p-2">
              <span className="text-xl" aria-hidden="true">{CATEGORIES[fav.category]?.icon}</span>
              <Link to={`/${fav.category}/${fav.id}`} className="flex-1 font-semibold hover:underline">
                {fav.name}
                <span className="ml-2 text-sm opacity-60">{CATEGORIES[fav.category]?.singular}</span>
              </Link>
              <button
                onClick={() => toggleFavorite(fav.category, fav)}
                className="mc-btn px-2 py-0.5 text-sm"
                aria-label={`Remove ${fav.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

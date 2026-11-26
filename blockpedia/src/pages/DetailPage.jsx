import { useEffect, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { getAll, getOne } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { usePlayer } from "../context/PlayerContext";
import EntryImage from "../components/EntryImage";
import EntryCard from "../components/EntryCard";
import FavoriteButton from "../components/FavoriteButton";
import Hearts from "../components/Hearts";
import StatTable from "../components/StatTable";
import RelatedLinks from "../components/RelatedLinks";
import { ErrorBox, Loader } from "../components/StatusViews";

/**
 * Detail page for one entry, reached by dynamic routing: /mobs/:id, /blocks/:id, ...
 * Shows the picture, all stats, links to related entries and a few similar entries.
 */
export default function DetailPage({ category }) {
  const { id } = useParams();
  const { markVisited } = usePlayer();

  const { data: entry, loading, error, reload } = useFetch((signal) => getOne(category.key, id, signal), [category.key, id]);
  // The full list is used for "similar" suggestions (it is cached after the first download)
  const { data: allEntries } = useFetch((signal) => getAll(category.key, signal), [category.key]);

  // Opening a page for the first time gives XP
  useEffect(() => {
    if (entry) markVisited(category.key, entry.id);
  }, [entry, category.key, markVisited]);

  // Update the browser tab title
  useEffect(() => {
    if (entry) document.title = `${entry.name} · BlockPedia`;
    return () => { document.title = "BlockPedia · Minecraft Wiki"; };
  }, [entry]);

  // Up to 4 entries that share the first filter value (same behavior, same tool, ...)
  const similar = useMemo(() => {
    if (!entry || !allEntries) return [];
    const mainFilter = category.filters[0];
    const value = mainFilter.getValue(entry);
    return allEntries.filter((e) => e.id !== entry.id && mainFilter.getValue(e) === value).slice(0, 4);
  }, [entry, allEntries, category]);

  if (loading) return <Loader text={`Loading ${category.singular.toLowerCase()}…`} />;
  if (error) {
    return (
      <div className="space-y-4 text-center">
        <ErrorBox message={error} onRetry={reload} />
        <Link to={`/${category.key}`} className="mc-btn inline-block px-4 py-2">← Back to {category.title}</Link>
      </div>
    );
  }

  return (
    <>
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 inline-block border-2 border-ink bg-ink/75 px-3 py-1 font-pixel text-lg text-white">
        <Link to="/" className="hover:text-gold">Home</Link>
        <span className="mx-2">›</span>
        <Link to={`/${category.key}`} className="hover:text-gold">{category.title}</Link>
        <span className="mx-2">›</span>
        <span className="text-gold">{entry.name}</span>
      </nav>

      <article className="mc-panel grid gap-6 p-5 md:grid-cols-[minmax(0,320px)_1fr] md:p-8">
        {/* Picture */}
        <div>
          <div className="mc-slot grid aspect-square place-items-center p-6">
            <EntryImage src={entry.image} alt={entry.name} pixelArt={category.pixelArt} className="bob h-full w-full" />
          </div>
          <p className="mt-2 text-center font-mono text-xs opacity-60">id: {entry.id}</p>
        </div>

        {/* Information */}
        <div className="min-w-0">
          <p className="font-pixel text-lg opacity-70">{category.icon} {category.singular}</p>
          <h1 className="font-pixel text-4xl font-bold sm:text-5xl">{entry.name}</h1>

          {typeof entry.health_points === "number" && (
            <div className="mt-3">
              <Hearts hp={entry.health_points} />
            </div>
          )}

          <div className="mt-4">
            <FavoriteButton category={category.key} entry={entry} />
          </div>

          <StatTable stats={category.stats(entry)} />

          {category.related(entry).map((group) => (
            <RelatedLinks key={group.title} title={group.title} category={group.category} entries={group.entries} />
          ))}

          {/* Shows the raw API answer – useful to see where the data comes from */}
          <details className="mt-6">
            <summary className="cursor-pointer font-bold">🔧 View raw API data</summary>
            <pre className="mc-slot mt-2 max-h-72 overflow-auto p-3 text-xs">{JSON.stringify(entry, null, 2)}</pre>
          </details>
        </div>
      </article>

      {similar.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-pixel text-3xl text-ink dark:text-white">
            More like {entry.name}
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {similar.map((e) => (
              <EntryCard key={e.id} category={category} entry={e} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

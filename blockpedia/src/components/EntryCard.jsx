import { Link } from "react-router-dom";
import EntryImage from "./EntryImage";
import FavoriteButton from "./FavoriteButton";

/** One card in a listing grid. Clicking it opens the detail page (/mobs/allay, ...). */
export default function EntryCard({ category, entry }) {
  return (
    <article className="mc-panel group relative flex flex-col transition hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(0,0,0,0.35)]">
      <Link to={`/${category.key}/${entry.id}`} className="flex flex-1 flex-col p-3 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold">
        <div className="mc-slot grid aspect-square place-items-center overflow-hidden p-3">
          <EntryImage
            src={entry.image}
            alt={entry.name}
            pixelArt={category.pixelArt}
            className="h-full w-full transition duration-300 group-hover:scale-110"
          />
        </div>
        <h3 className="mt-3 font-pixel text-lg leading-tight">{entry.name}</h3>
        <p className="mt-1 text-sm opacity-75">{category.cardInfo(entry)}</p>
      </Link>
      <FavoriteButton category={category.key} entry={entry} className="absolute right-4 top-4" small />
    </article>
  );
}

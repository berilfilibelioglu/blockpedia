import { Link } from "react-router-dom";
import { toId, toLabel } from "../utils/format";

/** A titled row of link chips to related entries (e.g. the structures found in a biome). */
export default function RelatedLinks({ title, category, entries }) {
  if (!entries || entries.length === 0) return null;

  return (
    <section className="mt-6">
      <h2 className="font-pixel text-2xl">{title}</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {entries.map((entry, index) => {
          const id = toId(entry);
          const label = toLabel(entry);
          const amount = typeof entry === "object" && entry.amount ? ` ×${entry.amount}` : "";
          return (
            <li key={`${id}-${index}`}>
              {id ? (
                <Link to={`/${category}/${id}`} className="mc-btn inline-block px-3 py-1 text-sm">
                  {label}{amount}
                </Link>
              ) : (
                <span className="mc-slot inline-block px-3 py-1 text-sm">{label}{amount}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

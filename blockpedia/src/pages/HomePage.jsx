import { Link } from "react-router-dom";
import { getAll } from "../services/api";
import { useFetch } from "../hooks/useFetch";
import { usePlayer, XP_PER_LEVEL } from "../context/PlayerContext";
import { CATEGORY_LIST } from "../data/categories";
import { pickOfTheDay } from "../utils/format";
import EntryImage from "../components/EntryImage";
import Hearts from "../components/Hearts";
import { Loader } from "../components/StatusViews";
import AvatarSprite from "../components/avatar/AvatarSprite";

// Colors of the decorative floating blocks in the hero
const HERO_BLOCKS = [
  { top: "bg-grass", side: "bg-dirt" },
  { top: "bg-stone", side: "bg-stone-dark" },
  { top: "bg-diamond", side: "bg-[#2a9d98]" },
  { top: "bg-gold", side: "bg-[#c9971c]" },
];

/** Loads every category at once. allSettled = one failing section does not break the others. */
async function loadOverview(signal) {
  const results = await Promise.allSettled(CATEGORY_LIST.map((c) => getAll(c.key, signal)));
  if (signal.aborted) throw new DOMException("Aborted", "AbortError");
  const overview = {};
  CATEGORY_LIST.forEach((c, i) => {
    overview[c.key] = results[i].status === "fulfilled" ? results[i].value : null;
  });
  return overview;
}

export default function HomePage() {
  const { data: overview, loading } = useFetch(loadOverview, []);
  const { level, xp, visitedCount, favorites, avatar, openCreator } = usePlayer();
  const mobOfTheDay = overview?.mobs ? pickOfTheDay(overview.mobs) : null;

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="grid items-center gap-8 py-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="inline-block border-2 border-ink bg-gold px-3 py-1 font-pixel text-ink shadow-[3px_3px_0_#1e1e1e]">
            ⛏️ The unofficial Minecraft wiki
          </p>
          <h1 className="mt-4 font-pixel text-6xl font-bold leading-none text-white pixel-shadow sm:text-7xl">
            Block<span className="text-gold">Pedia</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg font-semibold text-ink/85 dark:text-white/85">
            Minecraft is a sandbox game by Mojang Studios, first released in 2011. You explore an endless world made of
            blocks, collect resources, build anything you can imagine and survive the night against mobs. BlockPedia
            helps you learn everything about that world – with live data from a public Minecraft API.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/mobs" className="mc-btn mc-btn-green px-6 py-3 text-xl">▶ Start exploring</Link>
            <Link to="/quiz" className="mc-btn px-6 py-3 text-xl">❓ Play the quiz</Link>
          </div>
        </div>

        {/* Floating blocks (pure CSS decoration) */}
        <div className="relative mx-auto grid h-64 w-64 grid-cols-2 gap-6" aria-hidden="true">
          {HERO_BLOCKS.map((block, i) => (
            <div key={i} className="bob" style={{ animationDelay: `${i * 0.4}s` }}>
              <div className={`h-6 border-4 border-b-0 border-ink ${block.top}`} />
              <div className={`h-20 border-4 border-ink ${block.side} bg-[linear-gradient(90deg,rgba(0,0,0,.12)_25%,transparent_0_50%,rgba(0,0,0,.12)_0_75%,transparent_0)] bg-[length:16px_16px]`} />
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Sections ---------- */}
      <section className="mt-6">
        <h2 className="mb-4 font-pixel text-3xl text-ink dark:text-white">Explore the world</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_LIST.map((category) => (
            <Link
              key={category.key}
              to={`/${category.key}`}
              className="mc-panel group flex flex-col p-4 transition hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(0,0,0,0.35)]"
            >
              <span className={`grid h-14 w-14 place-items-center border-4 border-ink text-3xl ${category.color} transition group-hover:rotate-6`} aria-hidden="true">
                {category.icon}
              </span>
              <h3 className="mt-3 font-pixel text-2xl">{category.title}</h3>
              <p className="mt-1 flex-1 text-sm opacity-80">{category.intro}</p>
              <p className="mt-3 font-pixel text-lg">
                {loading ? "…" : overview?.[category.key] ? `${overview[category.key].length} entries →` : "Open →"}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* ---------- Mob of the day ---------- */}
        <section className="mc-panel p-5">
          <h2 className="font-pixel text-2xl">🌟 Mob of the day</h2>
          {loading && <Loader text="Looking around…" />}
          {!loading && !mobOfTheDay && <p className="mt-3">Could not load mobs right now.</p>}
          {mobOfTheDay && (
            <Link to={`/mobs/${mobOfTheDay.id}`} className="mt-3 flex items-center gap-4 hover:underline">
              <div className="mc-slot grid h-28 w-28 shrink-0 place-items-center p-2">
                <EntryImage src={mobOfTheDay.image} alt={mobOfTheDay.name} className="bob h-full w-full" />
              </div>
              <div>
                <p className="font-pixel text-3xl">{mobOfTheDay.name}</p>
                <p className="mb-2 opacity-75">{mobOfTheDay.behavior}</p>
                <Hearts hp={mobOfTheDay.health_points} />
              </div>
            </Link>
          )}
        </section>

        {/* ---------- Player progress ---------- */}
        <section className="mc-panel p-5">
          <div className="flex items-center gap-4">
            {avatar ? (
              <button onClick={openCreator} title="Edit your explorer" className="shrink-0">
                <AvatarSprite avatar={avatar} className="bob h-24 w-12" />
              </button>
            ) : null}
            <div>
              <h2 className="font-pixel text-2xl">{avatar ? `Hi, ${avatar.name}!` : "🎮 Your progress"}</h2>
              <p className="mt-1 text-sm opacity-75">Open new pages and win quiz rounds to earn XP.</p>
              {!avatar && (
                <button onClick={openCreator} className="mc-btn mc-btn-green mt-2 px-3 py-1 text-sm">
                  ✏️ Create your explorer
                </button>
              )}
            </div>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="mc-slot p-3">
              <dt className="text-xs font-bold uppercase">Level</dt>
              <dd className="font-pixel text-3xl text-grass dark:text-xp">{level}</dd>
            </div>
            <div className="mc-slot p-3">
              <dt className="text-xs font-bold uppercase">Pages seen</dt>
              <dd className="font-pixel text-3xl">{visitedCount}</dd>
            </div>
            <div className="mc-slot p-3">
              <dt className="text-xs font-bold uppercase">Inventory</dt>
              <dd className="font-pixel text-3xl">{favorites.length}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm">
            {XP_PER_LEVEL - (xp % XP_PER_LEVEL)} XP until level {level + 1}
          </p>
        </section>
      </div>
    </>
  );
}

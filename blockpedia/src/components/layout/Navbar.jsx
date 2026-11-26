import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { CATEGORY_LIST } from "../../data/categories";
import { usePlayer } from "../../context/PlayerContext";
import { getAll } from "../../services/api";
import XpBar from "../XpBar";
import AvatarSprite from "../avatar/AvatarSprite";

const linkClass = ({ isActive }) =>
  `block px-3 py-2 font-pixel text-lg transition hover:text-gold ${
    isActive ? "text-gold underline decoration-4 underline-offset-8" : "text-white"
  }`;

/** Top navigation bar with links, random page button, day/night switch and XP bar. */
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme, favorites, avatar, openCreator, cheer } = usePlayer();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  // "Random" button: pick a random category, then a random entry from it
  async function goToRandomPage() {
    closeMenu();
    const category = CATEGORY_LIST[Math.floor(Math.random() * CATEGORY_LIST.length)];
    try {
      const list = await getAll(category.key);
      const entry = list[Math.floor(Math.random() * list.length)];
      if (entry) navigate(`/${category.key}/${entry.id}`);
    } catch {
      navigate(`/${category.key}`);
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-stone-dark/95 shadow-lg backdrop-blur dark:bg-[#10152e]/95">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2" aria-label="Main">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <img src="/favicon.svg" alt="" className="pixelated h-9 w-9 border-2 border-ink" />
          <span className="font-pixel text-2xl font-bold text-white pixel-shadow">BlockPedia</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center lg:flex">
          {CATEGORY_LIST.map((c) => (
            <li key={c.key}>
              <NavLink to={`/${c.key}`} className={linkClass}>
                {c.title}
              </NavLink>
            </li>
          ))}
          <li>
            <NavLink to="/quiz" className={linkClass}>Quiz</NavLink>
          </li>
        </ul>

        <div className="flex items-center gap-2">
          {/* The player's explorer – hops on every XP gain, click to edit */}
          <button
            onClick={() => { closeMenu(); openCreator(); }}
            className="mc-btn flex items-center gap-2 px-2 py-1 text-sm"
            title={avatar ? `${avatar.name} – edit your explorer` : "Create your explorer"}
          >
            {avatar ? (
              <AvatarSprite key={cheer} avatar={avatar} headOnly className="hop h-6 w-6" />
            ) : (
              <span aria-hidden="true">👤</span>
            )}
            <span className="hidden max-w-24 truncate xl:inline">{avatar ? avatar.name : "Create"}</span>
            <span className="sr-only xl:hidden">{avatar ? "Edit your explorer" : "Create your explorer"}</span>
          </button>
          <button onClick={goToRandomPage} className="mc-btn hidden px-3 py-1 text-sm sm:block" title="Open a random page">
            🎲 Random
          </button>
          <NavLink to="/inventory" className="mc-btn relative px-3 py-1 text-sm" title="Your inventory" onClick={closeMenu}>
            🎒<span className="sr-only">Inventory</span>
            {favorites.length > 0 && (
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center border-2 border-ink bg-redstone px-1 text-xs">
                {favorites.length}
              </span>
            )}
          </NavLink>
          <button
            onClick={toggleTheme}
            className="mc-btn px-3 py-1 text-sm"
            aria-label={theme === "day" ? "Switch to night mode" : "Switch to day mode"}
            title="Day / Night"
          >
            {theme === "day" ? "🌙" : "☀️"}
          </button>
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="mc-btn px-3 py-1 text-sm lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? "✕" : "☰"}<span className="sr-only">Menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <ul id="mobile-menu" className="border-t-2 border-ink px-4 pb-3 lg:hidden">
          {CATEGORY_LIST.map((c) => (
            <li key={c.key}>
              <NavLink to={`/${c.key}`} className={linkClass} onClick={closeMenu}>
                {c.icon} {c.title}
              </NavLink>
            </li>
          ))}
          <li><NavLink to="/quiz" className={linkClass} onClick={closeMenu}>❓ Quiz</NavLink></li>
          <li><button onClick={goToRandomPage} className="px-3 py-2 font-pixel text-lg text-white">🎲 Random page</button></li>
        </ul>
      )}

      <XpBar />
    </header>
  );
}

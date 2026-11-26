import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

/**
 * "Player" state shared by the whole app:
 *   - theme: day / night
 *   - favorites: the visitor's inventory (saved in localStorage)
 *   - XP: you earn experience by opening new pages and answering the quiz
 *   - toasts: small pop-up messages
 *   - avatar: the explorer the visitor designed on the welcome screen
 */
const PlayerContext = createContext(null);

export const XP_PER_LEVEL = 50;
export const XP_FOR_NEW_PAGE = 10;
export const MAX_FAVORITES = 27; // three rows of nine slots

export function PlayerProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("bp.theme", "day");
  const [favorites, setFavorites] = useLocalStorage("bp.favorites", []);
  const [xp, setXp] = useLocalStorage("bp.xp", 0);
  const [visited, setVisited] = useLocalStorage("bp.visited", []);
  const [toasts, setToasts] = useState([]);
  const [avatar, setAvatar] = useLocalStorage("bp.avatar", null);
  const [introSeen, setIntroSeen] = useLocalStorage("bp.introSeen", false);
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [cheer, setCheer] = useState(0); // goes up on every XP gain → the avatar hops

  // Apply the theme to the <html> element so Tailwind's dark: classes work
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "night");
  }, [theme]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "day" ? "night" : "day")), [setTheme]);

  // ---- Toasts ----
  const showToast = useCallback((message, icon = "✨") => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list.slice(-2), { id, message, icon }]);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3000);
  }, []);

  // ---- XP & levels ----
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;

  // Refs hold the latest values right away, so two quick calls never count twice
  const xpRef = useRef(xp);
  const visitedRef = useRef(new Set(visited));

  const addXp = useCallback(
    (amount) => {
      const oldXp = xpRef.current;
      const newXp = oldXp + amount;
      xpRef.current = newXp;
      setXp(newXp);
      setCheer((n) => n + 1);

      const oldLevel = Math.floor(oldXp / XP_PER_LEVEL) + 1;
      const newLevel = Math.floor(newXp / XP_PER_LEVEL) + 1;
      if (newLevel > oldLevel) showToast(`Level up! You are now level ${newLevel}`, "⭐");
    },
    [setXp, showToast]
  );

  // Called by the detail page: the first visit of a page gives XP
  const markVisited = useCallback(
    (category, id) => {
      const key = `${category}/${id}`;
      if (visitedRef.current.has(key)) return;
      visitedRef.current.add(key);
      setVisited([...visitedRef.current]);
      addXp(XP_FOR_NEW_PAGE);
    },
    [setVisited, addXp]
  );

  // ---- Favorites (inventory) ----
  const isFavorite = useCallback(
    (category, id) => favorites.some((f) => f.category === category && f.id === id),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (category, entry) => {
      if (isFavorite(category, entry.id)) {
        setFavorites((list) => list.filter((f) => !(f.category === category && f.id === entry.id)));
        showToast(`${entry.name} removed from inventory`, "🗑️");
        return false;
      }
      if (favorites.length >= MAX_FAVORITES) {
        showToast("Inventory is full!", "🎒");
        return false;
      }
      const saved = { category, id: entry.id, name: entry.name, image: entry.image };
      setFavorites((list) => [...list, saved]);
      showToast(`${entry.name} added to inventory`, "🎒");
      return true;
    },
    [favorites.length, isFavorite, setFavorites, showToast]
  );

  const clearFavorites = useCallback(() => setFavorites([]), [setFavorites]);

  // ---- Avatar / welcome screen ----
  const openCreator = useCallback(() => setCreatorOpen(true), []);

  // Closes the welcome screen. With a new avatar it is saved, without one it was skipped.
  const closeCreator = useCallback(
    (newAvatar) => {
      setCreatorOpen(false);
      setIntroSeen(true);
      if (newAvatar) {
        setAvatar(newAvatar);
        showToast(`Welcome, ${newAvatar.name}!`, "👋");
      }
    },
    [setAvatar, setIntroSeen, showToast]
  );

  const value = useMemo(
    () => ({
      theme, toggleTheme,
      favorites, isFavorite, toggleFavorite, clearFavorites,
      xp, level, addXp, markVisited, visitedCount: visited.length,
      toasts, showToast,
      avatar, introSeen, creatorOpen, openCreator, closeCreator, cheer,
    }),
    [theme, toggleTheme, favorites, isFavorite, toggleFavorite, clearFavorites, xp, level, addXp, markVisited, visited.length, toasts, showToast,
     avatar, introSeen, creatorOpen, openCreator, closeCreator, cheer]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

/** Hook to read the player state from any component */
export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return context;
}

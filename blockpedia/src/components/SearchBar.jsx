import { useEffect, useRef } from "react";

/**
 * Text search input. Press "/" anywhere on the page to jump into it.
 * The parent owns the value (controlled component).
 */
export default function SearchBar({ value, onChange, placeholder }) {
  const inputRef = useRef(null);

  useEffect(() => {
    function handleKey(event) {
      const typing = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="relative flex-1">
      <label htmlFor="search" className="sr-only">Search</label>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">🔍</span>
      <input
        ref={inputRef}
        id="search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        className="mc-slot w-full py-2 pl-10 pr-10 text-lg text-ink outline-none placeholder:text-ink/50 focus:ring-4 focus:ring-gold dark:text-white dark:placeholder:text-white/40"
      />
      {!value && <kbd className="absolute right-3 top-1/2 hidden -translate-y-1/2 border border-ink/40 px-1.5 text-xs opacity-60 sm:block">/</kbd>}
    </div>
  );
}

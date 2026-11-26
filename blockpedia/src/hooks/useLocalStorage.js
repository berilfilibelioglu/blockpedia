import { useEffect, useState } from "react";

/**
 * Like useState, but the value is also saved in localStorage
 * so it survives a page refresh. Falls back to memory if storage is blocked.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage not available – value still lives in memory */
    }
  }, [key, value]);

  return [value, setValue];
}

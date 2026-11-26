/**
 * API service – the ONLY file that talks to the network.
 *
 * Data source: Minecraft API (https://minecraft-api-dusky.vercel.app)
 *   GET /api/{category}        → list of all entries (mobs, blocks, items, biomes, structures)
 *   GET /api/{category}/{id}   → one entry
 *
 * In the browser we call "/mcapi/..." on our own site; Vite (dev) and Vercel (production)
 * forward it to the real API. This avoids CORS issues.
 */

export const API_ORIGIN = "https://minecraft-api-dusky.vercel.app";
const API_BASE = import.meta.env.VITE_API_BASE || "/mcapi";

// Simple in-memory cache so going back to a page does not download everything again.
const cache = new Map();

async function request(path, signal) {
  if (cache.has(path)) return cache.get(path);

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Could not reach the server. Check your internet connection.");
  }

  if (response.status === 404) throw new Error("This page does not exist in our world (404).");
  if (!response.ok) throw new Error(`The server answered with an error (${response.status}).`);

  const data = await response.json();
  cache.set(path, data); // only successful answers are cached
  return data;
}

/** Get every entry of a category, e.g. getAll("mobs") */
export async function getAll(category, signal) {
  const data = await request(`/${category}`, signal);
  return Array.isArray(data) ? data : [];
}

/** Get one entry, e.g. getOne("mobs", "allay") */
export async function getOne(category, id, signal) {
  // If the full list is already cached, take the entry from there (no extra request).
  const cachedList = cache.get(`/${category}`);
  const fromList = Array.isArray(cachedList) && cachedList.find((entry) => entry.id === id);
  if (fromList) return fromList;

  const data = await request(`/${category}/${encodeURIComponent(id)}`, signal);
  const entry = Array.isArray(data) ? data[0] : data;
  if (!entry || typeof entry !== "object") throw new Error("This page does not exist in our world (404).");
  return entry;
}

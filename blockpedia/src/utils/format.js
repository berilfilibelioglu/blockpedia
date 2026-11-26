/** Small helper functions used across the app. */

/** "soul_sand_valley" → "Soul Sand Valley" */
export function prettyId(id = "") {
  return String(id)
    .split(/[_/]/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

/** true/false → "Yes"/"No", arrays → "a, b", empty → "—" */
export function formatValue(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return value.length ? value.map(formatValue).join(", ") : "—";
  if (typeof value === "object") return toLabel(value);
  return String(value);
}

/** Turns a string or an object like { name } / { id } / { item } into a readable label */
export function toLabel(entry) {
  if (entry === null || entry === undefined) return "—";
  if (typeof entry !== "object") return prettyId(entry);
  return entry.name || prettyId(entry.id || entry.item || entry.type || "") || "—";
}

/** Gets an id from a string or an object (used to build links) */
export function toId(entry) {
  if (entry === null || entry === undefined) return null;
  if (typeof entry !== "object") return String(entry);
  return entry.id || entry.item || null;
}

const NETHER_BIOMES = ["nether_wastes", "soul_sand_valley", "crimson_forest", "warped_forest", "basalt_deltas"];

/** Which dimension a biome id belongs to */
export function dimensionOfBiome(biomeId = "") {
  if (NETHER_BIOMES.includes(biomeId)) return "Nether";
  if (biomeId === "the_end" || biomeId.startsWith("end_") || biomeId === "small_end_islands") return "The End";
  return "Overworld";
}

/** Which dimension a structure appears in, based on its biome list */
export function dimensionOfStructure(biomes = []) {
  if (!biomes.length) return "Unknown";
  const dimensions = new Set(biomes.map((b) => dimensionOfBiome(toId(b))));
  return dimensions.size > 1 ? "Multiple" : [...dimensions][0];
}

/** Biome temperature → climate group */
export function climateOf(temperature) {
  if (typeof temperature !== "number") return "Unknown";
  if (temperature < 0.2) return "Snowy";
  if (temperature < 0.5) return "Cold";
  if (temperature < 1) return "Temperate";
  return "Warm";
}

/** Same pseudo-random pick for everyone on the same day ("Mob of the day") */
export function pickOfTheDay(list) {
  if (!list.length) return null;
  const today = new Date().toISOString().slice(0, 10);
  let hash = 0;
  for (const char of today) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return list[hash % list.length];
}

/** Returns a new array with the items in random order (Fisher–Yates) */
export function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

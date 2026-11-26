/**
 * One config object per wiki section.
 * The generic ListPage and DetailPage read these configs, so we do not need
 * five almost-identical page components.
 *
 * Each category describes:
 *   - how to show a short summary on a card (cardInfo)
 *   - which filters and sort options the list page offers
 *   - which stats and related links the detail page shows
 */
import { climateOf, dimensionOfBiome, dimensionOfStructure, formatValue } from "../utils/format";

export const CATEGORIES = {
  mobs: {
    key: "mobs",
    title: "Mobs",
    singular: "Mob",
    icon: "🐾",
    color: "bg-redstone",
    pixelArt: false,
    intro: "Every creature of the world – friendly animals, neutral guards and hostile monsters.",
    cardInfo: (mob) => `${mob.behavior || "Unknown"} · ${mob.health_points ?? "?"} HP`,
    filters: [
      { key: "behavior", label: "Behavior", getValue: (mob) => mob.behavior || "Unknown" },
      { key: "type", label: "Type", getValue: (mob) => (Array.isArray(mob.type) ? mob.type[0] : mob.type) || "Unknown" },
    ],
    sorts: [
      { key: "name", label: "Name (A–Z)", compare: (a, b) => a.name.localeCompare(b.name) },
      { key: "hp-high", label: "Health (high → low)", compare: (a, b) => (b.health_points ?? 0) - (a.health_points ?? 0) },
      { key: "hp-low", label: "Health (low → high)", compare: (a, b) => (a.health_points ?? 0) - (b.health_points ?? 0) },
      { key: "speed", label: "Speed (fast → slow)", compare: (a, b) => (b.speed ?? 0) - (a.speed ?? 0) },
    ],
    stats: (mob) => [
      { label: "Behavior", value: mob.behavior },
      { label: "Type", value: formatValue(mob.type) },
      { label: "Health", value: mob.health_points !== undefined ? `${mob.health_points} HP` : undefined },
      { label: "Speed", value: mob.speed },
      {
        label: "Hitbox",
        value: Array.isArray(mob.hitbox)
          ? mob.hitbox.map((h) => `${h.state ? h.state + ": " : ""}${h.width} × ${h.height}`).join(" | ")
          : undefined,
      },
    ],
    related: (mob) => [{ title: "Drops", category: "items", entries: mob.drop || [] }],
  },

  blocks: {
    key: "blocks",
    title: "Blocks",
    singular: "Block",
    icon: "🧱",
    color: "bg-dirt",
    pixelArt: true,
    intro: "The building pieces of the world. See which tool breaks them and how strong they are.",
    cardInfo: (block) => `${block.tool || "Any tool"} · Hardness ${block.hardness ?? "?"}`,
    filters: [
      { key: "tool", label: "Best tool", getValue: (block) => block.tool || "None" },
      { key: "tier", label: "Rarity", getValue: (block) => block.tier || "Unknown" },
      { key: "flammable", label: "Flammable", getValue: (block) => (block.flammable ? "Yes" : "No") },
    ],
    sorts: [
      { key: "name", label: "Name (A–Z)", compare: (a, b) => a.name.localeCompare(b.name) },
      { key: "hard", label: "Hardest first", compare: (a, b) => (b.hardness ?? 0) - (a.hardness ?? 0) },
      { key: "blast", label: "Blast resistance", compare: (a, b) => (b.blastResistance ?? 0) - (a.blastResistance ?? 0) },
      { key: "light", label: "Brightest first", compare: (a, b) => (b.luminous ?? 0) - (a.luminous ?? 0) },
    ],
    stats: (block) => [
      { label: "Rarity", value: block.tier },
      { label: "Best tool", value: block.tool },
      { label: "Hardness", value: block.hardness },
      { label: "Blast resistance", value: block.blastResistance },
      { label: "Light level", value: block.luminous },
      { label: "Stack size", value: block.stackable },
      { label: "Renewable", value: formatValue(block.renewable) },
      { label: "Transparent", value: formatValue(block.transparent) },
      { label: "Flammable", value: formatValue(block.flammable) },
      { label: "Waterloggable", value: formatValue(block.waterloggeable) },
    ],
    related: () => [],
  },

  items: {
    key: "items",
    title: "Items",
    singular: "Item",
    icon: "🗡️",
    color: "bg-diamond",
    pixelArt: true,
    intro: "Tools, food, weapons and treasures you can carry in your inventory.",
    cardInfo: (item) => `${item.tier || "Common"} · Stack ${item.stackable ?? "?"}`,
    filters: [
      { key: "tier", label: "Rarity", getValue: (item) => item.tier || "Unknown" },
      { key: "stackable", label: "Stack size", getValue: (item) => String(item.stackable ?? "?") },
      { key: "renewable", label: "Renewable", getValue: (item) => (item.renewable ? "Yes" : "No") },
    ],
    sorts: [
      { key: "name", label: "Name (A–Z)", compare: (a, b) => a.name.localeCompare(b.name) },
      { key: "name-desc", label: "Name (Z–A)", compare: (a, b) => b.name.localeCompare(a.name) },
      { key: "stack", label: "Stack size", compare: (a, b) => (b.stackable ?? 0) - (a.stackable ?? 0) },
    ],
    stats: (item) => [
      { label: "Rarity", value: item.tier },
      { label: "Stack size", value: item.stackable },
      { label: "Renewable", value: formatValue(item.renewable) },
    ],
    related: () => [],
  },

  biomes: {
    key: "biomes",
    title: "Biomes",
    singular: "Biome",
    icon: "🌲",
    color: "bg-grass",
    pixelArt: false,
    intro: "Deserts, jungles, snowy plains and more – every region with its own weather and structures.",
    cardInfo: (biome) => `${dimensionOfBiome(biome.id)} · ${climateOf(biome.temperature)}`,
    filters: [
      { key: "dimension", label: "Dimension", getValue: (biome) => dimensionOfBiome(biome.id) },
      { key: "climate", label: "Climate", getValue: (biome) => climateOf(biome.temperature) },
      { key: "rain", label: "Rain / snow", getValue: (biome) => (biome.precipitation ? "Yes" : "No") },
    ],
    sorts: [
      { key: "name", label: "Name (A–Z)", compare: (a, b) => a.name.localeCompare(b.name) },
      { key: "hot", label: "Hottest first", compare: (a, b) => (b.temperature ?? 0) - (a.temperature ?? 0) },
      { key: "cold", label: "Coldest first", compare: (a, b) => (a.temperature ?? 0) - (b.temperature ?? 0) },
    ],
    stats: (biome) => [
      { label: "Dimension", value: dimensionOfBiome(biome.id) },
      { label: "Climate", value: climateOf(biome.temperature) },
      { label: "Temperature", value: biome.temperature },
      { label: "Downfall", value: biome.downfall },
      { label: "Rain / snow", value: formatValue(biome.precipitation) },
    ],
    related: (biome) => [
      { title: "Structures found here", category: "structures", entries: biome.structures || [] },
      { title: "Blocks", category: "blocks", entries: biome.blocks || [] },
    ],
  },

  structures: {
    key: "structures",
    title: "Structures",
    singular: "Structure",
    icon: "🏰",
    color: "bg-gold",
    pixelArt: false,
    intro: "Villages, temples, fortresses and ancient ruins hidden around the world.",
    cardInfo: (structure) => `${dimensionOfStructure(structure.biomes)} · ${structure.biomes?.length ?? 0} biomes`,
    filters: [{ key: "dimension", label: "Dimension", getValue: (s) => dimensionOfStructure(s.biomes) }],
    sorts: [
      { key: "name", label: "Name (A–Z)", compare: (a, b) => a.name.localeCompare(b.name) },
      { key: "spread", label: "Most biomes", compare: (a, b) => (b.biomes?.length ?? 0) - (a.biomes?.length ?? 0) },
    ],
    stats: (structure) => [
      { label: "Dimension", value: dimensionOfStructure(structure.biomes) },
      { label: "Found in", value: `${structure.biomes?.length ?? 0} biomes` },
    ],
    related: (structure) => [
      { title: "Biomes", category: "biomes", entries: structure.biomes || [] },
      { title: "Loot", category: "items", entries: structure.lootBox || [] },
    ],
  },
};

/** The categories as an array, in menu order */
export const CATEGORY_LIST = Object.values(CATEGORIES);

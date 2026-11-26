# BlockPedia – an unofficial Minecraft wiki

SE 3355 Web Programming – Midterm Project.
A Minecraft wiki built with **React**, **React Router** and **Tailwind CSS**, using live data from the public
[Minecraft API](https://minecraft-api-dusky.vercel.app).

## Features

- **Home page** with an introduction, section tiles with live counts, "Mob of the day" and player progress
- **5 listing pages**: Mobs, Blocks, Items, Biomes, Structures
  - live text search, filters built from the API data, sorting
  - search & filters are saved in the URL (shareable links)
  - "Load more" pagination (24 at a time)
- **Detail pages** with dynamic routing (`/mobs/:id`, `/biomes/:id`, …): all stats, health hearts,
  links to related entries (biome ↔ structures, mob drops), "More like this", raw API data viewer
- **Loading** and **error** states (with "Try again") on every page
- **Welcome screen**: "Create your explorer" character maker (hair, skin, eyes, clothes, accessory, name) with a Skip button; open it again with `/?intro=1`
- **Extras**: Day / Night mode, XP & levels for exploring, Inventory (favorites in localStorage),
  "Who's that mob?" quiz, random page button, `/` keyboard shortcut for search, responsive mobile menu, 404 page

## Project structure

```
src/
  services/api.js        all network requests (fetch + cache + error messages)
  hooks/                 useFetch, useLocalStorage, useDebounce
  context/PlayerContext  theme, XP, favorites, toasts
  data/categories.js     one config per section (filters, sorts, stats, related links)
  data/avatarOptions.js  colors and styles for the character maker
  components/avatar/     AvatarSprite (pixel-art SVG) and WelcomeScreen
  components/            EntryCard, SearchBar, SelectBox, Hearts, StatTable, ...
  components/layout/     Layout, Navbar, Footer, SkyBackground
  pages/                 HomePage, ListPage, DetailPage, InventoryPage, QuizPage, NotFoundPage
```

## Run locally

```bash
npm install
npm run dev
```

Requests go to `/mcapi/...`; Vite (in development) and Vercel (in production, see `vercel.json`)
forward them to `https://minecraft-api-dusky.vercel.app/api/...`.

## Deploy

Push to GitHub → import the repo on [vercel.com](https://vercel.com) → Deploy (Vite is detected automatically).

Unofficial fan project. Not affiliated with Mojang or Microsoft.

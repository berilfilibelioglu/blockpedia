import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The real public API we read all wiki data from.
// API_TARGET can be overridden (e.g. for offline testing with a local mock server).
const API_TARGET = process.env.API_TARGET || "https://minecraft-api-dusky.vercel.app";

// "/mcapi/*" on our site is forwarded to "<API_TARGET>/api/*".
// Going through our own origin avoids any CORS problems in the browser.
// On Vercel the same forwarding is done by the rewrite in vercel.json.
const apiProxy = {
  "/mcapi": {
    target: API_TARGET,
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/mcapi/, "/api"),
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
});

import { defineConfig } from "astro/config";

// Relay Vanguard standalone site.
// Root deployment: `/` is the team page itself.
export default defineConfig({
  site: "https://relay-vanguard.pages.dev",
  base: "/",
  output: "static"
});

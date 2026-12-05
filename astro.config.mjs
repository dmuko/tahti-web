import { defineConfig } from "astro/config";

// tahti.today: Tahti's website, a static site on GitHub Pages (KLU-287).
export default defineConfig({
  site: "https://tahti.today",
  trailingSlash: "ignore",
  build: { format: "directory" },
});

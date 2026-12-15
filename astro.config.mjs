import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

// A static site: `pnpm build` writes plain files to dist/.
export default defineConfig({
  site: "https://shards.design",
  output: "static",
  // React only for the WebGL backgrounds from React Bits (src/components/bits/).
  // The sitemap lists every page for search engines (dist/sitemap-index.xml, linked from robots.txt).
  integrations: [react(), sitemap()],
  build: { inlineStylesheets: "auto" },
  devToolbar: { enabled: false },
});

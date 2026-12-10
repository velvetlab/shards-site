import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// A static site: `pnpm build` writes plain files to dist/.
export default defineConfig({
  site: "https://shards.design",
  output: "static",
  // React only for the WebGL backgrounds from React Bits (src/components/bits/).
  integrations: [react()],
  build: { inlineStylesheets: "auto" },
  devToolbar: { enabled: false },
});

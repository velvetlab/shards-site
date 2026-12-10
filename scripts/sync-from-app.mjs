// Copies the app's design system into the site, so both look the same and the
// app stays the only source: tokens, base styles, the UI and sign-in styles,
// the wire geometry of the sign-in card, the fonts and the mark.
// Run after changing any of them in ../shards: `pnpm sync`. The copies are
// committed, so the site also builds where the app is not checked out.
import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const app = path.resolve(site, process.env.SHARDS_APP_DIR ?? "../shards");

const FILES = [
  ["styles/tokens/app.tokens.css", "src/shared/app.tokens.css"],
  ["styles/base.css", "src/shared/base.css"],
  ["components/ui/ui.css", "src/shared/ui.css"],
  ["components/auth/auth.css", "src/shared/auth.css"],
  ["lib/geometry/orthogonal-path.ts", "src/shared/orthogonal-path.ts"],
  ["app/icon.svg", "public/favicon.svg"],
  ["public/fonts/Geist-Variable.woff2", "public/fonts/Geist-Variable.woff2"],
  ["public/fonts/GeistMono-Variable.woff2", "public/fonts/GeistMono-Variable.woff2"],
  ["public/fonts/Geist-OFL.txt", "public/fonts/Geist-OFL.txt"],
];

for (const [from, to] of FILES) {
  await mkdir(path.dirname(path.join(site, to)), { recursive: true });
  await copyFile(path.join(app, from), path.join(site, to));
  console.log(`${from} → ${to}`);
}

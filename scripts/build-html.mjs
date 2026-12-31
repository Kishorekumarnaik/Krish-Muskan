// Builds the whole website into ONE self-contained file:  public/for-muskan.html
// Run from the project root:  node scripts/build-html.mjs
//
// The file contains the pages (src/main.tsx and everything it imports), the styles (src/site.css),
// the fonts, the background images, the song, both letters and - if present - the photograph.
// It needs no server and loads nothing from the network.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import postcss from "postcss";
import tailwindcss from "@tailwindcss/postcss";
import { MAIN_LETTER, PRIVATE_LETTER, REVEAL_MESSAGES } from "../content/letters.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const at = (...parts) => path.join(root, ...parts);
const base64 = (file) => fs.readFileSync(file).toString("base64");
const size = (n) => (n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(2)} MB`);

/** Same scrambling as src/lib/vault.ts: mixes bytes with a fixed pattern (doing it twice restores them). */
function mask(bytes) {
  let a = 0x4b4d2027;
  const out = Buffer.alloc(bytes.length);
  for (let i = 0; i < bytes.length; i++) {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    out[i] = bytes[i] ^ ((t ^ (t >>> 14)) & 255);
  }
  return out;
}

/* ------------------------------ fonts ------------------------------ */

const FONTS = [
  ["Cormorant Garamond", "300", "normal", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-300-normal.woff2"],
  ["Cormorant Garamond", "400", "normal", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2"],
  ["Cormorant Garamond", "500", "normal", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2"],
  ["Cormorant Garamond", "600", "normal", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2"],
  ["Cormorant Garamond", "400", "italic", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff2"],
  ["Cormorant Garamond", "500", "italic", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2"],
  ["Great Vibes", "400", "normal", "@fontsource/great-vibes/files/great-vibes-latin-400-normal.woff2"],
  ["Jost Variable", "100 900", "normal", "@fontsource-variable/jost/files/jost-latin-wght-normal.woff2"],
];
const fontCss = FONTS.map(
  ([family, weight, style, file]) =>
    `@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${base64(at("node_modules", file))}) format("woff2")}`,
).join("");

/* ------------------------------ styles ------------------------------ */

const cssFile = at("src", "site.css");
const compiled = await postcss([tailwindcss({ optimize: { minify: true } })]).process(fs.readFileSync(cssFile, "utf8"), { from: cssFile });
const css = fontCss + compiled.css;
for (const needed of [".text-center", ".sr-only", ".gate", ".hero-year", "@property --angle"]) {
  if (!css.includes(needed)) throw new Error(`The compiled styles are missing ${needed}`);
}
if (/<\/style/i.test(css)) throw new Error("The styles contain a closing style tag");

/* ------------------------------ pages ------------------------------ */

const bundle = await build({
  absWorkingDir: root,
  entryPoints: [at("src", "main.tsx")],
  tsconfig: at("tsconfig.json"),
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  legalComments: "none",
  write: false,
  logLevel: "warning",
});
const js = bundle.outputFiles[0].text;
if (/<\/script/i.test(js) || js.includes("<!--")) throw new Error("The script contains text that would break an HTML file");

/* ------------------------------ sealed content ------------------------------ */

const vault = mask(Buffer.from(JSON.stringify({ main: MAIN_LETTER, private: PRIVATE_LETTER, reveal: REVEAL_MESSAGES }), "utf8")).toString("base64");

const PHOTO_TYPES = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };
const photoFile = Object.keys(PHOTO_TYPES).map((ext) => at("content", `our-photo.${ext}`)).find((file) => fs.existsSync(file));
const photoMime = photoFile ? PHOTO_TYPES[path.extname(photoFile).slice(1)] : "";
const photo = photoFile ? mask(fs.readFileSync(photoFile)).toString("base64") : "";

/* ------------------------------ the one file ------------------------------ */

const block = (id, mime, data) => `<script type="text/plain" id="${id}" data-mime="${mime}" data-km>${data}</script>\n`;

// Every element carries data-km so the photo tool can tell the file's own parts from anything a browser adds.
const html = [
  "<!DOCTYPE html>\n",
  '<html lang="en"><head>',
  '<meta charset="utf-8" data-km>',
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" data-km>',
  "<title data-km>For My Muskan &#10084;&#65039; | New Year 2027</title>",
  '<meta name="description" content="Something special for someone special, made with all my love, just for you." data-km>',
  '<meta name="robots" content="noindex, nofollow" data-km>',
  '<meta name="theme-color" content="#060405" data-km>',
  '<meta name="color-scheme" content="dark" data-km>',
  '<meta name="format-detection" content="telephone=no" data-km>',
  `<link rel="icon" href="data:image/svg+xml;base64,${base64(at("assets", "icon.svg"))}" data-km>`,
  `<style data-km>${css}</style>`,
  "</head><body>\n",
  '<div id="km-root" data-km></div>\n',
  '<noscript data-km><p style="margin:0;padding:3rem 1.5rem;text-align:center;font:18px/1.6 Georgia,serif;color:#ecd9ad">This surprise needs a web browser to open. Please open this file in Chrome or Safari.</p></noscript>\n',
  block("km-song", "audio/mpeg", base64(at("assets", "our-song.mp3"))),
  block("km-img-hero", "image/jpeg", base64(at("assets", "hero-bg.jpg"))),
  block("km-img-home", "image/jpeg", base64(at("assets", "home-bg.jpg"))),
  block("km-img-closing", "image/jpeg", base64(at("assets", "closing-bg.jpg"))),
  block("km-vault", "application/octet-stream", vault),
  block("km-photo", photoMime, photo),
  `<script data-km>${js}</script>\n`,
  "</body></html>\n",
].join("");

// The letters must not be readable in the finished file.
for (const text of [...MAIN_LETTER.paragraphs, ...PRIVATE_LETTER.paragraphs, REVEAL_MESSAGES.line, REVEAL_MESSAGES.final]) {
  if (html.includes(text.slice(0, 40))) throw new Error("A sealed text is readable in the output");
}

fs.mkdirSync(at("public"), { recursive: true });
fs.writeFileSync(at("public", "for-muskan.html"), html);

console.log(`public/for-muskan.html  ${size(Buffer.byteLength(html))}`);
console.log(`  pages ${size(js.length)} · styles+fonts ${size(css.length)} · song ${size(fs.statSync(at("assets", "our-song.mp3")).size)} · letters sealed`);
console.log(photoFile ? `  photograph: ${path.basename(photoFile)} (${size(fs.statSync(photoFile).size)}) sealed inside` : "  photograph: none yet (add it with #setup, or place content/our-photo.jpg and build again)");

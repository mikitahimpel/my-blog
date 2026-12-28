// @ts-check
// Renders a 1200×630 share image for every article after the build, in Node.
// The article's title, date and tags are read back from the built page's meta tags, so the
// image always matches what the page says. Output: dist/client/og/<slug>.png
import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";

const WIDTH = 1200;
const HEIGHT = 630;
const GRID = 80;
const MARK_CELL = 24;
const MARK = ["X...X", "XX.XX", "X.X.X", "X...X", "X...X"];
const COLORS = {
  bg: "#0c0c0d",
  line: "#1a1a1c",
  text: "#f2f2f3",
  muted: "#86868c",
  soft: "#b9b9bd",
};
// Titles longer than this get a smaller size so they fit in three lines.
const LONG_TITLE = 48;

const fontsDir = fileURLToPath(new URL("../scripts/brand/fonts/", import.meta.url));

/** @param {string} html @param {string} property */
function metaValues(html, property) {
  const pattern = new RegExp(`<meta property="${property}" content="([^"]*)"`, "g");
  return [...html.matchAll(pattern)].map((match) => decodeEntities(match[1]));
}

/** @param {string} text */
function decodeEntities(text) {
  return text
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

/** @param {string} iso */
function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** A tiny element helper so the layout reads like markup. */
function el(type, style, children = []) {
  return { type, props: { style, children } };
}

/** @param {number} left @param {number} top @param {number} width @param {number} height */
function hairline(left, top, width, height) {
  return el("div", { position: "absolute", left, top, width, height, background: COLORS.line });
}

// The same 80 px grid as og-image.png, shifted up 10 px so the mark sits on its lines.
function gridLines() {
  const lines = [];
  for (let x = GRID; x < WIDTH; x += GRID) {
    lines.push(hairline(x, 0, 1, HEIGHT));
  }
  for (let y = GRID - 10; y < HEIGHT; y += GRID) {
    lines.push(hairline(0, y, WIDTH, 1));
  }
  return lines;
}

function mark() {
  const cells = [];
  MARK.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch !== "X") return;
      const style = {
        position: "absolute",
        left: GRID + c * MARK_CELL,
        top: GRID - 10 + r * MARK_CELL,
        width: MARK_CELL,
        height: MARK_CELL,
        background: COLORS.text,
      };
      cells.push(el("div", style));
    });
  });
  return cells;
}

/** @param {{ title: string, date: string, tags: string[] }} post */
function layout(post) {
  const titleSize = post.title.length > LONG_TITLE ? 54 : 66;
  const meta = [formatDate(post.date), ...post.tags].join("  ·  ");
  const text = el(
    "div",
    {
      position: "absolute",
      left: GRID,
      right: GRID,
      bottom: 70,
      display: "flex",
      flexDirection: "column",
      gap: 22,
    },
    [
      el(
        "div",
        { fontSize: titleSize, fontWeight: 600, lineHeight: 1.15, color: COLORS.text },
        post.title,
      ),
      el("div", { fontSize: 26, color: COLORS.soft }, meta),
    ],
  );
  const host = el(
    "div",
    { position: "absolute", right: GRID, top: GRID - 4, fontSize: 24, color: COLORS.muted },
    "mikitahimpel.com",
  );
  const canvas = {
    position: "relative",
    display: "flex",
    width: WIDTH,
    height: HEIGHT,
    background: COLORS.bg,
    fontFamily: "Plex Mono",
  };
  return el("div", canvas, [...gridLines(), ...mark(), host, text]);
}

async function loadFonts() {
  const [regular, bold] = await Promise.all([
    readFile(join(fontsDir, "ibm-plex-mono-400.woff")),
    readFile(join(fontsDir, "ibm-plex-mono-600.woff")),
  ]);
  return [
    { name: "Plex Mono", data: regular, weight: 400, style: "normal" },
    { name: "Plex Mono", data: bold, weight: 600, style: "normal" },
  ];
}

/** @param {string} html */
function readPost(html) {
  const [pageTitle] = metaValues(html, "og:title");
  const [date] = metaValues(html, "article:published_time");
  if (!pageTitle || !date) return null;
  // og:title is "<post title> | <site name>"; the image shows the post title only.
  const title = pageTitle.replace(/ \| [^|]+$/, "");
  return { title, date, tags: metaValues(html, "article:tag") };
}

/**
 * With a server adapter the static files land in dist/client, otherwise in dist itself.
 * @param {string} dir
 */
async function staticRoot(dir) {
  const client = join(dir, "client");
  const hasClient = await readdir(client).then(() => true, () => false);
  return hasClient ? client : dir;
}

/** @returns {import("astro").AstroIntegration} */
export default function postOg() {
  return {
    name: "post-og",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = await staticRoot(fileURLToPath(dir));
        const writingDir = join(root, "writing");
        const outDir = join(root, "og");
        await mkdir(outDir, { recursive: true });
        const fonts = await loadFonts();
        const entries = await readdir(writingDir, { withFileTypes: true });

        for (const entry of entries.filter((item) => item.isDirectory())) {
          const html = await readFile(join(writingDir, entry.name, "index.html"), "utf8");
          const post = readPost(html);
          if (!post) continue;
          const tree = /** @type {any} */ (layout(post));
          const svg = await satori(tree, { width: WIDTH, height: HEIGHT, fonts });
          const png = new Resvg(svg).render().asPng();
          await writeFile(join(outDir, `${entry.name}.png`), png);
          logger.info(`og/${entry.name}.png`);
        }
      },
    },
  };
}

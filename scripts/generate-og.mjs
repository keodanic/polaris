/**
 * Gera a capa do link (WhatsApp / redes) em src/app/opengraph-image.jpg.
 *
 * - Roda automaticamente antes de `npm run build` (script "prebuild") ou com `npm run og`.
 * - Lê textos, cores e foto de src/data/client.ts (seo.og), então ao clonar o modelo
 *   basta editar o client.ts e rodar de novo.
 * - Sai em JPEG (~100 KB): o WhatsApp costuma ignorar og:image pesados.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h } from "react";
import sharp from "sharp";
import { ImageResponse } from "next/og.js";
import { client } from "../src/data/client.ts";

const ROOT = process.cwd();
const W = 1200;
const H = 630;
const PANEL = 650; // largura do painel de texto
const PHOTO_W = W - PANEL;

const C = {
  navy: "#0B1622",
  copper: "#B87333",
  copperLight: "#D08B4B",
  title: "#F6F7F9",
  body: "#C8D3DF",
  meta: "#8A9BB0",
};

const font = (pkg, file) => readFile(join(ROOT, "node_modules/@fontsource", pkg, "files", file));

const [serif, serifItalic, grotesk500, grotesk700, mono] = await Promise.all([
  font("instrument-serif", "instrument-serif-latin-400-normal.woff"),
  font("instrument-serif", "instrument-serif-latin-400-italic.woff"),
  font("space-grotesk", "space-grotesk-latin-500-normal.woff"),
  font("space-grotesk", "space-grotesk-latin-700-normal.woff"),
  font("jetbrains-mono", "jetbrains-mono-latin-400-normal.woff"),
]);

const og = client.seo.og;

// Recorte da foto já no tamanho final, para o render ficar leve.
const photoBuffer = await sharp(join(ROOT, "public", og.photo))
  .resize(PHOTO_W, H, { fit: "cover", position: "centre" })
  .jpeg({ quality: 88 })
  .toBuffer();
const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

const grid =
  "linear-gradient(rgba(246,247,249,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(246,247,249,0.045) 1px, transparent 1px)";

const tree = h(
  "div",
  { style: { width: W, height: H, display: "flex", background: C.navy } },

  // Painel de texto
  h(
    "div",
    {
      style: {
        width: PANEL,
        height: H,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 64px 60px 72px",
        backgroundImage: grid,
        backgroundSize: "56px 56px",
      },
    },
    h(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      h("div", { style: { width: 44, height: 2, background: C.copper, marginBottom: 40 } }),
      h(
        "div",
        { style: { fontFamily: "Instrument Serif", fontSize: 108, lineHeight: 1, color: C.title } },
        og.titleTop,
      ),
      h(
        "div",
        {
          style: {
            fontFamily: "Instrument Serif",
            fontStyle: "italic",
            fontSize: 92,
            lineHeight: 1.05,
            color: C.copperLight,
            marginTop: 4,
          },
        },
        og.titleBottom,
      ),
      h(
        "div",
        {
          style: {
            fontFamily: "Space Grotesk",
            fontWeight: 500,
            fontSize: 21,
            letterSpacing: 5,
            color: C.copperLight,
            marginTop: 34,
          },
        },
        og.kicker.toUpperCase(),
      ),
      h(
        "div",
        { style: { fontFamily: "Space Grotesk", fontWeight: 500, fontSize: 25, color: C.body, marginTop: 12 } },
        og.services,
      ),
    ),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: 8 } },
      ...og.specLines.map((line) =>
        h(
          "div",
          { key: line, style: { fontFamily: "JetBrains Mono", fontSize: 15, letterSpacing: 1.5, color: C.meta } },
          line,
        ),
      ),
    ),
  ),

  // Fio de cobre + foto
  h("div", { style: { width: 3, height: H, background: C.copper } }),
  h(
    "div",
    { style: { width: PHOTO_W - 3, height: H, display: "flex", position: "relative" } },
    h("img", { src: photoSrc, width: PHOTO_W - 3, height: H, style: { objectFit: "cover" } }),
    h(
      "div",
      {
        style: {
          position: "absolute",
          left: 28,
          bottom: 30,
          display: "flex",
          flexDirection: "column",
          background: C.navy,
          borderLeft: `2px solid ${C.copper}`,
          padding: "12px 18px",
        },
      },
      h(
        "div",
        { style: { fontFamily: "JetBrains Mono", fontSize: 13, letterSpacing: 2, color: C.copperLight } },
        og.plateLabel.toUpperCase(),
      ),
      h(
        "div",
        { style: { fontFamily: "Space Grotesk", fontWeight: 500, fontSize: 19, color: C.title, marginTop: 4 } },
        og.plateTitle,
      ),
    ),
  ),
);

const response = new ImageResponse(tree, {
  width: W,
  height: H,
  fonts: [
    { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
    { name: "Instrument Serif", data: serifItalic, weight: 400, style: "italic" },
    { name: "Space Grotesk", data: grotesk500, weight: 500, style: "normal" },
    { name: "Space Grotesk", data: grotesk700, weight: 700, style: "normal" },
    { name: "JetBrains Mono", data: mono, weight: 400, style: "normal" },
  ],
});

const png = Buffer.from(await response.arrayBuffer());
const jpg = await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toBuffer();

await writeFile(join(ROOT, "src/app/opengraph-image.jpg"), jpg);
await writeFile(join(ROOT, "src/app/opengraph-image.alt.txt"), og.alt);
console.log(`✓ opengraph-image.jpg gerado (${W}x${H}, ${(jpg.length / 1024).toFixed(0)} KB)`);

/** One JPG with every picture of a session or opener, drawn without a browser. */
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import type { LessonPicture } from "../../src/lib/lessons/types";

(globalThis as { React?: typeof React }).React = React;
/** The few site styles a picture uses, so it can be drawn without a browser. */
const STYLE = `.fill-none{fill:none}.hidden{display:none}[class~="motion-reduce:inline"]{display:inline}[class~="motion-reduce:hidden"]{display:none}
[class~="fill-brand/30"],[class~="fill-brand/20"]{fill:#1d4ed8;fill-opacity:.3}[class~="fill-result-seen/30"],[class~="fill-result-seen/20"]{fill:#d97706;fill-opacity:.3}[class~="fill-foreground/20"]{fill:#0f1d4a;fill-opacity:.2}
.fill-brand{fill:#1d4ed8}.fill-result-seen{fill:#d97706}.fill-foreground{fill:#0f1d4a}.stroke-card{stroke:#fff}.text-brand-accent{color:#1d4ed8}.text-amber-600{color:#d97706}text{font-family:Arial}`;

export async function sheet(out: string, name: string, pictures: { n: number; picture: LessonPicture }[]) {
  if (!pictures.length) return;
  const { default: Picture } = await import("../../src/components/lessons/LessonPicture");
  const [wide, tall, across] = [420, 260, 4];
  const cells = await Promise.all(
    pictures.map(async ({ n, picture }, i) => {
      const svg = /<svg[\s\S]*?<\/svg>/.exec(renderToStaticMarkup(React.createElement(Picture, { picture })))![0];
      const styled = svg
        .replace("<svg", `<svg xmlns="http://www.w3.org/2000/svg" color="#0f1d4a"`)
        .replace(">", `><style>${STYLE}</style><rect width="100%" height="100%" fill="#fff"/>`);
      const body = await sharp(Buffer.from(styled), { density: 96 }).resize(wide - 12, tall - 34, { fit: "inside" }).png().toBuffer();
      const tag = Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><text x="2" y="15" font-family="Arial" font-size="14" font-weight="bold" fill="#b91c1c">slide ${n}</text></svg>`
      );
      const [left, top] = [(i % across) * wide + 4, Math.floor(i / across) * tall + 4];
      return [{ input: tag, left, top }, { input: body, left, top: top + 22 }];
    })
  );
  await sharp({ create: { width: wide * across, height: tall * Math.ceil(pictures.length / across), channels: 3, background: "#e5e7eb" } })
    .composite(cells.flat())
    .jpeg({ quality: 72 })
    .toFile(`${out}/${name}.jpg`);
}

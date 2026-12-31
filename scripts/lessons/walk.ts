/**
 * Opens every slide of the page scripts/lessons/page.tsx wrote, fully open, at
 * board and phone size. Reports maths that failed, anything wider than the
 * screen, a figure that did not load, and slides that need much scrolling on a board; saves a picture of each.
 *   npx tsx scripts/lessons/walk.ts <page folder> <pictures folder> <slug> ...
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { evaluate, launch, sleep } from "../ui/edge";

const [page, shots, ...slugs] = process.argv.slice(2);
const TYPES: Record<string, string> = { ".html": "text/html", ".css": "text/css", ".json": "application/json" };
/** Up to this many pixels of scrolling on a small board is a long working, not a fault. */
const LONG = 90;

(async () => {
  mkdirSync(shots, { recursive: true });
  const server = createServer((req, res) => {
    const path = new URL(req.url ?? "/", "http://x").pathname;
    try {
      const body = readFileSync(join(page, path === "/" ? "index.html" : path));
      res.writeHead(200, { "content-type": TYPES[extname(path) || ".html"] ?? "text/plain" }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const { port } = server.address() as { port: number };
  const { proc, cdp } = await launch(join(shots, `edge-${process.pid}`));
  let faults = 0;
  try {
    const ev = (e: string) => evaluate(cdp, e);
    // Still pictures: what is drawn, not a moment of it.
    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    for (const [size, width, height] of [["board", 1366, 768], ["phone", 390, 844]] as const) {
      await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: size === "phone" });
      for (const slug of slugs) {
        await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/?${size}-${slug}#${slug}` });
        let slides = 0;
        for (let t = 0; t < 300 && !slides; t++) {
          await sleep(100);
          slides = Number(await ev("document.readyState==='complete'&&self.deckLength?self.deckLength():0"));
        }
        if (!slides) throw new Error(`${slug} did not open`);
        await ev("Promise.all(['KaTeX_Main','KaTeX_Math','KaTeX_Size1','KaTeX_Size2','KaTeX_Size3','KaTeX_Size4','KaTeX_AMS'].map(f=>document.fonts.load('20px '+f)).concat(document.fonts.load('bold 20px KaTeX_Main'))).then(()=>document.fonts.ready).then(()=>1)");
        for (let n = 0; n < slides; n++) {
          const seen = String(await ev(`(async()=>{self.deckTo(${n});const b=document.getElementById('body');await Promise.all([...b.querySelectorAll('img')].map(i=>i.decode().catch(()=>0)));return [b.scrollHeight-b.clientHeight,Math.max(b.scrollWidth-b.clientWidth,...[...b.querySelectorAll('li')].map(x=>x.scrollWidth-x.clientWidth-1)),b.querySelectorAll('.katex-error').length,[...b.querySelectorAll('img')].filter(i=>!i.naturalWidth).length].join()})()`));
          const [over, side, maths, blank] = seen.split(",").map(Number);
          if (side > 0 || maths > 0 || blank > 0 || (size === "board" && over > LONG)) {
            faults++;
            console.log(`${slug} slide ${n + 1} ${size}: ${over} px down, ${side} px sideways, ${maths} maths errors, ${blank} figures missing`);
          }
          const shot = (await cdp.send("Page.captureScreenshot", { format: "jpeg", quality: 70 })) as { result: { data: string } };
          writeFileSync(join(shots, `${slug}-${size}-${String(n + 1).padStart(2, "0")}.jpg`), Buffer.from(shot.result.data, "base64"));
        }
      }
    }
  } finally {
    cdp.close();
    server.close();
    try {
      execFileSync("taskkill", ["/T", "/F", "/PID", String(proc.pid)], { stdio: "ignore" });
    } catch {
      // Already closed.
    }
  }
  console.log(`${slugs.length} sessions walked, ${faults} to look at`);
  process.exit(0);
})();

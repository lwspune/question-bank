/**
 * Ingestion watermark check for figure images. Spec: tests/figure-watermark.test.ts.
 *
 * WHY IT EXISTS. A source scan can carry a printed watermark that is not part
 * of the paper: the ISC 2026 question papers print a light-blue diagonal
 * candidate serial number across every page, and on 2026-10-30 twelve figures
 * shipped with it showing (since re-cropped). A watermark is invisible to every
 * text gate, so it is checked on the IMAGE, before it is uploaded.
 *
 * WHY IT FLAGS RATHER THAN DECIDES. Measured on the CISCE sources: the
 * watermark's light blues (RGB ~160-230, 200-250, 220-250) are the same colours
 * as graph-paper grids and light-blue fills in clean figures (seven 2025 ICSE
 * figures score above the threshold with no watermark at all), and a page-level
 * test fails too, because CISCE's 2025 reports print blue banners on every page.
 * So a figure over the threshold is refused until a person has looked at it and
 * either cleaned it (crop-figures.py strips the 2026 watermark) or recorded
 * `figure.watermark = "none"`.
 *
 * Any ingestion lane that uploads figures should run its images through
 * `checkFigureFile` before upload (scripts/cisce-pyq/commit.ts does).
 */

/** Share of watermark-blue pixels above which a figure must be looked at. */
export const WATERMARK_THRESHOLD = 0.002;

/**
 * Share of pixels in the colour band the ISC 2026 serial watermark is printed
 * in: blue clearly above red, blue at least green (green graph paper fails
 * this), and light (a dark blue ink line fails this).
 */
export function watermarkFraction(data: Uint8Array, channels: number): number {
  const n = Math.floor(data.length / channels);
  if (!n) return 0;
  let hits = 0;
  for (let i = 0; i < n; i++) {
    const o = i * channels;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    if (b - r > 18 && b >= g && b > 150) hits++;
  }
  return hits / n;
}

/**
 * Share of the picture covered by a pale GREY or COLOURED mark lying on the
 * paper. Colour cannot separate a mark from the shading a figure prints, but
 * its EDGE can: a figure shades inside an outline, while a watermark's letters
 * meet the bare paper. So: take the solid pale areas, and count each one whose
 * surroundings are mostly paper rather than ink.
 *
 * Found with it on 2027-01-02: a publisher's name across 26 Maharashtra SSC
 * figures and an exam site's across a CUET one, which the blue test passed.
 * It cannot see a mark printed over a photo or a grey half-tone (CBSE 2024
 * 30/3/1 Q36), so it does not replace looking at the crops.
 */
export function markFraction(data: Uint8Array, width: number, height: number, channels: number): number {
  const n = width * height;
  if (!n) return 0;
  const low = new Uint8Array(n); // darkest channel: falls for a grey and for a tint alike
  const high = new Uint8Array(n);
  const hist = new Uint32Array(256);
  for (let i = 0, o = 0; i < n; i++, o += channels) {
    low[i] = Math.min(data[o], data[o + 1], data[o + 2]);
    high[i] = Math.max(data[o], data[o + 1], data[o + 2]);
    hist[low[i]]++;
  }
  // The paper is the commonest light shade, so a grey scan is judged against its own grey.
  let paper = 255;
  for (let v = 254; v >= 190; v--) if (hist[v] > hist[paper]) paper = v;

  const PAPER_EDGE = paper - 9;
  const pale = new Uint8Array(n);
  for (let i = 0; i < n; i++) if (low[i] < PAPER_EDGE && low[i] > 120 && high[i] > 185) pale[i] = 1;

  // Keep only pixels deep inside a pale area: the blurred edge of black text is pale too, but thin.
  const r = Math.max(1, Math.round(Math.min(width, height) / 200));
  const solid = erode(pale, width, height, r);

  const seen = new Uint8Array(n);
  const stack: number[] = [];
  const reach = r + 3;
  const minArea = Math.max(12, n * 0.0006);
  let marked = 0;
  for (let s = 0; s < n; s++) {
    if (!solid[s] || seen[s]) continue;
    let area = 0, onPaper = 0, onInk = 0;
    seen[s] = 1;
    stack.push(s);
    while (stack.length) {
      const i = stack.pop()!;
      area++;
      const x = i % width, y = (i - x) / width;
      for (const [dx, dy] of NEIGHBOURS) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const j = ny * width + nx;
        if (solid[j]) {
          if (!seen[j]) { seen[j] = 1; stack.push(j); }
          continue;
        }
        // On the area's edge: walk outwards. Ink first means an outline; paper first means none.
        for (let k = 1; k <= reach; k++) {
          const ex = x + dx * k, ey = y + dy * k;
          if (ex < 0 || ey < 0 || ex >= width || ey >= height) break;
          const v = low[ey * width + ex];
          if (v <= 120) { onInk++; break; }
          if (v >= PAPER_EDGE) { onPaper++; break; }
        }
      }
    }
    if (area >= minArea && onPaper > 2 * onInk) marked += area;
  }
  return marked / n;
}

const NEIGHBOURS = [[1, 0], [-1, 0], [0, 1], [0, -1]] as const;

/** Square erosion by `r` pixels, done as a row pass then a column pass. */
function erode(src: Uint8Array, w: number, h: number, r: number): Uint8Array {
  const pass = (from: Uint8Array, count: number, length: number, at: (c: number, i: number) => number) => {
    const out = new Uint8Array(from.length);
    for (let c = 0; c < count; c++) {
      let run = 0;
      for (let i = 0; i < length; i++) {
        run = from[at(c, i)] ? run + 1 : 0;
        if (run >= 2 * r + 1) out[at(c, i - r)] = 1;
      }
    }
    return out;
  };
  return pass(pass(src, h, w, (y, x) => y * w + x), w, h, (x, y) => y * w + x);
}

/**
 * The refusal for one figure, or null. `declared` is the figure's recorded
 * verdict: "none" once a person has looked and seen no watermark.
 */
export function figureWatermarkIssue(ref: string, fraction: number, declared?: string): string | null {
  if (fraction < WATERMARK_THRESHOLD || declared === "none") return null;
  return (
    `${ref}: figure may carry a watermark (${(fraction * 100).toFixed(2)}% of it is pale marks). ` +
    `Look at it: clean it (crop-figures.py), or if it has none set figure.watermark = "none".`
  );
}

/** Both tests were measured on pictures this size; a mark in a large scan breaks up at full size. */
const SCORED_SIZE = 380;

/** Score an image, as bytes or a path: the larger of the blue test and the grey/coloured one. */
export async function checkFigureFile(image: string | Uint8Array): Promise<number> {
  const sharp = (await import("sharp")).default;
  // Transparent pixels are seen on white, so they are scored on white.
  const read = async (size?: number) => {
    let img = sharp(image).flatten({ background: "white" }).toColourspace("srgb");
    if (size) img = img.resize(size, size, { fit: "inside", withoutEnlargement: true });
    const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
    return { px: new Uint8Array(data.buffer, data.byteOffset, data.length), ...info };
  };
  const full = await read();
  const small = await read(SCORED_SIZE);
  return Math.max(watermarkFraction(full.px, full.channels), markFraction(small.px, small.width, small.height, small.channels));
}

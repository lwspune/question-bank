/**
 * A QR code for one short address, so the site needs no QR package: always version 5 (37 x 37),
 * error level L, byte mode, mask 0. That is one block of 108 data + 26 check bytes and holds 106
 * characters. Spec: tests/video-computers.test.ts; read back by a real decoder on 2027-01-02.
 */
const SIZE = 37;
const DATA = 108;
const CHECK = 26;
const MAX = 106;

/** Multiply in GF(256), the field the check bytes live in. */
function times(a: number, b: number): number {
  let out = 0;
  for (; b; b >>= 1) {
    if (b & 1) out ^= a;
    a = (a << 1) ^ (a & 0x80 ? 0x11d : 0);
  }
  return out;
}

function checkBytes(data: readonly number[]): number[] {
  let gen = [1];
  for (let i = 0, root = 1; i < CHECK; i++, root = times(root, 2)) {
    gen = [...gen, 0].map((c, j) => c ^ (j > 0 ? times(gen[j - 1], root) : 0));
  }
  const rest = [...data, ...new Array<number>(CHECK).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const lead = rest[i];
    for (let j = 0; j < gen.length; j++) rest[i + j] ^= times(gen[j], lead);
  }
  return rest.slice(data.length);
}

/** Level L + mask 0, with its own check bits, as the standard tabulates it. */
const FORMAT = 0b111011111000100;

/** true = dark. */
export function qrMatrix(text: string): boolean[][] {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > MAX) throw new Error(`qr: ${bytes.length} bytes, at most ${MAX}`);
  // Mode 0100, the length, the bytes, 0000: everything is shifted by half a byte.
  const packed = [0x40 | (bytes.length >> 4), ((bytes.length & 15) << 4) | ((bytes[0] ?? 0) >> 4)];
  bytes.forEach((b, i) => packed.push(((b & 15) << 4) | ((bytes[i + 1] ?? 0) >> 4)));
  const data = packed.slice(0, DATA);
  for (let i = 0; data.length < DATA; i++) data.push(i % 2 ? 0x11 : 0xec);
  const all = [...data, ...checkBytes(data)];

  const grid: (boolean | null)[][] = Array.from({ length: SIZE }, () => new Array<boolean | null>(SIZE).fill(null));
  const square = (top: number, left: number, half: number, dark: (ring: number) => boolean) => {
    for (let r = -half; r <= half; r++)
      for (let c = -half; c <= half; c++) if (grid[top + r]?.[left + c] !== undefined) grid[top + r][left + c] = dark(Math.max(Math.abs(r), Math.abs(c)));
  };
  for (const [r, c] of [[3, 3], [3, SIZE - 4], [SIZE - 4, 3]]) square(r, c, 4, (ring) => ring !== 2 && ring !== 4);
  square(30, 30, 2, (ring) => ring !== 1);
  for (let i = 8; i < SIZE - 8; i++) grid[6][i] = grid[i][6] = i % 2 === 0;
  for (let i = 0; i < 15; i++) {
    const bit = ((FORMAT >> i) & 1) === 1;
    // Beside the top left corner, then split over the other two.
    grid[i < 6 ? i : i < 8 ? i + 1 : SIZE - 15 + i][8] = bit;
    grid[8][i < 8 ? SIZE - 1 - i : i === 8 ? 7 : 14 - i] = bit;
  }
  grid[SIZE - 8][8] = true;

  let at = 0;
  for (let right = SIZE - 1; right > 0; right -= 2) {
    if (right === 6) right = 5;
    const up = ((SIZE - 1 - right) >> 1) % 2 === 0;
    for (let step = 0; step < SIZE; step++) {
      const r = up ? SIZE - 1 - step : step;
      for (const c of [right, right - 1]) {
        if (grid[r][c] !== null) continue;
        const bit = at < all.length * 8 && ((all[at >> 3] >> (7 - (at & 7))) & 1) === 1;
        at++;
        grid[r][c] = bit !== ((r + c) % 2 === 0);
      }
    }
  }
  return grid as boolean[][];
}

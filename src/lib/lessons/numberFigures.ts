/** Pictures for number work: digits changing places, odd and even in dots, an odd square cut up, shared primes. */
import { box, circle, figure, words } from "./figures";
import { glide } from "./geometry";
import type { FigurePicture, Shape } from "./types";

/** A number, and each digit moving down to its place in the reversed number. */
export function swapDigits(n: string): FigurePicture {
  const [all, wide] = [n.split(""), 72];
  const left = 200 - (all.length * wide) / 2;
  const at = (place: number, y: number, digit: string, i: number, step?: number): Shape[] => [
    box(left + place * wide, y, wide - 8, 54, { fill: i % 3, step }),
    words(left + place * wide + wide / 2 - 4, y + 27, digit, { bold: true, step }),
  ];
  const back = [...all].reverse().join("");
  return figure(
    `The digits of ${n} change places and make ${back}.`,
    170,
    all.flatMap((digit, i) => at(i, 8, digit, i)),
    words(350, 35, "the number", { side: "start" }),
    all.flatMap((digit, i) => {
      const place = all.length - 1 - i;
      return glide([(i - place) * wide, -100], at(place, 108, digit, i, i + 1));
    }),
    words(350, 135, "reversed", { side: "start", step: all.length }),
  );
}

/** An odd square: one small square in the middle, and four equal rectangles around it. */
export function pinwheel(side: number): FigurePicture {
  if (side % 2 === 0) throw new Error("An even square has no middle");
  const [half, k] = [(side - 1) / 2, 210 / side];
  const at = (x: number, y: number, w: number, h: number, i: number) => box(20 + x * k, 8 + y * k, w * k, h * k, { fill: i ? i % 2 : 2, step: i + 1 });
  const each = half * (half + 1);
  return figure(
    `A ${side} by ${side} square cut into 1 small square and 4 rectangles of ${half} by ${half + 1}.`,
    226,
    at(half, half, 1, 1, 0),
    at(0, 0, half + 1, half, 1), at(half + 1, 0, half, half + 1, 2), at(half, half + 1, half + 1, half, 3), at(0, half, half, half + 1, 4),
    words(256, 70, `${side} × ${side} = ${side * side}`, { side: "start" }),
    words(256, 112, `4 × ${each} + 1`, { side: "start", step: 5 }),
    words(256, 154, `${half} × ${half + 1} is even`, { side: "start", step: 5 }),
  );
}

/** Two counts as dots in twos, the second sliding up to the first so that the odd ones meet. */
export function twos(first: number, second: number): FigurePicture {
  const [gap, y] = [34, [30, 64]];
  const long = Math.ceil(first / 2);
  // The second block starts with its odd one, so two odd ones make a pair.
  const start = first % 2 && second % 2 ? long - 1 : long;
  const dot = (column: number, row: number, fill: number) => circle(60 + column * gap, y[row], 12, { fill, step: fill });
  const before = Array.from({ length: first }, (_, i) => dot(Math.floor(i / 2), i % 2, 0));
  const lone = second % 2;
  const after = Array.from({ length: second }, (_, i) => (lone && i === 0 ? dot(start, start < long ? 1 : 0, 1) : dot(start + lone + Math.floor((i - lone) / 2), (i - lone) % 2, 1)));
  const sum = first + second;
  return figure(
    `${first} dots in twos and ${second} dots in twos come together: ${sum}, ${sum % 2 ? "one" : "none"} left over.`,
    122,
    before,
    glide([150, 0], after),
    words(60, 100, `${first} + ${second} = ${sum}: ${sum % 2 ? "one left over" : "all in twos"}`, { side: "start", step: 2 }),
  );
}

function primesOf(n: number): number[] {
  const out: number[] = [];
  for (let p = 2; n > 1; p++) for (; n % p === 0; n /= p) out.push(p);
  return out;
}

/** The primes of two numbers in two circles: the middle multiplies to the HCF, everything to the LCM. */
export function sharedPrimes(a: number, b: number): FigurePicture {
  const [left, right] = [primesOf(a), primesOf(b)];
  const both = left.filter((p) => {
    const i = right.indexOf(p);
    if (i >= 0) right.splice(i, 1);
    return i >= 0;
  });
  for (const p of both) left.splice(left.indexOf(p), 1);
  const list = (x: number[]) => (x.length ? x.join(", ") : "1");
  // Two to a line, so they stay inside their part.
  const put = (x: number, primes: number[], step: number) => {
    const lines = Array.from({ length: Math.max(1, Math.ceil(primes.length / 2)) }, (_, i) => primes.slice(2 * i, 2 * i + 2).join(" × ") || "1");
    return lines.map((text, i) => words(x, 116 + (i - (lines.length - 1) / 2) * 30, text, { step, bold: step === 1 }));
  };
  return figure(
    `Two overlapping circles of prime factors: only in ${a}: ${list(left)}; in both: ${list(both)}; only in ${b}: ${list(right)}.`,
    222,
    circle(225, 116, 100, { fill: 0 }), circle(335, 116, 100, { fill: 1 }),
    words(80, 24, `${a}`, { bold: true }), words(480, 24, `${b}`, { bold: true }),
    put(280, both, 1), put(178, left, 2), put(382, right, 3),
  );
}

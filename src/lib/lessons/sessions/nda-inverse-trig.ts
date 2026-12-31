import { circle, figure, line, numberLine, words } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const PI = Math.PI;
const deg = (x: number) => (x * 180) / PI;
/** A right triangle true to its angle: across, up, slant. */
const tri = (d: number, across: string, up: string, long: string, says?: string) => triangle(d, [across, up, long], says);
/** A circle of radius 1 with axes and a spoke for each angle in degrees. */
function spokes(alt: string, ...list: [deg: number, says: string][]): FigurePicture {
  const [ox, oy, R] = [280, 135, 100];
  const at = (d: number, far = R): [number, number] => [ox + far * Math.cos((d * PI) / 180), oy - far * Math.sin((d * PI) / 180)];
  return figure(
    alt,
    280,
    circle(ox, oy, R, { fill: 0 }),
    line([ox - R - 30, oy], [ox + R + 30, oy]),
    line([ox, oy - R - 20], [ox, oy + R + 20]),
    list.flatMap(([d, says], i): Shape[] => {
      const [x, y] = at(d);
      const [lx, ly] = at(d, R + 16);
      const c = Math.cos((d * PI) / 180);
      return [
        line([ox, oy], [x, y], { step: i + 1 }),
        line([x, y], [x, oy], { dashed: true, step: i + 1 }),
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(lx, ly, says, { side: c > 0.3 ? "start" : c < -0.3 ? "end" : "middle", bold: true, step: i + 1 }),
      ];
    }),
  );
}
/** y = sin⁻¹ x or cos⁻¹ x in degrees, with dots. */
const arcsin = (...dots: [number, string][]) =>
  graph("The curve of sin inverse x, from minus 90 to 90 degrees.", { from: -1.25, to: 1.25, low: -100, high: 100, curves: [{ f: (x) => deg(Math.asin(x)) }], dots: dots.map(([x, says]): [number, number, string] => [x, deg(Math.asin(x)), says]), across: [[-1, "-1"], [1, "1"]] });
const pair = (...dots: [number, number, string][]) =>
  graph("sin inverse x rises and cos inverse x falls; together they always make 90 degrees.", { from: -1.25, to: 1.25, low: -100, high: 190, curves: [{ f: (x) => deg(Math.asin(x)), says: "sin⁻¹" }, { f: (x) => deg(Math.acos(x)), says: "cos⁻¹" }], dots, across: [[-1, "-1"]] });
/** A man at M, 100 m from a chimney 50 m high, with smoke straight above it. */
const chimney = (): FigurePicture =>
  figure(
    "M is 100 m from the foot P. The top R of the chimney is 50 m up and the top Q of the smoke is 100 m up.",
    262,
    line([120, 226], [440, 226]),
    line([340, 226], [340, 26], { dashed: true }),
    line([340, 226], [340, 126]),
    line([140, 226], [340, 126], { step: 1 }),
    line([140, 226], [340, 26], { step: 2 }),
    words(128, 222, "M", { side: "end", bold: true }),
    words(352, 242, "P", { side: "start", bold: true }),
    words(354, 126, "R, 50 m", { side: "start", bold: true }),
    words(354, 30, "Q, 100 m", { side: "start", bold: true }),
    words(240, 246, "100 m"),
  );

/** NDA Inverse Trigonometry. */
export const NDA_INVERSE_TRIG = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Inverse Trigonometry", slug: "nda-inverse-trig" },
  [
    {
      title: "Principal values and triangles",
      goal: "Know the range of each inverse, and read any ratio off a right triangle.",
      recall: [
        ask("Which angle?", r`$\sin\theta = \frac12$ with θ between −90° and 90°. What is θ?`, "30°.", undefined, after(tri(30, "√3", "1", "2"))),
        ask("Cos of minus half", r`$\cos\theta = -\frac12$ with θ from 0° to 180°. What is θ?`, "120°.", undefined, after(spokes("A spoke at 120 degrees.", [120, "120°"]))),
      ],
      basic: [
        ask("Only one answer", r`Many angles have sine $\frac12$. Which one does $\sin^{-1}\frac12$ mean?`, r`$\frac{\pi}{6}$ only.`, "The inverse gives one angle in a fixed range.", after(arcsin([0.5, "30°"]))),
        idea("The three ranges", undefined, ["sin⁻¹: from −90° to 90°.", "cos⁻¹: from 0° to 180°.", "tan⁻¹: between −90° and 90°, ends left out.", "sin⁻¹ and cos⁻¹ take only −1 to 1."], pair([0, 0, ""], [0, 90, ""])),
        q("eb8b9f5a-b087-4ef0-8421-ae3614aa980e", after(arcsin([-1, "-90°"], [1, "90°"])), { trap: "The ends are reached: sin(±π/2) = ±1. So the brackets are square." }),
        q("cede697a-4c77-42f0-b9f2-e1dc14bbfc4f", pair(), { trap: r`$\cos^{-1}(-x) = \pi - \cos^{-1}x$, not $\cos^{-1}x$. And $\tan^{-1}$ is odd.` }),
      ],
      build: [
        ask("Not just cancel", r`Is $\sin^{-1}(\sin 150^\circ) = 150^\circ$?`, "No, it is 30°.", "150° is outside the range; 30° has the same sine.", after(spokes("150 and 30 degrees have the same height.", [150, "150°"], [30, "30°"]))),
        idea("Cancel only inside the range", r`\sin^{-1}(\sin x) = x \text{ only for } -\tfrac{\pi}{2} \le x \le \tfrac{\pi}{2}`, ["Outside, swap x for an angle in range with the same value.", "cos⁻¹(cos x) = 2π − x for π ≤ x ≤ 2π."], spokes("An angle and its partner with the same sine.", [130, "x"], [50, "180° − x"])),
        q("51f3fbcb-a7dc-41c3-8bc5-94da6d039271", after(spokes("120 degrees and 60 degrees have the same height.", [120, "2π/3"], [60, "π/3"])), { trap: "2π/3 is outside the range of sin⁻¹." }),
        q("8875674e-1eb1-4b63-b614-f0e868889500", after(spokes("252 degrees and 108 degrees have the same cos.", [252, "7π/5"], [108, "3π/5"])), { faster: "cos⁻¹ answers lie from 0 to π: 7π/5 is too big, so use 2π − 7π/5." }),
        q("084e555f-0b5a-4a99-a359-7725ce81485c", after(spokes("4095 degrees lands on 135 degrees.", [135, "135°"])), { faster: "4095° − 11 × 360° = 135°, and cos 135° = −1/√2." }),
      ],
      exam: [
        idea("Draw the triangle", undefined, ["Name the inverse θ.", "Put its two sides on a right triangle.", "Find the third by Pythagoras and read the ratio."], tri(36.87, "4", "3", "5", "θ")),
        q("1dc08e50-6548-4778-986f-a07278ad8ed2", after(tri(36.87, "4", "3", "5", "θ")), { faster: "0.75 = 3/4 gives a 3, 4, 5 triangle." }),
        q("c9d890fa-9206-4d24-95d8-e280b80f70d7", after(tri(30, "√3", "1", "2"))),
        q("246caa8e-815f-45e5-bf03-a879639b5bf8", { trap: "cosec θ = 3 means sin θ = 1/3, so tan² θ = 1/8." }),
        challenge("3aa67ada-0fbb-4dab-8bb6-b8a4c481ae0d", after(arcsin([1, "90°"])), { faster: "Each sin⁻¹ is at most π/2, so the sum 3π/2 forces x = y = z = 1." }),
      ],
      close: [
        wrong("Cancelling anyway", r`$\sin^{-1}(\sin\frac{2\pi}{3}) = \frac{2\pi}{3}$`, r`$\frac{\pi}{3}$: the answer must lie in the range.`, spokes("120 and 60 degrees.", [120, "120°"], [60, "60°"])),
        recap("sin⁻¹: −90° to 90°. cos⁻¹: 0° to 180°.", "Cancel only inside the range.", "For a ratio of an inverse, draw the triangle."),
        ...homework("1f9a8141-7bfa-41d8-b501-e6bf25a0982c", "349fe04c-7e68-407c-a7b8-454400cb759a", "6586add1-ff8a-4199-b170-db6d0733524b", "3089c94e-56e2-4a64-a1b4-573f277c53c1", "685ad9c7-701d-4881-994f-4fb5baaaeede"),
      ],
    },
    {
      title: "Adding arctangents",
      goal: "Add and subtract inverse tangents, and solve equations built from them.",
      recall: [
        ask("Tan of a sum", r`$\tan A = \frac12$, $\tan B = \frac13$. What is $\tan(A+B)$?`, "1.", undefined, after(tri(45, "1", "1", "√2", "A+B"))),
        ask("Which ratio?", r`If $\sin A = \frac35$ and A is acute, what is $\tan A$?`, r`$\frac34$.`, undefined, after(tri(36.87, "4", "3", "5", "A"))),
      ],
      basic: [
        ask("Two inverses", r`What angle is $\tan^{-1}\frac12 + \tan^{-1}\frac13$?`, r`$\frac{\pi}{4}$.`, "tan of the sum is 1, and both are acute.", after(tri(45, "1", "1", "√2", "sum"))),
        idea("The sum formula", r`\tan^{-1}a+\tan^{-1}b=\tan^{-1}\frac{a+b}{1-ab}`, ["This needs ab < 1.", "The difference has 1 + ab below.", "Turn sin⁻¹, cos⁻¹, cot⁻¹ into tan⁻¹ first."], tri(40, "1 − ab", "a + b", "", "sum")),
        q("53673ff8-2b4e-479e-87c3-a78249db7b0d", after(tri(45, "1", "1", "√2", "x+y")), { faster: "tan x = 1/2 and tan y = 1/3, the known 45° pair." }),
        q("4cb99737-22af-4a38-8dc5-1b93d8115a0b", after(tri(45, "1", "1", "√2", "sum")), { trap: "Change sin⁻¹ 3/5 into tan⁻¹ 3/4 before adding." }),
        q("47cb9904-4bdf-40cb-972b-25ce510dd736", after(tri(38.66, "5", "4", "√41", "θ")), { faster: "cot⁻¹ 9 = tan⁻¹ 1/9 and cosec⁻¹ (√41/4) = tan⁻¹ 4/5." }),
      ],
      build: [
        idea("Solve for an unknown", r`\tan^{-1}a + \tan^{-1}b = \frac{\pi}{4}`, ["Take tan of both sides: (a + b) ÷ (1 − ab) = 1.", "Put each root back and drop the wrong one."], tri(45, "1 − ab", "a + b", "", "π/4")),
        q("a4a530a0-a3d0-47bd-9bf1-bb38038c1d41", after(tri(18.43, "3", "1", "√10", "α")), { faster: "tan(π/4 − α) = (1 − 1/2) ÷ (1 + 1/2) = 1/3." }),
        q("533200b1-e81b-4c62-8130-ee818b64b740", after(numberLine(-2, 2, [-1, "-1 no"], [1 / 6, "1/6 yes"])), { faster: "A negative x gives a negative left side, and x = 8 is far too big: only 1/6 is left." }),
        q("37e52d99-1394-4c19-843b-ea7662941cc1", { faster: "Take a = 0, b = 1: tan⁻¹ 0 − tan⁻¹(−1) = π/4." }),
      ],
      exam: [
        q("3e1835b6-a27a-4883-9317-b57b52cb7289", after(spokes("tan inverse 2 plus tan inverse 3 is 135 degrees.", [63.43, "tan⁻¹ 2"], [135, "sum 135°"])), { trap: "Here ab = 6 > 1: add π to the formula's answer." }),
        q("d7278874-c078-4836-bffb-f841f79e6d6b", { trap: "cot⁻¹ of a minus number is π minus the acute angle.", faster: "tan⁻¹ 1/21 + tan⁻¹ 1/13 = tan⁻¹ 1/8, so the total is π." }),
        q("a450fda8-3588-4bb1-9d80-602a4c76aed8", chimney()),
        q("545e7350-f397-4ae0-9d06-ee5c294d86ea", { faster: "x = 0 and x = ½ both work, and both sides are odd in x, so −½ works too.", trap: "x = 0 is a root. Do not divide it away." }),
        challenge("20accf1c-7d46-4abd-bda6-aeba599722cc", { faster: r`$1 + n(n+1)$ gives $\tan^{-1}(n+1) - \tan^{-1}n$: the sum collapses to $\tan^{-1}24 - \tan^{-1}1$.` }),
      ],
      close: [
        wrong("Forgetting ab < 1", r`$\tan^{-1}2+\tan^{-1}3 = \tan^{-1}(-1) = -\frac{\pi}{4}$`, r`Both are acute, so the sum is $\pi - \frac{\pi}{4} = \frac{3\pi}{4}$.`, spokes("tan inverse 2, and the sum of the two at 135 degrees.", [63.43, "tan⁻¹ 2"], [135, "sum 135°"])),
        recap("Sum: (a + b) over (1 − ab).", "ab > 1: add π.", "Change every inverse into tan⁻¹.", "Reject roots that break the equation."),
        ...homework("e2b68cfa-72f3-465a-bc2d-94ec48084cb3", "3c1c20ac-bdbc-4c26-8783-6dca79d172d8", "ac9a39c6-487e-42cf-9936-4e08a86c1bd8", "51d3a46e-d77f-4960-ba39-7bfb9fff676f", "0aaf9e70-59e1-45d7-a9e6-9b63ef9a2ef9"),
      ],
    },
    {
      title: "Double, half and complements",
      goal: "Use 2 tan⁻¹ forms, half angles and sin⁻¹ x + cos⁻¹ x = 90°.",
      recall: [
        ask("Double tan", r`$\tan\theta = \frac13$. What is $\tan 2\theta$?`, r`$\frac34$.`, undefined, after(tri(36.87, "4", "3", "5", "2θ"))),
        ask("Partners", r`What is $\sin^{-1}\frac12 + \cos^{-1}\frac12$?`, r`$\frac{\pi}{2}$.`, "30° + 60°.", after(pair([0.5, 30, ""], [0.5, 60, "60°"]))),
      ],
      basic: [
        ask("Twice an angle", r`Find $\tan(2\tan^{-1}\tfrac12)$.`, r`$\frac43$.`, "2t over 1 − t².", after(tri(53.13, "3", "4", "5", "2A"))),
        idea("Twice an arctan", r`2\tan^{-1}x = \tan^{-1}\frac{2x}{1-x^2}`, ["Also sin⁻¹ (2x ÷ (1 + x²)) for |x| ≤ 1.", "And cos⁻¹ ((1 − x²) ÷ (1 + x²)) for x ≥ 0.", "Below the line: 1 − x², not 1 + x²."], tri(35, "1 − x²", "2x", "1 + x²", "2θ")),
        q("d2e1933e-efa4-475d-995b-297f4fb3a09d", after(tri(36.87, "4", "3", "5", "2θ")), { trap: r`The bottom is $1-\tan^2$, not $1+\tan^2$. The second gives the wrong $\frac35$.` }),
        q("88626eee-a8a1-4933-9f16-4d66b368639b", { faster: "tan 2θ = 4/3, then (4/3 − 1) ÷ (1 + 4/3) = 1/7." }),
        q("1aff981b-00f0-4a93-8aa2-2f2d3f4198de", after(tri(36.87, "4", "3", "5", "α")), { faster: "2 cot⁻¹ 3 has tan 3/4, so cot(π/4 − α) = 7 and √64 = 8." }),
      ],
      build: [
        idea("Half angles", r`\tan\frac{\theta}{2} = \frac{1-\cos\theta}{\sin\theta} = \frac{\sin\theta}{1+\cos\theta}`, [r`$\tan^2\frac\theta2 = \frac{1-\cos\theta}{1+\cos\theta}$.`, "Name the inverse θ and use its triangle."], tri(25, "1 + cos θ", "sin θ", "", "θ/2")),
        q("fc626d57-d6f7-4912-bfaf-1faf86b7062b", { faster: "(1 − 1/3) ÷ (1 + 1/3) = 1/2." }),
        q("bbddd3e0-1794-4c44-bc5d-b4c44b2fab94", after(tri(41.81, "√5", "2", "3", "θ")), { trap: "The question asks for 2 cot, not cot: double it at the end." }),
        idea("Complements", r`\sin^{-1}x+\cos^{-1}x=\frac{\pi}{2}`, ["Write cos⁻¹ x as π/2 − sin⁻¹ x.", "Then one unknown is left."], pair([-0.5, -30, "-30°"], [-0.5, 120, "120°"])),
        q("75a3c26d-73da-46c6-b184-7b98c015080b", after(arcsin([Math.sin(PI / 3), "60°"])), { faster: "2 sin⁻¹ x = π/2 + π/6, one value inside the range." }),
      ],
      exam: [
        q("7fbd6238-f30f-4eef-9704-192290046493", after(arcsin([0.5, "30°"]))),
        q("9e4d9c6b-6336-48ce-af87-7e5927c3feec", { faster: "Take q = p: the left side is 0, so x = 0. Only the second option is 0." }),
        q("b39007aa-4dbf-4ab1-977a-b3df9d127069", { faster: "tan(45° + u) + tan(45° − u) = 2 sec 2u = 2b/a." }),
        challenge("4f9b38f7-e36e-4931-a09c-03313e2f03d8", { faster: r`Put $x = 3s$: inside is $3s - 4s^3 = \sin 3\theta$ with $s=\sin\theta$.` }),
      ],
      close: [
        wrong("Plus in the denominator", r`$\tan 2\theta = \frac{2\tan\theta}{1+\tan^2\theta}$`, r`$\tan 2\theta = \frac{2\tan\theta}{1-\tan^2\theta}$. The plus form is sin 2θ.`, tri(35, "1 − x²", "2x", "1 + x²", "2θ")),
        recap("Twice tan⁻¹: below the line is 1 − x².", "Half angle: (1 − cos) over sin.", "sin⁻¹ x + cos⁻¹ x = π/2."),
        ...homework("72fbbb67-adf3-48f1-b55f-00ea22285103", "588ed73f-9e5b-4572-838d-033496517a24", "588572d6-7f6d-4f7a-b00b-a986734fb62a", "90d5f347-0aca-4bb0-a90b-2cf7b009de8f", "8756e940-5335-4868-b293-dfd25743de4e"),
      ],
    },
  ]
);

import { inCircle } from "../circleFigures";
import { circle, columns, figure, line, numberLine, words } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { curve, quarterTurn } from "../trigFigures";
import type { FigurePicture, Shape } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const rad = (d: number) => (d * Math.PI) / 180;
const sin = (d: number) => Math.sin(rad(d));
const cos = (d: number) => Math.cos(rad(d));
const tan = (d: number) => Math.tan(rad(d));
/** A right triangle true to its angle: across, up, slant. */
const tri = (deg: number, across: string, up: string, long: string, says?: string) => triangle(deg, [across, up, long], says);

/** A circle of radius 1 with axes and a spoke for each angle. */
function spokes(alt: string, ...list: [deg: number, says: string][]): FigurePicture {
  const [ox, oy, R] = [280, 135, 100];
  const at = (d: number, far = R): [number, number] => [ox + far * cos(d), oy - far * sin(d)];
  return figure(
    alt,
    280,
    circle(ox, oy, R, { fill: 0 }),
    line([ox - R - 30, oy], [ox + R + 30, oy]),
    line([ox, oy - R - 20], [ox, oy + R + 20]),
    list.flatMap(([d, says], i): Shape[] => {
      const [x, y] = at(d);
      const [lx, ly] = at(d, R + 16);
      return [
        line([ox, oy], [x, y], { step: i + 1 }),
        line([x, y], [x, oy], { dashed: true, step: i + 1 }),
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(lx, ly, says, { side: cos(d) > 0.3 ? "start" : cos(d) < -0.3 ? "end" : "middle", bold: true, step: i + 1 }),
      ];
    }),
  );
}
/** Which ratios are positive in each quarter. */
const signs = (): FigurePicture =>
  figure(
    "Four quarters: all positive in the first, sin in the second, tan in the third, cos in the fourth.",
    240,
    line([80, 120], [480, 120]),
    line([280, 14], [280, 226]),
    words(380, 66, "all +", { bold: true, step: 1 }),
    words(180, 66, "sin +", { bold: true, step: 2 }),
    words(180, 176, "tan +", { bold: true, step: 3 }),
    words(380, 176, "cos +", { bold: true, step: 4 }),
    words(500, 100, "0°"),
    words(310, 24, "90°"),
  );
/** sin² on top of cos², for some angles: every column is 1 high. */
const onePile = (...degs: number[]) =>
  columns(...degs.map((d): [string, [number, string][]] => [`${d}°`, [[sin(d) ** 2, "sin²"], [cos(d) ** 2, "cos²"]]]));
/** A chord that spans `deg` at the centre. */
const chord = (deg: number) => inCircle({ A: 90 - deg / 2, B: 90 + deg / 2 }, ["OA", "OB", "AB"], { angles: [["AOB", `${deg}°`]], says: [["OA", "1"]] });
/** A curve against angle, with some angles marked. */
const wave = (f: (d: number) => number, from: number, to: number, marks: [number, string][]) => curve(f, from, to, marks);
/** y = f(t) for t from 0 to 1 (or another run), with dots. */
const curveOf = (alt: string, f: (t: number) => number, from: number, to: number, low: number, high: number, dots: [number, number, string][], level: number[] = []) =>
  graph(alt, { from, to, low, high, curves: [{ f }], dots, level, across: [[from, `${from}`], [to, `${to}`]] });

/** NDA Trigonometric Identities. */
export const NDA_TRIGONOMETRY = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Trigonometric Identities", slug: "nda-trigonometry" },
  [
    {
      title: "Ratios, signs and big angles",
      goal: "Find every ratio from one, with the right sign, for any angle.",
      recall: [
        ask("Third side", r`$\sin\theta = \frac35$ and θ is acute. Find $\cos\theta$ and $\tan\theta$.`, r`$\frac45$ and $\frac34$.`, "A 3, 4, 5 triangle.", after(tri(36.87, "4", "3", "5", "θ"))),
        ask("Past 90", r`What is $\sin 150^\circ$?`, r`$\frac12$.`, "It is the same height as 30°.", after(spokes("The points at 30 and 150 degrees are at the same height.", [30, "30°"], [150, "150°"]))),
      ],
      basic: [
        ask("Which signs?", r`θ is between 90° and 180°. Which of sin, cos, tan are negative?`, "cos and tan.", "The point is up and to the left.", after(spokes("A spoke at 130 degrees: up and to the left.", [130, "θ"]))),
        idea("Signs in the four quarters", undefined, ["First quarter: all ratios positive.", "Second: only sin and cosec.", "Third: only tan and cot.", "Fourth: only cos and sec."], signs()),
        q("a36b0b5a-0fbf-4b73-aab1-1fb82efd896a", after(spokes("A spoke in the second quarter with tan minus three quarters.", [143.13, "x"])), { faster: "sin is plus, cos is minus: a 3, 4, 5 triangle gives −(3 × 4) ÷ 25 = −12/25." }),
        q("b815579a-7f6c-4256-907a-77626484cf08", tri(46.4, "20", "21", "29", "θ"), { faster: "20, 21, 29 triangle: 4 × (29 + 21) ÷ 20 = 10." }),
        q("6c63a46c-a9ab-4c44-84e0-b10a5dd255d2", signs(), { trap: "sin is minus and tan is plus, so cos is minus too. Both are minus only in quadrant III." }),
      ],
      build: [
        idea("Bring the angle down", r`\sin(360^\circ n + x) = \sin x`, ["Take away full turns of 360°.", "cos and sec ignore a minus. sin, tan, cosec, cot keep it.", r`$90^\circ \pm x$ swaps sin with cos, tan with cot.`, "Fix the sign from the quarter."], spokes("Spokes at 45, 405 and minus 45 degrees: a full turn lands on the same place.", [45, "45° = 405°"], [-45, "-45°"])),
        q("e35b86f1-c0c1-45c3-8867-4c5b76a84a75", after(spokes("Minus 73 pi by 3 lands at minus 60 degrees.", [-60, "-73π/3"])), { trap: r`cosec keeps the minus: $\csc(-x) = -\csc x$.` }),
        q("9ce41d7d-6d9e-4ff6-8015-a78e94565c65", after(spokes("Seven pi by six is 210 degrees; five pi by three is 300 degrees.", [210, "7π/6"], [300, "5π/3"]))),
        q("1d13d642-65e0-4018-a960-bb9a5eea2ce8", after(spokes("765 is 45 degrees, 675 is 315 degrees.", [45, "765°"], [315, "675°"])), { trap: r`Check each cot sign: $\cot 675^\circ = -1$. In NDA practice, 31 in 100 chose 1, not 0.` }),
        q("6f620af4-fb53-4900-b4a8-c7a6ff5878d3", after(spokes("Five pi by six and its mirror below.", [150, "5π/6"], [-150, "-5π/6"])), { faster: r`It is $\sin 150^\circ \times \sin(-150^\circ) = \frac12 \times -\frac12$.` }),
      ],
      exam: [
        q("c20e0ce1-17a7-4fb6-bb1b-45fb091d6e6b", after(tri(36.87, "4", "3", "5", "α")), { trap: r`Quadrant IV: $\sin\theta = -\frac35$, $\cos\theta = +\frac45$. So $\sin 2\theta$ is negative.` }),
        q("c9a35306-fada-4a0d-9e96-bf6f2501c5d0", after(tri(16.26, "24", "7", "25", "α")), { faster: "tan x + sin x is about −0.29 − 0.28 = −0.57: only −343/600 is near it." }),
        q("75655788-0053-442e-bf27-476904c0db2c", after(spokes("P is 90 degrees and Q is 0.", [90, "P"], [0, "Q"])), { faster: "Both terms must be 1: P = 90° and Q = 0°, so tan 45° = 1." }),
        challenge("93e183b5-c87e-4f76-9e12-ae86f07af1ee", after(wave(sin, 0, 360, [[90, "1"], [270, "-1"]])), { faster: "sin(360° − x) = −sin x, so the terms cancel in pairs." }),
      ],
      close: [
        wrong("Sign from the quarter", r`$\cos\theta = \frac35$, so $\sin\theta = \frac45$`, r`$\sin\theta = \pm\frac45$. The quarter decides which.`, spokes("Two points with the same cos: one above, one below.", [53.13, "4/5 up"], [-53.13, "4/5 down"])),
        recap("All, sin, tan, cos: the positive ones by quarter.", "Full turns change nothing.", "cos ignores a minus sign.", "One ratio gives sizes. The quarter gives signs."),
        ...homework("577b9eba-4c60-480e-b5db-454e46abdb16", "8e8b5479-4855-4fb4-ab1d-ebae440a1ac9", "9cd3e37e-cd18-4736-8fed-d2cf76ed9c85", "5bacaeb3-9b95-405f-94b6-023f4f845da3"),
      ],
    },
    {
      title: "The square identities",
      goal: "Use sin² + cos² = 1 and its two partners to cut an expression down.",
      recall: [
        ask("The first one", r`$\sin^2 37^\circ + \cos^2 37^\circ = $ ?`, "1.", undefined, onePile(30, 45, 60)),
        ask("Divide it", r`Divide $\sin^2 x + \cos^2 x = 1$ by $\cos^2 x$. What do you get?`, r`$\tan^2 x + 1 = \sec^2 x$.`, undefined, after(tri(35, "1", "tan x", "sec x", "x"))),
      ],
      basic: [
        ask("Product", r`What is $(\sec x - \tan x)(\sec x + \tan x)$?`, "1.", r`It is $\sec^2 x - \tan^2 x$.`, after(tri(40, "1", "tan x", "sec x", "x"))),
        idea("Three partners", r`\sin^2+\cos^2 = 1 \quad \sec^2-\tan^2 = 1 \quad \csc^2-\cot^2 = 1`, ["The last two factorise as (a − b)(a + b) = 1.", "So cosec − cot and cosec + cot are reciprocals."], tri(35, "1", "tan θ", "sec θ", "θ")),
        q("6fc759e3-4e17-4387-845d-594b3460b8b9", { trap: r`q is $(\csc + \cot)^{-1}$, and that is cosec − cot again.` }),
        q("7ec34962-d9e8-4aa9-8142-ee512d4b57f2", after(tri(60, "1", "√3", "2", "θ")), { faster: r`$\csc + \cot = \sqrt3$. With $\csc - \cot = \frac{1}{\sqrt3}$ you get cosec and cot at once.` }),
        q("134392cf-ded7-429d-85d3-096b50a13d6a", tri(30, "1", "tan θ", "sec θ", "θ")),
      ],
      build: [
        idea("Square the sum", r`(\sin\theta \pm \cos\theta)^2 = 1 \pm 2\sin\theta\cos\theta`, ["Sum or difference given: square it to get sin θ cos θ.", "sin θ + cos θ never passes √2."], wave((d) => sin(d) + cos(d), 0, 360, [[45, "√2"], [225, "-√2"]])),
        q("5e6be8dd-b785-4d1a-9498-515511bcea86", { faster: r`$\sin\theta = (\sqrt2-1)\cos\theta$, so $\cos\theta - \sin\theta = (2-\sqrt2)\cos\theta = \sqrt2\sin\theta$.` }),
        q("79e82e2f-13cb-41de-9d0f-8b737fce1dfc", after(wave((d) => sin(d) - cos(d), 0, 360, [[135, "√2"], [315, "-√2"]])), { trap: r`$-2$ is below $-\sqrt2$, so reject it. In NDA practice, 61 in 100 chose both values.` }),
        q("bd314a24-6a66-4153-a00c-1bcd65776506", after(tri(16.26, "24", "7", "25", "α")), { faster: "7-24-25: take sin = 7/25 and cos = 24/25, then check 7 sin + 24 cos = 25." }),
        q("69e8cd8b-bd07-4d9e-b153-00ee55564cdc", { faster: r`Put θ = 45°: p = √2 and q = 2, so q(p² − 1) = 2.` }),
      ],
      exam: [
        q("413b4dd9-7e8e-414d-8fdb-c66f9d54a79c", { faster: r`Put θ = 45°: $(2-\sqrt2)(2+\sqrt2) = 2$. Only 2 survives.` }),
        q("d39ff110-fcd7-406a-9331-5951671efbfa", { faster: "At θ = 30° both parts are 1/3, so the answer is 0. No other option is 0 there." }),
        q("8d0e1f74-0d53-4942-90bf-9788327e25df", { faster: r`At θ = 45°: x = √2 − 1, y = √2 + 1, so x − y + xy + 1 = 0.` }),
        challenge("de1c6fc1-d7e4-4186-9892-4a9ee29039d6", { trap: r`$\cos x + \cos^2 x = 1$ gives $\cos x = \sin^2 x$. Use it before you expand.` }),
      ],
      close: [
        wrong("The wrong sign", r`$\sec^2 x = 1 - \tan^2 x$`, r`$\sec^2 x = 1 + \tan^2 x$, so $\sec^2 x - \tan^2 x = 1$.`, tri(45, "1", "1", "√2", "x")),
        recap("Three identities, all from sin² + cos² = 1.", "sec − tan and sec + tan are reciprocals.", "Sum of sin and cos: square it.", "Try a simple angle on the options."),
        ...homework("e572419c-6790-4206-a7a3-7441db0db9d3", "8e8b9f90-77a1-4fa1-aa20-0d15d884436f", "2a26078e-0ceb-4293-9be9-d69f60fee7f1", "a7b6d14e-8f78-484d-b6e4-b446a1b8160b", "21bdd20f-7ee0-4b9a-8c6a-1fa716a7c2a9"),
      ],
    },
    {
      title: "Sin and cos of a sum",
      goal: "Expand sin(A ± B) and cos(A ± B), and join them back into one.",
      recall: [
        ask("Known values", r`$\sin 30^\circ$, $\cos 30^\circ$, $\sin 45^\circ$?`, r`$\frac12$, $\frac{\sqrt3}{2}$, $\frac{1}{\sqrt2}$.`, undefined, after(tri(30, "√3", "1", "2"))),
        ask("Is it linear?", r`Is $\sin 90^\circ$ equal to $\sin 30^\circ + \sin 60^\circ$?`, r`No: 1, but the sum is about 1.37.`, undefined, after(wave(sin, 0, 90, [[30, "0.5"], [60, "0.87"], [90, "1"]]))),
      ],
      basic: [
        ask("Try it", r`Find $\sin 75^\circ$ using 45° and 30°.`, r`$\frac{\sqrt6+\sqrt2}{4}$.`, "sin 45 cos 30 + cos 45 sin 30.", after(spokes("The point at 75 degrees.", [75, "75°"]))),
        idea("The two formulas", r`\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B`, ["cos(A ± B) = cos A cos B ∓ sin A sin B.", "In cos the sign flips."], spokes("Angle A then angle B on top of it.", [40, "A"], [75, "A + B"])),
        q("42680603-4514-4294-b47d-73d396154f85", { faster: r`It is $\cos(45^\circ+15^\circ)\cos(45^\circ-15^\circ) = \frac12\times\frac{\sqrt3}{2}$.` }),
        q("3053d523-d1b3-4a8c-b94b-9fea0b70d329", after(spokes("105 degrees.", [105, "105°"])), { faster: r`$\sin x + \cos x = \sqrt2\sin(x+45^\circ)$, here $\sqrt2\sin 150^\circ$.` }),
        q("3f8536df-dc31-495e-8ad1-b7e839eb7138", after(wave((d) => Math.SQRT2 * (cos(d) - sin(d)), 0, 45, [[15, "1"]])), { faster: r`$\sqrt{2}(\cos x - \sin x) = 2\cos(x + 45^\circ)$, here $2\cos 60^\circ = 1$.` }),
      ],
      build: [
        idea("A hidden tan", r`\frac{\cos x - \sin x}{\cos x + \sin x} = \tan(45^\circ - x)`, ["Divide top and bottom by cos x.", "Plus on top, minus below: tan(45° + x)."], wave((d) => tan(45 - d), 0, 40, [[17, "17°"]])),
        q("71bd3a26-d9b8-4195-8e94-4eb81b22fd5d", { trap: r`The value is tan 28°, which is cot 62°, not tan 62°.` }),
        q("e7c7822c-5396-4f31-8a24-c363068101b0", { faster: "tan 54° = tan(45° + 9°), so the plus goes on top. It is above 1." }),
        q("4e52447f-8084-4f61-984d-a5144a8bc4f4", { faster: "Put θ = 45°: 1 − 0 = 1, which is sin 2θ." }),
      ],
      exam: [
        idea("Two terms into one", r`a\sin x + b\cos x = R\sin(x+\varphi)`, [r`$R = \sqrt{a^2+b^2}$.`, r`$\sqrt3\cos x - \sin x = 2\cos(x+30^\circ)$.`, "Two fractions: take a common base first."], wave((d) => Math.sqrt(3) * cos(d) - sin(d), 0, 180, [[10, "2 cos 40°"], [150, "-2"]])),
        q("07439019-021d-4a77-a9c6-2d96c849d064"),
        q("22e36307-6bf1-4ff3-8a64-533f887fc0fc", { trap: "Two 2s: one joins the top, one comes from sin 20° = 2 sin 10° cos 10°. Miss one: you get 2." }),
        q("69e8dd3b-00fb-46c0-a157-f2d37cbf25e7", { trap: "sin 25° cos 25° is HALF of sin 50°. Do not lose the half." }),
        challenge("09d0b8cc-c26f-4ea7-a6d7-744a69946459", { trap: "cos 236° = −cos 56° and sin 208° = −sin 28°. Keep both signs." }),
      ],
      close: [
        wrong("sin is not linear", r`$\sin(A+B) = \sin A + \sin B$`, r`$\sin(A+B) = \sin A\cos B + \cos A\sin B$.`, wave(sin, 0, 90, [[30, "0.5"], [60, "0.87"], [90, "1"]])),
        recap("cos of a sum flips the sign.", "(cos − sin) ÷ (cos + sin) = tan(45° − x).", "Two terms: join into R sin(x + φ).", "sin x cos x = half of sin 2x."),
        ...homework("04274a94-2a0b-4e86-b25b-b5dcc7bafc25", "07fc4988-a0dd-44f8-a142-d0f16ee8d5f3", "9e8f98bb-ba79-4482-80a4-2476c86510ef", "68157388-b594-467d-80ec-e42ebfa2831d", "0ce834a3-bd7d-4b12-a64b-612cca432202", "6fe77c70-6dcc-42b0-9fb8-a88c2a5ebbb6"),
      ],
    },
    {
      title: "Tan of a sum",
      goal: "Use tan(A + B), and spot when A + B is 45° or 90°.",
      recall: [
        ask("Forty five", r`$\tan 45^\circ = $ ?`, "1.", undefined, tri(45, "1", "1", "√2")),
        ask("Complements", r`What is $\tan 20^\circ \times \tan 70^\circ$?`, "1.", "tan 70° = cot 20°.", after(tri(20, "1", "tan 20°", "", "20°"))),
      ],
      basic: [
        ask("Add them", r`$\tan A = \frac12$ and $\tan B = \frac13$, both acute. Find $\tan(A+B)$.`, "1, so A + B = 45°.", undefined, after(spokes("A is about 26.6 degrees, A plus B is 45.", [26.57, "A"], [45, "A + B"]))),
        idea("Tan of a sum", r`\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}`, ["The sign below is opposite to the sign above.", "A sum on top means a minus below."], tri(45, "1 − tan A tan B", "tan A + tan B", "", "A+B")),
        q("7243e68a-4603-4718-bf48-ddd000ce353d", { faster: r`$2\alpha = (\alpha+\beta)+(\alpha-\beta)$: $\frac{2+1}{1-2}$.` }),
        q("4ffce1f3-9710-463a-95e8-b99619346ace", { faster: r`Try A = 60°, B = 30°: x = y = 1.155, $\cot 30^\circ = 1.732$, and $\frac1x + \frac1y$ fits.` }),
      ],
      build: [
        idea("When A + B = 45°", r`(1+\tan A)(1+\tan B) = 2`, ["It also holds for A + B = 225°.", "Likewise (cot A − 1)(cot B − 1) = 2."], spokes("A and B making 45 degrees.", [20, "A"], [45, "A + B = 45°"])),
        q("0ecc8ca0-b486-421b-8a76-bc4ce63b72a1", after(spokes("Alpha plus beta is 225 degrees.", [225, "α + β"])), { faster: "Take α = 45° and β = 180°: f is 1/2 and 1, so the product is 1/2." }),
        q("984f0e82-eedd-4928-ad76-5e2691d08468", after(tri(45, "1", "1", "√2", "25° + 20°")), { trap: "25° + 20° = 45° and tan 45° = 1. In NDA practice, 32 in 100 chose 2." }),
      ],
      exam: [
        idea("Ratios of tangents", r`p\tan A = q\tan B`, [r`Then $\frac{p+q}{p-q} = \frac{\sin(B+A)}{\sin(B-A)}$.`, "Componendo and dividendo does it in one step."], wave((d) => tan(d), 0, 60, [[30, "tan 30°"], [60, "tan 60°"]])),
        q("4b0fedbf-2c26-4c5c-bf35-1160b3383f0a", { faster: "Componendo and dividendo turns sin(x+y) ÷ sin(x−y) into tan x ÷ tan y." }),
        q("293ef763-5172-4e1e-ae05-e5ebbb1ca87b", after(tri(60, "1", "√3", "2", "α")), { faster: "α + β = 90° and α − β = 30°: α = 60°, β = 30°. Then m/n = 3." }),
        idea("Roots of a quadratic", r`\tan\alpha+\tan\beta = S,\;\tan\alpha\tan\beta = P`, ["Then tan(α + β) = S ÷ (1 − P).", "For cot roots, turn each over first."], graph("The curve y = x² − 6x + 8 cuts the axis at 2 and 4.", { from: 0, to: 6, low: -2, high: 9, curves: [{ f: (x) => x * x - 6 * x + 8 }], dots: [[2, 0, "2"], [4, 0, "4"]] })),
        q("6a51a453-87ca-4bc1-979c-9b6f6cf89d3b", { trap: "For cot roots the sum is S = −b and the product is c. Do not use tan's formula on them." }),
        q("6531efe3-56e2-457a-a839-9cdcb95b8f4c", after(spokes("Alpha plus beta: tan is minus six sevenths.", [139.4, "α + β"])), { faster: r`With $t = -\frac67$, $\cos 2(\alpha+\beta) = \frac{1-t^2}{1+t^2} = \frac{13}{85}$.` }),
        challenge("91e70406-ea5c-41f4-b960-122b6c78cf58", after(inCircle({ A: 52.4, B: 210, C: 255.2 }, ["AB", "BC", "CA"], { says: [["BC", "a"], ["CA", "b"], ["AB", "c"]] })), { trap: "A or B could be obtuse, but not both. Only the acute pair gives a listed option." }),
      ],
      close: [
        wrong("Missing the bottom", r`$\tan(A+B) = \tan A + \tan B$`, r`$\tan(A+B) = \frac{\tan A+\tan B}{1-\tan A\tan B}$`, tri(45, "1", "1", "√2", "A+B")),
        recap("Sign below is opposite to sign above.", "A + B = 45°: (1 + tan A)(1 + tan B) = 2.", "p tan A = q tan B: componendo and dividendo.", "Roots given: S and P, then the formula."),
        ...homework("bdba27c0-5648-4aa8-967b-aff410d465a0", "05bf3dc1-d7f7-4460-8017-be1d9a050ea9", "4e366b0b-3cb8-4bbb-9f7c-6e8763583d77", "0172c63d-85ef-48d2-9c28-660a04c9f092", "79d3b97a-599d-4cae-b033-bf60ea04a9de", "df9d6503-e255-436b-864b-1455474876b1"),
      ],
    },
    {
      title: "Double and half angles",
      goal: "Use sin 2A, cos 2A, tan + cot = 2 cosec 2A and the half angle forms.",
      recall: [
        ask("Double sin", r`Put $B = A$ in $\sin(A+B)$. What do you get?`, r`$\sin 2A = 2\sin A\cos A$.`, undefined, after(wave((d) => sin(2 * d), 0, 180, [[45, "1"], [135, "-1"]]))),
        ask("Double cos", r`Is $\cos 60^\circ$ equal to $2\cos 30^\circ$?`, r`No: $\frac12$ and $\sqrt3$.`, undefined, after(wave(cos, 0, 90, [[30, "0.87"], [60, "0.5"]]))),
      ],
      basic: [
        ask("Three faces", r`$\cos 2A = 1 - 2\sin^2 A$. If $\sin A = \frac13$, find $\cos 2A$.`, r`$\frac79$.`, undefined, after(wave((d) => cos(2 * d), 0, 90, [[19.5, "7/9"], [45, "0"]]))),
        idea("Double angle", r`\sin 2A = \frac{2\tan A}{1+\tan^2 A} \quad \cos 2A = \frac{1-\tan^2 A}{1+\tan^2 A}`, ["cos 2A = cos² A − sin² A = 2cos² A − 1.", r`$\tan 2A = \frac{2\tan A}{1-\tan^2 A}$.`], spokes("A and twice A.", [28, "A"], [56, "2A"])),
        q("0aa9ae73-4655-48e1-8a3f-f4931587a284", { faster: "Put θ = 30°: the value is √3/2, which is sin 60°." }),
        q("11a4e572-7237-4f86-ba79-0553538f0b11", after(tri(8.13, "7", "1", "√50", "A")), { faster: r`$\frac{1 - 1/49}{1 + 1/49} = \frac{48}{50}$.` }),
        q("66231e5f-2ae9-4eaf-90b4-aaf0dd22f882", { trap: "Take x = cos θ + i sin θ. Then x³ + 1/x³ is 2 cos 3θ, not cos 3θ.", faster: "Put θ = 0: x = 1 and the sum is 2. Only 2cos 3θ gives 2." }),
      ],
      build: [
        idea("Tan plus cot", r`\tan A + \cot A = 2\csc 2A`, ["Also cot A − tan A = 2 cot 2A.", "Pair angles that add to 90° first."], wave((d) => tan(d) + 1 / tan(d), 12, 78, [[15, "4"], [45, "2"], [75, "4"]])),
        q("51f0951e-3e7d-49bf-8088-44815134ebe0", after(wave((d) => tan(d) + 1 / tan(d), 12, 78, [[15, "4"], [75, "4"]])), { trap: "tan 75° − cot 75° is 2√3. The question adds them: 4." }),
        q("463ba1c1-7e72-469c-86cd-10cbf864a567", { faster: "tan 15° + cot 15° = 4, so the squares give 4² − 2 = 14." }),
        q("08ff804a-75a5-4537-814e-0f7d47fa8c3e", { trap: "Pair 81° with 9° and 63° with 27°. In NDA practice, 68 in 100 chose 0." }),
      ],
      exam: [
        idea("Half angle", r`1-\cos A = 2\sin^2\tfrac A2 \quad 1+\cos A = 2\cos^2\tfrac A2`, ["1 + sin A = (sin A/2 + cos A/2)².", "A square root takes its sign from the quarter of A/2."], chord(100)),
        q("f061a9e4-9dab-435c-a798-03f778b48c47", after(chord(120)), { faster: r`Chord $= 2r\sin\frac{\theta}{2} = 2\sin 60^\circ$.` }),
        q("1ccbbbe7-1e09-4cf7-a8e4-50d125aa7885", after(wave((d) => sin(d / 2) + cos(d / 2), 0, 720, [[270, "0"], [630, "0"]])), { faster: "Test A = 2π and A = 3π: both work. Only one range holds both." }),
        q("bb13d969-1e96-467e-aabf-baefd84e19b7", after(spokes("A half lies between 225 and 270 degrees.", [251.6, "A/2"])), { trap: "A/2 is in quadrant III, so cos A/2 is negative. 1/√10 drops the sign." }),
        challenge("81a6e392-1bf7-4a17-a456-c7cd25c05949", after(spokes("Seven and five pi by eight.", [157.5, "7π/8"], [112.5, "5π/8"])), { faster: r`It is $\cos^4 22.5^\circ + \sin^4 22.5^\circ = 1 - \frac12\sin^2 45^\circ$.` }),
      ],
      close: [
        wrong("Two is not a factor", r`$\sin 2A = 2\sin A$`, r`$\sin 2A = 2\sin A\cos A$`, wave((d) => sin(2 * d), 0, 180, [[30, "0.87"], [90, "0"]])),
        recap("sin 2A = 2 sin A cos A.", "tan A + cot A = 2 cosec 2A.", "1 ∓ cos A gives a half angle square.", "Signs of roots follow the quarter."),
        ...homework("707296b0-d778-4458-83ea-9019bd8b3150", "47635b93-99e1-4da3-ae96-bfebd77107de", "79e9154a-2a05-4e2b-a3f3-cc7e76b77828", "8bf196f4-8bea-4756-9845-c25b94fcb9e7", "e6e98f04-36df-49ce-9310-0dd397f138fd", "1a74c324-04bc-4d84-97d5-876fd244d52f"),
      ],
    },
    {
      title: "Triple angles and special angles",
      goal: "Spot 3x forms, use 18° and 36°, and cut long cosine products.",
      recall: [
        ask("Triple sin", r`What is $3\sin 10^\circ - 4\sin^3 10^\circ$?`, r`$\sin 30^\circ = \frac12$.`, undefined, after(spokes("Ten and thirty degrees.", [10, "10°"], [30, "3 × 10°"]))),
        ask("Double again", r`Which is $2\sin x\cos x$?`, r`$\sin 2x$.`, undefined, wave((d) => 2 * sin(d) * cos(d), 0, 180, [[45, "1"], [90, "0"]])),
      ],
      basic: [
        ask("Spot it", r`What is $4\cos^3 20^\circ - 3\cos 20^\circ$?`, r`$\cos 60^\circ = \frac12$.`, undefined, after(wave((d) => cos(3 * d), 0, 40, [[20, "1/2"]]))),
        idea("Triple angle", r`\sin 3A = 3\sin A - 4\sin^3 A`, ["cos 3A = 4cos³ A − 3cos A.", "tan 3A = (3t − t³) ÷ (1 − 3t²), with t = tan A.", "Sine starts with sin, cosine starts with cos³."], wave((d) => sin(3 * d), 0, 120, [[30, "1"], [90, "-1"]])),
        q("0c85b377-dbc0-4b9f-bc4b-957fcb48e962", after(wave((d) => 6 * sin(d) - 8 * sin(d) ** 3, 0, 30, [[10, "1"]])), { trap: "Take out the 2 first: 2 sin 30° = 1, not 1/2." }),
        q("d7a8dd65-6a03-4d6a-a1db-ea2cdf44be31", after(wave((d) => sin(3 * d) + cos(3 * d), 0, 120, [[15, "√2"]])), { trap: "It is sin 3x + cos 3x, with top √2. In NDA practice, 31 in 100 chose 1." }),
      ],
      build: [
        idea("Two special angles", r`\sin 18^\circ = \frac{\sqrt5-1}{4} \quad \cos 36^\circ = \frac{\sqrt5+1}{4}`, ["cos 36° − cos 72° = 1/2.", "sin 72° = cos 18°."], inCircle({ A: 90, B: 162, C: 234, D: 306, E: 18 }, ["AB", "BC", "CD", "DE", "EA"])),
        q("523ef1bb-817c-41c7-a74e-ac6ee23b86a9", { faster: "cos 72° = sin 18°: the difference is exactly 1/2." }),
        q("c71a28f6-e903-4072-928e-e01889413f35", { trap: "cos 48° is smaller than cos 12°, so the answer is negative.", faster: "Sum to product: −2 sin 30° sin 18° = −sin 18°." }),
        q("d0b88db9-dac9-4770-b39b-0c9f54ed9b1b", { faster: "Put x/3 = t. Then cot 2t + tan t = cosec 2t." }),
      ],
      exam: [
        idea("Chains of doubling", r`\cos\theta\cos 2\theta\cos 4\theta = \frac{\sin 8\theta}{8\sin\theta}`, ["Multiply and divide by 2 sin θ.", "Each step doubles the angle."], wave((d) => cos(d) * cos(2 * d) * cos(4 * d), 0, 45, [[10, "θ = 10°"]])),
        q("c24cd4bd-82fc-4b50-bf39-d75ebeb18816", { faster: r`$\sin 80^\circ \div \sin 10^\circ = \cot 10^\circ$.` }),
        q("442c15be-3c0f-4a80-85de-3ee9208493a5", { faster: r`It is $\cos 80^\circ\cos 40^\circ\cos 20^\circ = \frac{\sin 160^\circ}{8\sin 20^\circ} = \frac18$.` }),
        q("21336092-0613-4f93-8cdf-50b52367b3e0", { trap: "cos 144° = −cos 36° is negative, so q = −1/4." }),
        q("d3171edb-17a6-44ef-9e4d-0094eca6c2bb", { trap: "It comes to 8 cos 2θ, not 8 cos θ. In NDA practice, 41 in 100 chose 8 cos θ." }),
        challenge("bc574d31-c348-457d-b549-48dc20e6f446", { faster: r`$(2\cos\theta+1)(2\cos\theta-1) = 2\cos 2\theta + 1$. Keep doubling.` }),
      ],
      close: [
        wrong("The order of the terms", r`$\sin 3A = 4\sin^3 A - 3\sin A$`, r`$\sin 3A = 3\sin A - 4\sin^3 A$. Cosine is the other way.`, wave((d) => sin(3 * d), 0, 60, [[30, "1"]])),
        recap("3 sin − 4 sin³ and 4 cos³ − 3 cos are triple angles.", "sin 18° and cos 36° come with √5.", "Long cosine chains: multiply by sin.", "Negative answer? Check the order of size."),
        ...homework("bdb8790f-efc7-41e9-88e8-7fcba7053660", "a2d40fcb-1b6d-4271-a7e0-957f86691584", "c91c0b93-bc66-4bf1-8aed-6f88da32dc5b", "e3f98f8b-1d91-454d-8fe5-7b9e7f21d488", "4b622871-0096-423b-bb22-8b96f5a401aa", "8760ae44-87df-4788-bb74-9be3cbc4855d"),
      ],
    },
    {
      title: "Sums into products",
      goal: "Turn sums of sines and cosines into products, and use triangle angles.",
      recall: [
        ask("Add two", r`Expand and add: $\cos(A+B) + \cos(A-B)$.`, r`$2\cos A\cos B$.`, undefined, spokes("A plus B and A minus B around A.", [20, "A − B"], [80, "A + B"])),
        ask("Value", r`$\sin 75^\circ + \sin 15^\circ = $ ?`, r`$\sqrt{3/2}$.`, "2 sin 45° cos 30°.", after(spokes("15 and 75 degrees.", [15, "15°"], [75, "75°"]))),
      ],
      basic: [
        ask("Same ends", r`What is $\sin 70^\circ - \sin 50^\circ - \sin 10^\circ$?`, "0.", "sin 50° + sin 10° = cos 20° = sin 70°.", after(spokes("70, 50 and 10 degrees.", [10, "10°"], [50, "50°"], [70, "70°"]))),
        idea("Sum to product", r`\sin C + \sin D = 2\sin\tfrac{C+D}{2}\cos\tfrac{C-D}{2}`, ["cos C + cos D = 2 cos ½(C+D) cos ½(C−D).", "cos C − cos D = −2 sin ½(C+D) sin ½(C−D).", "The half sum goes first."], inCircle({ C: 75, M: 45, D: 15 }, ["OC", "OD", "OM"], { angles: [["COM", "half"]] })),
        q("479996f3-5af0-4102-b4de-95aa8a6f7ddb", { faster: "Put α = β = 30°: the value is tan 30°." }),
        q("84d0979d-c141-4dd9-a8c2-7d403d831df6", { faster: r`p ÷ q = tan s with $s = \frac{A+B}{2}$, so the value is $-\cos 2s$.` }),
      ],
      build: [
        idea("Three angles 120° apart", r`\sin x + \sin(x+120^\circ) + \sin(x+240^\circ) = 0`, ["The same holds for cos.", "The sum of the pairwise products is −3/4.", "The sum of the squares is 3/2."], spokes("Three spokes 120 degrees apart.", [10, "x"], [130, "x + 120°"], [250, "x + 240°"])),
        q("dfcd683a-0e46-438b-b7c8-e90c7d567a81", { faster: "cos 80° + cos 40° = 2cos 60° cos 20° = cos 20°." }),
        q("1aa5e1b4-44c1-46d6-ab86-593135aabcba", after(spokes("35, 155 and 265 degrees are 120 apart.", [35, "35°"], [155, "155°"], [265, "-95°"])), { faster: "25° = 155° in sine, and 35°, 155°, −95° are 120° apart." }),
        q("8c22e392-82b2-4887-8583-ee46cb7f2d8d", after(spokes("10, 130 and 250 degrees.", [10, "10°"], [130, "130°"], [250, "250°"])), { trap: "sin 250° is negative, so two of the three products are negative." }),
        q("5f6e5065-1e2a-41e2-842c-2466f350b966", spokes("Two points exactly opposite.", [40, "α"], [220, "β = α + 180°"]), { faster: "β = α + 180°: cos(α+β) = −cos 2α, so the two parts cancel." }),
      ],
      exam: [
        idea("Angles of a triangle", r`A+B+C = 180^\circ`, ["sin(B + C) = sin A, cos(B + C) = −cos A.", "No right angle: tan A + tan B + tan C = tan A tan B tan C.", "A : B : C given: split 180° in that ratio."], inCircle({ A: 100, B: 210, C: 330 }, ["AB", "BC", "CA"])),
        q("71ee749d-2019-4adf-ad00-a62093ff2b5c", after(inCircle({ A: 144, B: 36, C: 72 }, ["AB", "BC", "CA"])), { faster: r`18°, 36°, 126°: $\sin 18^\circ\cos 36^\circ = \frac14$. In NDA practice, 36 in 100 chose 1/2.` }),
        q("35f3a4cf-bde4-481c-ab0a-d48df12ab2c1", { trap: r`A = 90°, B = C = 45° fits two options, so check a second triangle too.` }),
        q("44f57149-6516-4e49-ab1e-581043c37227", { faster: r`$\cos\frac{11\pi}{17} = -\cos\frac{6\pi}{17}$, and the first two add to $2\cos\frac{6\pi}{17}\cos\frac{\pi}{17}$.` }),
        challenge("110658e0-d867-4bbb-b579-ffbfb5e46467", spokes("The half difference lies in the left half.", [105, "(α − β)/2"]), { trap: r`$\frac{\alpha-\beta}{2}$ lies between 90° and 270°, so its cosine is negative.` }),
      ],
      close: [
        wrong("Swapped halves", r`$\sin C + \sin D = 2\sin\tfrac{C-D}{2}\cos\tfrac{C+D}{2}$`, r`$2\sin\tfrac{C+D}{2}\cos\tfrac{C-D}{2}$. Half sum first.`, spokes("C, D and the angle halfway between them.", [75, "C"], [45, "half sum"], [15, "D"])),
        recap("Half sum first, half difference second.", "120° apart: sum 0, products −3/4, squares 3/2.", "Triangle: B + C = 180° − A.", "Test options with equal angles."),
        ...homework("edb6ee32-a452-43de-832c-d20be2d560fa", "9e83f170-09fe-496e-8f09-5a5d562bd7fd", "e3926b78-3147-4b44-bfcb-1eb3fd281942", "2e1a8ae7-a281-4d38-a91c-a45e322d4b1f", "1d7c8cbc-4060-4ffc-a166-1ebed2b5175c", "9c040b9f-8815-4e82-80ae-c92e2f473abd"),
      ],
    },
    {
      title: "Greatest and least values",
      goal: "Find the top and bottom of a trigonometric expression.",
      recall: [
        ask("Range of sin", r`What is the range of $\sin x$?`, "From −1 to 1.", undefined, wave(sin, 0, 360, [[90, "1"], [270, "-1"]])),
        ask("Add their tops?", r`Is the top of $3\sin x + 4\cos x$ equal to 7?`, r`No, it is 5.`, "sin and cos do not peak together.", after(wave((d) => 3 * sin(d) + 4 * cos(d), 0, 360, [[36.9, "5"], [216.9, "-5"]]))),
      ],
      basic: [
        ask("One sine", r`Smallest value of $5\sin x + 12$?`, "7.", "sin x = −1.", after(wave((d) => 5 * sin(d) + 12, 0, 360, [[90, "17"], [270, "7"]]))),
        idea("a sin x + b cos x", r`-\sqrt{a^2+b^2} \le a\sin x+b\cos x \le \sqrt{a^2+b^2}`, ["A constant added shifts both ends.", "The top is where R sin(x + φ) = 1."], wave((d) => 3 * sin(d) + 4 * cos(d), 0, 360, [[36.9, "R"], [216.9, "-R"]])),
        q("5836c67a-7075-44a5-9734-939508134ae5", after(wave((d) => 5 * cos(d) + 12, 0, 360, [[180, "7"]])), { trap: "cos θ can be −1. In NDA practice, 37 in 100 chose 12." }),
        q("b063ee4c-709d-467e-8a4c-82aa6049af67", after(wave((d) => 3 * cos(d + 60), 0, 360, [[120, "-3"]])), { trap: "The shift π/3 moves the curve, not its height. In NDA practice, 31 in 100 chose −1." }),
      ],
      build: [
        idea("Make a quadratic", r`t = \sin^2 x \quad (0 \le t \le 1)`, ["Write everything in t.", "Check the turning point and both ends."], curveOf("y = t² − t + 1 on 0 to 1: lowest at one half.", (t) => t * t - t + 1, 0, 1, 0, 1.2, [[0.5, 0.75, "3/4"]])),
        q("937b3aa1-caa9-4d99-abe7-9978b1453c2a", after(curveOf("y = t² − t + 1 from 0 to 1.", (t) => t * t - t + 1, 0, 1, 0, 1.2, [[0.5, 0.75, "3/4"], [1, 1, "1"]])), { trap: "The top is 1, not 2. In NDA practice, 44 in 100 chose 1 to 2." }),
        q("1d1596a3-2c01-4ab3-9c3f-74e60e2244dd", after(curveOf("y = c − 2c² + 1 from −1 to 1.", (c) => c - 2 * c * c + 1, -1, 1, -2, 1.5, [[0.25, 1.125, "9/8"]])), { faster: r`Put $c = \cos\theta$: $1 + c - 2c^2$, top at $c = \frac14$.` }),
        q("5fe6d48a-731d-43d8-9b6c-0c7530f191fe", curveOf("y = s + 1 + 1/s for s from 0.25 to 1: falls to 3.", (s) => s + 1 + 1 / s, 0.25, 1, 2, 6, [[1, 3, "3"]]), { trap: "s + 1/s is least at s = 1. That is the end of the range, and it is allowed." }),
      ],
      exam: [
        idea("AM-GM for two positives", r`u + v \ge 2\sqrt{uv}`, ["tan² + cot² ≥ 2. For acute x, sec x cosec x ≥ 2.", "a² sec² x + b² cosec² x ≥ (a + b)²."], wave((d) => tan(d) + 1 / tan(d), 10, 80, [[45, "2"]])),
        q("b47a9d58-bcc8-43f1-adbc-eda5cf712d3a", after(wave((d) => 25 / sin(d) ** 2 + 36 / cos(d) ** 2, 30, 70, [[42.4, "121"]])), { trap: "(5 + 6)² = 121. In NDA practice, 32 in 100 chose 120." }),
        q("c2e01254-ab0a-4d5d-8a7c-6ed1610e241e", { trap: r`Do not drop 2ab: $(a+b)^2$. In NDA practice, 46 in 100 chose $a^2+b^2$.` }),
        q("f2c32c6c-a76a-4980-b6ca-545843d41b6b", { faster: r`$\cot^2\theta + n^2\tan^2\theta \ge 2n$, then add $2n$.` }),
        q("8b07cff6-03d4-4c90-9c3e-1f1d5b4c5e66", after(wave((d) => 2 / sin(2 * d), 10, 80, [[45, "2"]])), { faster: r`$\sec x\csc x = \frac{2}{\sin 2x}$, least 2.` }),
        challenge("ac6d5e75-bc98-4331-9d75-cb7ee6e3c4d9", after(curveOf("sin A cos A, from 0 to 90 degrees, peaks at 45.", (d) => sin(d) * cos(d), 0, 90, 0, 0.6, [[45, 0.5, "1/2"]])), { faster: r`$B = 90^\circ - A$, so it is $\frac12\sin 2A$.` }),
      ],
      close: [
        wrong("Adding the tops", r`$\max(3\sin x + 4\cos x) = 7$`, r`$\sqrt{3^2+4^2} = 5$`, numberLine(-7, 7, [-5, "-5"], [5, "5"])),
        recap("a sin + b cos: top √(a² + b²).", "Quadratic in sin²: turning point and ends.", "Positive pair: AM-GM.", "Check the x where it is reached."),
        ...homework("9990b873-2ce6-49bf-9dd1-077f742c8cd9", "49d9d19d-5e2c-4eec-b8cc-6a1adc64a016", "d2a89a2c-5826-4c29-b5aa-835901342a61", "df0e456a-6d3e-408c-b06b-415cd08557b6", "fce04eb8-c903-4550-8a5e-89aa6f9847c0", "86df3769-d72a-4763-85f8-bf582cd97d56"),
      ],
    },
  ]
);

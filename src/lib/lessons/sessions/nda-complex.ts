import { coords, dot, note, path, ring, seg, type Item, type View } from "../coordinateFigures";
import { numbers, ring as cycle } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];

/** The Argand plane: x is the real part, y the imaginary part. */
const argand = (alt: string, view: View, ...items: (Item | Item[])[]) => coords(alt, view, ...items);
const box = (n: number, m = n): View => ({ x: [-n, n], y: [-m, m] });
/** A number as an arrow from 0, with its name. */
const z = (x: number, y: number, says = ""): Item[] => [seg([0, 0], [x, y]), dot(x, y, says)];
/** The point at `deg` degrees, r from 0. */
const at = (deg: number, rad = 1): P => [rad * Math.cos((deg * Math.PI) / 180), rad * Math.sin((deg * Math.PI) / 180)];
const polar = (deg: number, rad: number, says = "") => z(...at(deg, rad), says);
/** The turn from one angle to another, drawn as an arc. */
const turn = (from: number, to: number, rad: number): Item => path((u) => at(u, rad), from, to);
/** 1, ω and ω² on the circle of radius `rad`, joined up. */
const omega = (rad = 1, says = ["1", "ω", "ω²"], view = box(rad * 2, rad * 1.3), start = 0) =>
  argand(
    `Three points on a circle, 120 degrees apart: ${says.join(", ")}.`,
    view,
    ring(0, 0, rad),
    [0, 120, 240].map((d) => dot(...at(start + d, rad))),
    says.map((name, i) => note(...at(start + i * 120 + (i || start ? 0 : 14), rad * 1.3), name)),
    [0, 120, 240].map((d) => seg(at(start + d, rad), at(start + d + 120, rad))),
  );
/** The four values of the powers of i: a quarter turn each time. */
const quarters = () =>
  argand("The powers of i on a circle: 1, i, −1, −i, a quarter turn each.", box(2, 1.4), ring(0, 0, 1), dot(1, 0, "1"), [dot(0, 1, "i"), turn(10, 80, 0.55)], [dot(-1, 0, "−1"), turn(100, 170, 0.55)], [dot(0, -1, "−i"), turn(190, 260, 0.55)]);
const POWERS = ["1", "i", "−1", "−i"];
/** i to the powers from `from` to `to`, in rows of four, with some shaded. */
const powers = (from: number, to: number, shaded: (n: number) => boolean = () => false) =>
  numbers(
    Array.from({ length: to - from + 1 }, (_, k) => POWERS[(from + k) % 4]),
    (_, k) => shaded(from + k),
    4,
  );
/** Equal distance from two points: the line between them, with one point on it tied to both. */
const bisector = (a: P, b: P, on: P, view: View, ends: P[], says: [string, string]) =>
  argand(
    `The points ${says[0]} and ${says[1]}, and the line of points at the same distance from both.`,
    view,
    [dot(...a, says[0]), dot(...b, says[1])],
    seg(ends[0], ends[1]),
    [dot(...on, "z"), seg(on, a, { dashed: true }), seg(on, b, { dashed: true })],
  );
/** z and its mirror image in the real axis. */
const mirror = (x: number, y: number, view: View, says: [string, string] = ["z", "z̄"]) =>
  argand(`${says[0]} and ${says[1]}, mirror images in the real axis.`, view, z(x, y, says[0]), [...z(x, -y, says[1]), seg([x, y], [x, -y], { dashed: true })]);

/** NDA Complex Numbers. From /notes/nda-maths/complex-numbers and the past questions. */
export const NDA_COMPLEX = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Complex Numbers", slug: "nda-complex" },
  [
    {
      title: "Powers of i and the four operations",
      goal: "Work with i, add, multiply and divide, and find large powers quickly.",
      recall: [
        ask("Meet i", "$i^2 = -1$. What are $i^3$ and $i^4$?", "$i^3 = -i$ and $i^4 = 1$.", undefined, after(quarters())),
        ask("Like brackets", "Find $(2+3i) + (1-i)$.", "3 + 2i.", "Add the real parts, then the i parts.", after(argand("Two arrows, 2 + 3i and 1 − i, placed end to end to reach 3 + 2i.", { x: [-1, 5], y: [-2, 4] }, z(2, 3, "2+3i"), [seg([2, 3], [3, 2], { dashed: true }), dot(3, 2, "sum")]))),
      ],
      basic: [
        ask("A big power", "What is $i^{23}$?", "−i.", "23 = 4 × 5 + 3, so it is $i^3$.", after(powers(20, 23, (n) => n === 23))),
        idea("The cycle of i", r`i^{4k+r} = i^{r}`, ["Divide the power by 4 and keep the remainder.", "Remainder 0, 1, 2, 3 gives 1, i, −1, −i.", "Four powers in a row add to 0."], quarters()),
        q("e90c2b8d-6dc5-40a8-b296-31541597d659", after(powers(1000, 1003)), { faster: "Four powers in a row add to 0. No need to find each one." }),
        idea("Multiply and divide", r`\frac{1}{a+ib} = \frac{a-ib}{a^2+b^2}`, ["Multiply like brackets, then put i² = −1.", "To divide, multiply top and bottom by the conjugate a − ib.", "The bottom becomes a real number."], mirror(3, 2, { x: [-1, 5], y: [-2.5, 2.5] }, ["a+ib", "a−ib"])),
        q("b7341f6b-801e-4667-91e4-ebfb5ec1b44b", after(argand("z = −1 − 2i and its square, −3 + 4i.", { x: [-5, 2], y: [-3, 5] }, z(-1, -2, "z"), z(-3, 4, "z²")))),
      ],
      build: [
        ask("Block of four", "Find $i + i^2 + i^3 + i^4 + i^5 + i^6$.", "i − 1.", "The first four add to 0. Left: $i^5 + i^6$.", after(powers(1, 6, (n) => n > 4))),
        idea("Cancel the blocks", r`i^{k}+i^{k+1}+i^{k+2}+i^{k+3}=0`, ["Count the terms in the sum.", "Strike out every full block of four.", "Work out only what is left."], powers(1, 8)),
        q("a3c32143-c115-4a16-aa5e-324a79fdf421", after(powers(1, 7, (n) => n > 4)), { faster: r`Put $n = 0$: the sum $i + i^2 + \dots + i^7$ is $-1$. Only one option is $-1$.` }),
        q("37962bce-299a-4251-b22f-dd6c4ab38f93", after(powers(1, 6, (n) => n > 4)), { trap: "1/i is −i, not i. The two terms left are 1/i and 1/i²." }),
      ],
      exam: [
        idea("Two shortcuts", r`(1+i)^2 = 2i,\qquad \frac{1+i}{1-i} = i`, [r`$(1-i)^2 = -2i$ and $\frac{1-i}{1+i} = -i$.`, "Turn every large power into a power of i.", "Check the sign before you stop."], argand("1 + i at 45 degrees and its square 2i straight up.", box(2.6, 2.4), z(1, 1, "1+i"), [...z(0, 2, "2i"), turn(45, 90, 0.9)])),
        q("7e08b096-5755-4b46-8e25-0f1845f36628", after(argand("(1+i)⁴ and (1−i)⁴ are both −4.", { x: [-5, 2], y: [-2, 2] }, z(1, 1, "1+i"), z(1, -1, "1−i"), dot(-4, 0, "−4"))), { faster: "The two terms are conjugates, so the sum is twice the real part of (1 + i)⁴." }),
        q("c160e5e4-9ed5-4080-9c63-4ec657af5c01", after(quarters()), { trap: "m − n = 1 makes the product −1. The difference must be even." }),
        q("c60de2c5-4029-4133-8d93-9aec1bfc6072", after(argand("Powers of 1 + i turn by 45 degrees: (1+i)² = 2i and (1+i)⁴ = −4.", { x: [-5, 3], y: [-1, 3] }, z(1, 1, "n=1"), z(0, 2, "n=2"), z(-4, 0, "n=4: −4"), turn(45, 180, 0.8))), { trap: "(1+i)⁴ is −4, not 16. In NDA practice, 35 in 100 chose 4.", faster: r`Sizes: $(\sqrt2)^n = 16$ gives $n = 8$.` }),
        challenge("4556d7a6-7154-451f-9c9d-98e0efefbfce", after(powers(1, 8)), { faster: "Odd squares leave remainder 1, even squares 0. Twelve odd ones give i¹² = 1." }),
      ],
      close: [
        wrong("The wrong remainder", r`$102 = 4\times25+2$, so $i^{102} = i$`, r`Remainder 2 means $i^2$: $i^{102} = -1$.`, quarters()),
        recap("Powers of i repeat every 4.", "Four in a row add to 0.", "Divide using the conjugate.", "(1+i)² = 2i and (1−i)² = −2i."),
        ...homework("17f0dc97-090e-4655-aa57-6afe612ca705", "62933817-b5bc-4b65-9a56-3499868dc300", "53fb21e4-6cca-4bd5-a600-7c96aa234820", "8e12e1ff-aafe-4731-a122-26c418a851d0", "76703509-e82d-490a-bed8-3ab7bf41324f", "ecd98cad-aaa2-4803-a825-a3220721eded"),
      ],
    },
    {
      title: "Modulus and conjugate",
      goal: "Find the size of a complex number without expanding, and use the mirror image.",
      recall: [
        ask("Length", "How far is $3 + 4i$ from 0 on the plane?", "5.", r`$\sqrt{3^2+4^2}$.`, after(argand("3 + 4i: 3 across, 4 up, 5 long.", { x: [-1, 6], y: [-1, 5] }, z(3, 4, "3+4i"), [seg([0, 0], [3, 0], { says: "3" }), seg([3, 0], [3, 4], { says: "4" })]))),
        ask("Mirror", "Write the conjugate of $2 - 5i$.", "2 + 5i.", "Change the sign of i only.", after(argand("2 − 5i and its conjugate 2 + 5i.", box(6, 5.5), z(2, -5, "2−5i"), z(2, 5, "2+5i")))),
      ],
      basic: [
        ask("A product", "Find $(3+4i)(3-4i)$.", "25.", r`$9 + 16$. It is $|z|^2$.`, after(mirror(3, 4, { x: [-1, 6], y: [-4.5, 4.5] }))),
        idea("Modulus and conjugate", r`|a+ib| = \sqrt{a^2+b^2},\qquad z\bar z = |z|^2`, [r`$z + \bar z = 2a$ is real.`, r`$z - \bar z = 2ib$ is imaginary.`, r`Purely real: $z = \bar z$. Purely imaginary: $z = -\bar z$.`], mirror(3, 2, { x: [-1, 5], y: [-2.5, 2.5] })),
        q("a6dcd221-0d76-4389-a2e1-347c79678bdf", after(argand("z at 40 degrees, length 2; its inverse at −40 degrees, length one half.", box(2.4, 1.8), ring(0, 0, 1), polar(40, 2, "z"), polar(-40, 0.5, "1/z"))), { trap: "Z times its own inverse is just 1. It is Z times Z̄ that gives |Z|²." }),
        q("9e639763-fbfe-491e-9fd6-e9d9e8110406", after(mirror(-0.5, 0.5, box(1.5, 0.8))), { trap: "1/(i − 1) is the conjugate, not z. Change i to −i to get z." }),
      ],
      build: [
        ask("Do not expand", "Find $|(3+4i)(5+12i)|$.", "65.", "5 × 13.", after(argand("Two arrows of lengths 5 and 13.", { x: [-2, 12], y: [-1, 13] }, z(3, 4, "5"), z(5, 12, "13")))),
        idea("Modulus goes through", r`|z_1z_2| = |z_1||z_2|,\qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}`, [r`$|z^n| = |z|^n$.`, r`$|\bar z| = |z|$.`, "It does NOT go through a sum or a difference: add first."], argand("Arrows z and w and their sum: the straight way is shorter than the two sides.", { x: [-1, 6], y: [-1, 4] }, z(4, 1, "z"), [seg([4, 1], [5, 3], { says: "w" }), dot(5, 3)], seg([0, 0], [5, 3], { says: "z+w" }))),
        q("c67ef67c-5bf7-4e5b-a3d9-6ca8fc2c5a13", after(mirror(Math.cos(0.7), Math.sin(0.7), box(1.6, 1), ["top", "bottom"])), { faster: "Top and bottom are conjugates, so their sizes are equal." }),
        q("cd97f252-c5ca-446f-b33e-d62e3b18caba", after(argand("Z = 1 + i, 2/Z = 1 − i, and their sum 2.", { x: [-1, 3], y: [-1.5, 1.5] }, z(1, 1, "Z"), z(1, -1, "2/Z"), [dot(2, 0, "sum"), seg([1, 1], [2, 0], { dashed: true })]))),
        q("1545f63d-da7d-46b3-b72d-a316fa23f074", after(numbers(["8", "×", "25", "÷", "100"], (v) => v !== "×" && v !== "÷", 5)), { faster: r`Sizes only: $\frac{2^3 \times 5^2}{10^2}$.` }),
      ],
      exam: [
        q("48814380-5dc7-447f-a4bf-1a4391d27867", after(argand("Z = 1 + i, length root 2.", box(2, 1.5), z(1, 1, "Z"))), { trap: "2 is |Z|². Take the root at the end." }),
        q("76be5d9c-8cad-403d-8329-cc0bde41d658", after(argand("A circle of centre −4 and radius 3. The point farthest from −1 is −7.", { x: [-8.5, 1], y: [-3.5, 3.5] }, ring(-4, 0, 3), dot(-4, 0, "−4"), dot(-1, 0, "−1"), [dot(-7, 0, "−7"), seg([-7, 0], [-1, 0]), note(-4, -1.3, "6 units")])), { trap: "|z + 1| is the distance from −1, not from the centre −4." }),
        q("1655a9f6-550a-4e5d-9a38-1fa0ec4641df", after(numbers(["r − 4/r ≤ 2", "r ≤ 1+√5"], (_, k) => k === 1, 2)), { trap: "The other root of the quadratic is 1 − √5. It is negative, and a size cannot be." }),
        q("2eff383e-e5dc-44d8-ae4a-6f43037723c1", argand("A circle of radius 1 with α on it and β inside.", box(2, 1.4), ring(0, 0, 1), polar(60, 1, "α"), polar(-30, 0.6, "β")), { faster: r`Put $\beta = 0$: the value is $|\alpha| = 1$. Only one option gives 1.` }),
        challenge("20d791a3-ec5f-4ff6-ba98-e7bc43764ea9", after(argand("The roots all lie on the circle of radius 1.", box(2, 1.4), ring(0, 0, 1), [dot(0, 1, "i"), dot(...at(-45), "a"), dot(...at(135), "b")])), { trap: "1 is only |z|. The question asks for (|z| + 1)²." }),
      ],
      close: [
        wrong("Missing square", r`$z\bar z = |z|$`, r`$z\bar z = |z|^2$. For $3+4i$ it is 25, not 5.`, mirror(3, 4, { x: [-1, 6], y: [-4.5, 4.5] })),
        recap("|z| = √(a² + b²).", "z z̄ = |z|².", "Modulus passes through × and ÷, never through +.", "Conjugate = mirror image in the real axis."),
        ...homework("10879f2c-791c-4ceb-98bb-88402d3e30bd", "e0dde235-505e-47d9-bab0-72a81b306358", "46b106d5-9610-4179-87f1-67968e3e4031", "0561e01b-4d59-4ba5-9e12-1464431f88fa", "0970124f-d3df-417f-bc03-5662b2e4e4a9", "a0db1aac-525f-4414-981d-87f2edbd7630"),
      ],
    },
    {
      title: "Argument, polar form and powers",
      goal: "Find the angle in the right quadrant, and raise to a power by turning.",
      recall: [
        ask("Which way?", "What angle do $i$ and $-1$ make with the positive real axis?", r`$\frac{\pi}{2}$ and $\pi$.`, undefined, after(argand("i at a quarter turn, −1 at a half turn.", box(2, 1.4), [...z(0, 1, "i"), turn(0, 90, 0.4)], [...z(-1, 0, "−1"), turn(0, 180, 0.65)]))),
        ask("Size and angle", "For $1 + i$, find the size and the angle.", r`$\sqrt2$ and $\frac{\pi}{4}$.`, undefined, after(argand("1 + i: length root 2 at 45 degrees.", box(2, 1.4), [...z(1, 1, "1+i"), turn(0, 45, 0.6)]))),
      ],
      basic: [
        ask("Quadrant first", r`What is the angle of $-1 + i$?`, r`$\frac{3\pi}{4}$.`, "It is in quadrant 2, 45° short of π.", after(argand("−1 + i at 135 degrees.", box(2, 1.4), [...z(-1, 1, "−1+i"), turn(0, 135, 0.5)]))),
        idea("Principal argument", r`z = r(\cos\theta + i\sin\theta),\quad -\pi < \theta \le \pi`, [r`First find $\alpha = \tan^{-1}\left|\frac ba\right|$.`, r`Quadrants 1 to 4: $\alpha,\ \pi-\alpha,\ \alpha-\pi,\ -\alpha$.`, "Plot the point before you choose."], argand("The same reference angle in four quadrants.", box(2.4, 1.6), [dot(1.4, 1, "α"), dot(-1.4, 1, "π−α")], [dot(-1.4, -1, "α−π"), dot(1.4, -1, "−α")], [seg([-1.4, -1], [1.4, 1], { dashed: true }), seg([-1.4, 1], [1.4, -1], { dashed: true })])),
        q("2a5d1b7b-2633-4e84-8979-6288daf01be1", after(argand("−1 − i in the third quadrant, turned clockwise 135 degrees.", box(2, 1.4), [...z(-1, -1, "−1−i"), turn(-135, 0, 0.5)])), { trap: "π/4 is only the reference angle. The point is in quadrant 3." }),
        q("c6977a51-acdd-4a1b-9506-480b7f57d8ee", { faster: "The size is 2, so two options go. cos θ = √3/2 picks between the rest." }),
        q("9871c43a-f6a8-44b3-9745-d81f77f6aca5", after(argand("A point on the positive imaginary axis, a small way up.", box(1, 0.6), dot(0, Math.sin(Math.PI / 19), "i sin(π/19)"))), { trap: "The point is on the positive imaginary axis. In NDA practice, 31 in 100 chose −π/19." }),
      ],
      build: [
        ask("Turn again", "$(1+i)$ has angle 45°. What is the angle of $(1+i)^2$?", "90°.", "Multiplying adds the angles.", after(argand("1 + i at 45 degrees, its square at 90 degrees.", box(2.6, 2.4), z(1, 1, "1+i"), [...z(0, 2, "2i"), turn(45, 90, 1)]))),
        idea("Angles add", r`\arg(z_1z_2)=\arg z_1+\arg z_2,\quad \arg\frac{z_1}{z_2}=\arg z_1-\arg z_2`, ["Sizes multiply, angles add.", "In division, angles subtract.", "If the result leaves (−π, π], add or take away 2π."], argand("Two arrows at 30 and 60 degrees; their product at 90 degrees.", box(2.6, 2.4), polar(30, 1.3, "z"), polar(60, 1.6, "w"), [...polar(90, 2.1, "zw"), turn(0, 90, 0.7)])),
        q("ae811411-d117-415d-b3d4-acc62bf755dc", after(argand("Top at 60 degrees, bottom at −60 degrees, quotient at 120 degrees.", box(2.2, 1.4), polar(60, 1.4, "top"), polar(-60, 1.4, "bottom"), [...polar(120, 1, "z"), turn(0, 120, 0.5)])), { faster: "Top is at 60°, bottom at −60°. Subtract: 120°." }),
        q("f1db1a64-6269-425d-b811-5f3629d04070", after(argand("The quotient is 1.", box(2, 1.2), z(1, 0, "1"))), { trap: "(1 − i)² = −2i, so the bottom is 1 + 2i, the same as the top." }),
      ],
      exam: [
        idea("Powers and roots", r`(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta`, [r`$z^n$: size $r^n$, angle $n\theta$.`, "A square root: root of the size, half the angle. The second is opposite.", "Or simply square each option."], argand("A turn of 30 degrees, made three times.", box(2, 1.3), ring(0, 0, 1), polar(30, 1, "θ"), polar(60, 1, "2θ"), polar(90, 1, "3θ"))),
        q("936a9def-cfe0-4687-b907-d70a6bdabdb6", after(argand("−i straight down, and its square roots at −45 and 135 degrees.", box(2, 1.3), ring(0, 0, 1), z(0, -1, "−i"), [...polar(-45, 1, "root"), ...polar(135, 1, "root")])), { faster: "Square each option. Only one gives −i." }),
        q("c3f51696-56d8-4fff-850b-b8fb6688957d", after(argand("Angles 90 degrees and 180 degrees add to 270 degrees.", box(2, 1.3), ring(0, 0, 1), polar(90, 1, "z₁²"), polar(180, 1, "z₂³"), [...polar(270, 1, "product"), turn(0, 270, 0.4)])), { faster: "Angle 2 × 45° + 3 × 60° = 270°. Size 4² × 2³ = 128. No need to multiply out." }),
        q("e694e047-dec2-41eb-a48a-482c249c89b2", { trap: "The angle is −6000°. Add 17 full turns to get 120°." }),
        challenge("22d75f56-c388-4981-83c5-d230f056968f", argand("z on the circle of radius 1, with 1 + z and its mirror image.", { x: [-1.5, 2.5], y: [-1.2, 1.2] }, ring(0, 0, 1), polar(60, 1, "z"), [seg([0, 0], [1.5, at(60)[1]], { says: "1+z" }), seg([0, 0], [1.5, -at(60)[1]])]), { faster: r`Since $\bar z = \frac1z$, $1+\bar z = \frac{z+1}{z}$. The quotient is just $z$.` }),
      ],
      close: [
        wrong("Only tan⁻¹", r`$\arg(-1+i) = \tan^{-1}(-1) = -\frac{\pi}{4}$`, r`$-1+i$ is in quadrant 2: the angle is $\frac{3\pi}{4}$.`, argand("−1 + i and 1 − i are opposite points.", box(2, 1.4), z(-1, 1, "−1+i"), z(1, -1, "1−i"))),
        recap("Plot first, then read the angle.", "Principal argument is in (−π, π].", "Multiply: angles add. Divide: angles subtract.", "Power n: angle times n."),
        ...homework("ea774204-7925-47e4-ad8a-958bb316af67", "0f35c861-ec11-45b2-9439-87f3a0145f3a", "f5c8fa56-5db9-4c41-be2f-2cf3c5e76024", "f5c7991a-b572-4f06-953d-e839a98b7484", "af14a0c7-e25a-41bd-9dc8-0f8df98a7959", "0ed5eb89-71ce-4c1a-a853-08b1ad48db48"),
      ],
    },
    {
      title: "Cube roots of 1: omega",
      goal: "Use ω³ = 1 and 1 + ω + ω² = 0 to shrink any expression.",
      recall: [
        ask("Factorise", "Write $x^3 - 1$ as two factors.", r`$(x-1)(x^2+x+1)$.`, undefined, after(omega())),
        ask("Solve", "Solve $x^2 + x + 1 = 0$.", r`$x = \frac{-1 \pm i\sqrt3}{2}$.`, "These two are called ω and ω².", after(omega())),
      ],
      basic: [
        ask("Square one", r`$\omega = \frac{-1+i\sqrt3}{2}$. Find $\omega^2$.`, r`$\frac{-1-i\sqrt3}{2}$.`, "It is the mirror image of ω.", after(omega())),
        idea("Two rules", r`\omega^3 = 1,\qquad 1+\omega+\omega^2 = 0`, [r`$\omega^n$ depends only on the remainder of $n$ on dividing by 3.`, r`$\omega^2 = \bar\omega = \frac1\omega$.`, r`$x^2-x+1=0$ has roots $-\omega$ and $-\omega^2$.`], omega()),
        q("e6475545-0b56-451f-8a30-1a1765cb0ad1", after(omega(2, ["2", "2ω", "2ω²"], box(4, 2.6))), { trap: "x³ = 8 gives |x| = 2. The circle has radius 2, not 1." }),
        q("36a94720-0758-4364-b03b-cd1d96d6f4f7", omega(1, ["x", "y", "z"]), { faster: "x, y, z are the roots of t³ − 1 = 0. It has no t term, so the answer is 0." }),
      ],
      build: [
        ask("Big power", r`Find $\omega^{50} + \omega^{100}$.`, "−1.", r`$\omega^2 + \omega$.`, after(cycle(["1", "ω", "ω²"], "powers of ω"))),
        idea("Shrink, then use the sum", r`\omega^{3k+r} = \omega^{r}`, ["Cut every power down to 1, ω or ω².", r`Replace $1+\omega$ by $-\omega^2$, and $1+\omega^2$ by $-\omega$.`, r`Replace $\omega+\omega^2$ by $-1$.`], omega()),
        q("11726fad-708f-4e2c-8a9e-492618374836", after(omega()), { faster: r`Put $n = 1$: $\omega + \omega^2 = -1$. Only one option is $-1$.` }),
        q("33fcbe85-5ce7-4ec2-81b8-7d9256e3d9f1", cycle(["1", "ω", "ω²"], "j = 0, 1, 2, then 3"), { faster: "j = 0, 1, 2 is a full block of three: it adds to 0. Only j = 3 is left: 1 + 1." }),
        q("01e7eb5e-c984-42d6-af65-801aaa181ea5", after(omega()), { faster: "The bottom is −1. The top is a side of this triangle, √3." }),
      ],
      exam: [
        q("95045b10-23a6-4cac-b1ab-2d8039982bca", after(cycle(["1", "ω", "ω²"], "19 → 1, 35 → 2")), { trap: "1 − 3ω + ω² is −4ω, not −2ω: the ω terms add up." }),
        q("b356ca99-3a0f-4c18-9a79-a7f16ac6951d", after(argand("Arrows at 30 and 150 degrees; both powers land straight up.", box(2, 1.4), ring(0, 0, 1), polar(30, 1, "a"), polar(150, 1, "b"), z(0, 1, "i"))), { faster: "The angles are 30° and 150°. Times 2019, both become 90°." }),
        q("027719b9-051f-4e8d-a967-12c070ca6228", after(argand("α at 60 degrees and β at −60 degrees on the circle.", box(2, 1.3), ring(0, 0, 1), polar(60, 1, "α=−ω²"), polar(-60, 1, "β=−ω"))), { trap: "√3 is the ratio upside down: the sum, of size 1, goes on top." }),
        q("4aa9a416-576e-4437-8f0d-e4bd5a297081", omega(), { faster: "1 and −1 do not fit the second equation. Only one option is left." }),
        challenge("dd190749-4e70-4fff-aef0-c4671cda6451", omega(2, ["−2", "−2ω", "−2ω²"], box(4, 2.6), 180), { faster: r`Put $p = 1$, $q = r = 0$: the ratio is $\frac{\alpha^2}{\beta^2}$.` }),
      ],
      close: [
        wrong("ω² is not −ω", r`$\omega^2 = -\omega$`, r`$\omega^2 = -1-\omega$. It is the mirror image of ω.`, omega()),
        recap("ω³ = 1: cut powers down by 3.", "1 + ω + ω² = 0.", "x² − x + 1 = 0 gives −ω and −ω².", "The three roots make an equilateral triangle."),
        ...homework("fead9b1a-3dbc-4084-9e49-2bfdece37a1b", "026ac4be-6853-425b-922c-017318d0044b", "674e10ff-8a12-430a-8595-8fcf9f5d17d3", "12e8683c-6ae3-4f56-8881-1e7fd6b89bf0", "76e5070f-987e-4585-97f0-be13d0549afb", "cc84732b-9e62-407c-9509-02e498df740b"),
      ],
    },
    {
      title: "Equations and curves in z",
      goal: "Name the curve behind a condition on z, and use real or purely imaginary.",
      recall: [
        ask("All at 3", "Which points have $|z| = 3$?", "A circle: centre 0, radius 3.", undefined, after(argand("A circle of radius 3 about 0.", box(5.5, 3.5), ring(0, 0, 3), polar(40, 3, "z")))),
        ask("Real or not", "When is $a + ib$ purely imaginary?", "When a = 0.", "The real part is zero.", after(argand("Purely imaginary numbers lie on the up and down axis.", box(2.5, 2), [dot(0, 1.5, "bi"), dot(0, -1, "−i")]))),
      ],
      basic: [
        ask("Equal distances", "Which points have $|z-2| = |z-4|$?", "The line x = 3.", "Same distance from 2 and from 4.", after(bisector([2, 0], [4, 0], [3, 1.5], { x: [-1, 7], y: [-2, 2.5] }, [[3, -2], [3, 2.5]], ["2", "4"]))),
        idea("Read the curve", r`|z-a| = r,\qquad |z-a| = |z-b|`, [r`$|z-a|=r$: circle with centre $a$, radius $r$.`, r`$|z-a|=|z-b|$: the line halfway between $a$ and $b$.`, r`Otherwise put $z = x+iy$ and simplify.`], argand("A circle about a point, and a line halfway between two points.", { x: [-4, 6], y: [-2.5, 2.5] }, [ring(-1.5, 0, 2), dot(-1.5, 0, "a")], [dot(2.5, 0, "a"), dot(5.5, 0, "b"), seg([4, -2.5], [4, 2.5])])),
        q("5316124c-97ff-4704-9541-e5e8c369b365", after(bisector([0, 1], [0, -1], [0.75, 0], box(2, 1.3), [[-2, 0], [2, 0]], ["i", "−i"])), { faster: "1 + iz = i(z − i). So z is as far from i as from −i: the real axis." }),
        q("c7a6f5f7-1da3-49e6-9d11-bcbdf4dc9508", after(argand("A circle of centre −2 and radius root 28.", { x: [-10, 6], y: [-6, 6] }, ring(-2, 0, Math.sqrt(28)), dot(-2, 0, "−2"))), { trap: "z z̄ and |z|² are equal: they add to 2(x² + y²), they do not cancel." }),
      ],
      build: [
        ask("Right angle", r`$\frac{z_1}{z_2}$ is purely imaginary. What angle is between $z_1$ and $z_2$?`, "90°.", undefined, after(argand("Two arrows at a right angle.", { x: [-3, 4], y: [-1, 3] }, z(3, 1, "z₂"), [...z(-1, 3, "z₁")]))),
        idea("Purely imaginary quotient", r`|z_1+z_2| = |z_1-z_2| \iff \frac{z_1}{z_2}\ \text{purely imaginary}`, ["The two diagonals are equal only in a rectangle.", "Purely real: imaginary part 0.", "Purely imaginary: real part 0."], argand("A rectangle on z₁ and z₂ with equal diagonals.", { x: [-1, 5], y: [-0.5, 3] }, [...z(4, 0, "z₁"), ...z(0, 2.5, "z₂")], [seg([4, 0], [4, 2.5]), seg([0, 2.5], [4, 2.5])], [seg([0, 0], [4, 2.5], { dashed: true }), seg([4, 0], [0, 2.5], { dashed: true })])),
        q("0cf5be92-2e68-4666-90a5-2d4109ec575d", after(argand("z on the circle of radius 1, joined to −1 and 1 at a right angle.", box(2, 1.4), ring(0, 0, 1), [dot(-1, 0, "−1"), dot(1, 0, "1")], [dot(...at(60), "z"), seg(at(60), [-1, 0]), seg(at(60), [1, 0])])), { faster: r`Try $z = i$: $\frac{i-1}{i+1} = i$, and $|i| = 1$.` }),
        q("71566340-fdf0-4b7c-9658-eae2b2553e55", after(argand("Z₁ = 4i and Z₂ = 3: sum and difference have the same length.", { x: [-4, 4], y: [-0.5, 4.5] }, z(3, 4, "sum"), z(-3, 4, "difference"))), { faster: r`Take $Z_2 = 3$, $Z_1 = 4i$: $|3+4i|$ and $|4i-3|$ are both 5.` }),
        q("4529b904-afdd-41f6-bf37-4cba129f0276", after(argand("The parabola x² = 1 − 2y, opening downwards.", box(3.5, 2), path((u) => [u, (1 - u * u) / 2], -2.2, 2.2), dot(0, 0.5, "0.5"))), { trap: "Re(iz) is −y, not x. Multiply i into x + iy first." }),
      ],
      exam: [
        q("47f7748f-de22-4166-bdc0-844666002769", after(mirror(2, -Math.sqrt(3), { x: [-1, 5], y: [-2.5, 2.5] }, ["2−i√3", "2+i√3"])), { faster: "Real coefficients: the other root is the conjugate. Sum 4 = −a, product 7 = b." }),
        q("12dd2ccb-7d4a-4206-884c-5073b7068d7e", after(bisector([0, 2], [0, -2], [1.5, 0], box(4, 2.6), [[-4, 0], [4, 0]], ["λi", "−λi"])), { trap: "Halfway between λi and −λi is the real axis, not the line y = x." }),
        q("f03e2bd1-1bc0-4fec-936b-26ae27f4bbef", after(argand("The roots 0, 2, 2ω and 2ω².", box(4, 2.6), ring(0, 0, 2), [dot(0, 0, "0"), dot(2, 0, "2")], [dot(...at(120, 2), "2ω"), dot(...at(240, 2), "2ω²")])), { trap: "z = 0 is a root too. Do not cancel |z| and lose it." }),
        challenge("2bffd8f8-321c-47ed-b285-2e9231ee32a7", after(argand("z = 4/3 + i, of length 5/3.", { x: [-1, 3], y: [-0.5, 1.5] }, z(4 / 3, 1, "z"), [seg([0, 0], [4 / 3, 0]), seg([4 / 3, 0], [4 / 3, 1], { says: "1" })])), { trap: "|z| is real, so the i on the right comes only from z: y = 1." }),
      ],
      close: [
        wrong("Line or circle?", r`$|z-3| = |z-5|$ is a circle`, "Equal distances from two points make a line: x = 4.", bisector([3, 0], [5, 0], [4, 1.5], { x: [0, 8], y: [-2, 2.5] }, [[4, -2], [4, 2.5]], ["3", "5"])),
        recap("|z − a| = r is a circle.", "|z − a| = |z − b| is a line.", "Purely imaginary: real part 0.", "Real coefficients: roots come as z and z̄."),
        ...homework("60dcff15-46c9-4a99-bb26-ad7d39703ca6", "0ea0d567-1b8d-43de-915f-5c3accf1c6ed", "dd5ab765-bb31-4d8d-9327-653963c84ff6", "c1982b1c-6ad5-44f9-9bd1-da63b6bf5d8d", "5d827f20-0555-4f6e-870c-bf2d6aa34053", "52c51104-f97a-4163-8e54-cacf42a2368d"),
      ],
    },
  ],
);

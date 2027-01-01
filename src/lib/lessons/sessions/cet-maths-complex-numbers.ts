import { coords, dot, note, path, ring, seg, type Item, type View } from "../coordinateFigures";
import { numbers } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];

/** The Argand plane: across is the real part, up is the imaginary part. */
const argand = (alt: string, view: View, ...items: (Item | Item[])[]) => coords(alt, view, ...items);
const box = (n: number, m = n): View => ({ x: [-n, n], y: [-m, m] });
/** A number as an arrow from 0, with its name. */
const z = (x: number, y: number, says = ""): Item[] => [seg([0, 0], [x, y]), dot(x, y, says)];
const at = (deg: number, rad = 1): P => [rad * Math.cos((deg * Math.PI) / 180), rad * Math.sin((deg * Math.PI) / 180)];
const polar = (deg: number, rad: number, says = "") => z(...at(deg, rad), says);
/** The turn from one angle to another, drawn as an arc. */
const turn = (from: number, to: number, rad: number): Item => path((u) => at(u, rad), from, to);
const dashed = (a: P, b: P): Item => seg(a, b, { dashed: true });
/** Points at one distance from two others: the line, with one point on it tied to both. */
const halfway = (alt: string, view: View, a: P, b: P, says: [string, string], ends: [P, P], on: P) =>
  argand(alt, view, [dot(...a, says[0]), dot(...b, says[1])], seg(...ends), [dot(...on, "z"), dashed(on, a), dashed(on, b)]);
/** A circle of centre c and radius rad, with one point z on it. */
const round = (alt: string, view: View, c: P, rad: number, says: string, deg = 40) => {
  const on: P = [c[0] + at(deg, rad)[0], c[1] + at(deg, rad)[1]];
  return argand(alt, view, [ring(c[0], c[1], rad), dot(...c, says)], [dot(...on, "z"), seg(c, on)]);
};
/** 1, ω and ω² on the circle of radius 1. */
const omega = () =>
  argand(
    "1, ω and ω² on a circle, 120 degrees apart.",
    box(2, 1.4),
    ring(0, 0, 1),
    [dot(1, 0), note(1.3, 0.22, "1")],
    [dot(...at(120)), note(...at(120, 1.3), "ω")],
    [dot(...at(240)), note(...at(240, 1.3), "ω²")],
    [seg(at(0), at(120)), seg(at(120), at(240)), seg(at(240), at(0))],
  );

/** MHT-CET Complex Numbers. From /notes/mht-cet-maths/complex-numbers and the past questions. */
export const CET_MATHS_COMPLEX_NUMBERS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Complex Numbers", slug: "cet-maths-complex-numbers" },
  [
    {
      title: "Powers of i and the form x + iy",
      goal: "Find high powers of i, use the conjugate, and equate real and imaginary parts.",
      recall: [
        ask("Meet i", "$i^2 = -1$. What are $i^3$ and $i^4$?", "$i^3 = -i$ and $i^4 = 1$.", undefined, after(numbers(["i¹ = i", "i² = −1", "i³ = −i", "i⁴ = 1"], (_, k) => k > 1, 4))),
        ask("Like brackets", "Multiply $(2+3i)(1-i)$.", "5 + i.", r`$2 - 2i + 3i - 3i^2$, and $-3i^2 = 3$.`, after(argand("2 + 3i, 1 − i and their product 5 + i.", { x: [-1, 6], y: [-2, 4] }, z(2, 3, "2+3i"), z(1, -1, "1−i"), z(5, 1, "5+i")))),
      ],
      basic: [
        ask("A big power", "What is $i^{35}$?", "−i.", "35 = 32 + 3, so it is $i^3$.", after(numbers(["i³²", "i³³", "i³⁴", "i³⁵"], (_, k) => k === 3, 4))),
        idea("The cycle of i", r`i^{4k+r} = i^{r}`, ["Divide the power by 4 and keep the remainder.", "Remainder 0, 1, 2, 3 gives 1, i, −1, −i.", "Four powers in a row add to 0.", r`$\frac1i = -i$.`], argand("The powers of i turn a quarter turn each: 1, i, −1, −i.", box(2, 1.4), ring(0, 0, 1), dot(1, 0, "1"), [dot(0, 1, "i"), turn(10, 80, 0.55)], [dot(-1, 0, "−1"), turn(100, 170, 0.55)], [dot(0, -1, "−i"), turn(190, 260, 0.55)])),
        q("4a0ced73-2da9-4a1a-83fe-06e93a491173", after(numbers(["i", "−1", "−i", "1", "sum 0"], (_, k) => k === 4, 5)), { faster: "Each sum is four powers in a row, so each is 0." }),
        q("24f77121-68e5-4711-95ab-9f1f0371a535", after(argand("−1 − i and its cube 2 − 2i.", { x: [-3, 4], y: [-3, 1] }, z(-1, -1, "−1−i"), z(2, -2, "2−2i"))), { trap: "Writing 1/i as i gives 2 + 2i, which is also an option." }),
      ],
      build: [
        ask("Mirror pair", "Multiply $(3+4i)(3-4i)$.", "25.", r`$9 - 16i^2 = 9 + 16$. No i is left.`, after(argand("3 + 4i and 3 − 4i, mirror images in the real axis.", { x: [-2, 7], y: [-5, 5] }, z(3, 4, "3+4i"), [...z(3, -4, "3−4i"), dashed([3, 4], [3, -4])]))),
        idea("Conjugate and equality", r`z\bar z = x^2+y^2,\qquad \frac{z_1}{z_2} = \frac{z_1\bar z_2}{z_2\bar z_2}`, [r`$\bar z = x - iy$: only the sign of i changes.`, "To divide, multiply top and bottom by the conjugate of the bottom.", "Two complex numbers are equal: real with real, imaginary with imaginary."], argand("z and its conjugate, mirror images in the real axis.", { x: [-1, 5], y: [-2.5, 2.5] }, z(3, 2, "z"), [...z(3, -2, "z̄"), dashed([3, 2], [3, -2])])),
        q("31694971-83f2-48cc-93cc-5a8b3ccc164d", after(argand("The conjugates 2 − i and 3 + 4i.", { x: [-1, 5], y: [-2, 5] }, z(2, -1, "2−i"), z(3, 4, "3+4i")))),
        q("582a084b-0be2-477d-9a80-ff74ad4ca69c", after(argand("z = −10 + 10i: its real part is minus its imaginary part.", { x: [-14, 4], y: [-2, 13] }, z(-10, 10, "z"), [dashed([-10, 10], [-10, 0]), dashed([-10, 10], [0, 10]), note(-10, -1.3, "−10"), note(1.8, 10, "10")])), { faster: r`With $w = 2i-1$: $\frac{2z}{n} = \frac{1+w}{1-w}$, so $z = \frac{n(-1+i)}{4}$. Im 10 gives $n = 40$.` }),
      ],
      exam: [
        idea("Two to remember", r`(1+i)^2 = 2i,\qquad (1-i)^2 = -2i`, [r`$\frac{1+i}{1-i} = i$ and $\frac{1-i}{1+i} = -i$.`, "Pair up the powers, then use the cycle of i.", "If n is general, try n = 1. If two options agree, try n = 2."], argand("1 + i and its square 2i; 1 − i and its square −2i.", box(4, 2.6), z(1, 1, "1+i"), [...z(0, 2, "2i"), turn(45, 90, 0.9)], z(1, -1, "1−i"), [...z(0, -2, "−2i"), turn(-90, -45, 0.9)])),
        q("7ff7ac96-0173-4637-a834-1d94e600f52b", { faster: "Put n = 1: i + i = 2i. Only one option gives 2i." }),
        q("81486b82-09e9-4adb-bb6c-390aa37dde40", after(numbers(["n = 1: 2", "n = 2: 2i", "n = 3: −2"], (_, k) => k === 0, 3)), { faster: "Try n = 1: (1 + i)(1 − i) = 2 is real, and no option is smaller." }),
        idea("A polynomial at a complex x", r`x = a+ib \Rightarrow x^2 - 2ax + a^2 + b^2 = 0`, [r`Write $x - a = ib$ and square.`, "Divide the polynomial by this quadratic.", "The remainder is the value."], argand("The two roots a + ib and a − ib of one real quadratic.", { x: [-1, 4], y: [-2.5, 2.5] }, z(2, 2, "a+ib"), [...z(2, -2, "a−ib"), dashed([2, 2], [2, -2])])),
        q("b6a87ad4-6836-44ac-ade1-b39c04977e61", after(argand("x = 5/(1 − 2i) is the point 1 + 2i.", { x: [-2, 4], y: [-1, 3] }, z(1, 2, "x=1+2i")))),
        challenge("9295bfb4-3524-45b9-b300-a516789ecf53", { trap: "Purely imaginary means the REAL part is 0. Making the imaginary part 0 gives θ = nπ, also an option." }),
      ],
      close: [
        wrong("The third power of i", r`$i^{35} = i^{3} = i$`, r`$i^{3} = i^2 \cdot i = -i$, so $i^{35} = -i$.`, numbers(["i", "−1", "−i", "1"], (_, k) => k === 2, 4)),
        recap("Powers of i repeat every 4.", "Divide with the conjugate of the bottom.", "Equal numbers: match real and imaginary parts.", r`$(1\pm i)^2 = \pm 2i$.`),
        ...homework("e1985172-0804-4656-b3e7-e48f842c8151", "9c403686-dcb0-41fd-8eb4-f65859e4711b", "7d995954-9e62-4202-9e38-ebb2c8faf200", "cbc42080-bdc4-48e8-8510-0221c78c2cdc", "03c45815-7448-4cc2-8cdc-b49c43b04803", "e9bc7013-57c5-4a79-a6e4-de8f7c7131e6"),
      ],
    },
    {
      title: "Modulus and locus",
      goal: "Work with the modulus, and read a circle or a line from a modulus equation.",
      recall: [
        ask("Length", "How far is $3+4i$ from 0?", "5.", r`$\sqrt{3^2+4^2}$.`, after(argand("3 + 4i: 3 across, 4 up, 5 long.", { x: [-1, 6], y: [-1, 5] }, z(3, 4, "3+4i"), [seg([0, 0], [3, 0]), seg([3, 0], [3, 4])]))),
      ],
      basic: [
        ask("Do not expand", "Find $|(3+4i)(5+12i)|$.", "65.", "5 × 13.", after(argand("Two arrows of lengths 5 and 13.", { x: [-2, 12], y: [-1, 13] }, z(3, 4, "5"), z(5, 12, "13")))),
        idea("Modulus", r`|z| = \sqrt{x^2+y^2}`, [r`$|z_1z_2| = |z_1||z_2|$ and $\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}$.`, r`$|z^n| = |z|^n$ and $|\sqrt z| = \sqrt{|z|}$.`, "A sum does not split this way."], argand("z = x + iy: the sides x and y and the length of z.", { x: [-1, 5], y: [-1, 4] }, z(4, 3, "z"), [seg([0, 0], [4, 0], { says: "x" }), seg([4, 0], [4, 3], { says: "y" })])),
        q("cea15998-702b-4942-87e5-d141b274a6ab", after(numbers(["|1+i|² = 2", "|1+2i|² = 5", "|1+3i|² = 10"], () => false, 3)), { faster: "Put n = 1: x + iy = 1 + i, and the left side is 2 = x² + y²." }),
        q("dbb3c165-64f6-4e91-8990-0e35a3e655f5", after(argand("z = 4/3 + i, of length 5/3.", { x: [-1, 3], y: [-0.5, 2] }, z(4 / 3, 1, "z"), [seg([0, 0], [4 / 3, 0]), seg([4 / 3, 0], [4 / 3, 1], { says: "1" })])), { faster: r`For $|z|+z = a+ib$: $|z| = \frac{a^2+b^2}{2a} = \frac{10}{6}$.`, trap: "5/4 fits a different right side. Read the right side first." }),
        q("535cd736-e7c1-4923-ae20-b368455abd23", after(argand("z = −2/5 + 4/5 i, in the second quadrant.", box(1.6, 1.1), z(-0.4, 0.8, "z"))), { faster: "With a > 0, z has a negative real part and a positive imaginary part. Only one option does." }),
      ],
      build: [
        ask("All at one distance", "Which points are 3 units from $2i$?", "A circle: centre (0, 2), radius 3.", r`In symbols, $|z - 2i| = 3$.`, after(round("A circle of centre 2i and radius 3.", { x: [-6, 6], y: [-2, 6] }, [0, 2], 3, "2i"))),
        idea("Circle", r`|z-a| = r`, ["Centre a, radius r.", r`$|z+1|$ means $|z-(-1)|$: the centre is −1.`, "A ratio of two distances, not 1, also gives a circle.", r`To check, put $z = x+iy$ and square.`], round("A circle of centre a and radius r.", { x: [-2, 6], y: [-1, 5] }, [2, 2], 2, "a")),
        q("5955f7ce-7e13-405e-9eb0-3dac3bdb9a3f", after(round("A circle of centre −1 and radius 1.", { x: [-3.5, 2], y: [-1.6, 1.6] }, [-1, 0], 1, "−1", 60)), { trap: "Centre (1, 0) comes from reading the sign in z + 1 the wrong way." }),
        q("f9bf1478-bc40-49fd-9bf7-4aedc60aa853", after(argand("A circle of centre 2i and radius root 3. Its lowest and highest points lie on the imaginary axis.", { x: [-4, 4], y: [-1, 4.5] }, ring(0, 2, Math.sqrt(3)), [dot(0, 1, "i"), dot(0, -1, "−i")], dot(0, 2, "2i"))), { faster: r`Put $z = iy$: $y+1 = \pm\sqrt3(y-1)$ gives $y = 2\pm\sqrt3$. Centre 2i, radius √3.` }),
        q("d3cc43c7-8357-4d12-9419-6aab0f0a8a00", after(halfway("The points 5i and −3, and the line halfway between them.", { x: [-6, 4], y: [-1, 6] }, [0, 5], [-3, 0], ["5i", "−3"], [[-5, 4.6], [2.5, 0.1]], [1, 1])), { faster: "The midpoint (−1.5, 2.5) must lie on the line. Only one option holds there.", trap: "38 in 100 MHT-CET students chose 3x − 5y − 8 = 0, a sign slip while squaring." }),
      ],
      exam: [
        idea("Line", r`|z-a| = |z-b|`, ["Same distance from a and b.", "It is the line halfway between them, at a right angle.", r`$\left|\frac{z-a}{z-b}\right| = 1$ is the same thing.`], halfway("Points a and b and the line halfway between them.", { x: [-4, 4], y: [-1, 4] }, [-2, 1], [2, 1], ["a", "b"], [[0, -0.5], [0, 3.8]], [0, 3])),
        q("059286ca-4901-4906-b506-5537811c75a1", after(halfway("The points 0 and i/3, and the line y = 1/6 between them.", { x: [-0.8, 0.8], y: [-0.2, 0.55] }, [0, 0], [0, 1 / 3], ["0", "i/3"], [[-0.7, 1 / 6], [0.7, 1 / 6]], [0.5, 1 / 6])), { trap: "Not every modulus equation is a circle. With ratio 1 the squares cancel." }),
        idea("Greatest and least |z|", r`|a| - r \le |z| \le |a| + r`, ["For z on the disc |z − a| ≤ r, with 0 outside.", "Go along the line from 0 through the centre.", "Greatest minus least = 2r."], argand("From 0 through the centre: the nearest and farthest points of a circle.", { x: [-1, 7], y: [-1, 5] }, ring(4, 3, 2), dot(4, 3, "a"), seg([0, 0], [5.6, 4.2]), [dot(2.4, 1.8, "least"), dot(5.6, 4.2, "greatest")])),
        q("84637a74-738c-4db6-9f96-4a4ca1cf0356", after(argand("A disc of centre 2 − i and radius 2, with its nearest and farthest points from 0.", { x: [-2, 6], y: [-3.5, 2] }, ring(2, -1, 2), dot(2, -1, "2−i"), seg([0, 0], [2 + 4 / Math.sqrt(5), -1 - 2 / Math.sqrt(5)]), [dot(2 - 4 / Math.sqrt(5), -1 + 2 / Math.sqrt(5)), note(-1, -0.6, "near")], dot(2 + 4 / Math.sqrt(5), -1 - 2 / Math.sqrt(5), "far"))), { faster: "0 is outside the disc, so greatest minus least is the diameter: 2 × 2.", trap: "2√5 is twice |2 − i|, not twice the radius." }),
        challenge("e945cfe4-2b09-4f55-b770-29f9bf3be8c2", after(argand("The four roots 4 + 3i, −4 + 3i, −4 − 3i and 4 − 3i are the corners of a rectangle.", box(6, 4), [seg([4, 3], [-4, 3]), seg([-4, 3], [-4, -3]), seg([-4, -3], [4, -3]), seg([4, -3], [4, 3])], [dot(4, 3, "4+3i"), dot(-4, -3, "−4−3i")]))),
      ],
      close: [
        wrong("The centre's sign", r`$|z+1| = 1$ has centre $(1, 0)$.`, r`$|z+1| = |z-(-1)|$, so the centre is $(-1, 0)$.`, round("A circle of centre −1 and radius 1 passes through 0.", { x: [-3.5, 2], y: [-1.6, 1.6] }, [-1, 0], 1, "−1", 120)),
        recap("Moduli multiply and divide; do not expand.", "|z − a| = r is a circle.", "|z − a| = |z − b| is a line.", "0 outside a disc: centre distance plus or minus r."),
        ...homework("8b8503ba-fdc4-4596-89a4-05a5b74863fa", "df6bf26e-bc3b-40ac-b9b0-13609d7d6d21", "60032f8f-340a-4e4d-87e5-2f5850e8cf68", "7d1da260-8018-4cc3-a1d5-2aa431787dd5", "d52a37bd-7499-4773-8470-a85a590d2ad6", "cc2ff9a2-04a7-4a5e-b3f2-11f13e0387ec"),
      ],
    },
    {
      title: "Argument, De Moivre and ω",
      goal: "Find the angle of a complex number, raise it to high powers, and use the cube roots of unity.",
      recall: [
        ask("Angles on the plane", "What angle do $i$ and $-1$ make with the positive real axis?", r`$\frac{\pi}{2}$ and $\pi$.`, undefined, after(argand("i at a quarter turn and −1 at a half turn.", box(2, 1.4), [...z(0, 1, "i"), turn(0, 90, 0.5)], [...z(-1, 0, "−1"), turn(0, 180, 0.8)]))),
      ],
      basic: [
        ask("Quadrant first", "What is the angle of $-1+i$?", r`$\frac{3\pi}{4}$.`, "Quadrant 2, 45° short of π.", after(argand("−1 + i at 135 degrees.", box(2, 1.4), [...z(-1, 1, "−1+i"), turn(0, 135, 0.6)]))),
        idea("Argument", r`z = r(\cos\theta + i\sin\theta) = re^{i\theta}`, [r`$\alpha = \tan^{-1}\left|\frac{y}{x}\right|$.`, r`Quadrants 1 to 4: $\alpha,\ \pi-\alpha,\ \pi+\alpha,\ 2\pi-\alpha$.`, r`Principal value: in $(-\pi, \pi]$, so subtract $2\pi$ if needed.`, "For a fraction, make the bottom real first."], argand("One reference angle in each of the four quadrants.", box(2.4, 1.6), polar(35, 1.4, "α"), polar(145, 1.4, "π−α"), polar(215, 1.4, "π+α"), polar(325, 1.4, "2π−α"))),
        q("2cfda9a1-e93f-4b2e-bcc9-073f3a7b211c", after(argand("z = −1/2 + i√3/2 at 120 degrees.", box(2, 1.4), [...polar(120, 1, "z"), turn(0, 120, 0.4)])), { faster: "z is in quadrant 2. Only one option is there.", trap: "tan⁻¹(−√3) = −π/3 alone gives the angle of the wrong quadrant." }),
        q("62745006-e87f-49cd-b680-22441326f533", after(argand("The quotient is a multiple of 19 + 22i.", { x: [-5, 30], y: [-2, 25] }, z(19, 22, "19+22i")))),
      ],
      build: [
        ask("Turn twice", "$1+i$ has angle 45°. What is the angle of $(1+i)^2$?", "90°.", r`$(1+i)^2 = 2i$. Angles add.`, after(argand("1 + i at 45 degrees and its square at 90 degrees.", box(3, 2.4), z(1, 1, "1+i"), [...z(0, 2, "2i"), turn(45, 90, 0.9)]))),
        idea("De Moivre", r`(\cos\theta+i\sin\theta)^n = \cos n\theta + i\sin n\theta`, [r`$z^n$: size $r^n$, angle $n\theta$.`, "Multiply: angles add. Divide: angles subtract.", r`$\sin\theta + i\cos\theta = i(\cos\theta - i\sin\theta)$. Rewrite it first.`], argand("Powers of one number turn by the same angle each time.", box(2.4, 1.6), ring(0, 0, 1), polar(30, 1, "z"), polar(60, 1, "z²"), polar(90, 1, "z³"))),
        q("8732d3b8-359d-49fe-950b-18825116c173", after(argand("1 + i√3 has length 2 and angle 60 degrees.", box(3, 2.2), [...z(1, Math.sqrt(3), "1+i√3"), turn(0, 60, 0.6)])), { trap: "256 with 7π/3 has the right size, but 7π/3 points like π/3: the angle before the power." }),
        q("b576d097-afda-48c1-b053-b0b16e399547", after(argand("z at 30 degrees on the circle; z to the 69 is −i.", box(2, 1.4), ring(0, 0, 1), polar(30, 1, "z"), polar(270, 1, "−i"))), { faster: r`$z^{12} = 1$, so $z^{69} = z^{-3}$.` }),
        q("40077a87-8baa-4e74-b6f9-a00183eb4df6", { trap: "Reading sin θ + i cos θ as cos θ + i sin θ gives cos θ − i sin θ, option A. Take out i first." }),
      ],
      exam: [
        ask("Three cube roots", r`Solve $x^3 = 1$ using $(x-1)(x^2+x+1) = 0$.`, r`$1,\ \frac{-1 \pm i\sqrt3}{2}$.`, "Call the two new ones ω and ω².", after(omega())),
        idea("Cube roots of unity", r`\omega^3 = 1,\qquad 1+\omega+\omega^2 = 0`, ["Reduce every power by 3.", r`$1+\omega = -\omega^2$, $1+\omega^2 = -\omega$.`, r`$\frac1\omega = \omega^2 = \bar\omega$.`, r`$x^2+x+1=0$ has roots ω, ω². $x^2-x+1=0$ has roots −ω, −ω².`], argand("The arrows 1, ω and ω² joined tip to tail come back to 0.", { x: [-0.8, 1.8], y: [-0.4, 1.2] }, [seg(at(0, 0), at(0)), note(0.5, -0.22, "1")], [seg(at(0), at(60)), note(1.02, 0.52, "ω")], [seg(at(60), at(0, 0)), note(-0.22, 0.6, "ω²")], dot(0, 0))),
        q("aabd8756-1ea6-4fb3-9410-b638ccf530bc", after(numbers(["α²⁰²⁶ = ω", "β²⁰²⁶ = ω²", "sum −1"], (_, k) => k === 2, 3)), { faster: r`$\omega^n + \omega^{2n}$ is 2 if 3 divides n, else −1.` }),
        q("93140627-0b7a-4803-9a8c-aee135f6c36e", after(numbers(["ω", "−ω", "ω²", "−ω²", "+1"], (_, k) => k === 4, 5))),
        q("5e510c0d-ad56-4905-a6f8-e2cb4956a0ae", { trap: "(−2ω)⁴ = 16ω⁴ = 16ω. Do not drop the ω and write 16." }),
        challenge("862fa020-7b20-4367-8f45-b8051e1d1c31", { faster: "Put n = 1: the sum is only its first term, which is 2. Only one option gives 2." }),
      ],
      close: [
        wrong("Angle from the ratio alone", r`$\arg(-1+i) = \tan^{-1}(-1) = -\frac{\pi}{4}$`, r`$-1+i$ is in quadrant 2: the angle is $\frac{3\pi}{4}$.`, argand("−1 + i and 1 − i are opposite points.", box(2, 1.4), z(-1, 1, "−1+i"), z(1, -1, "1−i"))),
        recap("Plot the point, then take the angle.", "Powers: size to the n, angle times n.", "ω³ = 1 and 1 + ω + ω² = 0."),
        ...homework("47b23ecd-1985-4378-8a04-f2673c415f45", "26bb615a-8015-47b6-9835-5d8e58bade6f", "42b241a6-5e1a-4ce8-bb96-12f5559ab049", "0fb5754b-2fb8-45fc-8b31-481e9cf7f0f9", "22393102-a827-4fc7-863c-735ab090cd0e", "f1b09046-3fe7-48b8-8f5a-43f6459053c3"),
      ],
    },
  ],
);

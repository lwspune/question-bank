import { circle, figure, line, poly, rightAngle, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { angleTriangle, triangleABC, triangleCircle } from "../triangleFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const rad = (deg: number) => (deg * Math.PI) / 180;
type Three = [string, string, string];
/** A triangle true to its angles at A, B and C. `says` is written on BC, CA, AB. */
const shaped = (A: number, B: number, C: number, says: Three = ["a", "b", "c"]) =>
  triangleABC({ sides: [Math.sin(rad(A)), Math.sin(rad(B)), Math.sin(rad(C))], says });
const sides = (a: number, b: number, c: number, says?: Three, right = false) => triangleABC({ sides: [a, b, c], says: says ?? [`${a}`, `${b}`, `${c}`], right });
/** The angles themselves marked, B at the lower left. */
const angles = (B: number, C: number, says: Three) => angleTriangle(B, C, { says });
/** The circle of radius 1 with its centre, a chord and the two radii, the angle at the centre `theta` degrees. */
const chord = (theta: number) => {
  const [cx, cy, R] = [280, 130, 100];
  const at = (deg: number): [number, number] => [cx + R * Math.sin(rad(deg)), cy - R * Math.cos(rad(deg))];
  const [p, m] = [at(180 - theta / 2), at(180 + theta / 2)];
  return figure(
    "A chord of a circle with the two radii to its ends",
    250,
    circle(cx, cy, R),
    circle(cx, cy, 4, { fill: 1 }),
    line([cx, cy], p, { step: 1 }),
    line([cx, cy], m, { step: 1 }),
    line(p, m, { step: 2 }),
    words(cx + 12, cy - 8, "O", { side: "start" }),
    words(cx, cy + 30, "θ", { bold: true, step: 1 }),
    words(cx, p[1] + 20, "chord", { bold: true, step: 2 }),
  );
};
/** An angle A at the circle and 2A at the centre, on the same chord. */
const centre = (A: number) => {
  const [cx, cy, R] = [280, 148, 110];
  const at = (deg: number): [number, number] => [cx + R * Math.sin(rad(deg)), cy - R * Math.cos(rad(deg))];
  const [B, C, V] = [at(180 + A), at(180 - A), at(0)];
  return figure(
    "An angle at the circle and the angle at the centre on the same chord",
    280,
    circle(cx, cy, R),
    line(V, B), line(V, C), line(B, C),
    line([cx, cy], B, { step: 1 }), line([cx, cy], C, { step: 1 }),
    words(V[0], V[1] - 12, "A", { bold: true }), words(B[0] - 14, B[1] + 8, "B", { bold: true }), words(C[0] + 14, C[1] + 8, "C", { bold: true }),
    words(cx, cy - 12, "O", { bold: true }),
    words(V[0], V[1] + 34, "α", { bold: true }),
    words(cx, cy + 30, "β = 2α", { bold: true, step: 2 }),
  );
};
/** A regular n-sided polygon with its inner circle, radius drawn to a side. */
const regular = (n: number) => {
  const [cx, cy, R] = [280, 128, 108];
  const at = (i: number): [number, number] => [cx + R * Math.sin((2 * Math.PI * (i + 0.5)) / n + Math.PI), cy - R * Math.cos((2 * Math.PI * (i + 0.5)) / n + Math.PI)];
  const points = Array.from({ length: n }, (_, i) => at(i));
  const inner = R * Math.cos(Math.PI / n);
  return figure(
    `A regular polygon with ${n} sides and the circle inside it`,
    262,
    poly(points, { fill: 0 }),
    circle(cx, cy, inner, { step: 1 }),
    line([cx, cy], [cx, cy + inner], { step: 2 }),
    line([cx, cy], points[n - 1], { dashed: true, step: 3 }),
    rightAngle([cx, cy + inner], [cx, cy], points[0], { step: 3 }),
    words(cx + 12, cy + inner / 2, "r", { side: "start", bold: true, step: 2 }),
    words(cx, cy + inner + 18, "side", { step: 2 }),
  );
};

/** NDA Properties of Triangle. From /notes/nda-maths/properties-of-triangle and the past questions. */
export const NDA_TRIANGLE = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Properties of Triangle", slug: "nda-triangle" },
  [
    {
      title: "The sine rule",
      goal: "Turn angles into sides, and sides into angles.",
      recall: [
        ask("Third angle", r`Two angles are $40^\circ$ and $75^\circ$. What is the third?`, r`$65^\circ$.`, undefined, angles(40, 75, ["?", "40°", "75°"])),
        ask("Sine values", r`What are $\sin 30^\circ$, $\sin 60^\circ$, $\sin 90^\circ$?`, r`$\frac12$, $\frac{\sqrt3}{2}$, $1$.`, undefined, shaped(90, 60, 30, ["1", "√3/2", "1/2"])),
      ],
      basic: [
        ask("Try it", r`Angles $30^\circ, 60^\circ, 90^\circ$. The smallest side is 1. Find the others.`, r`$\sqrt3$ and $2$.`, undefined, shaped(90, 60, 30, ["2", "√3", "1"])),
        idea("The sine rule", r`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`, [r`Each side goes with the angle facing it.`, r`So $a:b:c = \sin A:\sin B:\sin C$.`, r`$R$ is the radius of the outer circle.`], triangleCircle([4, 3, 2.5], "around")),
        q("b56b1729-c69e-440a-aa52-f5dbd88f627c", after(shaped(90, 60, 30, ["2", "√3", "1"])), { trap: r`Sides are not in the ratio of the angles. Use the sines.` }),
        q("793b1627-e00a-49c5-b378-6cfd49077659", angles(30, 30, ["120°", "30°", "30°"]), { faster: r`Longest side faces $120^\circ$: the other two are $3/\sqrt3 = \sqrt3$ each.` }),
        q("9290f435-303e-42a1-80db-2e7cfb4cda5c", angles(36, 126, ["18°", "36°", "126°"]), { trap: r`The smallest side faces $18^\circ$, so use $\frac{\sin 126^\circ}{\sin 18^\circ}$.` }),
        q("4dfbde97-b43e-44a4-98d0-c6e307d979cd", sides(2, 3, Math.sqrt(5), ["2", "3", ""], true)),
      ],
      build: [
        ask("Find R", r`$a = 10$ cm and $A = 30^\circ$. What is $R$?`, r`$2R = \frac{10}{1/2} = 20$, so $R = 10$.`, undefined, triangleCircle([1.5, 2.4, 2.2], "around")),
        q("c7a17945-6454-4838-8685-e4020416aa31", angles(45, 60, ["75°", "45°", "60°"]), { faster: r`Take $2R = 1$: each side is its sine. $2\sin75^\circ - \sin45^\circ = \sqrt2 \sin60^\circ$.` }),
        q("f90c8cbb-ab31-4ff6-9be8-c592495b57e3", after(angles(60, 45, ["75°", "60°", "45°"])), { trap: r`Angles in AP give $B = 60^\circ$, not $A$.` }),
        q("800d4df8-c084-42f4-9721-1881a61e4792", triangleCircle([4, 3, 3.5], "around"), { trap: r`The radius is $10$, not $10/2$: $\frac{a}{\sin A} = 2R$.` }),
      ],
      exam: [
        q("44c46d04-85cc-42b0-b973-a51501da7ca8", angles(75, 60, ["45°", "75°", "60°"]), { faster: r`Take $2R = 1$: $a,b,c = \sin45^\circ, \sin75^\circ, \sin60^\circ$.` }),
        q("4d7e27ca-486a-4653-8e1a-20285035a14c", undefined, { faster: r`$a^2 : c^2 = 2 : 3$ leaves A and D. $B = 75^\circ$ is the largest, so $b^2 > c^2$: A.` }),
        q("0037ca62-ef3b-4276-9558-246cff046ae1", centre(55), { faster: r`$\beta = 2\alpha$, and $\cos2\alpha = \frac{1-\tan^2\alpha}{1+\tan^2\alpha}$.` }),
        challenge("95db3237-bce0-4139-a99a-6c6098f02cea", undefined, { faster: r`Try $p = q$: then $A = B$ and $\sin x = 0$. Only $\frac{(p-q)\sin\alpha}{p+q}$ gives 0.` }),
      ],
      close: [
        wrong("Angles as sides", r`Angles $1:2:3$, so sides are $1:2:3$`, r`Sides follow the sines: $1:\sqrt3:2$.`, shaped(90, 60, 30, ["2", "√3", "1"])),
        recap("a ÷ sin A = 2R.", "Angles in a ratio: find them first.", "Sides follow sines, not angles.", "Longest side faces the largest angle."),
        ...homework("db92f7ec-c837-4180-bb2c-ae3836d99b5b", "f9ef6447-c075-440c-8599-e7b7392e8911", "b00ca548-2871-43ae-bf23-e1fd1c54d341", "8ad1552e-a3b6-4eca-9045-eeefb430fa60", "8721506d-dee2-49ef-a21a-d5dae38043cd", "ae0a24d2-b8d3-4430-9d06-1888b84279d7"),
      ],
    },
    {
      title: "Cosine rule, area and circles",
      goal: "Find angles from sides, then area, R and r.",
      recall: [
        ask("Right triangle", r`Sides $5, 12, 13$. Which angle is $90^\circ$?`, "The one facing 13.", undefined, sides(5, 12, 13, undefined, true)),
        ask("Half product", r`Sides $6$ and $8$ with $30^\circ$ between them. What is the area?`, r`$\frac12\cdot6\cdot8\cdot\frac12 = 12$.`, undefined, sides(6, 8, Math.sqrt(100 - 48 * Math.sqrt(3)), ["6", "8", ""])),
      ],
      basic: [
        ask("Try it", r`Sides $3, 4, 5$: what is $\cos$ of the angle facing 5?`, r`$\frac{9+16-25}{24} = 0$, so it is $90^\circ$.`, undefined, sides(3, 4, 5, undefined, true)),
        idea("The cosine rule", r`\cos C = \frac{a^2+b^2-c^2}{2ab}`, ["Opposite side is the one subtracted.", "Negative cosine means an obtuse angle.", r`$\cos = -\frac12$ means $120^\circ$.`], sides(3, 5, 7)),
        q("bef5d532-6816-408d-8463-ce2979151827", sides(5, 7, 3, ["5", "7", "3"]), { trap: r`$B$ faces $CA = 7$, the longest side.` }),
        q("3aa7f47e-0365-4935-92a3-78b56478c95a", after(sides(5, 7, 3, ["5", "7", "3"])), { faster: r`Obtuse angle $B$ means $A + C = 60^\circ$, which is acute.` }),
        q("7c9ce9a7-e08e-4eca-b0db-6949af27ead7", sides(5, 7, 3, ["5", "7", "3"]), { faster: r`$\frac12\cdot3\cdot5\cdot\sin120^\circ$.` }),
        q("e6a17968-ca4e-4dd9-a040-ca681c35232c", shaped(120, 40, 20, ["√(m²+n²+mn)", "m", "n"]), { faster: r`Try $m = n = 1$: sides $1,1,\sqrt3$, angles $30, 30, 120$. So $60^\circ$.` }),
      ],
      build: [
        idea("Area, R and r", r`\Delta = \tfrac12 ab\sin C = \frac{abc}{4R} = rs`, [r`$s$ is half the perimeter.`, r`$r = \frac{\Delta}{s}$, $R = \frac{abc}{4\Delta}$.`, r`Three sides: $\Delta = \sqrt{s(s-a)(s-b)(s-c)}$.`], triangleCircle([4, 3, 2.5], "inside")),
        q("a13b4307-c04e-485d-a135-a3ab450c5b05", sides(10, Math.sqrt(116 - 40 * Math.sqrt(3)), 4, ["10", "", "4"]), { faster: r`$\frac12\cdot10\cdot4\cdot\sin30^\circ$.` }),
        q("981698e0-4343-4f97-87e9-df8f2d17c689", shaped(60, 60, 60, ["6", "6", "6"]), { faster: r`$\tan A = \tan B = \tan C$: equilateral. Area $\frac{\sqrt3}{4}\cdot36$.` }),
        q("79f34968-571a-4e5d-8896-87765eb6b6c3", triangleCircle([14, 15, 13], "inside")),
        q("790008fc-8ba6-48d7-802c-1f8ae27ecee1", triangleCircle([3, 7, 8], "inside"), { trap: "The answer is R : r, so put the bigger one first." }),
      ],
      exam: [
        q("b9667d22-b6da-4750-a156-60efe1bf34e1", sides(4, 3, 2), { faster: r`$\cos C = \frac78$, then $4c^3 - 3c$.` }),
        q("11e512fa-3d3d-4c46-b378-aa16ed9a6c2f", triangleCircle([6, 5, 5], "inside"), { faster: r`Height is $4k$ (a 3, 4, 5 triangle), so $r = \frac{12k^2}{8k} = \frac{3k}{2}$.` }),
        q("d051e8b1-e23b-4cdf-b251-7433cab955f3", sides(3, 4, 5, ["a", "b", "c"]), { faster: r`Try $a,b,c = 3,4,5$: $s = 6$, $\frac{s}{s-b} = 3$.` }),
        q("8b81623d-d830-4975-9e51-f96d7239638d", sides(5, 6, 4, ["a", "b", "c"]), { faster: r`Right triangle $3,4,5$ with $A = 90^\circ$: $p(p-2a) = 24$ and $q = 6$, so $4q$.` }),
        challenge("bb231d43-bae1-4b33-a7d6-6341ba4bd90e", regular(12), { faster: r`Diameter is $\cot 15^\circ = 2+\sqrt3$.` }),
      ],
      close: [
        wrong("Which side is opposite", r`$\cos B$ uses $b$ and $c$ as the two sides`, r`$\cos B = \frac{a^2+c^2-b^2}{2ac}$: subtract the side facing $B$.`, sides(3, 5, 7, ["c", "a", "b"])),
        recap("Three sides: cosine rule.", "Cos negative: obtuse.", "r = Δ ÷ s and R = abc ÷ 4Δ.", "For a free triangle, try a simple one."),
        ...homework("40375d01-f9b4-4228-b758-839c69837dae", "e03c0085-e6a6-42e2-bdfd-127a3e24b6de", "a0579faa-8ec3-418d-accd-75dce219f38f", "aef6c2ac-d275-4cce-8221-ac58e0d37f01", "ce76b61d-39af-4c0f-b3fa-49c1690fd2fd", "428dd9d4-53c2-480f-a3f8-037ae78f271e"),
      ],
    },
    {
      title: "Identities with A + B + C = π",
      goal: "Use the angle sum to reduce sin, cos and tan expressions.",
      recall: [
        ask("Supplement", r`$\sin(180^\circ - \theta) = ?$ and $\cos(180^\circ - \theta) = ?$`, r`$\sin\theta$ and $-\cos\theta$.`, undefined, angles(70, 50, ["A", "B", "C"])),
        ask("Half angle", r`If $B + C = 180^\circ - A$, what is $\frac{B+C}{2}$?`, r`$90^\circ - \frac A2$.`, undefined, angles(70, 50, ["60°", "70°", "50°"])),
      ],
      basic: [
        ask("Try it", r`In a triangle $A = 60^\circ$. What is $\sin(B+C)$?`, r`$\sin120^\circ = \frac{\sqrt3}{2}$, the same as $\sin A$.`, undefined, angles(70, 50, ["60°", "", ""])),
        idea("The angle sum", r`\sin\tfrac{B+C}{2} = \cos\tfrac A2,\quad \sin(B+C) = \sin A`, [r`$\cos(B+C) = -\cos A$.`, r`$\tan(B+C) = -\tan A$.`, "Half sums turn sin into cos."], angles(60, 60, ["A", "B", "C"])),
        q("372da98a-744d-4aeb-8f1d-1225d948723e", after(angles(60, 50, ["A", "B", "C"])), { faster: r`At $60^\circ$ each, 3 fails and 4 fails ($\tan120^\circ \ne -\cot60^\circ$). Only 1 and 2.` }),
        idea("Sum equals product", r`\tan A+\tan B+\tan C = \tan A\tan B\tan C`, ["True only when A + B + C = 180°.", r`Divide by the product: cots add in pairs to 1.`]),
        q("971d53bc-014b-44c1-ba4a-69665e9bc294", angles(60, 50, ["70°", "60°", "50°"]), { faster: r`Sum equals product, so the product of tans is $k$.` }),
        q("71080148-6ac4-4a33-9219-8c63260ad810", angles(70, 60, ["50°", "70°", "60°"]), { trap: "tan product positive means all three are acute." }),
      ],
      build: [
        ask("Spot it", r`$A = 90^\circ$. What is $\cos2A + \cos2B + \cos2C$?`, r`$-1 + \cos2B + \cos(180^\circ - 2B) = -1$.`, undefined, sides(5, 4, 3, undefined, true)),
        idea("Right triangle test", r`\cos2A+\cos2B+\cos2C = -1-4\cos A\cos B\cos C`, [r`Value $-1$ means a $90^\circ$ angle.`, r`Also $\sin^2A+\sin^2B+\sin^2C = 2$.`, "Test with 3, 4, 5 when stuck."], sides(5, 4, 3, undefined, true)),
        q("473cfe1f-696d-44f0-a46c-95362d6e9798", after(sides(63, 65, 16, ["63", "65", "16"], true)), { faster: r`$16^2+63^2 = 65^2$: a right triangle, so the sum is $-1$.` }),
        q("2e4bd581-cdc3-49ca-9669-742c64f5e749", after(sides(5, 4, 3, ["a", "b", "c"], true)), { faster: r`Put $\sin^2$ sum $= s$: cos sum is $3-s$, so $s = 2$.` }),
        q("ebdff27e-1d77-4b18-beaf-91e96aab40a5", undefined, { trap: r`It says one angle is $90^\circ$, so one cosine is 0.` }),
      ],
      exam: [
        q("2674c37d-01b4-4737-bbdb-911344c17016", after(triangleABC({ sides: [5, 4, 3], says: ["r", "p", "q"], names: ["R", "P", "Q"], right: true })), { faster: r`$\frac P2 + \frac Q2 = 45^\circ$, so sum of roots $= 1 -$ product.` }),
        q("afc74373-cb7a-4a02-a6d8-dff336fe36b5", after(angles(64.5, 25.5, ["90°", "2α", "2β"])), { faster: r`$\tan(\alpha+\beta) = \frac{6/7}{6/7} = 1$.` }),
        q("5360db46-5e71-49d1-b07e-dccdf008a8da", angles(67, 76, ["", "", ""]), { faster: r`$\sum\tan\frac A2\tan\frac B2 = 1$: $\frac29 + t = 1$.` }),
        challenge("c675eeb0-24e6-4f6b-ae56-4e9186c2dd9c", after(angles(70, 60, ["A", "B", "60°"])), { faster: r`Try $A = B = 60^\circ$: the value is $\frac{1/2 + 1/2}{1} = 1$.` }),
      ],
      close: [
        wrong("cos sign", r`$\cos(B+C) = \cos A$`, r`$\cos(B+C) = -\cos A$.`, angles(60, 60, ["A", "B", "C"])),
        recap("sin(B+C) = sin A, cos(B+C) = −cos A.", "tan sum = tan product.", "cos 2A sum = −1: right triangle.", "Test with equal or 3-4-5 triangles."),
        ...homework("bc0de693-90ce-4eba-9e27-f924102a4161", "c581967a-3f6f-435a-87fc-f23d95fdb469", "af2e06e7-ae10-4862-9f76-016add326d17", "80256463-3f4f-4067-b44c-5bf9d32d0306", "35b35a10-80c9-425e-8ef5-6de6a02bcc42", "7b601158-7da2-4d57-bb5e-c337085fb2ed"),
      ],
    },
  ],
);

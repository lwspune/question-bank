import { circle, columns, figure, line, words } from "../figures";
import { triangle } from "../geometry";
import { graph } from "../graphFigures";
import { withAnswer as after } from "../pictures";
import { curve } from "../trigFigures";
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
  const [ox, oy, R] = [280, 140, 100];
  const at = (d: number, far = R): [number, number] => [ox + far * cos(d), oy - far * sin(d)];
  return figure(
    alt,
    286,
    circle(ox, oy, R, { fill: 0 }),
    line([ox - R - 30, oy], [ox + R + 30, oy]),
    line([ox, oy - R - 16], [ox, oy + R + 16]),
    list.flatMap(([d, says], i): Shape[] => {
      const [x, y] = at(d);
      const [lx, ly] = at(d, R + 22);
      return [
        line([ox, oy], [x, y], { step: i + 1 }),
        circle(x, y, 7, { fill: 1, step: i + 1 }),
        words(lx, ly, says, { side: cos(d) > 0.3 ? "start" : cos(d) < -0.3 ? "end" : "middle", bold: true, step: i + 1 }),
      ];
    }),
  );
}

export const CET_MATHS_TRIGONOMETRY_II = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Trigonometry - II", slug: "cet-maths-trigonometry-ii" },
  [
    {
      title: "Sin, cos and tan of a sum",
      goal: "Open up A + B and A − B, join two terms into one, and use a fixed angle sum.",
      recall: [
        ask("Known values", r`$\sin 30^\circ$, $\cos 30^\circ$ and $\cos 45^\circ$?`, r`$\frac12$, $\frac{\sqrt3}{2}$, $\frac{1}{\sqrt2}$.`, undefined, after(tri(30, "√3", "1", "2"))),
        ask("Can we split it?", r`Is $\sin 90^\circ$ equal to $\sin 30^\circ + \sin 60^\circ$?`, r`No. It is 1, but the sum is about 1.37.`, undefined, after(columns(["sin 90°", [[1, "1"]]], ["sin 30° + sin 60°", [[0.5, "0.5"], [0.866, "0.87"]]]))),
      ],
      basic: [
        ask("Try it", r`Find $\cos 75^\circ$ using 45° and 30°.`, r`$\frac{\sqrt6-\sqrt2}{4}$.`, r`$\cos45^\circ\cos30^\circ - \sin45^\circ\sin30^\circ$.`, after(spokes("A spoke at 45 degrees, then 30 more to reach 75.", [45, "45°"], [75, "75°"]))),
        idea("The sum formulas", r`\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B`, [r`$\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$.`, "In cos the sign flips.", r`$\tan(A\pm B)=\dfrac{\tan A\pm\tan B}{1\mp\tan A\tan B}$.`, r`$\cos x - \sin x = \sqrt2\cos(x+45^\circ)$.`], spokes("Angle A with angle B added on top of it.", [35, "A"], [80, "A + B"])),
        q("a08e601a-e160-4d6a-bf19-1865e613a705", curve((d) => cos(d) - sin(d), 0, 90, [[15, "15°"], [45, "0"]]), { trap: r`$\cos15^\circ$ is bigger than $\sin15^\circ$, so the value is positive.` }),
        q("b9ef5a3f-6145-45da-8991-021fcb9bb272", after(spokes("105 degrees is 60 plus 45, in the second quarter.", [60, "60°"], [105, "105°"])), { faster: "105° is in the second quarter, so tan is negative. Only one option is negative." }),
        q("fa7d2b5c-a888-4c88-95ea-96abb657ab45", curve((d) => cos(d) + sin(d), 0, 90, [[43, "k³"]]), { faster: r`By size: 43° is near 45°, so $k^3$ is about $\sqrt2$, and $\cos2^\circ$ is about 1. Only $\frac{k^3}{\sqrt2}$ is about 1.` }),
      ],
      build: [
        idea("A fixed angle sum", r`\tan A+\tan B=\tan(A+B)\,(1-\tan A\tan B)`, [r`In a triangle, $\tan\frac C2=\cot\frac{A+B}{2}$.`, r`$A+B=45^\circ$ or $225^\circ$: $(1+\tan A)(1+\tan B)=2$.`, r`$A+B=90^\circ$: $\tan A\tan B=1$.`], spokes("45 degrees and 225 degrees lie on one line, so they have the same tan.", [45, "45°"], [225, "225°"])),
        q("361b0d0e-468e-4416-949e-04dd383630a2", after(spokes("Half of A, half of B and half of C add up to 90 degrees.", [18, "A/2"], [52, "A/2 + B/2"], [90, "90°"])), { faster: r`$\tan\frac C2=\cot\frac{A+B}{2}=\dfrac{1-\frac29}{1}$.` }),
        q("3f5a6782-417a-4491-a19b-0cb3d6a60916", after(columns(["x = 0°", [[1, "1 + tan x = 1"]]], ["y = 45°", [[2, "1 + tan y = 2"]]])), { faster: r`Put $x=0$, $y=45^\circ$: $1\times2=2$.` }),
        q("d06af0ff-aef2-4752-988c-3c6e107f0a8e", after(spokes("225 degrees is on the same line as 45 degrees.", [225, "A + B = 225°"])), { trap: r`$(1+\tan A)(1+\tan B)=2$, but the product asked is 1 over this. So it is not 2.` }),
      ],
      exam: [
        idea("Two terms into one", r`a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)`, [r`Its greatest value is $\sqrt{a^2+b^2}$, not $a+b$.`, r`$3\sin x+4\cos x$ goes up to 5, not 7.`, r`For $A+B$ fixed, use $2\cos A\cos B=\cos(A-B)+\cos(A+B)$.`], curve((d) => 3 * sin(d) + 4 * cos(d), 0, 180, [[36.87, "5"]], "x")),
        q("933d00e0-1ff8-49bd-89e2-a9b552935909", after(curve((d) => cos(d) * cos(90 - d), 0, 90, [[45, "greatest"]], "A")), { faster: r`It is greatest when $A=B=45^\circ$: $\frac{1}{\sqrt2}\times\frac{1}{\sqrt2}$.` }),
        q("e13a4cdc-cb1b-430e-80f7-d27887e5f526", after(tri(20, "cos 20°", "sin 20°", "1", "20°")), { trap: r`$\sqrt3\cos20^\circ-\sin20^\circ=2\sin40^\circ$, and $\sin20^\circ\cos20^\circ=\frac12\sin40^\circ$. Keep both numbers: it is 4, not 2.` }),
        challenge("e600723b-c35a-4d98-888e-797448d9da76", spokes("Theta with alpha and beta behind it.", [70, "θ"], [40, "α"], [10, "β"]), { faster: r`Put $\theta=\alpha$: then $a=1$, $b=\sin(\alpha-\beta)$ and the value is $2+b^2$. Only $2a^2+b^2$ gives that.` }),
      ],
      close: [
        wrong("The cos sign", r`$\cos(A+B)=\cos A\cos B+\sin A\sin B$`, r`$\cos(A+B)=\cos A\cos B-\sin A\sin B$. In cos the sign flips.`, spokes("A at 60 and at 120 degrees: the cosines have opposite signs.", [60, "cos + "], [120, "cos −"])),
        recap("sin keeps the sign, cos flips it.", "Sum and product of tans give tan(A + B).", r`$A+B=45^\circ$: $(1+\tan A)(1+\tan B)=2$.`, r`Two terms into one: the greatest is $\sqrt{a^2+b^2}$.`),
        ...homework("02fa097f-7099-42e3-9fb5-20df1b8efad5", "462dc76f-1d9a-42c5-84cc-ab9178df62ef", "a7612f19-7bc8-498e-a286-fc260f902693", "fda47122-b443-4814-b332-ae8e94fa3436", "a5bd98f3-9288-4ba2-b140-4dc8aa47c716", "e63b29f5-5e1c-4e0d-bc32-b70b09a111d1"),
      ],
    },
    {
      title: "Double, half and triple angles",
      goal: "Change the angle by 2, ½ or 3, and take the right sign.",
      recall: [
        ask("Put B = A", r`Put $B=A$ in $\sin(A+B)$. What do you get?`, r`$\sin 2A = 2\sin A\cos A$.`, undefined, after(spokes("Angle A, then the same angle again.", [35, "A"], [70, "2A"]))),
        ask("Same for cos", r`Put $B=A$ in $\cos(A+B)$. Write it using $\sin A$ only.`, r`$\cos 2A = 1-2\sin^2 A$.`, undefined, after(curve((d) => cos(2 * d), 0, 180, [[45, "0"], [90, "-1"]], "A"))),
      ],
      basic: [
        ask("Choose the form", r`$\sin\theta=\frac35$. Find $\cos 2\theta$.`, r`$\frac{7}{25}$.`, r`$1-2\times\frac{9}{25}$.`, after(tri(36.87, "4", "3", "5", "θ"))),
        idea("Double angle", r`\cos 2A = 2\cos^2 A-1 = 1-2\sin^2 A`, [r`$\sin 2A = 2\sin A\cos A$.`, r`$\sin^4 A+\cos^4 A = 1-\frac12\sin^2 2A$.`, r`$\sin^6 A+\cos^6 A = 1-\frac34\sin^2 2A$.`], columns(["30°", [[sin(30) ** 2, "sin²"], [cos(30) ** 2, "cos²"]]], ["45°", [[sin(45) ** 2, "sin²"], [cos(45) ** 2, "cos²"]]], ["60°", [[sin(60) ** 2, "sin²"], [cos(60) ** 2, "cos²"]]])),
        q("9fbf7bca-a17c-4f41-970e-5901004880a7", curve((d) => cos(4 * d), 0, 90, [[45, "-1"]], "A"), { faster: r`Put $A=45^\circ$: $\cos180^\circ=-1$. Only one option gives $-1$.` }),
        q("99327091-6ca5-4adb-94c4-7ac5f936714d", after(curve((d) => sin(d) ** 4 + cos(d) ** 4, 0, 90, [[30, "5/8"], [45, "1/2"], [60, "5/8"]])), { trap: r`The working gives $\sin^2 2\theta=\frac34$. Take the square root for $\sin 2\theta$.` }),
        q("c965f386-d883-47aa-be4a-08d4b56d2100", curve((d) => 8 * cos(2 * d), 0, 90, [[30, "4"]], "A"), { faster: r`Put $A=30^\circ$: the value is $4-0=4$. Only $8\cos2A$ gives 4.` }),
      ],
      build: [
        idea("Half angle: sign first", r`\cos\frac x2=\pm\sqrt{\frac{1+\cos x}{2}}`, ["First halve the range of x.", "Then read the quarter of x/2.", r`$\tan\frac x2=\dfrac{1-\cos x}{\sin x}$.`], spokes("x in the fourth quarter, half of x still in the second.", [300, "x"], [150, "x/2"])),
        q("e651ae89-e10a-4b60-adc2-3f0bcc9657c9", after(spokes("x is near 217 degrees, so x by 2 is near 108 degrees.", [216.87, "x"], [108.43, "x/2"])), { trap: r`$\tan x$ is positive, but $\frac x2$ is in the second quarter, where cos is negative.` }),
        q("bcd06daf-3bfb-44f1-be20-26ee2e5b31d7", after(tri(22.5, "√2 + 1", "1", "", "π/8")), { faster: r`$\frac{\pi}{8}$ is acute and below 45°, so the answer is between 0 and 1.` }),
        q("1b756542-5ccf-4f86-bf9d-86b4fe2d2cca", after(spokes("20, 40 and 80 degrees: 40 is 60 minus 20 and 80 is 60 plus 20.", [20, "20°"], [40, "40°"], [80, "80°"]))),
      ],
      exam: [
        idea("Pair and fold", r`\cos\theta\cos2\theta\cos4\theta\cdots\cos2^{n-1}\theta=\frac{\sin 2^n\theta}{2^n\sin\theta}`, [r`$\tan\theta\,\tan(60^\circ-\theta)\,\tan(60^\circ+\theta)=\tan3\theta$.`, r`$\cos\frac{7\pi}{8}=-\cos\frac{\pi}{8}$ and $\cos\frac{5\pi}{8}=-\cos\frac{3\pi}{8}$.`], spokes("Pi by 8 and 7 pi by 8 are mirror images, so their cosines are opposite.", [22.5, "π/8"], [67.5, "3π/8"], [112.5, "5π/8"], [157.5, "7π/8"])),
        q("0fd0ffac-1283-4bf5-a80b-06517ce33cbb", after(columns(["π/8", [[1 + cos(22.5), "1.92"]]], ["3π/8", [[1 + cos(67.5), "1.38"]]], ["5π/8", [[1 + cos(112.5), "0.62"]]], ["7π/8", [[1 + cos(157.5), "0.08"]]]))),
        q("21625766-e347-412b-8481-43e1e6cc1e1d", after(spokes("33 theta is pi, so 32 theta is just theta short of pi.", [20, "θ"], [160, "π − θ = 32θ"])), { trap: r`$\sin(\pi-\theta)=+\sin\theta$, so there is no minus sign.` }),
        challenge("93bd2c68-b44e-484b-9f78-b3b564ea7dc7", after(spokes("x is near 37 degrees and x by 4 is near 9 degrees.", [36.87, "x"], [9.22, "x/4"])), { faster: r`$\tan x=\frac34$, so $x\approx37^\circ$ and $\sin\frac x4\approx\sin9^\circ\approx0.16$. One option fits.` }),
      ],
      close: [
        wrong("Sign of a half angle", r`$\pi<x<\frac{3\pi}{2}$: $\sin x<0$, so $\sin\frac x2<0$ too.`, r`Halve the range: $\frac{\pi}{2}<\frac x2<\frac{3\pi}{4}$. So $\sin\frac x2>0$ and $\cos\frac x2<0$.`, spokes("The range of half of x is in the second quarter.", [90, "π/2"], [135, "3π/4"])),
        recap("Three forms of cos 2A: pick the one that cancels.", "Half angle: fix the quarter of x/2 first.", "Doubling cosines: multiply and divide by sin.", "To check options, try an easy angle."),
        ...homework("4a4a7e6e-d90e-47eb-9ddd-15bf6c3f546a", "97f9c43e-d6d8-4702-9b3c-dbf1880be2be", "1211b6fc-9a43-494b-a434-e1fe92cfe56b", "9b061914-473a-40ec-aa4d-0e09410e0953", "ce692f83-ed7b-47a3-9869-78e6e7a65eec", "1e62ceef-d2d1-413e-86a4-7125ec2ad8ab"),
      ],
    },
    {
      title: "Sums and products",
      goal: "Change a sum into a product and back, and use the values of 18° and 36°.",
      recall: [
        ask("Add the two", r`Add $\cos(A-B)$ and $\cos(A+B)$. What do you get?`, r`$2\cos A\cos B$.`, "The sine terms cancel.", after(spokes("Angle A with B taken off and B added.", [45, "A"], [20, "A − B"], [70, "A + B"]))),
        ask("Value of 36°", r`$\sin18^\circ=\frac{\sqrt5-1}{4}$. Find $\cos36^\circ$.`, r`$\frac{\sqrt5+1}{4}$.`, r`$\cos36^\circ=1-2\sin^2 18^\circ$.`, after(tri(36, "0.81", "0.59", "1", "36°"))),
      ],
      basic: [
        ask("Make a product", r`Write $\sin70^\circ+\sin10^\circ$ as a product.`, r`$2\sin40^\circ\cos30^\circ$.`, "Half the sum is 40°, half the difference is 30°.", after(spokes("10 and 70 degrees, with 40 in the middle.", [10, "10°"], [40, "40°"], [70, "70°"]))),
        idea("Sum into product", r`\sin C+\sin D=2\sin\tfrac{C+D}{2}\cos\tfrac{C-D}{2}`, [r`$\sin C-\sin D=2\cos\frac{C+D}{2}\sin\frac{C-D}{2}$.`, r`$\cos C+\cos D=2\cos\frac{C+D}{2}\cos\frac{C-D}{2}$.`, r`$\cos C-\cos D=-2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$.`], graph("sin 70 degrees and sin 10 degrees are two heights on the sine curve.", { from: 0, to: 90, low: 0, high: 1.15, curves: [{ f: sin }], dots: [[10, sin(10), "10°"], [70, sin(70), "70°"]], across: [[0, "0°"], [90, "90°"]] })),
        q("d39344f7-ecba-42cd-bddb-1980b02b153c", spokes("Two spokes at A and B with their middle direction.", [20, "B"], [70, "A"], [45, "middle"]), { faster: r`Put $A=B=45^\circ$: $x=y=\sqrt2$. Only one option gives $\sin90^\circ=1$.` }),
        q("4f149978-6854-4f1a-8c79-c4a8c62ad256", after(columns(["sin α", [[5, "5k"]]], ["sin β", [[3, "3k"]]])), { faster: r`Take $\sin\alpha=5k$, $\sin\beta=3k$: the ratio is $\frac{5+3}{5-3}$.` }),
        q("b62bba7e-248e-4ba0-8629-807bc2e7e22b", after(curve((d) => 2 * sin(d / 2) * sin((5 * d) / 2), 0, 60, [[41.41, "11/16"]], "A")), { trap: r`$2\sin X\sin Y=\cos(X-Y)-\cos(X+Y)$. Subtract the other way round and you get $-\frac{11}{16}$.` }),
      ],
      build: [
        idea("18°, 36° and two squares", r`\cos^2A-\sin^2B=\cos(A+B)\cos(A-B)`, [r`$\sin^2A-\sin^2B=\sin(A+B)\sin(A-B)$.`, r`$\sin18^\circ=\frac{\sqrt5-1}{4}$, $\cos36^\circ=\frac{\sqrt5+1}{4}$.`, r`$\frac{\pi}{5}$ is 36°.`], tri(18, "0.95", "0.31", "1", "18°")),
        q("0fd444c5-c874-478d-9160-bba4f8c4a9f3", after(columns(["cos² 48°", [[cos(48) ** 2, "0.45"]]], ["sin² 12°", [[sin(12) ** 2, "0.04"]]])), { trap: r`$\sin18^\circ$ is given, but the answer needs $\cos36^\circ$.` }),
        q("e1e83b89-4ec5-4f31-bbab-5836c5ef945d", after(spokes("Pi by 5 is 36 degrees.", [36, "π/5"])), { faster: r`$\cos36^\circ$ is about 0.81. Check each option by size.` }),
        q("cdca4f4d-6780-4c39-9d99-265e1ac3c0d3", after(columns(["tan 9° + tan 81°", [[tan(9) + tan(81), "6.47"]]], ["tan 27° + tan 63°", [[tan(27) + tan(63), "2.47"]]])), { trap: r`$\tan\theta+\cot\theta=\dfrac{2}{\sin2\theta}$. Drop the 2 on top and you get 2, not 4.` }),
      ],
      exam: [
        idea("A + B fixed", r`\cos^2A+\cos^2B\pm\cos A\cos B`, ["A + B = 60° with a minus sign: the value is 3/4.", "A + B = 120° with a plus sign: the value is 3/4.", "Put easy angles with the same sum."], spokes("A and B share a fixed total of 60 degrees.", [10, "10°"], [50, "50°"])),
        q("31a3bbd9-549d-4b79-9899-72638ddd2238", after(spokes("Angle C is 60 degrees, so A plus B is 120 degrees.", [60, "A = B = 60°"], [120, "A + B = 120°"])), { faster: r`Take $A=B=60^\circ$: $\frac14+\frac14+\frac14$.` }),
        q("89423288-75bb-45d0-b292-b2d6f3e2b3bd", after(columns(["two squares", [[cos(10) ** 2, "0.97"], [cos(50) ** 2, "0.41"]]], ["product", [[cos(10) * cos(50), "0.63"]]])), { faster: r`With this minus sign, any pair adding to 60° gives the same. Take 0° and 60°: $1+\frac14-\frac12$.` }),
        challenge("971cdc88-1eb4-4798-8d35-607f8784d4a0", after(spokes("x and y are both 60 degrees and x plus y is 120 degrees.", [60, "x = y"], [120, "x + y"])), { faster: r`Try $x=y=60^\circ$: $\frac12+\frac12+\frac12=\frac32$.` }),
      ],
      close: [
        wrong("The lost minus", r`$\cos C-\cos D=2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$`, r`$\cos C-\cos D=-2\sin\frac{C+D}{2}\sin\frac{C-D}{2}$.`, spokes("20 degrees is on the right, 110 degrees is on the left.", [20, "20°"], [110, "110°"])),
        recap("Sum into product: half the sum and half the difference.", "cos C − cos D carries a minus.", "cos 36° and sin 18° differ by one sign.", "Fixed A + B: put easy angles."),
        ...homework("9fafcfc9-d60b-4367-b561-8ed3d95be9ba", "9aac87be-19e6-4d2b-b03e-4f6bbb0f8ed7", "2a6e3092-bf6d-4c80-9421-4d9ab41f41c4", "7e1cbe10-8620-423f-8818-0a60f75add67", "fc8af6b3-81f8-4327-a211-f5bd85c44b41", "59a76927-87bb-4297-9681-1039a8f91123"),
      ],
    },
  ]
);

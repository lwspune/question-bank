import { columns, numberLine, squares } from "../figures";
import { triangle } from "../geometry";
import { withAnswer as after } from "../pictures";
import { curve, quarterTurn } from "../trigFigures";
import { angleTriangle } from "../triangleFigures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const rad = (d: number) => (d * Math.PI) / 180;
const sin = (d: number) => Math.sin(rad(d));
const cos = (d: number) => Math.cos(rad(d));
/** A right triangle true to its angle: across, up, slant. */
const tri = (deg: number, across: string, up: string, long: string, says?: string) => triangle(deg, [across, up, long], says);
/** The values at the five angles, with some of them shaded. */
const table = (mark?: (a: number, d: number) => boolean) =>
  squares({ across: ["0°", "30°", "45°", "60°", "90°"], down: ["sin", "cos", "tan"], shade: mark, inside: (a, d) => [["0", "1/2", "1/√2", "√3/2", "1"], ["1", "√3/2", "1/√2", "1/2", "0"], ["0", "1/√3", "1", "√3", "none"]][d][a] });
/** sin² and cos² of each angle, stacked: every column is 1 high. */
const onePile = (...degs: number[]) =>
  columns(...degs.map((d): [string, [number, string][]] => [`${d}°`, [[sin(d) ** 2, "sin²"], [cos(d) ** 2, "cos²"]]]));

/** CDS Trigonometric Ratios and Identities. From /notes/cds-maths/trigonometry and the past questions. */
export const CDS_TRIGONOMETRY = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Trigonometric Ratios and Identities", slug: "cds-trigonometry" },
  [
    {
      title: "Ratios from a right triangle",
      goal: "Find every ratio when one ratio or two sides are given.",
      recall: [
        ask("Pythagoras", "Short sides 5 and 12. The longest side?", "13.", undefined, after(tri(22.62, "12", "5", "13", "θ"))),
        ask("Half a turn", r`How many degrees is $\pi$ radians?`, "180°."),
      ],
      basic: [
        ask("Two ramps", "Two ramps both rise at 30°. One is twice as long. Is height ÷ length the same?", "Yes, both are half.", "The angle fixes the ratio.", tri(30, "", "1", "2")),
        idea("Three ratios", r`\sin\theta = \frac{\text{up}}{\text{slant}} \quad \cos\theta = \frac{\text{across}}{\text{slant}} \quad \tan\theta = \frac{\text{up}}{\text{across}}`, ["Up: opposite the angle. Slant: opposite the right angle.", "cosec, sec, cot are these turned over."], tri(35, "across", "up", "slant", "θ")),
        q("ef0f3b5d-3f50-4615-b362-2502b2d40802", after(tri(45, "1", "1", "√2"))),
        q("78de093c-2b5c-4537-b207-b5c3e0500011", tri(22.62, "12", "5", "13", "θ"), { faster: r`Either acute angle: add the two short sides, $\frac{5 + 12}{13}$.` }),
        q("dc52065a-5691-45b1-95ba-75199de408f3"),
        idea("Degrees and radians", r`\pi \text{ rad} = 180^\circ \qquad \text{arc} = r\theta`, ["Degrees to radians: multiply by π ÷ 180.", "In the arc rule θ is in radians.", "One full turn is 2π radians."], after(quarterTurn(45, ["up", "across", "π/4"]))),
        q("64bc887a-08b0-4094-9332-32ced5c02f4e"),
        q("08561a61-44a3-40fb-b702-71d7505aea8a"),
        q("03fcdeac-b009-4658-96d0-20f3e5bd58d4", { trap: "360 is for one minute. In one second there are 6 turns, each 2π." }),
      ],
      build: [
        ask("One gives all", r`$\tan\theta = \frac{3}{4}$. What are $\sin\theta$ and $\cos\theta$?`, r`$\frac35$ and $\frac45$.`, "Up 3, across 4, so slant 5.", after(tri(36.87, "4", "3", "5", "θ"))),
        idea("Draw the triangle", undefined, ["Put the two given sides on a right triangle.", "Find the third side by Pythagoras.", "Read any ratio from it.", "Know 3-4-5, 5-12-13, 8-15-17, 7-24-25, 16-63-65."], tri(28.07, "15", "8", "17", "θ")),
        q("8b755975-af66-4b9c-aa3f-92cd12c5caab", { trap: r`$\sin^2\theta = \frac12$ and $2\sin\theta\cos\theta = 1$. Take away in this order: the answer is negative.` }),
        q("9b823f7d-d098-48fe-9377-3b48790b5727", after(tri(14.25, "63", "16", "65", "θ"))),
        q("f13b10f4-9d8e-4bf8-864f-614e98cc0bd0", tri(35, "?", "m² − n²", "m² + n²", "θ")),
        q("b375eb35-00c4-4e74-9df5-c241bc7d40a5", after(tri(16.26, "48", "14", "50", "θ")), { faster: "14, 48, 50 is 7, 24, 25 doubled." }),
      ],
      exam: [
        q("6503abf2-ed82-425d-bf1f-572ad1a5ed12", { faster: r`Try $p = 3$, $q = 5$: $\sec\theta = \frac53$. Only $\frac{(p+q)^2}{pq}$ gives $\frac{64}{15}$.` }),
        q("1dbc9818-5ae3-4a3d-883b-703453726c32", after(tri(67.38, "5", "12", "13", "θ"))),
        q("f9c530f0-8990-47b5-9712-2eac660f50f8", { faster: r`Multiply top and bottom by $\sin^2\theta\cos^2\theta$: $\frac{\cot^2\theta - 1}{\cot^2\theta + 1}$.` }),
        q("d4b13cbd-8fdd-488c-a255-37bb18cd06f5", after(tri(63.43, "1", "2", "√5", "θ")), { trap: r`$1 - \tan^2\theta = 1 - 4$ is negative. $\frac43$ drops that sign.` }),
        challenge("57ffb3d2-c7e6-417e-9663-ccc17beb433e", { trap: r`$\frac23$ is $\sin\theta$. The question asks for $\cos\theta$.` }),
      ],
      close: [
        wrong("Which side is which?", r`$\sin\theta = \frac{\text{across}}{\text{slant}}$`, r`$\sin$ uses the side facing the angle. $\cos$ uses the side beside it.`, tri(30, "across", "up", "slant", "θ")),
        recap("sin: up ÷ slant. cos: across ÷ slant.", "tan: up ÷ across.", "One ratio given: draw the triangle.", "π radians = 180°."),
        ...homework("5cb5ffd7-3280-4806-9a01-f54f356e865d", "c7f3731f-51b7-49bf-8202-65b74006a90e", "e8a21d2d-5c28-403d-8430-d5292f6e8df6", "cd94a46e-b1d8-4b75-9a55-a887e85ad994"),
      ],
    },
    {
      title: "Known angles and comparing values",
      goal: "Use the values at 0, 30, 45, 60, 90 and tell which ratio is bigger.",
      recall: [
        ask("Thirty", "sin 30° and cos 60°?", "Both ½.", undefined, after(table((a, d) => (d === 0 && a === 1) || (d === 1 && a === 3)))),
        ask("Forty five", "tan 45°?", "1.", undefined, after(tri(45, "1", "1", "√2"))),
      ],
      basic: [
        ask("Which is bigger?", "sin 20° or sin 70°?", "sin 70°.", "The point is higher at 70°.", after(quarterTurn(70, ["sin 70°", "cos 70°", "70°"]))),
        idea("The table", undefined, ["sin goes 0, ½, 1/√2, √3/2, 1.", "cos is the same list backwards.", "tan = sin ÷ cos."], table()),
        q("4860bd42-297f-4271-a066-05ab38ffed84", after(table((a, d) => a === 2 && d < 2))),
        q("64a11eaf-5c18-463a-872d-c328838c2c1f", table((a, d) => (d === 1 && a === 1) || (d === 0 && a === 1)), { faster: r`$\tan 15^\circ\tan 75^\circ = 1$, since $15 + 75 = 90$.` }),
      ],
      build: [
        ask("Cos falls", r`$\cos\theta < \cos\phi$, both acute. Which angle is bigger?`, r`$\theta$. A bigger angle has a smaller cos.`, undefined, after(curve(cos, 0, 90, [[30, "cos 30°"], [60, "cos 60°"]]))),
        idea("Up and down", undefined, ["From 0° to 90°, sin and tan rise.", "cos and cot fall.", "sin = cos at 45°. Above 45°, sin is bigger.", "Above 45°, tan is more than 1."], curve(sin, 0, 90, [[0, "0"], [45, "0.71"], [90, "1"]])),
        q("462c4c66-735d-48ab-b42e-b0e2d9c6952d", after(curve((d) => cos(d), 0, 90, [[30, "cos φ"], [60, "cos θ"]]))),
        q("a94a3324-c124-4c43-974a-90382ad0ae97", { faster: r`Write $\cos 57^\circ$ as $\sin 33^\circ$. Then compare sines only.` }),
        q("5423d458-8ee8-4f6a-b4ac-40f16519b394", after(curve((d) => Math.tan(rad(d)) - 1 / Math.tan(rad(d)), 25, 65, [[45, "0"], [50, "tan − cot"]])), { faster: "Above 45°, tan is bigger than cot. Below 45°, cot is bigger." }),
        q("9057c514-2962-4e1f-ab53-d97d9b990db9", after(curve((d) => Math.tan(rad(d)) - 1 / Math.tan(rad(d)), 25, 65, [[30, "−1.2"], [60, "+1.2"]])), { trap: "Each one changes sign at 45°. Test one angle on each side of 45°." }),
        q("f5326b56-8893-4e67-9e0a-70175db8de9f", after(quarterTurn(29, ["sin 29°", "cos 29°", "29°"])), { trap: "Statement 2 is exactly 0. That is not less than 0." }),
      ],
      exam: [
        idea("Angles from values", r`\tan(\alpha + \beta) = \sqrt3 \Rightarrow \alpha + \beta = 60^\circ`, ["Turn each value into an angle.", "Then solve the two angles like a pair of equations.", "Use the range to pick the angle."], tri(60, "1", "√3", "2")),
        q("08cbec55-8705-4e46-a334-68558d58d1a1", after(tri(45, "1", "1", "√2", "45°"))),
        q("1e3c4bb4-5bfe-4000-a35d-59327a4042ff", after(tri(30, "√3", "1", "2", "30°")), { trap: r`$A + B$ could be $120^\circ$, but then $A = 90^\circ$, which is not acute.` }),
        q("da0d7019-5d30-4fd5-828c-3894907c0fa8", after(tri(30, "√3", "1", "2", "30°"))),
        q("8f2522f9-e821-4198-91c1-fc09b395a8be", after(angleTriangle(67.5, 45, { says: ["67.5°", "22.5°", "45°"] })), { faster: "Add all three brackets: they give A + B + C at once." }),
        q("ba4908fd-8bed-4cdc-90ea-f1eae526e26f", after(curve((d) => cos(d), 0, 180, [[0, "1"], [180, "−1"]])), { trap: "tan can be any number, so tan β = 20 is fine." }),
        challenge("b464ccbc-9c53-4387-be6e-7b926c588e86", { trap: "1 radian is about 57°. It also asks which are NOT correct." }),
      ],
      close: [
        wrong("Cos is bigger, angle is bigger?", r`$\cos\theta < \cos\phi$, so $\theta < \phi$`, r`cos falls as the angle grows, so $\theta > \phi$.`, curve(cos, 0, 90, [[20, "20°"], [70, "70°"]])),
        recap("Know the table by heart.", "sin and tan rise. cos and cot fall.", "sin and cos stay between −1 and 1.", "1 radian is about 57°."),
        ...homework("87ad59de-1a02-4c32-93e3-866dc586c5c5", "2c611052-fbb9-412a-804d-adcf394410ae"),
      ],
    },
    {
      title: "Angles that add to 90°",
      goal: "Swap sin with cos and tan with cot, and pair terms in long sums.",
      recall: [
        ask("The other angle", "A right triangle has an angle of 35°. The other acute angle?", "55°.", undefined, after(tri(35, "", "", "", "35°"))),
        ask("Same value", "sin 30° equals cos of which angle?", "60°.", undefined, after(table((a, d) => (d === 0 && a === 1) || (d === 1 && a === 3)))),
      ],
      basic: [
        ask("Two names", r`What is $\frac{\sin 20^\circ}{\cos 70^\circ}$?`, "1.", "Both are the same side over the same slant.", after(tri(20, "", "", "", "20°"))),
        idea("The swap rule", r`\sin(90^\circ - \theta) = \cos\theta \quad \tan(90^\circ - \theta) = \cot\theta`, ["The two acute angles add to 90°.", "sec(90° − θ) is cosec θ.", "First check that the angles add to 90°."], tri(35, "across", "up", "slant", "θ")),
        q("40ccd832-2e9d-4c2c-9c50-37ff598dc452", after(tri(19, "", "", "", "19°")), { trap: "Each fraction is 1. The sum is 2, not 1." }),
        q("e9ffcc8d-a317-4a0c-b74d-957ad32dd071", after(tri(46, "", "", "", "46°")), { faster: r`It is $\sin(46^\circ + 44^\circ) = \sin 90^\circ$.` }),
        q("9d107a26-427d-436b-9586-eda7dd6fa1b2", after(tri(25, "", "", "", "25°"))),
        q("eab2a049-0ff4-4bec-826b-a6ca60cce310", after(tri(24, "", "", "", "24°"))),
        q("ac6a3d81-7db9-4800-9470-77538df5b7fa", after(tri(22, "", "", "", "22°")), { faster: "Pair 68° with 22° and 56° with 34°. Each pair makes 1." }),
      ],
      build: [
        ask("Multiply a pair", r`What is $\tan 20^\circ \times \tan 70^\circ$?`, "1.", r`$\tan 70^\circ = \cot 20^\circ$.`, after(tri(20, "", "", "", "20°"))),
        idea("Pair and count", r`\tan\theta\tan(90^\circ - \theta) = 1 \qquad \sin^2\theta + \sin^2(90^\circ - \theta) = 1`, ["Pair the first term with the last.", "Count the terms. One may be left alone.", "The middle one is usually 45°."], numberLine(0, 90, [1, "1°"], [45, "45°"], [89, "89°"])),
        q("40a2c386-df67-4886-bd8d-740b72137a24", after(numberLine(0, 90, [1, "1°"], [45, "45°"], [89, "89°"]))),
        q("7bad48e4-dffa-4c2c-9070-e73a093c029c", after(numberLine(0, 90, [1, "1°"], [23, "23°"], [45, "45°"], [67, "67°"], [89, "89°"]))),
        q("39941aec-733a-49c0-be94-587e5cea4c14", after(numberLine(0, 90, [6, "6°"], [84, "84°"])), { trap: "sin² 90° = 1 has no partner. The others make 7 pairs." }),
        q("75fb4d72-8a23-4062-b3e7-c4a04d1d63a6", after(numberLine(0, 90, [13, "13°"], [37, "37°"], [53, "53°"], [77, "77°"])), { trap: "4 is only the tan part. The fraction adds 1." }),
        q("976fd4f1-cc71-475f-9bc5-661135d41697", after(numberLine(0, 90, [20, "20°"], [40, "40°"], [50, "50°"], [70, "70°"])), { faster: r`Pairs of tan make 1, so the last fraction is just $\frac35$.` }),
      ],
      exam: [
        idea("Going back", r`\tan A = \cot B \Rightarrow A + B = 90^\circ`, [r`$\tan P\tan Q = 1$ means the same: $P + Q = 90^\circ$.`, "Then check the range given."], tri(35, "", "", "", "A")),
        q("1bbfd747-639d-4dda-9b34-3eec86e884aa"),
        q("3d21da7b-5f74-4d46-b96f-8d5b3493125b", after(tri(45, "1", "1", "√2", "4θ")), { trap: r`The question asks for $\sec 4\theta$, not $\theta$. Here $4\theta = 45^\circ$.` }),
        q("0bb8929f-e1e0-421f-a06c-81b3146f4644", after(tri(60, "1", "√3", "2", "6θ"))),
        q("0dd978b6-6b69-4b21-a976-545408b8aa79", after(tri(60, "1", "√3", "2", "4θ")), { faster: r`Put in $\frac{\pi}{12}$: $\tan 30^\circ \tan 60^\circ = 1$. The others do not give 1.` }),
        challenge("156cf8e0-2d4c-46a3-a73f-1e13f5e80828", { faster: r`Term $n$ pairs with term $100 - n$. The middle one is $\cot 45^\circ = 1$.` }),
      ],
      close: [
        wrong("Pairs do not take away to 0", r`$\tan 81^\circ - \tan 63^\circ - \tan 27^\circ + \tan 9^\circ = 0$`, "The answer is 4. Join 81° with 9° and 63° with 27°. In NDA practice, 68 in 100 chose 0.", curve((d) => Math.tan(rad(d)), 0, 82, [[9, "tan 9°"], [81, "tan 81°"]])),
        recap("Angles add to 90°: sin and cos swap.", "tan × tan of the partner = 1.", "sin² of a pair adds to 1.", "Count the terms before you pair."),
        ...homework("87552ad0-c33e-4417-b1b3-3fcf64672187", "8368d9f2-8314-4588-8438-35ff4723bf5e", "b486e18b-afee-427b-a396-fde725ddd87b"),
      ],
    },
    {
      title: "Three identities",
      goal: "Use the three squared identities and shrink long powers.",
      recall: [
        ask("Add squares", r`$\sin^2 30^\circ + \cos^2 30^\circ$?`, r`1, from $\frac14 + \frac34$.`, undefined, after(onePile(30))),
        ask("Difference of squares", r`$(a - b)(a + b)$?`, r`$a^2 - b^2$.`),
      ],
      basic: [
        ask("Any angle", r`Is $\sin^2\theta + \cos^2\theta$ still 1 at 60°?`, "Yes. It is 1 at every angle.", "Up² + across² = slant².", after(onePile(30, 45, 60))),
        idea("The three rules", r`\sin^2\theta + \cos^2\theta = 1 \quad \sec^2\theta - \tan^2\theta = 1 \quad \operatorname{cosec}^2\theta - \cot^2\theta = 1`, ["Learn each in every order.", r`$1 - \cos^2\theta = \sin^2\theta$ and $\sec^2\theta - 1 = \tan^2\theta$.`], onePile(30, 45, 60)),
        q("10b4016b-90cf-4d81-a788-44795dc5ace6", after(onePile(30)), { faster: r`Multiply in: $\sec^2\theta\cos^2\theta = 1$, so you get $\sin^2\theta + \cos^2\theta$.` }),
        q("09b5374b-bd07-4408-aa97-e780d8cbb4a9", after(onePile(45))),
        q("02755ee7-a96c-4aa0-b73c-03ca5669de6d", after(onePile(60))),
        q("3a9760c3-b704-4d1a-9f29-ea1cd9574fdd", after(curve((d) => sin(d) ** 4 - cos(d) ** 4, 0, 90, [[0, "−1"], [90, "1"]])), { trap: r`$1 - 2\sin^2\theta$ is the same with the sign turned round.`, faster: r`Try $\theta = 0$: the value is $-1$. Only $1 - 2\cos^2\theta$ gives it.` }),
        q("436e7bd4-7503-435a-92fc-4d44d9c8fe53", after(onePile(40))),
      ],
      build: [
        idea("All in sin and cos", r`\sin^3\theta \pm \cos^3\theta = (\sin\theta \pm \cos\theta)(1 \mp \sin\theta\cos\theta)`, ["Write tan, cot, sec, cosec with sin and cos.", "Use one bottom for the fractions.", "Factor, then cancel."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("6720b6f2-c755-41e1-b0a4-29ce0ef156b6", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$: the value is $1.37$. Only $\sin\theta + \cos\theta$ gives it.` }),
        q("b6570980-e527-45a0-bf95-19d56c0fb75f", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$: the value is $1.15 = \sec 30^\circ$. No other option fits.` }),
        q("cefa55f3-a421-496c-9af5-a45f962cc547", after(tri(60, "1", "√3", "2", "x")), { faster: r`Try $x = 60^\circ$: the value is $1.41$. Only $\sqrt2$ fits.` }),
        q("2ea59dfd-03bf-442b-a71c-7f1c198855f7", { trap: r`$1 - \operatorname{cosec}^2\theta$ is $-\cot^2\theta$, so statement 1 gives $-1$.` }),
      ],
      exam: [
        idea("Fourth and sixth powers", r`\sin^4\theta + \cos^4\theta = 1 - 2p^2 \qquad \sin^6\theta + \cos^6\theta = 1 - 3p^2`, [r`$p = \sin\theta\cos\theta$.`, "It is minus, not plus.", "If the options are numbers, try θ = 0."], curve((d) => sin(d) ** 4 + cos(d) ** 4, 0, 90, [[0, "1"], [45, "½"], [90, "1"]])),
        q("5833c9ee-3a55-46f4-9200-3ba2ad08e26c", after(curve((d) => sin(d) ** 6 + cos(d) ** 6, 0, 90, [[0, "1"], [45, "¼"]])), { faster: r`Try $\theta = 0$: $0 + 1 + 0 - 1 = 0$.` }),
        q("143ac8a1-6907-4ccf-8308-be721ab760dd", after(curve((d) => sin(d) ** 4 + cos(d) ** 4, 0, 90, [[0, "1"], [45, "½"]])), { faster: r`Try $\theta = 0$: $1 + 4 = 5$.` }),
        q("dfda8b75-cb7d-4eea-90fe-26f0289410d8", { faster: r`Try $\theta = 0$: $2 - 3 = -1$.` }),
        q("03c83383-1e2b-4e2b-9aab-4e5cc9b1d80d", { faster: r`Try $x = 0$: $3 + 6 + 4 = 13$.` }),
        challenge("335c57a0-8e98-481d-9857-6180bffe2dc7", { faster: r`$\cot^4\theta + \cot^6\theta = \cot^4\theta\,\operatorname{cosec}^2\theta$, and $\tan^4$ cancels $\cot^4$.` }),
      ],
      close: [
        wrong("Plus or minus?", r`$\sin^4\theta + \cos^4\theta = 1 + 2\sin^2\theta\cos^2\theta$`, r`It is $1 - 2\sin^2\theta\cos^2\theta$. At $45^\circ$ the value is $\frac12$.`, curve((d) => sin(d) ** 4 + cos(d) ** 4, 0, 90, [[45, "½"]])),
        recap("sin² + cos² = 1.", "sec² − tan² = 1. cosec² − cot² = 1.", "sin⁴ + cos⁴ = 1 − 2 sin² cos².", "Numbers as options: try θ = 0."),
        ...homework("887409f9-4ea6-457d-a836-f37a47628025", "26d00ec3-a5bb-4712-b538-0e96b11b43fb", "8bf1338b-60a1-4eee-9382-f4e6ce4e2903"),
      ],
    },
    {
      title: "sec with tan, cosec with cot",
      goal: "Use the pairs that multiply to 1.",
      recall: [
        ask("Identity", r`$\sec^2\theta - \tan^2\theta$?`, "1."),
        ask("Factor", r`Write $\sec^2\theta - \tan^2\theta$ as two brackets.`, r`$(\sec\theta - \tan\theta)(\sec\theta + \tan\theta)$.`),
      ],
      basic: [
        ask("Turn over", r`$\sec\theta + \tan\theta = 2$. What is $\sec\theta - \tan\theta$?`, r`$\frac12$.`, "The two multiply to 1.", after(columns(["sec + tan", [[2, "2"]]], ["sec − tan", [[0.5, "½"]]]))),
        idea("The pairs", r`(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = 1`, [r`cosec and cot do the same.`, r`Sum $k$: $\sec\theta = \frac12\left(k + \frac1k\right)$, $\tan\theta = \frac12\left(k - \frac1k\right)$.`], columns(["k", [[3, "3"]]], ["1/k", [[1 / 3, "⅓"]]])),
        q("46ac4426-e3bb-40d7-97c1-6cc947b34621", after(columns(["cosec + cot", [[2, "1/m"]]], ["cosec − cot", [[0.5, "m"]]]))),
        q("5f816a0a-b50e-4baf-929a-089f185186e7", after(tri(53.13, "3", "4", "5", "θ"))),
        q("c8b61b68-9652-43a8-830d-5a4cc9531089", { trap: "The ½ is for all four terms." }),
        q("21cb9d07-c419-4370-a8b6-093b831506d6", after(tri(45, "1", "1", "√2", "45°")), { faster: r`Try $45^\circ$: $p = \sqrt2 + 1$, $q = \sqrt2 - 1$. Then $p - q - pq = 1$.` }),
        q("b1061124-f5c7-4572-8d6f-e2fc6fdfe7b2", { faster: r`Try $90^\circ$: $p = 1$, $q = 1$, so $p^2 - 2pq = -1$.` }),
        q("bc50e63b-46cb-496d-b41d-09adf8c988af", after(tri(45, "1", "1", "√2", "45°")), { faster: r`Try $45^\circ$: the value is $-1$.` }),
      ],
      build: [
        ask("Two ways to write it", r`Is $\frac{1 + \sin\theta}{\cos\theta}$ the same as $\sec\theta + \tan\theta$?`, "Yes. Split the fraction into two.", undefined, after(tri(30, "cos θ", "sin θ", "1", "θ"))),
        idea("Under a root", r`\sqrt{\frac{1 - \sin\theta}{1 + \sin\theta}} = \sec\theta - \tan\theta`, ["Multiply top and bottom inside by 1 − sin θ.", "The bottom becomes cos²θ.", "This is for acute θ."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("ccf4c00d-fdd1-4660-89cf-779651764a49", after(tri(30, "√3", "1", "2", "x")), { faster: r`Try $x = 30^\circ$: the value is $0.58$. Only $\frac{1}{\sec x + \tan x}$ gives it.` }),
        q("6400d70a-f357-49ea-8221-91d27e5e8114", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$: $0.58 - 0.58 = 0$.` }),
        q("38f58b4b-3c9e-48a7-82fc-d83d8e372b3d", after(columns(["x", [[3, "x"]]], ["1/x", [[1 / 3, "1/x"]]])), { trap: r`The root is $x - \frac1x = 2\tan\theta$, not $\tan\theta$.` }),
      ],
      exam: [
        idea("The 1 inside", r`\frac{\tan\theta + \sec\theta - 1}{\tan\theta - \sec\theta + 1} = \sec\theta + \tan\theta`, [r`Write the top 1 as $\sec^2\theta - \tan^2\theta$.`, "One bracket then cancels with the bottom.", r`With cot and cosec you get $\operatorname{cosec}\theta + \cot\theta$.`], tri(35, "1", "tan θ", "sec θ", "θ")),
        q("89a1d160-a35d-45c0-88ee-fec52f1d63c3", after(tri(30, "√3", "1", "2", "θ"))),
        q("415342f1-9d4b-4830-8c3e-7cb9e92d609e", after(tri(60, "1", "√3", "2", "A")), { faster: r`Try $A = 60^\circ$: the value is $1.73$. Only $\frac{1 + \cos A}{\sin A}$ fits.` }),
        q("e27ed3b1-848b-4624-bc5f-719223993911", after(tri(45, "1", "1", "√2", "45°")), { faster: r`Try $45^\circ$: the value is $-1$.` }),
        q("2cf0f1b8-4cd3-4395-a6f5-9e9cc91c4a72", after(tri(35, "1", "tan θ", "sec θ", "θ"))),
        q("e237d725-efb2-412f-98e2-a9fc7ac8413b", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$: both $x$ and the new one are $0.42$.` }),
        challenge("9a4b47f2-56b6-4736-a3d2-f74b4350f81c"),
      ],
      close: [
        wrong("Sum and difference mixed", r`$\tan\theta = \frac12\left(k + \frac1k\right)$`, r`Half the sum is $\sec\theta$. Half the difference is $\tan\theta$.`, columns(["sec", [[5 / 3, "5/3"]]], ["tan", [[4 / 3, "4/3"]]])),
        recap("sec + tan and sec − tan multiply to 1.", "cosec + cot and cosec − cot also.", "Root of (1 − sin)/(1 + sin) is sec − tan.", "Letters in options: try an easy angle."),
        ...homework("0e4be499-b9d3-4fed-bcb6-67c2e0806cda", "85f0ee1a-de57-4204-b6e7-9374751a1968", "8dc278c1-82b0-4e46-a139-fbfdb41ac3ea"),
      ],
    },
    {
      title: "Solving for the angle",
      goal: "Turn an equation into one ratio, solve it, and reject wrong roots.",
      recall: [
        ask("Quadratic", r`Solve $t^2 - 3t + 2 = 0$.`, r`$t = 1$ or $t = 2$.`),
        ask("Possible?", r`Can $\sin\theta$ be 2?`, "No. sin is never more than 1.", undefined, after(curve(sin, 0, 90, [[90, "1"]]))),
      ],
      basic: [
        ask("Small equation", r`$2\sin\theta = 1$, $\theta$ acute. What is $\theta$?`, "30°.", undefined, after(tri(30, "", "1", "2"))),
        idea("One ratio only", r`\cos^2\theta = 1 - \sin^2\theta \qquad \tan^2\theta = \sec^2\theta - 1`, ["Change the equation to one ratio.", "Solve it like t² + bt + c = 0.", "Reject a root the ratio cannot take, or one outside the range."], curve(sin, 0, 90, [[30, "½"]])),
        q("14c70b3b-27f2-4a27-8ad5-f4655c2fdaba", after(tri(30, "√3", "1", "2", "π/6")), { trap: r`$\tan^2\theta = \frac13$, not 3. $\frac{\pi}{3}$ is the turned over answer.` }),
        q("22d7da49-d4cc-4783-866d-4f9372ac8cf7", after(tri(30, "√3", "1", "2", "π/6")), { trap: r`$\sin\theta = 0$ is a root too, but $\theta > 0$.` }),
        q("c820628c-ac48-4b26-bd04-e723fd130c48", after(tri(67.5, "1", "√2 + 1", "", "θ")), { trap: r`$\sqrt2 + 1$ is $\tan\theta$. The question asks $\cot\theta$.` }),
      ],
      build: [
        q("637c2c7b-52ac-4698-b260-3525419b5fd5", after(tri(60, "1", "√3", "2", "θ")), { trap: r`$\cos\theta = 1$ is a root, but then the bottom is 0.` }),
        q("9b5fa279-db80-416d-87d3-2d3d0d727c6c", after(tri(30, "√3", "1", "2", "θ")), { trap: r`$\theta < 45^\circ$ means $\cot\theta > 1$. So take $\sqrt3$, not 1.` }),
        q("a3956dae-864e-4732-bdf9-11f19e152d88", after(tri(60, "1", "√3", "2", "θ")), { trap: r`$\sec\theta = -5$ is not possible for an acute angle.` }),
        q("b5ecbbae-be78-4746-b58a-75c1e6e47ebe", after(tri(30, "√3", "1", "2", "θ")), { trap: r`$\cot\theta = 2\sqrt3$ gives $\theta$ below $30^\circ$. Reject it.` }),
      ],
      exam: [
        idea("Join the two fractions", r`(1 - \sin\theta)(1 + \sin\theta) = \cos^2\theta`, ["Use one bottom.", "Most of the top cancels.", "A short equation is left."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("3659201a-f364-4698-a94b-ff4f09083606", after(tri(45, "1", "1", "√2", "45°")), { faster: r`The left side is $2\tan\theta$.` }),
        q("856848b0-d4af-4264-9a84-b6d0f7cc4d2c", after(tri(60, "1", "√3", "2", "θ")), { faster: r`The left side is $2\sec\theta$, so $\sec\theta = 2$.` }),
        worked("Two root check", r`$\tan\theta + \cot\theta = \frac{4}{\sqrt3}$, $45^\circ < \theta < 90^\circ$. Find $\theta$.`, [r`$\tan\theta = t$: $t + \frac1t = \frac{4}{\sqrt3}$.`, r`$t = \sqrt3$ or $\frac{1}{\sqrt3}$.`, "The range takes the bigger one."], "60°", tri(60, "1", "√3", "2")),
      ],
      close: [
        wrong("Both roots kept", r`$\cot^2\theta - 3\sqrt3\cot\theta + 6 = 0$ has two answers`, r`Check the range: with $\theta \ge 30^\circ$ only $\cot\theta = \sqrt3$ stays.`, numberLine(0, 4, [Math.sqrt(3), "√3 kept"], [2 * Math.sqrt(3), "2√3 out"])),
        recap("One ratio, then solve.", "Reject values outside −1 to 1 for sin and cos.", "Read the range before the last step."),
        ...homework("dd73394a-7e81-4944-ab14-62816d88caa1", "7d8165b5-1d9b-4602-b3cc-2b458d61ba32", "3e2fb3dc-7157-45fb-b71c-77363383bada", "65cea531-ebaa-49e0-b5cc-3b4dae98af69", "fce8716e-8bcd-4901-b55f-a6ce873a7c32"),
      ],
    },
    {
      title: "When sin θ + cos θ is given",
      goal: "Square the sum to get sin θ cos θ, then find what is asked.",
      recall: [
        ask("Square", r`$(a + b)^2$?`, r`$a^2 + 2ab + b^2$.`),
        ask("At 45", r`$\sin 45^\circ + \cos 45^\circ$?`, r`$\sqrt2$.`, undefined, after(tri(45, "1", "1", "√2"))),
      ],
      basic: [
        ask("Square it", r`$\sin\theta + \cos\theta = \frac75$. What is $\sin\theta\cos\theta$?`, r`$\frac{12}{25}$.`, r`$1 + 2p = \frac{49}{25}$.`, after(tri(36.87, "4", "3", "5", "θ"))),
        idea("One square", r`\sin\theta + \cos\theta = k \Rightarrow \sin\theta\cos\theta = \frac{k^2 - 1}{2}`, [r`$(\sin\theta - \cos\theta)^2 = 2 - k^2$.`, r`$\tan\theta + \cot\theta = \frac{1}{p}$, where $p = \sin\theta\cos\theta$.`, "Above 45°, sin − cos is positive."], curve((d) => sin(d) + cos(d), 0, 90, [[0, "1"], [45, "√2"], [90, "1"]])),
        q("83deb1d6-34b2-42ba-998a-704e9e240653", { faster: r`$(s + c)^2 + (s - c)^2 = 2$.` }),
        q("bf8c6772-1830-4050-a716-cc946cfcd92f", after(tri(60, "1", "√3", "2", "θ")), { faster: r`It is $30^\circ$: $\tan + \cot = \sqrt3 + \frac{1}{\sqrt3}$.` }),
        q("6b9671f4-d561-4ef1-ad77-ce105a94812b", after(tri(35, "cos 35°", "sin 35°", "1", "35°")), { faster: r`$\cos 55^\circ = \sin 35^\circ$, so it is $\sin 35^\circ + \cos 35^\circ$.` }),
        q("e45248cd-842e-4efb-8801-1914079ff42f", after(tri(45, "1", "1", "√2", "45°")), { faster: r`$\sqrt2$ is the top value, so $\alpha = 45^\circ$.` }),
      ],
      build: [
        q("25e4544e-fc56-4f75-82a5-2abd04c601b1", after(tri(45, "1", "1", "√2", "45°")), { trap: r`$\frac14$ forgets to add $6\sin^2\theta\cos^2\theta$.` }),
        q("8a164e23-5525-4c28-bfee-63185a2e1e47", { faster: r`Try $A = 45^\circ$: $p = \sqrt2$, $q = \frac{1}{\sqrt2}$. Only $p^3 - 3p + 2q = 0$ fits.` }),
        q("77f3ebc0-6a2a-472c-acc5-380ab2b9a2a4", after(quarterTurn(47, ["sin 47°", "cos 47°", "47°"])), { trap: r`$47^\circ$ is above $45^\circ$, so cos − sin is negative.` }),
        idea("The partner", r`(a\sin\theta + b\cos\theta)^2 + (a\cos\theta - b\sin\theta)^2 = a^2 + b^2`, ["Given one bracket, find the other.", "Both signs can come. Take the one printed."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("c42fb715-036f-4c78-b24f-9bb11430fb89", { faster: r`$\theta = 0$ fits the given line, and $5\sin 0 - 3\cos 0 = -3$.` }),
        q("2e22e667-adcd-4b1b-a0ff-3d6606d466b5", { faster: r`$9 + 25 - 16$.` }),
        q("743fb651-87e4-46a4-8eee-eb24eb1b298a", { trap: "3 comes from θ = 90°, which the range leaves out." }),
      ],
      exam: [
        idea("At the top value", r`a\sin\theta + b\cos\theta = \sqrt{a^2 + b^2} \Rightarrow \tan\theta = \frac{a}{b}`, ["First find √(a² + b²).", "If it equals the right side, the angle is fixed.", "No quadratic is needed."], tri(36.87, "b", "a", "√(a² + b²)", "θ")),
        q("8255d7b4-bba7-4f1f-a5a1-9dda5d732d37", after(tri(22.62, "12", "5", "13", "θ"))),
        q("fc99ea94-42e0-4494-a110-568d3fd72298", after(tri(36.87, "4", "3", "5", "θ"))),
        q("bd72a712-32be-4677-8c18-d24d848b67b8", after(tri(10.39, "60", "11", "61", "θ"))),
        q("44d3fb30-20a8-4c97-8b8d-7d5a545ee76b", after(tri(36.87, "4", "3", "5", "θ")), { trap: r`$\sin\theta = \frac{5}{13}$ is also a root, but then $\cos\theta$ is negative.` }),
        challenge("3edc402e-52ef-4420-b99e-f201d7646b87", { trap: r`$\theta$ is acute, so $\sin\theta$ is positive. No ± sign.` }),
      ],
      close: [
        wrong("The sign is lost", r`$\cos^2 47^\circ - \sin^2 47^\circ = k\sqrt{2 - k^2}$`, "A square root gives no sign. Above 45°, sin is bigger, so put a minus.", quarterTurn(47, ["sin 47°", "cos 47°", "47°"])),
        recap("Square the sum: get sin θ cos θ.", "Partner: the two squares add to a² + b².", "Top value: tan θ = a/b.", "Check the sign with 45°."),
        ...homework("b9b69f4a-5280-4cfd-8500-8fc3c97829b7", "73369e9d-508b-41d6-880f-1024748b1275"),
      ],
    },
    {
      title: "Removing θ",
      goal: "Join two relations so that θ goes away.",
      recall: [
        ask("Sum of squares", r`$\sin^2\theta + \cos^2\theta$?`, "1.", undefined, after(onePile(40))),
        ask("Difference", r`$\sec^2\theta - \tan^2\theta$?`, "1."),
      ],
      basic: [
        ask("Square and add", r`$x = 3\cos\theta$, $y = 3\sin\theta$. What is $x^2 + y^2$?`, "9.", r`$9(\cos^2\theta + \sin^2\theta)$.`, after(tri(35, "x", "y", "3", "θ"))),
        idea("Which way", r`(a\cos\theta + b\sin\theta)^2 + (a\sin\theta - b\cos\theta)^2 = a^2 + b^2`, ["With sin and cos, square and add.", "With sec and tan, square and take away.", "The middle terms cancel."], tri(35, "a cos θ", "a sin θ", "a", "θ")),
        q("45906e09-7e50-4a0a-bed7-f1a9ded9ef0f", { faster: r`Try $A = 0$: $x = 0$, $y = 0$, $z = p$.` }),
        q("7caae2a9-d10e-464b-8328-bfa866eb86df", { faster: r`Try $A = 0$: $x = m$, $y = n$.` }),
        q("544ebfa6-c6bc-4a0f-9230-4872c55627e6", after(tri(35, "1", "tan θ", "sec θ", "θ")), { faster: r`Square and add: $100\sec^2\theta = (1 + k^2)\sec^2\theta$.` }),
      ],
      build: [
        idea("x sin θ and y cos θ", undefined, ["Use the small relation to replace one term.", "Cancel the common part.", "Then x and y are ratios themselves."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("0dc5e0e0-5a81-43d3-84d3-2f9ac225b3ee", after(tri(35, "cos θ", "sin θ", "1", "θ")), { faster: r`$x = \cos\theta$ and $y = \sin\theta$ fit both lines.` }),
        idea("Turn into sin and cos", r`\operatorname{cosec}\theta - \sin\theta = \frac{\cos^2\theta}{\sin\theta} \qquad \sec\theta - \cos\theta = \frac{\sin^2\theta}{\cos\theta}`, ["Their product is sin θ cos θ.", "Their ratio is cot³θ or tan³θ."], tri(35, "cos θ", "sin θ", "1", "θ")),
        q("e431bbe3-ba4e-49ba-a86b-52fba1a2077b", after(tri(35, "cos θ", "sin θ", "1", "θ")), { trap: r`Divide the right way: $\tan^3\theta = \frac{q^3}{p^3}$.` }),
        q("fbe94fe9-a881-44f5-b197-f1e69b53b5b5", after(tri(45, "1", "1", "√2", "45°")), { faster: r`Try $45^\circ$: $m = n = \frac{1}{\sqrt2}$, so the sum is 1.` }),
        q("ca27bb19-d000-4e56-874a-8ef87d90da6c", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$: the value is 4.` }),
      ],
      exam: [
        idea("A chain", r`\sin x + \sin^2 x = 1 \Rightarrow \sin x = \cos^2 x`, [r`Then $\cos^2 x(\cos^2 x + 1) = 1$.`, "Look for this in the powers asked.", "cos x + cos²x = 1 gives cos x = sin²x."], curve((d) => sin(d) + sin(d) ** 2, 0, 90, [[38.17, "1"]])),
        q("5c4e3728-f05f-47f9-936a-a58e6c6b693c", after(curve((d) => sin(d) + sin(d) ** 2, 0, 90, [[38.17, "1"]])), { trap: r`Here $\sin x = \cos^2 x$. It does not give $\sin^2 x = \cos x$.` }),
        q("9c2e72b5-d4e1-4fd3-8f52-4059d158327b", after(curve((d) => cos(d) + cos(d) ** 2, 0, 90, [[51.83, "1"]])), { faster: r`It is $\cos^3 x(\cos x + 1)^3$, which is $1^3$.` }),
        challenge("7464ac18-ff21-4eb7-a012-933d55754cfe", after(tri(30, "√3", "1", "2", "30°")), { faster: r`Try $30^\circ$, $z = 1$: $x = 2\sqrt3$, $y = 2$. Only $(x^2 - y^2)^2$ gives 64.` }),
      ],
      close: [
        wrong("Add when you must take away", r`$(m\sec A + n\tan A)^2 + (m\tan A + n\sec A)^2$`, r`Take away: then $\sec^2 A - \tan^2 A = 1$ does the work.`, tri(35, "1", "tan A", "sec A", "A")),
        recap("sin, cos: square and add.", "sec, tan: square and take away.", "Write cosec − sin as cos² ÷ sin.", "sin x + sin²x = 1 gives sin x = cos²x."),
        ...homework("bada3928-9f5b-4226-bd30-264901a88659", "5a45b7d7-2bf1-4cec-bf2a-f84a133e2915", "6d53f931-ed29-47d2-abde-6b3f8459507d", "6b65b2dd-0b33-4433-8d42-ca43c13828ad", "12096196-3b4e-487d-a469-1350e9644e25"),
      ],
    },
    {
      title: "Greatest and least values",
      goal: "Find how small and how big a trig expression can be.",
      recall: [
        ask("Range", r`For $0^\circ$ to $90^\circ$, between which values does $\sin\theta$ run?`, "0 and 1.", undefined, after(curve(sin, 0, 90, [[0, "0"], [90, "1"]]))),
        ask("Any angle", r`Least and greatest value of $\cos\theta$ for any angle?`, "−1 and 1.", undefined, after(curve(cos, 0, 180, [[0, "1"], [180, "−1"]]))),
      ],
      basic: [
        ask("Shift it", r`Least value of $5\cos\theta + 12$?`, "7.", r`$\cos\theta$ can be $-1$: $12 - 5$.`, after(curve((d) => 5 * cos(d) + 12, 0, 360, [[180, "7"], [0, "17"]]))),
        idea("Put in the ends", r`a\sin^2\theta + b\cos^2\theta \text{ lies between } a \text{ and } b`, ["Find the least and greatest of the ratio first.", "Then put both in.", "A range like 0° to 90° cuts off the minus side."], curve((d) => 3 * sin(d) ** 2 + 4 * cos(d) ** 2, 0, 90, [[0, "4"], [90, "3"]])),
        q("b34034f0-ec69-45e7-a2e0-fb854aaf6178", after(curve((d) => 3 * sin(d) - 4, 0, 90, [[0, "−4"], [90, "−1"]])), { trap: "3 sin θ is at most 3, so the value is always below 0." }),
        q("cbe546a7-f6d1-405a-b170-89d76bad7ff8", after(curve((d) => 6 - 4 * sin(d), 0, 90, [[0, "6"], [90, "2"]])), { trap: "The minus sign: the greatest sin gives the least value." }),
        q("34e07131-2c3b-4fc8-bbc7-a60144a3f42b", after(curve((d) => 3 * sin(d) ** 2 + 4 * cos(d) ** 2, 0, 90, [[90, "3"]]))),
        q("383ab2e8-2857-4d37-8463-ad328abe8fa9", after(curve((d) => 3 + 2 * sin(d) ** 2, 0, 90, [[0, "3"], [90, "5"]])), { faster: r`$\cos^2\theta + 3\sin^2\theta$ runs from 1 to 3. The $+2$ keeps the gap.` }),
      ],
      build: [
        ask("Both together", r`Can $\sin^2\theta$ and $\cos^4\theta$ both be 1 for one angle?`, "No. When one is 1 the other is 0."),
        q("953a033a-3adf-49c9-9606-5515dada6b13", after(curve((d) => sin(d) ** 2 + cos(d) ** 4, 0, 90, [[0, "1"], [45, "¾"], [90, "1"]])), { trap: "The two parts are not 1 at the same angle, so A never reaches 2." }),
        q("88320769-a599-4f81-ab60-e106fbe0f1b0", after(curve((d) => sin(d) ** 2 + cos(d) ** 4, 0, 90, [[0, "1"], [45, "¾"]]))),
        idea("sin θ cos θ", r`\sin\theta\cos\theta = \frac12 \sin 2\theta`, ["It is at most ½, at 45°.", "So sin²θ cos²θ is at most ¼."], curve((d) => sin(d) * cos(d), 0, 90, [[0, "0"], [45, "½"], [90, "0"]])),
        q("8defc471-6ad4-4cf6-8c0e-53c7e8dd087f", after(curve((d) => sin(d) * cos(d), 0, 90, [[45, "½"]])), { trap: "0 to 1 is too wide. sin θ cos θ stops at ½." }),
        q("944f41b3-82bf-4339-bc00-f271fe4f01d0", after(curve((d) => 4 * sin(d) ** 2 * cos(d) ** 2, 0, 90, [[45, "1"]]))),
        q("8501a217-2673-4219-b4d7-37c17540cae2", after(curve((d) => (cos(d) ** 2 - sin(d) ** 2) ** 2, 0, 90, [[45, "0"]])), { trap: "At 45° the value is 0, so a least value does exist." }),
      ],
      exam: [
        idea("Make a square", r`8s - 4s^2 = 4 - 4(1 - s)^2`, ["Take s = sin θ.", "A square is never less than 0.", "Check that s can reach the value."], curve((d) => 8 * sin(d) - 4 * sin(d) ** 2, 0, 90, [[0, "0"], [90, "4"]])),
        q("3a22c7c2-c93f-48b7-ad81-954a0a688312", { trap: "12 adds 4 sin²θ. It must be taken away." }),
        challenge("29da1131-c103-4d07-b888-868273f79851", after(angleTriangle(30, 30, { says: ["120°", "30°", "30°"] })), { faster: "Try C = 120°, A = B = 30°: tan A tan B is only ⅓." }),
      ],
      close: [
        wrong("Least is the number alone", r`Least value of $5\cos\theta + 12$ is 12`, r`cos can be negative: $12 - 5 = 7$. In NDA practice, 37 in 100 chose 12.`, curve((d) => 5 * cos(d) + 12, 0, 360, [[180, "7"]])),
        recap("Put in the ends of sin or cos.", "Check the range given.", "sin θ cos θ is at most ½.", "sin²θ + cos⁴θ runs from ¾ to 1."),
        ...homework("b1d7ff3b-99ad-4b10-b51c-7545c29a17b2", "f7959e53-6d32-41e1-ab67-865719770df9", "e01d071a-b59f-4ece-8f50-662fd3cc714f", "a81bb07f-ea07-46ab-a97c-3b2c2de3671d"),
      ],
    },
    {
      title: "A number and its turn-over",
      goal: "Use t + 1/t ≥ 2 to find least values and to spot what cannot happen.",
      recall: [
        ask("Add them", r`$3 + \frac13$ and $1 + 1$. Which is smaller?`, "1 + 1 = 2.", undefined, after(columns(["3 + ⅓", [[3, "3"], [1 / 3, "⅓"]]], ["1 + 1", [[1, "1"], [1, "1"]]]))),
        ask("A square", r`Can $(a - b)^2$ be negative?`, "No. It is 0 or more."),
      ],
      basic: [
        ask("Smallest sum", r`For positive $t$, what is the least value of $t + \frac1t$?`, "2, when t = 1.", undefined, after(curve((v) => v + 1 / v, 0.4, 3, [[1, "2"]], "t"))),
        idea("Turn-over rule", r`t + \frac1t \ge 2 \quad (t > 0)`, ["It is 2 only when t = 1.", "cos θ + sec θ is at least 2 for acute θ.", "So it can never be 1.5."], curve((d) => cos(d) + 1 / cos(d), 0, 75, [[0, "2"]])),
        q("8320e2ec-f2ed-4c67-a43e-5171c079eed4", after(curve((d) => cos(d) ** 2 + 1 / cos(d) ** 2, 0, 60, [[0, "2"]])), { faster: r`Put $t = \cos^2 x$: it is $t + \frac1t$.` }),
        q("37906976-a267-4fd7-b57e-4a4816b8a799", after(curve((d) => cos(d) ** 3 + 1 / cos(d) ** 3, 0, 60, [[0, "2"]])), { trap: "Both parts are positive here, so 0 is never reached." }),
        q("6f82b1da-cc64-46be-9ded-604a415d55d2", after(curve((d) => 1 / cos(d) ** 2 + 1 / sin(d) ** 2, 30, 60, [[45, "4"]]))),
        q("a7e063b0-3cdc-4355-8737-475ff6671675", after(curve((d) => sin(d) + 5 + 1 / sin(d), 25, 90, [[90, "7"]])), { trap: "Split the fraction. 2 comes from the pair, then add 5." }),
        q("44ee23b6-444e-44bb-8052-2225eab39563", after(tri(45, "1", "1", "√2", "45°")), { trap: "Powers 2 to n are n − 1 terms, not n." }),
        q("a02ed1ce-a49c-432b-b958-b2c7e1c3e831", after(curve((d) => cos(d) + 1 / cos(d), 0, 60, [[0, "2"]]))),
      ],
      build: [
        idea("With numbers in front", r`x + y \ge 2\sqrt{xy}`, [r`$a\tan^2\theta + b\cot^2\theta \ge 2\sqrt{ab}$.`, r`$a\sec^2\theta + b\operatorname{cosec}^2\theta \ge (\sqrt a + \sqrt b)^2$.`, "Write sec² as 1 + tan², cosec² as 1 + cot²."], curve((d) => 9 * Math.tan(rad(d)) ** 2 + 4 / Math.tan(rad(d)) ** 2, 25, 65, [[39.23, "12"]])),
        q("d3d02a81-51cf-4726-acd4-d1a2df1990c4", after(curve((d) => 9 * Math.tan(rad(d)) ** 2 + 4 / Math.tan(rad(d)) ** 2, 25, 65, [[39.23, "12"]])), { trap: "13 is the value at 45°. It is not the least." }),
        q("bd817c4a-2dc3-436c-a4ea-00effa65063a", after(curve((d) => 25 / sin(d) ** 2 + 1 / cos(d) ** 2, 45, 75, [[65.91, "36"]])), { trap: "26 = 25 + 1 leaves out the 10 from the pair." }),
        q("5d3ef091-f809-4908-a3ac-b0cfdd123950", after(curve((d) => 3600 / cos(d) ** 2 + 121 / sin(d) ** 2, 12, 45, [[23.19, "5041"]])), { faster: r`$(60 + 11)^2$.`, trap: "3721 = 3600 + 121 is not the least value." }),
      ],
      exam: [
        idea("Can it happen?", r`|\sin\theta| \le 1 \qquad \left|x + \frac1x\right| \ge 2`, ["sin and cos cannot go past 1.", r`$\frac{(x+y)^2}{4xy} \ge 1$ for positive x, y. It is 1 only if x = y.`], curve((v) => v + 1 / v, 0.4, 3, [[1, "2"]], "x")),
        q("ffb8397f-85a7-4dec-9cf0-4a89f6f7179d"),
        challenge("efc01fe3-001f-4e15-bbe2-84c5cf96ae3f"),
      ],
      close: [
        wrong("Just add the numbers", r`Least of $\frac{a^2}{\cos^2 x} + \frac{b^2}{\sin^2 x}$ is $a^2 + b^2$`, r`It is $(a + b)^2$. In NDA practice, 46 in 100 chose $a^2 + b^2$.`, curve((d) => 1 / cos(d) ** 2 + 4 / sin(d) ** 2, 30, 75, [[54.74, "a = 1, b = 2: 9"]])),
        recap("t + 1/t is at least 2.", "a tan² + b cot²: least is 2√(ab).", "a sec² + b cosec²: least is (√a + √b)².", "sin and cos never pass 1."),
        ...homework("ea1cc99b-6574-46cc-b92b-7c4cef7b1f7a", "abe88b35-60f9-48d9-9f74-7da677d154ef", "b95592f4-59d3-47e3-a30e-a2ceda6fc707", "ae605d42-6148-45e6-a464-b118c0e12dba", "8e47596c-2282-4383-91d3-fee37bb35ae0"),
      ],
    },
  ]
);

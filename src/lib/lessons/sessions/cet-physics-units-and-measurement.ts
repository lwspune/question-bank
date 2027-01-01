import { areas, columns, cuboid, numberLine } from "../figures";
import { withAnswer as after } from "../pictures";
import { pendulum } from "../waveFigures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** Percentage errors stacked into one column: [name, each share]. Each share is labelled, or the total stands on top. */
const stack = (name: string, ...parts: number[]): [string, [number, string][]] => [name, parts.map((p): [number, string] => [p, `${p}%`])];

/** MHT-CET Physics, Units and Measurement. From the notes and the past questions. */
export const CET_PHYSICS_UNITS_AND_MEASUREMENT = chapter(
  { exam: "MHT-CET", subject: "Physics", chapter: "Units and Measurement", slug: "cet-physics-units-and-measurement" },
  [
    {
      title: "Errors in measurement",
      goal: "Carry errors through sums, differences, products and powers.",
      recall: [
        ask("Error as a percentage", "A length is $(100 \\pm 1)$ mm. What is the percentage error?", r`$\frac{1}{100} \times 100 = 1\%$.`, undefined, after(numberLine(98, 102, [99, "99"], [100, "100"], [101, "101"]))),
        ask("Smallest division", "A stopwatch reads to 0.1 s. It times 20 s. What is the percentage error?", r`$\frac{0.1}{20} \times 100 = 0.5\%$.`),
      ],
      basic: [
        ask("Can errors cancel?", r`$A = 10 \pm 1$ and $B = 4 \pm 1$. How small and how big can $A - B$ be?`, "From 9 − 5 = 4 to 11 − 3 = 8. So 6 ± 2.", undefined, after(numberLine(2, 10, [4, "9 − 5"], [6, "6"], [8, "11 − 3"]))),
        idea("Sum or difference", r`Z = A \pm B \ \Rightarrow\ \Delta Z = \Delta A + \Delta B`, ["Add the absolute errors, even for a difference.", r`Then percentage error is $\frac{\Delta Z}{Z} \times 100$.`, "Use the new value Z at the bottom."], columns(["ΔA", [[3, "3"]]], ["ΔB", [[4, "4"]]], ["Δ of A ± B", [[3, "3"], [4, "4"]]])),
        q("347361a3-8502-4de8-8437-ab732ca67130", after(columns(["7 in 490", [[1.43, "1.43%"]]], ["7 in 210", [[3.33, "3.33%"]]])), { trap: "(b) 7% and 1% are just 4 + 3 and 4 − 3 read as %. Those are ohms, and errors never subtract.", faster: r`Only work out the sum: $\frac{7}{490} = 1.43\%$. One option starts with it.` }),
      ],
      build: [
        ask("One side, three times", "Each side of a cube has 1% error. What is the percentage error in its volume?", "About 3%. Side × side × side: 1 + 1 + 1.", undefined, after(cuboid(4, 4, 4, ["1%", "1%", "1%"]))),
        idea("Products and powers", r`Z = \frac{A^a B^b}{C^c} \ \Rightarrow\ \frac{\Delta Z}{Z} = a\frac{\Delta A}{A} + b\frac{\Delta B}{B} + c\frac{\Delta C}{C}`, ["Multiply or divide: add percentage errors.", "A power multiplies its error.", "Bottom quantities also ADD.", "Side 10% bigger: area 21% bigger, about 20%."], areas([["100", 10, 10, "10", "10"], ["121", 11, 11, "11", "11"]], "true shape")),
        q("6effc1d9-037e-408e-9979-72c7d071bca0", after(columns(["x = AB", [[2, "2%"]]], ["y = A + B", [[1, "1%"]]], ["z = A − B", [[7, "7%"]]])), { trap: "(a) adds 1% + 1% for A + B and takes 1% − 1% for A − B. Only absolute errors add there.", faster: "z is a small difference, so its % error is the largest. Only one option puts z first." }),
        q("0d9f02ad-c24f-4952-8f1f-f59c2de93239", after(columns(stack("m", 3), stack("v", 4), stack("v again", 4), stack("K = ½mv²", 3, 4, 4))), { trap: "(b) 10% doubles the mass error. It is the speed that is squared." }),
        q("13264012-5d93-4a95-9faf-5fbca8a8bcb5", after(columns(stack("mass", 5), stack("side", 6), stack("side", 6), stack("side", 6), stack("density", 5, 6, 6, 6)))),
        q("a8c81d5e-6e1a-408f-b8aa-d397db611077", after(columns(stack("p", 3), stack("q²", 4), stack("r²", 6), stack("s⁴", 4))), { trap: "(b) 12% forgets to double the errors of q and r." }),
      ],
      exam: [
        idea("g from a pendulum", r`g = \frac{4\pi^2 l}{T^2} \ \Rightarrow\ \frac{\Delta g}{g} = \frac{\Delta l}{l} + 2\frac{\Delta T}{T}`, [r`$4\pi^2$ has no error.`, "Timing n swings: ΔT/T = (least count) / (total time).", r`$X = \sqrt{a/b}$: half of each error, added.`], pendulum({ length: "l", angle: 20, angleSays: "" })),
        q("2a52be75-970e-40b4-a063-5bcc27cd7f74", after(columns(["l", [[0.1, "0.1%"]]], ["time, twice", [[0.05, "0.05%"], [0.05, "0.05%"]]], ["g", [[0.2, "0.2%"]]])), { trap: "(b) 0.1% is the length part alone. The time part adds another 0.1%." }),
        q("0f58a9a6-7261-4183-b066-a6b0002ef367", after(columns(stack("mass", 0.5), stack("radius²", 1, 1), stack("length", 0.5), stack("density", 3))), { trap: "2% forgets that the radius is squared." }),
        q("a9d2f2a3-6f70-445c-828d-00cf1b506265", after(numberLine(2.94, 3.06, [2.955, "2.955"], [3, "3.00"], [3.045, "3.045"])), { trap: "0.015 is the fraction Δρ/ρ. Multiply by ρ = 3 to get Δρ." }),
        challenge("cfbefa66-57fa-4405-ad97-29e455e918b9", after(cuboid(4, 4, 2, ["l", "l", "√l"])), { faster: "Δl is 0.1 cm. Test each option: 0.1 ÷ l must give its %. Only 2.5% and 4 cm fits." }),
      ],
      close: [
        wrong("Subtracting the bottom error", r`$\rho = \frac{m}{l^3}$ with 2% and 1%: $2 - 3 \times 1$.`, r`Errors add: $2 + 3 \times 1 = 5\%$.`, columns(stack("mass", 2), stack("l³", 3), stack("density", 2, 3))),
        recap("Sum or difference: add absolute errors.", "Product or quotient: add percentage errors.", "A power multiplies its error.", "Timing many swings: divide by the total time."),
        ...homework("fa6bcadc-3105-489e-9394-87282ad53c95", "ec76dd6c-3096-427d-b740-93082c62c7df", "ae88b175-d573-4339-8c6e-3bb438607369", "121f84cb-7a88-424c-9b37-e036d7a9ddee", "fa772e91-e10b-4b6e-892f-19697764f26e", "b09539d3-2d2b-4cdd-adb3-c21f8c21348a"),
      ],
    },
  ]
);

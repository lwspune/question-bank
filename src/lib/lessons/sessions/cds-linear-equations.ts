import { meetingLines } from "../algebraFigures";
import { numbers } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Line = [number, number, number];
const lines = (first: Line, second: Line, from: number, to: number) => meetingLines(first, second, { from, to });
const boxes = (...list: string[]) => numbers(list, () => false, list.length);

/** CDS Linear Equations. From /notes/cds-maths/linear-equations and the past questions. */
export const CDS_LINEAR_EQUATIONS = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Linear Equations", slug: "cds-linear-equations" },
  [
    {
      title: "Two equations together",
      goal: "Solve a pair, and know when there is one answer, none or many.",
      recall: [
        ask("Add them", "$x + y = 5$ and $x - y = 1$. Find x and y.", "x = 3 and y = 2.", undefined, after(lines([1, 1, 5], [1, -1, 1], 0, 6))),
        ask("Same line?", "Is $2x + 2y = 10$ a new fact beside $x + y = 5$?", "No. It is the same line.", undefined, after(lines([1, 1, 5], [1, -1, 1], 0, 6))),
      ],
      basic: [
        ask("Do they meet?", "Lines $x + y = 2$ and $x + y = 4$. Do they meet?", "No. They are parallel.", undefined, after(lines([1, 1, 2], [1, 1, 4], -1, 5))),
        idea("One, none, many", r`\frac{a_1}{a_2} \ne \frac{b_1}{b_2} \Rightarrow \text{one solution}`, [r`Equal ratios but $c$ differs: no solution.`, "All three ratios equal: infinitely many.", "In short, one solution when a₁b₂ − a₂b₁ is not 0."], lines([1, 1, 2], [1, 1, 4], -1, 5)),
        q("e65d740f-c552-4c77-9185-04cac4cd8069", after(lines([2, 4, 6], [4, 8, 8], -2, 4)), { faster: "Double the first: 4x + 8y = 12, not 8. So no solution." }),
        q("28587f4d-feee-4b63-80f9-091ede56b290", after(lines([6, 3, -1], [2, 1, -3], -4, 3)), { trap: "Intersect means one solution: k over 2 must not equal 3 over 1." }),
        q("03e309ef-08f9-48e9-a698-38e50061b72c", after(lines([7, 7, 27], [7, 7, 19], 0, 4)), { trap: r`$49 - k^2 = 0$ at $k = -7$ too. The option names only 7.` }),
        q("c2e91faa-ef57-4ce7-a92e-77614c5ea567", { trap: r`$4k^2 - 4k - 60 = 0$ has no whole number root.` }),
      ],
      build: [
        ask("Swap trick", "$3x + 2y = 12$ and $2x + 3y = 13$. Find $x + y$.", "Add them: 5(x + y) = 25, so 5.", undefined, after(lines([3, 2, 12], [2, 3, 13], 0, 6))),
        idea("Add or subtract", r`ax+by=c,\ bx+ay=d \Rightarrow x+y=\frac{c+d}{a+b}`, ["Swapped coefficients: add and subtract.", "For terms with xy, divide by xy first."]),
        q("a06009a7-a098-4804-b235-8592c24d9072", after(lines([65, -33, 97], [33, -65, 1], -1, 4)), { faster: "Add the two: x − y = 1. Subtract: x + y = 3." }),
        q("ac634f79-a4c6-4cc4-8c25-1e3e45d07d29", { faster: r`Put the point in: $\frac56 - 2 = 7 \times \frac16 \times (-1)$.` }),
        q("e3cc1ab9-a9e5-409a-88d9-eae4bbece88a", { trap: "Make the two left sides equal first: that gives q = 1/2." }),
      ],
      exam: [
        q("472b51ca-dd55-436b-9751-7a43dbfbbf06", after(meetingLines([0.5, 1, 3], [0.25, 1, 2], { from: 0, to: 6 })), { faster: r`$x = a^2$, $y = b^2$ fits both, so the value is $1 - 1 = 0$.` }),
        q("a3a1d703-b3ef-4551-8031-9207e40bf674", { trap: "Three unknowns, two facts: the wanted sum can still be fixed." }),
        challenge("d4ab79e3-a196-485d-88c6-f9d4fc88dccd", after(boxes("₹20 a room", "₹1 a unit")), { faster: r`$20 \times 7 + 300 = 440$.` }),
      ],
      close: [
        wrong("Only one ratio", r`$\frac{a_1}{a_2} = \frac{b_1}{b_2}$ means no solution`, "Only if the c ratio differs. If c matches too, there are many.", lines([1, 1, 2], [1, 1, 4], -1, 5)),
        recap("Different slopes: one solution.", "Same slope, different c: none.", "Swapped coefficients: add.", "Check an answer in both equations."),
        ...homework("0a205225-29ff-4920-87d8-e6d54cb12e23", "ded1e460-3ea9-4e31-8c2a-4b32448272a6", "4ce21ee2-dbdd-4e25-88e8-e3ebd42446ae"),
      ],
    },
    {
      title: "Ages, money and counting",
      goal: "Turn words into equations, and count whole number answers.",
      recall: [
        ask("Years ago", "Ram is 20. How old was he 5 years ago?", "15.", undefined, after(boxes("20", "− 5", "= 15"))),
        ask("Both change", "Ages 20 and 12. What is the gap 5 years ago?", "8. The gap never changes.", undefined, after(boxes("15", "−", "7", "= 8"))),
      ],
      basic: [
        ask("Write it", "Five years ago, Ram was 3 times as old as Sam. Write it.", r`$R - 5 = 3(S - 5)$.`, undefined, after(lines([3, -1, 10], [2, -1, -4], 0, 40))),
        idea("Ages", r`R - n = k(S - n)`, ["Take n from both ages.", "A group of 4 gets 4n younger in n years.", "The gap between two ages never changes."], lines([3, -1, 10], [2, -1, -4], 0, 40)),
        q("56593e57-0597-48bc-956a-9695f1d04363", after(lines([3, -1, 10], [2, -1, -4], 0, 40)), { faster: "Try 32: Sam 14. Then 27 = 3 × 9, and 36 = 2 × 18." }),
        q("af807878-de76-492e-beed-34909ea0cae8", { faster: "Try 40: 40 + 40 = 80, and 1.6 × 50 = 80." }),
        q("f1eddf14-93f4-4df4-91e4-f9d0e1838672", after(lines([1, -3, -10], [1, -2, -1], 0, 20)), { trap: "Take the years from both ages, not one." }),
      ],
      build: [
        ask("Fixed product", "60 pages of 21 lines. With 18 lines, how many pages?", "70 pages.", undefined, after(boxes("60 × 21", "= 70 × 18"))),
        q("0c83f853-81b8-42e4-b23c-5a69a2dbe75a", { faster: r`At $n = 21$: $60 \times 21 = 70 \times 18$.` }),
        q("6ca058f4-cc31-4302-91db-dcf64a2a589f", after(lines([2, -3, 6], [4, -5, 20], 0, 20)), { faster: "120 as 15 rows of 8 also works as 12 of 10 and 10 of 12." }),
        q("2c32dd9c-acb9-45e6-b8eb-1749ed69b365", after(boxes("20 × ₹7", "6 × ₹10", "26 sweets")), { faster: "Use many ₹7 sweets: 20 of them and 6 of ₹10." }),
        idea("Whole number answers", r`x = x_0 + bt, \quad y = y_0 - at`, ["Find one pair, then step through.", "'Both' means neither can be 0.", "Positive solutions of x + y + z = n: choose 2 of n − 1."]),
        q("4266a7ed-55fa-4721-bb0f-aad0a2a8d4c8", after(boxes("apples 93, 86, …", "oranges 5, 10, …")), { trap: "Both fruits are bought, so zero is not allowed." }),
      ],
      exam: [
        q("79a962da-f9d6-4867-8de0-c8929da6dccd", after(boxes("x = 5 + 9t", "y = −2 − 5t")), { trap: "x gives the tighter limit, so count t from x." }),
        q("b90e5385-19da-4d8b-909c-1e46ad164892", after(boxes("(2m − 5)(2n − 5)", "= 15")), { faster: "15 splits 4 ways: 1×15, 3×5, 5×3, 15×1." }),
        q("af3cc3c5-f42d-4a30-8e04-23f6aa9ccc8c", { faster: r`Test 81: $4 \times 18 + 9 = 81$ and $8 \times 1 = 8$.` }),
        challenge("faa5f629-66b0-422f-81e6-3e1fac409826", after(boxes("96", "− 5 × 6", "= 66")), { trap: "Each of the five was that much younger, so take 5 times Sonu's age." }),
      ],
      close: [
        wrong("One side only", r`$R - 5 = 3S - 5$`, r`$R - 5 = 3(S - 5)$. Both ages change.`, lines([3, -1, 10], [2, -1, -4], 0, 40)),
        recap("Take years from every age.", "Product fixed: rows × seats.", "'Both' means no zero.", "Testing the options saves time."),
        ...homework("82f98504-495f-4487-93b2-8771cb37167d", "45c30df2-e0fe-413a-b3d9-17883f22653d", "5482c590-033e-4f05-b65c-682c404c54cb", "8e194ca0-8d5d-4c89-b807-63282dce09ea", "9ee31b5f-7594-4b68-9478-d5f7fccd0dda"),
      ],
    },
  ],
);

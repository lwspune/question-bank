import { areas, columns, numberLine, numbers, squares } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
/** The terms as columns, each labelled with its value. */
const steps = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`${i + 1}`, [[v, `${v}`]]]));
const list = (values: (number | string)[], mark: number[] = []) => numbers(values.map(String), (_, i) => mark.includes(i));
const ap = (a: number, d: number, n: number) => Array.from({ length: n }, (_, i) => a + i * d);
const gp = (a: number, k: number, n: number) => Array.from({ length: n }, (_, i) => a * k ** i);
/** An HP over its AP: each number above, turned over below. */
const flips = (terms: string[], turned: string[], mark = -1) => squares({ across: terms.map((_, i) => `${i + 1}`), down: ["HP", "AP"], inside: (a, d) => (d ? turned : terms)[a], shade: (a) => a === mark });
/** 1 + 3 + 5 + ... as rings of a square. */
const odds = (n: number) =>
  squares({ across: Array.from({ length: n }, () => ""), down: Array.from({ length: n }, () => ""), shade: (a, d) => Math.max(a, d) % 2 === 0, inside: (a, d) => `${2 * Math.max(a, d) + 1}` });
const halves = (whole: number, ...parts: number[]) => bars([`${whole}`, [...parts.map((p): [number, string] => [p, p * 15 < whole ? "" : `${p}`]), [whole - parts.reduce((s, p) => s + p, 0), "", undefined, "idle"]]]);

/** AFCAT Sequence and Series. From /notes/afcat-maths/sequence-and-series, shortened. */
export const AFCAT_SEQUENCE = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Sequence and Series", slug: "afcat-sequence" },
  [
    {
      title: "Terms of an AP",
      goal: "Find any term, its place, and how many terms there are.",
      recall: [
        ask("Next number", "3, 7, 11, 15. What comes next?", "19. Add 4 each time.", undefined, after(steps(3, 7, 11, 15, 19))),
        ask("Down", "10, 7, 4. What comes next?", "1. Add −3 each time.", undefined, after(steps(10, 7, 4, 1))),
      ],
      basic: [
        ask("Count the steps", "Start at 3 and add 4 each time. How many times do you add to reach the 10th number?", "9 times, not 10.", undefined, after(list(ap(3, 4, 10), [9]))),
        idea("The nth term", r`a_n = a + (n - 1)d`, ["AP: the same number is added each time.", "a: first term. d: what is added.", "The nth term is n − 1 steps away."], steps(3, 7, 11, 15, 19)),
        q("f2e0e35d-74f8-4cff-9766-6d828fe4ebef", steps(2, 5, 8, 11)),
        q("2ced3915-cbc7-4dc7-831f-7d01b835e607", after(list(ap(3, 4, 10), [9]))),
        q("e19ee927-a9e3-4a15-a61d-8dce44ab3f35", after(list(["a", "", "", "", 20], [0]))),
        q("17a35595-e97f-4228-b29b-d03d90df9e70", after(list(ap(1, 3, 8), [0, 7]))),
      ],
      build: [
        ask("How many?", "4, 8, 12, … , 40. How many numbers?", "10. The gap 36 has 9 steps, so 10 numbers.", undefined, after(list(ap(4, 4, 10)))),
        idea("Place and number of terms", r`n = \frac{\text{last} - \text{first}}{d} + 1`, ["Steps first, then add 1.", "Not a whole number? Then it is not a term."], list(ap(4, 4, 10))),
        q("2a2977c2-b23d-4242-8df7-7a1dc998f5b2", after(list(ap(5, 7, 7), [6]))),
        q("887ab975-e0a3-438c-bf37-76035d3d4840"),
        q("afedb79e-e4bf-4cd9-9b68-986c88eee7b2"),
        q("48eb2a79-90c0-4fd0-8639-e6b403b68f02", after(list(ap(10, -3, 11), [10]))),
      ],
      exam: [
        ask("Two terms known", "3rd term 8, 7th term 20. How many steps between them?", "4 steps make 12.", undefined, list(["", "", 8, "", "", "", 20], [2, 6])),
        idea("From two terms", r`d = \frac{\text{difference of terms}}{\text{difference of places}}`, ["Then step back to find a.", "Three in AP: call them a − d, a, a + d.", "Middle one = half the sum of its sides."], list(["", "", 8, "", "", "", 20], [2, 6])),
        q("097db525-ad5e-4dd4-8155-34ad97cc17a7"),
        worked("Find the 20th", "5th term 17, 9th term 29. Find the 20th.", [r`4 steps make 12, so $d = 3$.`, r`From the 9th, 11 more steps: $29 + 33$.`], "62", list(["", "", "", "", 17, "", "", "", 29], [4, 8])),
        worked("Three numbers", "Three numbers in AP add to 24 and multiply to 440. Find them.", [r`$3a = 24$, so $a = 8$.`, r`$8(64 - d^2) = 440$, so $d = 3$.`], "5, 8, 11", after(steps(5, 8, 11))),
      ],
      close: [
        wrong("One less step", "10th term of 3, 7, 11: 3 + 10 × 4 = 43", "3 + 9 × 4 = 39", list(ap(3, 4, 10), [9])),
        recap("nth term: n − 1 steps.", "How many: steps + 1.", "Two terms: gap ÷ steps.", "Three in AP: a − d, a, a + d."),
        ...homework("56e4a37e-3ebb-45ea-826c-6a754a53fea2"),
      ],
    },
    {
      title: "Sum of an AP",
      goal: "Add an AP by pairing, and go back from a sum to a term.",
      recall: [
        ask("How many", "10, 20, … , 100. How many terms?", "10.", undefined, after(list(ap(10, 10, 10)))),
        ask("Average", "The average of 10 and 50?", "30."),
      ],
      basic: [
        ask("Pair them", "1 + 2 + 3 + … + 10. Pair 1 with 10, 2 with 9. What do you get?", "5 pairs of 11: 55.", undefined, after(columns(...ap(1, 1, 10).map((v): [string, [number, string][]] => [`${v}`, [[v, ""], [11 - v, ""]]])))),
        idea("Sum of an AP", r`S = \frac n2 (\text{first} + \text{last})`, ["Pairs from the two ends are equal.", "So: average of the ends × how many.", "Find n first."], columns(...ap(1, 1, 10).map((v): [string, [number, string][]] => [`${v}`, [[v, ""], [11 - v, ""]]]))),
        q("63f30dec-935a-4ccf-b5a8-5d9c7224fe9d"),
        q("2ee74327-eff3-4561-be1b-e05afefa1453", list(ap(10, 10, 10))),
        q("c6b4c0b6-38bf-4e55-b8bc-d9cd00700055"),
      ],
      build: [
        ask("No last term", "First 2, add 3, 15 terms. What is the last term?", "2 + 14 × 3 = 44."),
        idea("Without the last term", r`S = \frac n2 \left[2a + (n - 1)d\right]`, ["It is the same sum: last = a + (n − 1)d.", "Middle term × n also works when n is odd."], steps(2, 5, 8, 11, 14)),
        q("5b356421-4557-4ac4-a563-ef9a3fb5b826", steps(2, 5, 8, 11)),
        q("2cc393f6-5b7c-4dbb-aa7d-10d2b1571cfd"),
        q("3e3a35fb-6d05-4845-9ef0-21be0765f1c6"),
        q("7668b149-3231-473a-b505-b2c4f1495c6d", after(odds(5))),
        q("4fa2aa73-d6f4-4950-a5c5-200b2320649b", after(odds(5))),
      ],
      exam: [
        ask("Go back", "Sum of 5 terms is 35. Sum of 4 terms is 24. What is the 5th term?", "11.", undefined, bars(["5 terms: 35", [[24, "4 terms: 24"], [11, "5th"]]])),
        idea("Term from a sum", r`a_n = S_n - S_{n-1}`, ["First term = sum of 1 term.", "Asked for one term? Put in the two numbers.", r`$S = pn^2 + qn$: then $d = 2p$.`], bars(["5 terms: 35", [[24, "4 terms: 24"], [11, "5th"]]])),
        q("2d03c429-3e02-41f6-bedd-5857df8fdba4", after(bars(["3 terms: 18", [[10, "2 terms: 10"], [8, "3rd: 8"]]]))),
        q("59c6249a-e74c-44f8-b580-93f965e4c7fb"),
        q("a75a35e4-eedb-4041-90ad-9494250e9781"),
        challenge("d1d24095-ab53-405e-a9e3-09405c72c2f2"),
      ],
      close: [
        wrong("Count first", "1 + 3 + … + 99 has 99 terms", "50 terms, so 50² = 2500", odds(5)),
        recap("Ends added, times half of n.", "First n odd numbers: n².", "1 to n: n(n + 1) ÷ 2.", "Term = sum − sum before it."),
        ...homework("e201187e-8340-41da-a748-a5f3d3fd3578"),
      ],
    },
    {
      title: "GP: multiply each time",
      goal: "Find terms and sums of a GP, and add one that never ends.",
      recall: [
        ask("Next", "3, 6, 12, 24. What comes next?", "48. Multiply by 2.", undefined, after(steps(3, 6, 12, 24, 48))),
        ask("Power", r`$2^9$?`, "512."),
      ],
      basic: [
        ask("Double pay", "₹4 today, double every day. How much on day 5?", "₹64.", "Doubled 4 times.", after(steps(4, 8, 16, 32, 64))),
        idea("The nth term", r`a_n = a\,r^{n-1}`, ["GP: multiply by the same number each time.", "r = a term ÷ the one before it.", "n − 1 multiplications, like the steps of an AP."], steps(4, 8, 16, 32, 64)),
        q("61a483cd-a156-4319-b12a-2c2308a9125f", steps(3, 6, 12, 24)),
        q("0a7250a1-3d5b-4053-9a48-e6c51a6daf31", after(steps(...gp(4, 2, 5)))),
        q("c2ba712a-8a7d-4d44-838c-8ced366f055b", after(steps(...gp(5, 2, 4)))),
        q("973360bd-e30a-4989-9209-66c6e3f653b9", after(numberLine(-45, 25, [-40, "−40"], [-10, "−10"], [5, "5"], [20, "20"]))),
        q("6d6a8df7-3a0c-4e9d-8d7b-9e8e157f8658", after(list(gp(1, 2, 10), [9]))),
      ],
      build: [
        ask("Two terms", "1st term 3, 4th term 24. How many multiplications between them?", r`3, and they make 8. So $r = 2$.`, undefined, list([3, "", "", 24], [0, 3])),
        idea("From two terms, and the sum", r`S_n = \frac{a(r^n - 1)}{r - 1}`, ["Divide the terms: that is r to the number of steps.", "An even power gives r and −r.", r`Middle of three: $b^2 = ac$.`], list([3, "", "", 24], [0, 3])),
        q("079961b8-18c1-4827-bb2c-ecc1288278f0", after(steps(3, 6, 12, 24))),
        q("d28f8cd0-91be-4d22-965a-e8787e1dc940", after(list([3, 6, 12, 24, 48], [1, 4]))),
        q("b64608bd-46c0-4989-988f-92d23f2ded21"),
        q("022146c3-8f89-41f0-ae53-8f53b2df109f", after(steps(...gp(2, 2, 5)))),
      ],
      exam: [
        ask("Never ending", "Walk half of 2 km, then half of what is left, and so on. How far do you get?", "Closer and closer to 2 km.", "1 + ½ + ¼ + ⅛ + …", halves(2, 1, 0.5, 0.25, 0.125)),
        idea("Sum with no end", r`S = \frac{a}{1 - r} \qquad (-1 < r < 1)`, ["The terms must shrink.", "Otherwise there is no such sum."], halves(2, 1, 0.5, 0.25, 0.125)),
        q("f35eca33-706b-4cb8-92e4-a7ae3178bdc8", halves(2, 1, 0.5, 0.25, 0.125)),
        q("3757af69-28de-415c-a3b8-e293ce48722d", after(halves(20, 10, 5, 2.5, 1.25))),
        q("f9877f55-1844-4e21-8530-cc5a31a09d79", halves(12, 6)),
        q("7d3a71cd-9319-45ae-982c-3316830f8fd2"),
        q("085906e6-3f4c-4111-86f5-abfa8e320e5c"),
        challenge("510516a9-d0c6-466d-aa44-e4a43af8c4d0"),
      ],
      close: [
        wrong("One less again", "5th term of 4, 8, 16: 4 × 2⁵ = 128", "4 × 2⁴ = 64", steps(4, 8, 16, 32, 64)),
        recap("nth term: multiply n − 1 times.", "Middle² = product of its sides.", "No end: a ÷ (1 − r).", "Only when the terms shrink."),
        ...homework("fdaee607-a131-4ea5-9609-49dc4661debe", "fefab436-0213-4487-9083-487bf8aa990e"),
      ],
    },
    {
      title: "HP and the three means",
      goal: "Turn an HP over into an AP, and compare the three means.",
      recall: [
        ask("Turn over", r`Turn over $\frac25$.`, r`$\frac52$.`),
        ask("Next number", "3, 5, 7. Next?", "9.", undefined, after(steps(3, 5, 7, 9))),
      ],
      basic: [
        ask("Look below the line", r`$\frac13, \frac15, \frac17$. What comes next?`, r`$\frac19$. Turned over, it is 3, 5, 7, 9.`, undefined, after(flips(["1/3", "1/5", "1/7", "1/9"], ["3", "5", "7", "9"], 3))),
        idea("Harmonic progression", r`\text{HP turned over} = \text{AP}`, ["Turn every term over.", "Work in the AP.", "Turn the answer back."], flips(["1/3", "1/5", "1/7", "1/9"], ["3", "5", "7", "9"])),
        q("036cce4e-0446-49c9-a127-a14e5351ae3d", after(flips(["1", "1/2", "1/3", "1/4", "1/5", "1/6"], ["1", "2", "3", "4", "5", "6"], 5))),
        q("7ed41874-647e-449b-82a3-1550c7e11d88"),
        q("bc692ac5-be2f-45e0-8599-e709330c0a1f", after(flips(["1/5", "1/7", "1/9", "1/11"], ["5", "7", "9", "11"], 3))),
        q("3e3095ec-6d37-48d0-a7ef-28bf10355fef", after(flips(["2", "2/3", "2/5"], ["1/2", "3/2", "5/2"], 2))),
        q("03c17a91-c566-4196-8cc9-c265ce3f665f", after(flips(["1/3", "1/5", "1/7", "1/9"], ["3", "5", "7", "9"], 0))),
      ],
      build: [
        ask("There and back", "Go at 20 km/h and come back at 5 km/h. Average speed?", r`$\frac{2 \times 20 \times 5}{25} = 8$ km/h.`, "Not 12½. This is the harmonic mean."),
        idea("Harmonic mean", r`H = \frac{2ab}{a + b}`, ["The middle term of three in HP.", "Two fractions? Turn over, average, turn back."], numberLine(4, 21, [5, "5"], [8, "H 8"], [20, "20"])),
        q("844e68c5-5aae-4941-afc4-03bf07bbf933", after(numberLine(4, 21, [5, "5"], [8, "8"], [20, "20"]))),
        q("df2f0c6a-a87b-4fbe-95e2-bb8ecda09b6f"),
        q("45d5beea-1624-4897-b491-0336e190cd33", after(flips(["1/2", "2/5", "1/3"], ["2", "5/2", "3"], 1))),
        q("4a7dd94d-5c21-4170-85dd-c91cd19f3e27", after(numberLine(1, 9, [2, "2"], [3.2, "3.2"], [8, "8"]))),
        q("0a47f9ec-08e6-4d1b-b67c-00cdcd5d379d"),
      ],
      exam: [
        ask("Three means of 4 and 16", "Half the sum? Root of the product? 2ab ÷ (a + b)?", "10, 8, 6.4.", undefined, after(numberLine(3, 17, [4, "4"], [6.4, "H"], [8, "G"], [10, "A"], [16, "16"]))),
        idea("In order", r`A \ge G \ge H \qquad G^2 = A \times H`, ["A: half the sum. G: root of the product.", "All equal only when the two numbers are equal.", "Know two of them? Find the third."], numberLine(3, 17, [4, "4"], [6.4, "H"], [8, "G"], [10, "A"], [16, "16"])),
        q("231740f8-3a04-4c21-ae0c-e66dcb02c81a", after(numberLine(3, 17, [4, "a"], [6.4, "H"], [8, "G"], [10, "A"], [16, "b"]))),
        worked("Third mean", "Two numbers have A = 25 and H = 16. Find G.", [r`$G^2 = 25 \times 16 = 400$.`], "20", after(areas([["A × H", 25, 16, "25", "16"], ["G × G", 20, 20, "20", "20"]], "true shape"))),
        q("3ca5c419-f31e-4d9a-ba32-f0a0a0f95b41"),
        q("dfec7032-1a94-492f-b2b2-0511a1a0f533"),
        challenge("0e9ea003-cf9c-4dae-9f48-1d464f53128f"),
      ],
      close: [
        wrong("Turn it back", r`4th term of $\frac13, \frac15, \frac17$ is 9`, r`It is $\frac19$`, flips(["1/3", "1/5", "1/7", "1/9"], ["3", "5", "7", "9"], 3)),
        recap("HP: turn over, AP, turn back.", "H = 2ab ÷ (a + b).", "A ≥ G ≥ H.", "G² = A × H."),
        ...homework("75df3a85-5a3b-42c6-b046-5134857304f3", "f7b39ced-fe61-4d0d-97e0-bdcab759e92a", "4b1c3008-0edd-4feb-86da-90e997c81144", "704765c1-fda7-4909-95cc-be787712a6d1", "75839855-a1d5-4939-9508-41b76d2862db", "e89887c1-5b33-413d-92e2-82f1f1a66138"),
      ],
    },
  ],
);

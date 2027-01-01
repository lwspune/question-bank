import { branches, circle, columns, figure, line, numbers, squares, words } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type Pt = [number, number];

/** Boxes in a row (places to fill, or letters), some of them marked. */
const boxes = (list: string[], ...at: number[]) => numbers(list, (_, i) => at.includes(i), list.length);
/** n points evenly round a circle, the first at the top. */
const round = (n: number, radius = 100, cy = 118): Pt[] =>
  Array.from({ length: n }, (_, i): Pt => [280 + radius * Math.sin((2 * Math.PI * i) / n), cy - radius * Math.cos((2 * Math.PI * i) / n)]);
/** Seats round a table: a name in each seat ("" for a free one), some seats marked. */
const table = (seats: string[], ...at: number[]) => {
  const places = round(seats.length, 112, 142);
  return figure(
    `${seats.length} seats round a table: ${seats.map((s) => s || "free").join(", ")}.`,
    284,
    circle(280, 142, 72),
    places.flatMap(([x, y], i) => [circle(x, y, 27, at.includes(i) ? { fill: 0, step: 1 + at.indexOf(i) } : {}), words(x, y, seats[i])]),
  );
};
/** Points of a polygon with some of the joins drawn. */
const joins = (n: number, pairs: Pt[], says: string) => {
  const at = round(n);
  return figure(
    `${n} points round a circle: ${says}.`,
    236,
    pairs.map(([a, b], i) => line(at[a], at[b], { step: 1 + Math.min(i, 7) })),
    at.map(([x, y]) => circle(x, y, 6, { fill: 0 })),
  );
};
const sides = (n: number): Pt[] => Array.from({ length: n }, (_, i): Pt => [i, (i + 1) % n]);
const diagonals = (n: number): Pt[] =>
  Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b): Pt => [a, b])).flat().filter(([a, b]) => b > a + 1 && !(a === 0 && b === n - 1));
/** Two circles and two lines that cross, with a dot at every place where two of them meet. */
const meetings = () => {
  const centres = [220, 340];
  const radius = 90;
  /** [height at x = 280, slope] */
  const lines: Pt[] = [[90, 0.3], [125, -0.3]];
  const onCircles = lines.flatMap(([h, m]) =>
    centres.flatMap((cx) => {
      const rise = h + m * (cx - 280) - 110;
      const [a, b, c] = [1 + m * m, 2 * m * rise, rise * rise - radius * radius];
      return [-1, 1].map((s): Pt => {
        const t = (-b + s * Math.sqrt(b * b - 4 * a * c)) / (2 * a);
        return [cx + t, h + m * (cx - 280 + t)];
      });
    }),
  );
  const [[h1, m1], [h2, m2]] = lines;
  const across = (h2 - h1) / (m1 - m2);
  const half = Math.sqrt(radius * radius - 60 * 60);
  return figure(
    "Two circles and two crossing lines. Each line meets each circle at two points, the circles meet at two points and the lines at one.",
    224,
    centres.map((x) => circle(x, 110, radius)),
    lines.map(([h, m]) => line([60, h - 220 * m], [500, h + 220 * m], { ink: 0 })),
    onCircles.map(([x, y]) => circle(x, y, 7, { fill: 1, step: 1 })),
    [circle(280, 110 - half, 7, { fill: 0, step: 2 }), circle(280, 110 + half, 7, { fill: 0, step: 2 })],
    [circle(280 + across, h1 + m1 * across, 7, { fill: 2, step: 3 })],
  );
};
/** The numbers C(n, r) of one row, as columns. */
const row = (...values: number[]) => columns(...values.map((v, i): [string, [number, string][]] => [`r=${i}`, [[v, `${v}`]]]));

/** MHT-CET Permutations and Combinations. From /notes and the past questions. */
export const CET_MATHS_PERMUTATIONS_AND_COMBINATIONS = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Permutations and Combinations", slug: "cet-maths-permutations-and-combinations" },
  [
    {
      title: "Numbers from digits, and fixed places",
      goal: "Fill places one by one, with the hardest place first.",
      recall: [
        ask("Factorial", r`What is $5!$?`, "120.", r`$5 \times 4 \times 3 \times 2 \times 1$.`, after(boxes(["5", "4", "3", "2", "1"]))),
        ask("Two places", "How many 2-digit numbers use 1, 2, 3 with no digit twice?", "3 × 2 = 6.", undefined, after(branches([["1", "first", [["2", "second"], ["3", "second"]]], ["2", "first", [["1", "second"], ["3", "second"]]], ["3", "first", [["1", "second"], ["2", "second"]]]]))),
      ],
      basic: [
        ask("A zero in front", "Digits 0, 1, 2. How many 2-digit numbers, no digit twice?", "4: 10, 12, 20, 21.", "The first place has only 2 choices.", after(boxes(["10", "12", "20", "21"]))),
        idea("Multiply or add", r`\text{one after another: } m \times n \qquad \text{either one: } m + n`, ["Steps that both happen: multiply.", "Separate cases: add.", "Fill the place with a condition first.", r`In order: $ {}^nP_r = \frac{n!}{(n-r)!}$. Order ignored: $ {}^nC_r = \frac{{}^nP_r}{r!}$.`], boxes(["first", "second", "third"], 0)),
        q("045b974d-56bd-4660-a63e-3c95f9f1afa1", after(boxes(["4P2", "×", "6P3"], 0, 2)), { trap: r`$ {}^4P_2 + {}^6P_3$ is offered. Both groups sit, so multiply.` }),
        q("c087f930-4d3c-4cf0-adda-1ddf9e3c9897", after(boxes(["3", "5", "4"], 0)), { trap: "120 is 6 × 5 × 4: it lets any of the six digits come first." }),
        q("ef221a75-cffc-424b-ab82-26266697729e", after(columns(["all", [[120, "120"]]], ["below", [[6, "6"]]])), { trap: "96 throws away every number starting with 2." }),
      ],
      build: [
        idea("Divisibility", r`4: \text{last two digits} \qquad 25: \text{ends } 00, 25, 50, 75`, ["3: the sum of the digits is divisible by 3.", "4 and 25: fix the ending first, then fill the rest.", "Check again that 0 is not in front."], boxes(["any", "any", "2", "5"], 2, 3)),
        q("1cf531e9-a16f-4234-9667-ced080d24623", after(boxes(["5", "4", "25 or 75"], 2)), { trap: "20 counts one ending only. Both 25 and 75 work." }),
        q("f8f4f0c0-a4c2-47bf-92fa-5dcd4a660c90", after(squares({ across: ["24", "52", "72"], down: ["rest"], inside: () => "3!" })), { trap: "12 misses one ending. Try every pair: 24, 52 and 72." }),
        q("39be9db6-80bb-4e86-b1de-8988b341c29c", after(columns(["no 0", [[120, "120"]]], ["no 3", [[96, "96"]]])), { trap: "240 is 120 + 120: it lets 0 stand in front." }),
      ],
      exam: [
        idea("Fixed places", r`\text{restricted places first, the rest after}`, ["Find which places the special group may take.", "Fill those places, then the others.", "Alike items: divide by the factorial of each repeat."], boxes(["1", "2", "3", "4", "5"], 0, 2, 4)),
        q("5a7d6029-820e-4062-af61-c6aacb643ab8", boxes(["1", "2", "3", "4", "5", "6", "7", "8"], 0, 2, 4, 6), { trap: r`720 is $3! \times 5!$. There are 4 odd places for 3 girls, so use $ {}^4P_3$.` }),
        q("a16107a5-7994-4662-8980-46522c6eb13d", boxes(["1", "2", "3", "4", "5", "6", "7", "8", "9"], 1, 3, 5, 7), { faster: r`Just choose places for the 3s and for the 2s: $ {}^4C_2 \times {}^5C_2$.` }),
        challenge("6751cba9-323a-4148-90f5-b5c75d6bf92a", numbers(["C", "A", "L", "C", "U", "L", "A", "T", "E"], (v) => "CLT".includes(v), 9), { faster: r`All words $\frac{9!}{8}$. First letter a consonant $\frac59$, then last $\frac48$.` }),
      ],
      close: [
        wrong("Zero in front", "Digits 0, 1, 2, 3 once each: 4! = 24 four-digit numbers.", "0 cannot be first: 3 × 3 × 2 × 1 = 18.", boxes(["3", "3", "2", "1"], 0)),
        recap("Both happen: multiply. Either: add.", "Fill the restricted place first.", "4 or 25: ending. 3: digit sum.", "0 never comes first."),
        ...homework("bc38c0fe-9614-4e20-9575-76b14ac386ea", "b593c2aa-66bf-4a29-b244-6287b160d45e", "a7413b66-6b37-45ba-9642-3b5c84c36e84", "3000746d-8217-4af2-8160-d906f56e6662", "ec21d3fe-aea2-4d8b-9fe9-83be4f694ba9", "71c9d389-9aa4-4720-a635-d8f2b1d3afe9"),
      ],
    },
    {
      title: "Together, apart and round the table",
      goal: "Arrange letters with repeats, keep groups together or apart, and seat people in a circle.",
      recall: [
        ask("Three letters", "In how many ways can A, B, C be arranged?", "3! = 6.", undefined, after(boxes(["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"]))),
        ask("A repeat", "In how many ways can A, A, B be arranged?", "3: AAB, ABA, BAA.", r`$\frac{3!}{2!}$.`, after(boxes(["AAB", "ABA", "BAA"]))),
      ],
      basic: [
        ask("Why fewer?", "A, A, B give 3 words, not 6. Why?", "Swapping the two A gives the same word.", undefined, after(boxes(["A₁A₂B", "A₂A₁B"]))),
        idea("Repeated letters", r`\frac{n!}{p!\,q!\,r!}`, ["Count each letter before any factorial.", "Divide once for every letter that repeats."], boxes(["M", "A", "M", "M"], 0, 2, 3)),
        q("a7a3f283-7a67-42c9-98a1-cbeec1cf4e86", after(numbers(["I", "N", "S", "T", "I", "T", "U", "T", "I", "O", "N"], (v) => "INT".includes(v), 11)), { trap: "1108800 divides for I and T but forgets the two N." }),
        idea("Together: one block", r`\text{arrange the blocks} \times \text{arrange inside each block}`, ["Tie the group into one unit.", "Arrange the units.", "Then arrange inside, if the things differ."], boxes(["A B", "C", "D"], 0)),
        q("d67660c4-c482-4f5c-848e-080aa4200823", after(boxes(["PPP", "MMMM", "C", "C"], 0, 1)), { trap: r`576 is $4! \times 4!$: the Physics books are not arranged inside their block.` }),
      ],
      build: [
        idea("Never together", r`\text{total} - \text{together} \qquad \text{or} \qquad \text{put them in the gaps}`, ["Two things apart: subtract from the total.", "No two together: seat the others first, use the gaps.", r`Alike things in gaps: $C$. Different things: $P$.`], boxes(["gap", "A", "gap", "B", "gap", "C", "gap"], 0, 2, 4, 6)),
        q("cb8ad327-6353-44b7-8f37-607cd30571ea", after(columns(["all", [[120, "120"]]], ["together", [[40, "40"]]])), { trap: "100 is 120 − 20: V and N inside the block can also swap." }),
        q("af2161b4-929f-400a-b3e7-0576cf7992b4", after(boxes(["gap", "A", "gap", "N", "gap", "A", "gap", "A", "gap"], 0, 2, 4, 6, 8)), { trap: r`80 uses $ {}^5P_2$. The two M are alike, so choose the gaps: $ {}^5C_2$.` }),
      ],
      exam: [
        idea("Round a table", r`(n-1)! \qquad \text{necklace: } \frac{(n-1)!}{2}`, ["Seat one person first: turning the table changes nothing.", r`A block of $k$ people: $(n-k)!\,k!$.`, "A necklace can also be flipped over."], table(["A", "B", "C", "D", "E"])),
        q("938ec323-26eb-4032-be2b-e4ff38711099", after(table(["C", "✕", "", "", "", "", "", "", "", "", "✕"], 1, 10)), { faster: r`Seat the captain. The keeper has 8 good seats of 10, the other 9 players $9!$.` }),
        q("a18d6538-13c8-434a-90df-35a85e2df9e5", after(table(["B", "", "B", "", "B", "", "B", "", "B", "", "B", ""], 1, 3, 5, 7, 9, 11)), { trap: r`518400 is $6! \times 6!$. Round a table the 6 boys sit in $5!$ ways.` }),
        q("b4a6adc1-be5a-4d7b-98d7-e03835cf3878", after(table(["BBG", "", "", "", "", "", "", ""], 0)), { faster: r`$9! - 7!\,3! = 7!\,(72 - 6) = 5040 \times 66$.` }),
        challenge("b9728f8f-858f-495b-a5c0-44d23546ff8d", boxes(["1", "2", "3", "4", "5", "6", "7", "8", "9"], 0, 8), { faster: r`Only count girls' seats: both ends and one of seats 3 to 7. That is 5 sets out of $ {}^9C_3 = 84$.` }),
      ],
      close: [
        wrong("A row rule at a round table", r`6 people round a table: $6!$ ways.`, r`Turning gives the same seating: $5!$ ways.`, table(["1", "2", "3", "4", "5", "6"], 0)),
        recap("Repeats: divide by their factorials.", "Together: one block, then inside.", "Apart: subtract, or use gaps.", "Round table: one less factorial."),
        ...homework("32c6f076-ebea-450d-bac8-5961f5f3cdcd", "acbddc52-4ae5-477a-9cfb-1adde6ad18bf", "6b92cdd8-8998-4d77-93a1-1cebf5001e69", "b360d7d5-0526-4a42-9bd2-72651f011780", "f9693e5d-e9d1-475a-ba2b-7d4b7087dd38", "d75ff87c-964d-485e-bc76-778fc1088f6c"),
      ],
    },
    {
      title: "Choosing: teams, nCr and polygons",
      goal: "Choose without order, split into cases, and count diagonals, triangles and meeting points.",
      recall: [
        ask("Choose 2", "How many ways to choose 2 of 5 players?", "10.", r`$\frac{5 \times 4}{2}$.`, after(joins(5, sides(5).concat(diagonals(5)), "10 joins"))),
        ask("Handshakes", "Everyone in a room shakes hands once. There are 15 handshakes. How many people?", "6.", r`$\frac{n(n-1)}{2} = 15$.`, after(joins(6, sides(6).concat(diagonals(6)), "15 joins"))),
      ],
      basic: [
        ask("A team of 3", "There are 6 players and the captain must play. How many teams of 3?", "10.", "Choose 2 of the other 5.", after(boxes(["in", "?", "?"], 0))),
        idea("Choosing", r`{}^nC_r = \frac{n!}{r!\,(n-r)!} = {}^nC_{n-r}`, ["Order matters: P. Order does not matter: C.", "Always in: choose the rest.", "Never in: remove it first."], row(1, 5, 10, 10, 5, 1)),
        q("55ebaab5-05e9-4470-aa8c-e1e7e09f1df2", after(columns(["all", [[25, "25"]]], ["free", [[14, "14"]]])), { trap: r`$ {}^{14}C_6$ takes 6 more. Only 5 places are left.` }),
        q("56da11a6-9281-4c50-8af3-4fa6634fd515", after(squares({ across: ["3G 2B", "4G 1B", "5G 0B"], down: ["ways"], inside: (a) => ["280", "40", "1"][a] })), { trap: "320 misses the team of 5 girls." }),
      ],
      build: [
        q("24c97f82-0d99-4305-8820-c94c8f1927a0", after(squares({ across: ["0 boys", "1 boy"], down: ["teams"], inside: (a) => ["15", "80"][a] })), { trap: "95 counts the teams only. Each team has 4 choices of captain." }),
        q("67cbea2e-3950-4a05-bc95-a36b142da612", after(squares({ across: ["1,1,3", "1,2,2"], down: ["orders"], inside: () => "3" })), { trap: "750 and 1500 are one pattern each. Add both." }),
        idea("Two identities", r`{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r \qquad \frac{{}^nC_r}{{}^nC_{r-1}} = \frac{n-r+1}{r}`, ["First make the lower number small.", "Pascal joins or splits neighbours.", "The greatest value is at the middle."], row(1, 4, 6, 4, 1)),
        q("a3384500-862f-4a15-83c4-5edeb6391d3a"),
      ],
      exam: [
        idea("From points", r`\text{diagonals} = \frac{n(n-3)}{2} \qquad \text{triangles} = {}^nC_3`, ["Lines: choose 2 points, if no three are on a line.", r`Triangles with $k$ points on one line: take away $ {}^kC_3$.`, "At most: two circles 2 points, two lines 1, line and circle 2."], joins(6, diagonals(6), "9 diagonals")),
        q("aaff2ed7-fd2c-43ec-89e1-5faf5aaa4872", { faster: r`$n(n-3) = 108 = 12 \times 9$.` }),
        q("a48ea1f6-d8be-4c5e-a687-1e38ca185bbc", after(joins(20, sides(20).concat([[0, 6], [6, 13], [13, 0]]), "a triangle using no side")), { faster: r`Triangles with no side: $\frac{n(n-4)(n-5)}{6}$.`, trap: "1140 counts every triangle, with sides too." }),
        q("57620713-d4ce-4c1d-81a3-f99f8cb3db1c", after(meetings()), { trap: "In MHT-CET practice, 52 in 100 chose 32: only the points of lines with circles." }),
        challenge("67ee42b2-fdba-4751-bc50-48f07a21c11a", after(columns(["n C 4", [[35, "35"]]], ["n C 5", [[21, "21"]]], ["n C 6", [[7, "7"]]])), { faster: "Try the first number in each option. Only 7 works (35, 21, 7), so take 7 or 14." }),
      ],
      close: [
        wrong("Stopping at the team", "Team of 4, then a captain: count the teams.", "Then multiply by 4, one for each possible captain.", boxes(["C", "2", "3", "4"], 0)),
        recap("No order: C.", "At least or at most: list every case.", "A role in the team: multiply.", "Diagonals: n(n − 3) ÷ 2."),
        ...homework("a02af8ae-c539-4eda-abf2-0976b8b0a0b0", "f8e3df40-1639-44a0-89ff-a56147a409c8", "c75ebab3-7342-4ab3-ab31-80c86c9d7bd4", "99a2533b-c524-471c-bdfe-ae9fb09262a5", "d74fdf37-05f7-4c68-bbab-f5d51fb4fa31", "8bcb9f0a-2859-496b-b0c9-e0f11dcd7bd1"),
      ],
    },
  ],
);

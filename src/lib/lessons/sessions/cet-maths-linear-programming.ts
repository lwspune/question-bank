import { coords, dot, line, note, seg, shape, type Item, type View } from "../coordinateFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
type P = [number, number];
/** ax + by ≤ c */
type Half = [a: number, b: number, c: number];

/** The part of the view that satisfies every inequation: the view's rectangle cut by one line at a time. */
function cut(view: View, halves: Half[]): P[] {
  const [[x0, x1], [y0, y1]] = [view.x, view.y];
  let at: P[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  for (const [a, b, c] of halves) {
    const over = ([x, y]: P) => a * x + b * y - c;
    at = at.flatMap((p, i) => {
      const n = at[(i + 1) % at.length];
      const [u, v] = [over(p), over(n)];
      const keep: P[] = u <= 1e-9 ? [p] : [];
      if ((u < -1e-9 && v > 1e-9) || (u > 1e-9 && v < -1e-9)) {
        keep.push([p[0] + ((n[0] - p[0]) * u) / (u - v), p[1] + ((n[1] - p[1]) * u) / (u - v)]);
      }
      return keep;
    });
  }
  if (at.length < 3) throw new Error("no region to shade");
  return at;
}
const region = (view: View, ...halves: Half[]): Item => shape(cut(view, halves));
/** The line ax + by = c. */
const edge = (a: number, b: number, c: number, says = ""): Item => line(a, b, -c, { says });
const dashed = (a: number, b: number, c: number, says = ""): Item => line(a, b, -c, { says, dashed: true });
/** Dots at corners, each with what Z is there. */
const corners = (...list: [number, number, string][]): Item[] => list.map(([x, y, says]) => dot(x, y, says));
const plane = (x: number, y: number): View => ({ x: [0, x], y: [0, y] });

/** MHT-CET Linear Programming. From /notes/mht-cet-maths/linear-programming and the past questions. */
export const CET_MATHS_LINEAR_PROGRAMMING = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Linear Programming", slug: "cet-maths-linear-programming" },
  [
    {
      title: "The feasible region",
      goal: "Shade the right side of each line, read inequations off a graph, and tell bounded, unbounded and empty apart.",
      recall: [
        ask("Cut the axes", r`Where does $3x + 4y = 12$ cut the two axes?`, r`$(4, 0)$ and $(0, 3)$.`, r`Put $y = 0$, then $x = 0$.`,
          after(coords("the line 3x + 4y = 12 and its two cuts on the axes", plane(5, 4), edge(3, 4, 12), [dot(4, 0, "(4, 0)"), dot(0, 3, "(0, 3)")]))),
        ask("Try the origin", r`Is $(0, 0)$ a solution of $2x + y \le 10$?`, r`Yes: $0 \le 10$ is true.`, undefined,
          after(coords("the line 2x + y = 10 with the origin's side shaded", plane(8, 11), edge(2, 1, 10), region(plane(8, 11), [2, 1, 10]), dot(0, 0, "O")))),
      ],
      basic: [
        ask("Which side?", r`Shade $x + 4y \ge 4$, with $x, y \ge 0$. Towards O or away from O?`, r`Away from O, because $0 \ge 4$ is false.`, undefined,
          after(coords("x + 4y = 4 with the side away from the origin shaded", plane(6, 3), edge(1, 4, 4, "x + 4y = 4"), region(plane(6, 3), [-1, -4, -4]), dot(0, 0, "O")))),
        idea("The half-plane test", undefined, [r`Draw $ax + by = c$ from its two cuts on the axes.`, r`Put $(0, 0)$ in. True: keep O's side. False: keep the other side.`, r`Line through O, like $y = x$? Test a point off it, like $(1, 0)$.`],
          coords("the line y = x and the test point (1, 0) below it", plane(4, 3), edge(1, -1, 0, "y = x"), region(plane(4, 3), [-1, 1, 0]), dot(1, 0, "(1, 0)"))),
        q("db5fa07d-2a63-495b-b63e-ad902124b441",
          after(coords("the wedge between y = x and y = −x that holds (2, 0)", { x: [-1, 4], y: [-3, 3] }, edge(1, -1, 0, "x − y = 0"), edge(1, 1, 0, "x + y = 0"), region({ x: [-1, 4], y: [-3, 3] }, [-1, 1, 0], [-1, -1, 0]), dot(2, 0, "(2, 0)"))),
          { trap: r`Both lines pass through O, so $(0, 0)$ tells nothing. Test a point inside, like $(2, 0)$.` }),
        q("18a291b8-b0e4-4e18-bfdd-9d64cf656b88",
          after(coords("the region under y = x and under −x + 3y = 3", plane(6, 3.2), edge(1, -1, 0, "y = x"), edge(-1, 3, 3), region(plane(6, 3.2), [-1, 1, 0], [-1, 3, 3]), dot(2, 1, "(2, 1)"))),
          { faster: r`Test $(2, 1)$: $x - y = 1 \ge 0$ and $-x + 3y = 1 \le 3$. Only (c) has both signs.` }),
      ],
      build: [
        idea("Reading a graph", r`\frac{x}{a} + \frac{y}{b} = 1`, [r`Line cutting the axes at $a$ and $b$: write it this way.`, "Pick a point well inside the shading.", "Put it in each line to get ≥ or ≤.", "Strike out options one line at a time."],
          coords("a line through (4, 0) and (0, 3), its cuts marked", plane(5, 4), edge(3, 4, 12, "3x + 4y = 12"), [dot(4, 0, "a"), dot(0, 3, "b")])),
        q("faac1451-842a-45d9-b8d0-19bcae8494c4",
          after(coords("the region between x + 2y = 50, 2x + y = 100 and y = 2x, with the test point (10, 40)", plane(55, 105), edge(1, 2, 50), edge(2, 1, 100), edge(2, -1, 0), region(plane(55, 105), [-1, -2, -50], [2, 1, 100], [2, -1, 0]), dot(10, 40, "(10, 40)"))),
          { faster: r`Away from O across $x + 2y = 50$: ≥. On O’s side of $2x + y = 100$: ≤. Only (a).` }),
        q("3caa702d-0e45-4338-b271-9c25fc482a28",
          after(coords("the region cut by 2x + y = 2, x − y = 1 and x + 2y = 8, with the point (0, 3)", plane(9, 5), edge(2, 1, 2), edge(1, -1, 1), edge(1, 2, 8), region(plane(9, 5), [-2, -1, -2], [1, -1, 1], [1, 2, 8]), dot(0, 3, "(0, 3)"))),
          { trap: r`“Above the line” is not always ≥. At $(0, 3)$, $x - y = -3$, so it is $x - y \le 1$.` }),
        q("9111db3a-f95d-4ee3-86e7-b0e6ed7052dd",
          { faster: r`Shading is below $y = 3$: only (a) or (c). It is away from O across $3x + 4y = 12$: ≥, so (a).` }),
      ],
      exam: [
        q("fccb5e71-44de-4dd8-b94d-963e9ac7bde6",
          after(coords("the triangle right of x = 3, above y = 2x and under 4x + 3y = 60", plane(16, 21), edge(2, -1, 0, "y = 2x"), dashed(1, 0, 3, "x = 3"), edge(4, 3, 60), region(plane(16, 21), [2, -1, 0], [-1, 0, -3], [4, 3, 60]), dot(4, 10))),
          { trap: r`$y \ge 2x$ is the side above the line, towards the y-axis. Check it with $(1, 5)$.` }),
        q("b7ec3949-eb7c-410f-a67b-21ab29e3814a",
          after(coords("the region under y = 3x − 6, left of x = 3 and under y = 2, with its four corners", { x: [0, 4], y: [0, 3] }, region({ x: [0, 4], y: [0, 3] }, [-3, 1, -6], [1, 0, 3], [0, 1, 2]), corners([2, 0, "(2, 0)"], [3, 0, "(3, 0)"], [3, 2, "(3, 2)"], [8 / 3, 2, "(8/3, 2)"]))),
          { trap: r`$y = 2$ meets $3x - y = 6$ at $(\frac83, 2)$. Miss that corner and you pick (a).` }),
        idea("Bounded, open or empty", undefined, ["Bounded: closed on all sides.", "Unbounded: it runs on for ever in some direction.", "Empty: no point satisfies all of them. It is also called a null set.", r`$x, y \ge 0$ alone closes only two sides.`],
          coords("a closed triangle near the origin and an open region beyond a second line", plane(10, 5), [edge(1, 1, 3), region(plane(10, 5), [1, 1, 3]), note(1, 0.8, "closed")], [edge(1, 1, 7), region(plane(10, 5), [-1, -1, -7]), note(7, 3, "open")])),
        q("0a1d2aa7-68db-46f3-85df-a856c2287ef1",
          after(coords("the strip between y = x − 1 and y = x + 1 in the first quadrant", plane(8, 5), edge(1, -1, 1, "x − y = 1"), edge(-1, 1, 1), region(plane(8, 5), [1, -1, 1], [-1, 1, 1]))),
          { trap: r`$|x - y| \le 1$ is two inequations. They give a strip that never closes, so it is no polygon.` }),
        q("299253b2-fd3c-4db5-8698-fc28abb0c558",
          after(coords("the binding line x + 2y = 120 lies wholly below the printing line x + 2y = 180", plane(200, 100), edge(1, 2, 180, "printing"), edge(1, 2, 120, "binding"), region(plane(200, 100), [1, 2, 120]))),
          { trap: r`One line per process, in minutes: printing $2x + 4y \le 360$. (a) and (b) put one notebook's times in a line.` }),
        challenge("abfbaaa8-0190-490b-8ef8-431287282063",
          after(coords("the thin region above 3x + 8y = 24 and under the other two lines", plane(6, 5), edge(3, 8, 24), edge(4, 5, 20), edge(5, 3, 15), region(plane(6, 5), [-3, -8, -24], [4, 5, 20], [5, 3, 15]), dot(1, 2.7))),
          { faster: r`Above $3x + 8y = 24$: ≥, only (b) or (d). On O's side of $4x + 5y = 20$: ≤. So (d).` }),
      ],
      close: [
        wrong("Reading “above” as ≥", r`Shading is above $x - 3y = 3$, so $x - 3y \ge 3$.`, r`Test O: $0 \le 3$, and O is above this line. So it is $x - 3y \le 3$.`,
          coords("the line x − 3y = 3 with the side above it, where the origin is, shaded", { x: [-2, 7], y: [-2, 3] }, edge(1, -3, 3, "x − 3y = 3"), region({ x: [-2, 7], y: [-2, 3] }, [1, -3, 3]), dot(0, 0, "O"))),
        recap("Draw each line from its cuts on the axes.", "Test a point that is not on the line.", "Bounded: closed all round.", "Word problems: one unit on both sides."),
        ...homework("40b25ae6-d39e-4633-b6ba-2648bbc63b90", "3aedcdfd-deb2-4296-a559-e4404464286c", "fe968035-6234-48e1-bec0-59f97ede4776", "92a1f786-a9bf-4714-a01b-9694bbdf1a37", "11f5e12c-dcdb-4c90-90f7-247e5438b977", "bfadb819-0063-49f2-b10c-c2f8297cd4de"),
      ],
    },
    {
      title: "The corner-point method",
      goal: "Find the corners, get the maximum, minimum and their difference, and spot infinitely many answers.",
      recall: [
        ask("Where they meet", r`Solve $x + y = 12$ and $2x + y = 20$.`, r`$(8, 4)$.`, r`Take one from the other: $x = 8$.`,
          after(coords("the lines x + y = 12 and 2x + y = 20 meeting at (8, 4)", plane(14, 13), edge(1, 1, 12), edge(2, 1, 20), dot(8, 4, "(8, 4)")))),
        ask("Which side of y = x?", r`$x - y \le 0$: above or below the line $y = x$?`, r`Above it, since $y \ge x$.`, undefined,
          after(coords("the side above y = x shaded", plane(5, 4), edge(1, -1, 0, "y = x"), region(plane(5, 4), [1, -1, 0])))),
      ],
      basic: [
        ask("Best corner", r`A region has corners $(0,0)$, $(3,0)$, $(0,2)$. What is the largest $Z = 2x + 5y$?`, r`$10$, at $(0, 2)$.`, r`Z is 0, 6 and 10 at the three corners.`,
          after(coords("the triangle with Z written at each corner", plane(4, 2.6), shape([[0, 0], [3, 0], [0, 2]]), corners([0, 0, "0"], [3, 0, "6"], [0, 2, "10"])))),
        idea("The corner-point method", undefined, ["Draw the region and find every corner.", "A corner off the axes: solve its two lines.", "Put every corner in Z.", "Closed region: largest value is the maximum, smallest is the minimum."],
          coords("a line Z = constant sliding out until it touches the last corner", plane(7, 5), [shape([[0, 0], [4, 0], [3, 3], [0, 4]]), dashed(1, 2, 2)], dashed(1, 2, 6), [dashed(1, 2, 9), dot(3, 3, "last")])),
        q("7ab90913-e07d-441c-a0b0-ac4ff5f086aa",
          after(coords("the five corners of the region with 3x + 5y at each", plane(7, 7), region(plane(7, 7), [3, 2, 18], [1, 0, 4], [0, 1, 6]), corners([0, 0, "0"], [4, 0, "12"], [4, 3, "27"], [2, 6, "36"], [0, 6, "30"]))),
          { trap: "27 is at (4, 3), where x is as large as it can be. The corner (2, 6) gives more." }),
        q("9255d6d8-a7e4-48ef-a1e0-79c3172dad59",
          after(coords("the four corners of the region with 6x + 3y at each", plane(4, 5.4), region(plane(4, 5.4), [1, 1, 5], [-1, -2, -4], [4, 1, 12]), corners([0, 2, "6"], [0, 5, "15"], [20 / 7, 4 / 7, "18.9"], [7 / 3, 8 / 3, "22"]))),
          { trap: r`$\frac{132}{7}$ is a real corner value, at $(\frac{20}{7}, \frac47)$. It is not the largest one.`, faster: r`22 is the largest option and $(\frac73, \frac83)$, in the region, gives it. Done.` }),
      ],
      build: [
        idea("Minimum, and max minus min", r`\max Z - \min Z`, [r`With ≥ signs the region is often open, away from O.`, "With positive x and y terms, Z has its minimum at a corner. An open region then has no maximum.", "Difference: find both values first.", "A value of Z can be negative: keep the sign."],
          coords("an open region with its four corners", plane(8, 7), region(plane(8, 7), [-3, -1, -6], [-1, -1, -4], [-1, -3, -6]), corners([0, 6, ""], [1, 3, ""], [3, 1, ""], [6, 0, ""]))),
        q("4f45a7ef-487f-41ed-8aee-9ac1de86cb78",
          after(coords("the open region with 4x + 6y at its three corners", plane(95, 85), region(plane(95, 85), [-1, -2, -80], [-3, -1, -75]), corners([0, 75, "450"], [14, 33, "254"], [80, 0, "320"]))),
          { trap: "320 and 450 are the corners on the axes. The crossing point (14, 33) is lower than both." }),
        q("00733e89-2f52-4e55-874c-eb661d0049bc",
          after(coords("the corners of the region with 10x + 6y at each", plane(15, 13), region(plane(15, 13), [1, 1, 12], [2, 1, 20]), corners([0, 0, "0"], [10, 0, "100"], [8, 4, "104"], [0, 12, "72"]))),
          { trap: "(10, 0) gives 100 and looks final. (8, 4) gives 104.", faster: "Put the options in. (12, 0) breaks 2x + y ≤ 20; of the rest, (8, 4) gives most." }),
        q("1fad08de-9cc1-4f52-9127-20880acb3834",
          after(coords("the four corners of the region with 3x + 5y at each", plane(24, 22), region(plane(24, 22), [1, 3, 60], [-1, -1, -10], [1, -1, 0]), corners([5, 5, "40"], [0, 10, "50"], [0, 20, "100"], [15, 15, "120"]))),
          { trap: r`Miss the corner $(5, 5)$, where $y = x$ meets $x + y = 10$: you get $120 - 50 = 70$, option (c).` }),
      ],
      exam: [
        q("47c6bf8d-60ce-4515-ac2b-7038fb354b3d",
          after(coords("the five corners of the shaded region with 10x + 25y at each", plane(4.6, 4), shape([[0, 0], [3, 0], [3, 2], [2, 3], [0, 3]]), corners([0, 0, "0"], [3, 0, "30"], [3, 2, "80"], [2, 3, "95"], [0, 3, "75"]))),
          { faster: "x and y both add to z, so only (2, 3) and (3, 2) can win: 95 against 80." }),
        q("d00e5d80-2476-4e79-9c3e-1706ba87d985",
          after(coords("the triangle with 7x − 8y at each corner", plane(22, 22), region(plane(22, 22), [1, 1, 20], [0, -1, -5]), corners([0, 20, "−160"], [0, 5, "−40"], [15, 5, "65"]))),
          { trap: "Max − min is 65 − (−160) = 225, not 65 − 160. Then 5k = 25." }),
        idea("Infinitely many answers", r`Z = ax + by \ \parallel\ \text{an edge}`, ["Z has the same slope as one edge.", "If the best value is on that edge, every point of it works.", "Sign of this: two corners give the same best Z."],
          coords("a line Z = constant lying along an edge of the region", plane(6, 5), shape([[0, 0], [4, 0], [2, 3], [0, 3]]), dashed(3, 2, 6), [edge(3, 2, 12), dot(4, 0, "12"), dot(2, 3, "12")])),
        q("0fe36ad4-228f-4365-85ee-2685765cb493",
          after(coords("the region with 30x + 20y at its corners, 60 twice", plane(9, 9), region(plane(9, 9), [1, 1, 8], [-1, -2, -4], [-6, -4, -12]), corners([0, 3, "60"], [1, 1.5, "60"], [4, 0, "120"], [8, 0, "240"], [0, 8, "160"]))),
          { faster: r`$30x + 20y = 5(6x + 4y)$ and $6x + 4y \ge 12$: the minimum 60 is on that whole edge.` }),
        q("33977924-2150-4d25-9ff1-61a7a1df711b",
          after(coords("the triangle under x + 3y = 6, the parallel line outside it, and Z through (6, 0)", plane(10, 4), region(plane(10, 4), [1, 3, 6]), dashed(1, 3, 9, "x + 3y = 9"), dashed(2, 5, 12), dot(6, 0, "Z = 12"))),
          { trap: "Two constraint lines are parallel, but that says nothing. Only Z parallel to an edge matters." }),
        challenge("fd59bfaf-a38b-418f-b4ca-e4967b30a6c7",
          after(coords("the three corners, and Z lying along the edge from (1, 1) to (3, 0)", plane(5, 4), seg([0, 3], [1, 1]), seg([1, 1], [3, 0]), dashed(1, 2, 3), corners([0, 3, "(0, 3)"], [1, 1, "(1, 1)"], [3, 0, "(3, 0)"]))),
          { faster: r`The edge from $(1, 1)$ to $(3, 0)$ is $x + 2y = 3$. Z is parallel: $q = 2p$.` }),
      ],
      close: [
        wrong("Stopping at a good corner", r`$x + y \le 12$, $2x + y \le 20$, $x, y \ge 0$. $Z = 10x + 6y$ is 100 at $(10, 0)$, so that is the maximum.`, r`Check every corner: $(8, 4)$ gives 104.`,
          coords("the corner (8, 4) beats the corner (10, 0)", plane(15, 13), region(plane(15, 13), [1, 1, 12], [2, 1, 20]), corners([10, 0, "100"], [8, 4, "104"]))),
        recap("Find every corner, then put all of them in Z.", "Fraction corners count too: compare every corner.", "Same best Z at two corners: infinitely many points.", "Max − min: keep the signs."),
        ...homework("723591ae-c4e3-47cc-ad51-29dbf95d4f46", "99dd47af-2ce2-43de-932f-5a4f43f0f232", "841c5cfc-d03f-494d-b718-e4c3cac7cfd7", "671ec364-c7a1-41f9-ae52-c0f74d7ce5d7", "2b789c18-5500-45e0-bcc9-6f4cda349d74", "240ddc7d-767e-49f3-bb25-2b890ceac1e3"),
      ],
    },
  ]
);

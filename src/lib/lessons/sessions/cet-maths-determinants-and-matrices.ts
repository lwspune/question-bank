import { meetingLines } from "../algebraFigures";
import { box, circle, figure, line, words } from "../figures";
import { crossedOut, diagonals, planes, product, squash, turns, written } from "../matrixFigures";
import { withAnswer as after } from "../pictures";
import type { FigurePicture } from "../types";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** A matrix in maths: rows apart by "/", numbers by spaces. */
const m = (rows: string, kind = "pmatrix") => `\\begin{${kind}}${rows.split("/").map((row) => row.trim().split(/\s+/).join(" & ")).join(" \\\\ ")}\\end{${kind}}`;
const det = (rows: string) => m(rows, "vmatrix");
const overDiagonal = (row: number, col: number) => (row < col ? 0 : row > col ? 1 : 2);
const diagonal = (row: number, col: number) => (row === col ? 2 : undefined);
const checker = (row: number, col: number) => (row + col) % 2;
const rowMark = (at: number) => (row: number) => (row === at ? 0 : undefined);
const colMark = (at: number) => (_: number, col: number) => (col === at ? 1 : undefined);
const one = (row: number, col: number) => (a: number, b: number) => (a === row && b === col ? 0 : undefined);

/** First B then A; to undo, take off A first. */
function undo(): FigurePicture {
  const at = [20, 190, 360];
  const row = (y: number, says: string[], arrows: string[], step: number) =>
    at.flatMap((x, i) => [
      box(x, y, 100, 44, { fill: i, step: step + i }),
      words(x + 50, y + 22, says[i], { bold: true, step: step + i }),
      ...(i < 2 ? [line([x + 102, y + 22], [x + 168, y + 22], { step: step + i }), words(x + 135, y + 4, arrows[i], { step: step + i })] : []),
    ]);
  return figure(
    "B acts first and then A. To go back, undo A first and then B.",
    150,
    row(16, ["x", "Bx", "ABx"], ["B", "A"], 1),
    row(90, ["ABx", "Bx", "x"], ["A⁻¹", "B⁻¹"], 4),
  );
}

/** The point (1, −1) on the axes: below the x axis, on the right. */
function fourthQuadrant(): FigurePicture {
  return figure(
    "The point (1, −1) lies in the fourth quadrant.",
    200,
    line([150, 80], [410, 80]),
    line([280, 16], [280, 190]),
    line([280, 80], [350, 150], { step: 1 }),
    circle(350, 150, 7, { fill: 1, step: 1 }),
    words(366, 150, "(1, −1)", { side: "start", bold: true, step: 1 }),
    words(424, 80, "x", { side: "start" }),
    words(296, 24, "y", { side: "start" }),
  );
}

/** MHT-CET Determinants and Matrices. From /notes/mht-cet-maths and the past questions. */
export const CET_MATHS_DETERMINANTS_AND_MATRICES = chapter(
  { exam: "MHT-CET", subject: "Maths", chapter: "Determinants and Matrices", slug: "cet-maths-determinants-and-matrices" },
  [
    {
      title: "Determinants, cofactors and the adjoint",
      goal: "Work out a determinant and its cofactors, and use A(adj A) = |A| I.",
      recall: [
        ask("Cross and take away", r`What is $${det("2 3 / 1 4")}$?`, "8 − 3 = 5.", undefined, after(squash([[2, 3], [1, 4]]))),
        ask("Which sign?", "The cofactor at row 2, column 1: plus or minus?", "Minus. The signs go like a chess board.", undefined, after(written("the chess board of signs", { m: [["+", "−", "+"], ["−", "+", "−"], ["+", "−", "+"]], mark: checker, step: 1, stepBy: "cell" }))),
      ],
      basic: [
        ask("Area zero", r`For which $x$ is $${det("x 6 / 1 3")} = 0$?`, "3x − 6 = 0, so x = 2.", "The two columns then lie on one line.", after(squash([[2, 6], [1, 3]]))),
        idea("When the determinant is 0", r`|A| = 0 \iff A \text{ is singular}`, ["A singular matrix has no inverse.", "For 3 by 3, open along a row: + − +.", r`$AX = O$ has a non-zero solution only when $|A| = 0$.`], written("row 2 is twice row 1, so the determinant is 0", { m: [[1, 2], [2, 4]], mark: (row) => row }, "→", "|A| = 0")),
        q("9496a882-8886-43cf-82a8-b4701d1ddfa9", after(written("the determinant is a quadratic in x, set to 0", "|A| = −3x² + 5x + 32 = 0")), { faster: r`Do not find $a$ and $b$. $a + b = \frac53$, $ab = -\frac{32}{3}$, and $a^2 + b^2 = (a+b)^2 - 2ab$.` }),
        q("f9b1211b-4fb5-42e4-b510-8593d0896dfb", after(planes("share a line")), { faster: r`Try $a = b = c = 2$: the line $x = y = z$ lies on all three. Then $6 - 8 = -2$.` }),
      ],
      build: [
        ask("Minor, then sign", r`In $${m("3 1 2 / 1 2 0 / 1 1 4")}$, find the cofactor of the 1 in row 1.`, "The minor is 4, the place is odd: −4.", undefined, after(crossedOut([[3, 1, 2], [1, 2, 0], [1, 1, 4]], 0, 1))),
        idea("Cofactor and adjoint", r`C_{ij} = (-1)^{i+j}M_{ij}, \qquad A(\text{adj}\,A) = |A|\,I`, ["A row times its own cofactors gives |A|.", "A row times another row's cofactors gives 0.", "adj A: write the cofactors, then transpose."], written("cofactors, then rows turned into columns", { m: [["C11", "C12"], ["C21", "C22"]], mark: overDiagonal }, "→", { m: [["C11", "C21"], ["C12", "C22"]], mark: (a, b) => overDiagonal(b, a), step: 1 })),
        q("676345d1-1a1b-4c7e-988d-0bd630edf42c", after(crossedOut([[3, 1, 2], [1, 2, 0], [1, 1, 4]], 2, 1))),
        q("8619ad71-1091-4948-8eea-393cf2104566", after(crossedOut([[3, 4, 5], [5, 6, 7], [7, 8, 9]], 2, 1)), { trap: "−4 is the minor. Row 3, column 2 is an odd place, so change the sign." }),
        q("d78fbee3-cc39-493e-9561-e240db114eb5", after(written("A times adj A is the determinant times I", { m: [[20, 0], [0, 20]], mark: diagonal }, "=", "|A| I")), { faster: "The number on the diagonal is |A|. Just read it." }),
      ],
      exam: [
        idea("The determinant of adj A", r`|\text{adj}\,A| = |A|^{\,n-1}, \qquad |kA| = k^{n}|A|`, [r`Take determinants: $|A|\,|\text{adj}\,A| = |A|^n$.`, r`3 by 3: $|\text{adj}\,A| = |A|^2$.`, r`2 by 2: $|\text{adj}\,A| = |A|$.`], written("A times adj A for a 3 by 3", { m: [["|A|", 0, 0], [0, "|A|", 0], [0, 0, "|A|"]], mark: diagonal, step: 1 })),
        q("4164d8b8-221c-4869-89db-fe5b0729844b", after(crossedOut([[1, "α", 3], [1, 3, 3], [2, 4, 4]], 0, 1)), { trap: r`5 comes from $|P| = 4$. For 3 by 3 it is $|A|^2 = 16$.` }),
        q("5606e72b-fb69-49f8-acff-916af2d450dd", after(diagonals([[1, -1, 1], [0, 2, -3], [2, 1, 0]])), { trap: r`25 comes from $|C| = 5|A|$. A 3 by 3 takes out $5^3$.` }),
        q("83e89b46-3f53-4575-97ef-d9ebbf834d71", after(written("A beside its transpose", { m: [["2a", "−3b"], [3, 2]], mark: rowMark(0) }, "and", { m: [["2a", 3], ["−3b", 2]], mark: colMark(0), step: 1 })), { faster: r`$AA^T = |A|\,I$: off the diagonal $6a - 6b = 0$, bottom corner $13 = 4a + 9b$.` }),
        challenge("f96fab98-d6b8-465f-91fb-731840bb10bc", after(written("B changes sign when transposed", { m: [[0, "2k−1", 1], ["1−2k", 0, "k"], [-1, "−k", 0]], mark: overDiagonal })), { faster: r`$B$ is skew of order 3, so $|B| = 0$ at once. Then $2k - 1 = 11$ gives $k = 6$.` }),
      ],
      close: [
        wrong("Forgetting to transpose", "adj A is the matrix of cofactors.", "Transpose it. Row 1 of cofactors becomes column 1.", written("the place of a cofactor moves", { m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], mark: rowMark(0) }, "→", { m: [[1, 4, 7], [2, 5, 8], [3, 6, 9]], mark: colMark(0), step: 1 })),
        recap("|A| = 0: singular, no inverse.", "Cofactor = sign × minor.", r`$A(\text{adj}\,A) = |A|\,I$.`, r`3 by 3: $|\text{adj}\,A| = |A|^2$.`),
        ...homework("796abfc1-dcc4-4e9e-905f-4e352dbe1853", "bc4576ac-be51-4277-8dee-710a4ee73b02", "b3c12ce8-586f-4037-9eb7-314dc15dac0a", "c7d7c6bf-8362-44fd-b022-24703d776fca", "c6da23a6-7b2e-4bc7-85b4-5b507d2112f0", "9605a2a0-c4a9-4a28-b0c9-2f7f0f6725c7"),
      ],
    },
    {
      title: "The inverse, and rules for it",
      goal: "Invert a 2 by 2 at once, and handle sums, products and the tan matrix.",
      recall: [
        ask("Determinant first", r`What is $${det("4 3 / 2 2")}$?`, "8 − 6 = 2.", undefined, after(squash([[4, 3], [2, 2]]))),
        ask("Adjoint of a 2 by 2", r`What is the adjoint of $${m("4 3 / 2 2")}$?`, r`$${m("2 -3 / -2 4")}$: swap, then change signs.`, undefined, after(written("the adjoint of a 2 by 2", { m: [[4, 3], [2, 2]], mark: diagonal }, "→", { m: [[2, -3], [-2, 4]], mark: diagonal, step: 1 }))),
      ],
      basic: [
        ask("Multiply them", r`$${m("4 3 / 2 2")}${m("2 -3 / -2 4")}$: what comes out? How do we get $I$?`, r`$2I$. Divide by 2, which is $|A|$.`, undefined, after(product([[4, 3], [2, 2]], [[2, -3], [-2, 4]]))),
        idea("The inverse of a 2 by 2", r`${m("a b / c d")}^{-1} = \frac{1}{ad - bc}${m("d -b / -c a")}`, ["Swap the two on the diagonal.", "Change the signs of the other two.", r`Divide by $|A|$. If $|A| = 0$, no inverse.`], written("swap the diagonal, change the other signs", { m: [["a", "b"], ["c", "d"]], mark: overDiagonal }, "→", { m: [["d", "−b"], ["−c", "a"]], mark: overDiagonal, step: 1 })),
        q("7242e22e-bd4e-4137-b5d8-fc769bb4fb43", after(written("the determinant is 4 take away 10", "|A| = 4 − 10 = −6")), { trap: "1/14 comes from 4 + 10. The determinant is 4 − 10 = −6." }),
      ],
      build: [
        ask("Invert a sum", r`$A = B = I$. Is $(A+B)^{-1}$ equal to $A^{-1} + B^{-1}$?`, r`No. $(2I)^{-1} = \frac12 I$, but $A^{-1} + B^{-1} = 2I$.`, undefined, after(written("the two sides are different", { m: [["½", 0], [0, "½"]], mark: diagonal, step: 1 }, "≠", { m: [[2, 0], [0, 2]], mark: diagonal, step: 2 }))),
        idea("Build it first, then invert", r`|M^{-1}| = \frac{1}{|M|}, \qquad |AB| = |A|\,|B|`, ["No rule splits the inverse of a sum.", r`Work out $A + B$ or $A^2 - 5A$ first.`, "Then invert that one matrix."], written("add first, then invert", "A + B", "→", "M", "→", "M⁻¹")),
        q("eef875c3-64ce-43e9-85ab-096f351ac2a9", after(written("A plus its inverse", { m: [[2, -3], [5, -7]] }, "+", { m: [[-7, 3], [-5, 2]], step: 1 }, "=", { m: [[-5, 0], [0, -5]], mark: diagonal, step: 2 })), { trap: "In MHT-CET practice, 42 in 100 chose the inverse alone. The question asks for the sum.", faster: r`Here $|A| = 1$, so $A + A^{-1} = (a + d)I = -5I$.` }),
        q("7a57cd27-7c01-4559-859d-9702a2cc32ba", after(written("build 2A² + 5A, then invert it", "2A² + 5A =", { m: [[20, "−15"], ["−15", 35]], mark: diagonal, step: 1 })), { trap: "The last option divides by |M| but does not swap the diagonal.", faster: r`Top left of $M^{-1}$ is $\frac{35}{475} = \frac{7}{95}$. Only one option starts so.` }),
        q("b1117139-ce6b-4ccf-90c8-b656e21ee866", after(written("A squared minus 2A is 5 times I", "A² − 2A", "=", { m: [[5, 0], [0, 5]], mark: diagonal, step: 1 })), { trap: "25 is the determinant before you turn it over.", faster: r`$|A^2 - 2A| = |A|\,|A - 2I| = (-5)(-5)$. Turn it over: $\frac1{25}$.` }),
      ],
      exam: [
        idea("A product turns round", r`(AB)^{-1} = B^{-1}A^{-1}`, [r`So $B^{-1} = (AB)^{-1}A$.`, r`And $AB = C$ gives $B^{-1} = C^{-1}A$.`, r`$(A^{-1})^{-1} = A$.`], undo()),
        q("b9d9f637-75a5-49c5-bd49-c12ce14e1524", after(written("the inverse of B is C inverse times A", "B⁻¹ = C⁻¹A =", "1/42", { m: [[21, 0], [-7, 14]], step: 1 })), { faster: r`$|B^{-1}| = |A| \div |C| = \frac{7}{42}$. Only one option has determinant $\frac16$.`, trap: "The first option takes 7 out of the matrix but leaves 42 below." }),
        q("f209d0b1-bbd5-442f-b806-93b2cb54a0ab", after(written("multiply the inverse of AB by A", "1/6", { m: [[-7, -3], [2, 3]], mark: rowMark(0) }, { m: [[0, -3], [1, 4]], mark: colMark(0), step: 1 })), { faster: r`One entry is enough: $\frac{-7(0) - 3(1)}{6} = -\frac12$. Only one option starts so.` }),
        idea("The tan matrix", r`A = ${m("1 t / -t 1")}: \quad A^{-1} = \frac{A^{T}}{1 + t^2}`, [r`$|A| = 1 + t^2$ and $\text{adj}\,A = A^T$.`, r`$t = \tan x$: $\frac{1 - t^2}{1 + t^2} = \cos 2x$.`, r`And $\frac{2t}{1 + t^2} = \sin 2x$.`], turns(40, 2, ["x", "2x"])),
        q("43dced33-7117-4882-ba13-e4a787431ef3", after(written("B is the transpose of A", "A =", { m: [[1, "−t"], ["t", 1]], mark: overDiagonal }, "B =", { m: [[1, "t"], ["−t", 1]], mark: overDiagonal, step: 1 })), { faster: r`Put $\theta = 90°$, so $t = 1$: $A^{-1}B = ${m("0 1 / -1 0")}$. Only one option gives it.` }),
        challenge("1b4bb2f4-2698-46df-8497-aef9fd49268a", after(written("split into symmetric and skew parts", { m: [[1, "t"], ["−t", 1]] }, "=", { m: [[1, 0], [0, 1]], mark: diagonal, step: 1 }, "+", { m: [[0, "t"], ["−t", 0]], mark: overDiagonal, step: 2 })), { faster: r`$A = I$, so you need $B + B^{-1}$. That is skew, and only one option is skew.` }),
      ],
      close: [
        wrong("Keeping the order", r`$(AB)^{-1} = A^{-1}B^{-1}$`, r`$(AB)^{-1} = B^{-1}A^{-1}$. The order turns round.`, written("the order turns round", "(AB)⁻¹", "=", "B⁻¹", "A⁻¹")),
        recap("Swap, change signs, divide by |A|.", "Sum inside: work it out first.", "Product: the order turns round.", r`Tan matrix: $A^{-1} = A^T / (1 + t^2)$.`),
        ...homework("2b9434a7-55af-4848-811b-669695981612", "45efd3be-1b72-42b3-a048-ce1fbcd60a9a", "cc9f7470-0fd4-4ae2-b5e1-266696c613b1", "c811a055-a12e-4cdb-af95-a5270e7e3b5e", "18597fa5-801d-4185-a7d9-dc6788f29ac4", "1d2bc2ba-d9a6-4dc6-9543-8e152050478b"),
      ],
    },
    {
      title: "3 by 3 inverse, and AX = B",
      goal: "Get one entry of an inverse, find unknowns from A A⁻¹ = I, and solve AX = B.",
      recall: [
        ask("A times its inverse", r`What is $A\,A^{-1}$?`, r`$I$: 1 on the diagonal, 0 elsewhere.`, undefined, after(product([[2, 1], [1, 1]], [[1, -1], [-1, 2]]))),
        ask("Read the rows", r`Write $${m("2 1 / 1 -1")}${m("x / y")} = ${m("5 / 1")}$ as equations.`, r`$2x + y = 5$ and $x - y = 1$.`, undefined, written("each row of the matrix is one equation", { m: [[2, 1], [1, -1]], mark: (row) => row }, { m: [["x"], ["y"]] }, "=", { m: [[5], [1]], mark: (row) => row })),
      ],
      basic: [
        ask("Which cofactor?", r`In $\text{adj}\,A$, which cofactor sits at row 1, column 2?`, r`$C_{21}$. The place turns round.`, undefined, after(written("the adjoint holds the cofactors turned round", "adj A =", { m: [["C11", "C21", "C31"], ["C12", "C22", "C32"], ["C13", "C23", "C33"]], mark: one(0, 1), step: 1 }))),
        idea("One entry of the inverse", r`(A^{-1})_{ij} = \frac{C_{ji}}{|A|}`, ["Turn the place round.", "Cross out that row and column.", "Put the sign, then divide by |A|."], crossedOut([[1, 2, 3], [0, 1, 4], [5, 6, 0]], 1, 0)),
        q("70a61b49-af8b-4028-93c3-851530da282a", after(crossedOut([[1, 3, 3], [3, 1, 3], [3, 3, 4]], 1, 2)), { trap: "−3/2 loses the sign: the minor is −6 and the place is odd, so the cofactor is +6." }),
      ],
      build: [
        ask("One and zero", r`$AB = I$. What is row 1 of $A$ times column 2 of $B$?`, "0. Only a diagonal place gives 1.", undefined, after(written("the entries of the unit matrix", { m: [[1, 0, 0], [0, 1, 0], [0, 0, 1]], mark: one(0, 1), step: 1 }))),
        idea("Unknown entries: do not invert", r`A\,A^{-1} = I`, ["Pick a row and a column with one unknown.", "Diagonal place: 1. Other places: 0.", "A number 1/k in front: the diagonal is k."], written("one row times one column", { m: [["•", "•", "•"], ["•", "•", "•"], ["•", "•", "•"]], mark: rowMark(2) }, "×", { m: [["•", "•", "•"], ["•", "•", "•"], ["•", "•", "•"]], mark: colMark(2) })),
        q("0c55a529-57a6-48a2-89f2-64f9bd6b0cd0", after(written("row 3 of A times column 3 of B", { m: [[2, -1, 4], [4, -3, 1], [1, 2, 1]], mark: rowMark(2) }, "×", { m: [[-5, 9, 11], [-3, -2, 14], [11, -5, "k"]], mark: colMark(2), step: 1 })), { faster: "Row 3 with column 3 is on the diagonal: 11 + 28 + k = 37." }),
        q("0f10400b-85fc-44f4-8c2a-c84ec54289b5", after(written("row 2 of A times column 1 of the inverse", { m: [[1, 2, 3], [1, 1, 5], [2, 4, 7]], mark: rowMark(1) }, "×", { m: [["a", "c", -7], ["b", -1, "c"], [-2, 0, 1]], mark: colMark(0), step: 1 })), { faster: "Every option has a = 13. So 13 + b − 10 = 0 gives b = −3, then find c." }),
        q("785cc18e-d6df-4d5b-9e55-878288c17afe", after(fourthQuadrant()), { trap: r`$(1, -1)$ is in the fourth quadrant: $\theta = \frac{7\pi}{4}$, not $\frac{\pi}{4}$.` }),
      ],
      exam: [
        idea("Solving AX = B", r`AX = B,\ |A| \ne 0 \ \Rightarrow\ X = A^{-1}B`, ["In the paper, write the three equations.", "Subtract rows to remove a letter.", "Or put each option into the equations."], meetingLines([2, 1, 5], [1, -1, 1], { from: -1, to: 6 })),
        q("c091c4ad-5bdc-4102-9bff-a5afa0d3b1a0", after(written("the transpose turned back", { m: [[1, 1, 2], [1, -1, 1], [1, 2, -1]], mark: colMark(0) }, "→", { m: [[1, 1, 1], [1, -1, 2], [2, 1, -1]], mark: rowMark(0), step: 1 })), { trap: r`The question gives $A^T$. Turn it back before writing equations.`, faster: r`Test the second row, $x - y + 2z = 5$. Only one option passes.` }),
        q("027fea23-4055-437b-b1d1-ae80563a139e", after(written("the three equations with their right sides", { m: [[2, 1, -1, 4], [-1, 2, 1, 0], [1, -1, 2, -2]], mark: colMark(3) })), { faster: r`Add rows 1 and 2: $a + 3b = 4$. Try $a = b = 1$: $c = -1$ fits, so the distance is $\frac93$.` }),
        idea("Inverse of an adjoint", r`(\text{adj}\,A)^{-1} = \text{adj}(A^{-1}) = \frac{A}{|A|}`, [r`From $A(\text{adj}\,A) = |A|\,I$.`, "No cofactors are needed.", r`So $\text{adj}\,A = |A|\,A^{-1}$.`], written("the inverse of adj A is A over its determinant", "adj A", "→ inverse →", "A / |A|")),
        q("0cf3c6fd-dd1d-488a-bc3c-885c6fe89be2", after(written("the diagonal of a triangular matrix", { m: [[-1, 2025, 2026], [0, 2, 2027], [0, 0, -1]], mark: diagonal })), { trap: "6078 is the sum for A itself. Still divide by |A| = 2." }),
        challenge("2455e404-5743-4323-afa7-b33a38b8f39e", after(product([[-1, 4], [-1, 3]], [[-1, 4], [-1, 3]])), { faster: "One row of the final equation is 3x − 5y = 0. Test the options." }),
      ],
      close: [
        wrong("Not turning the place", r`Row 1, column 2 of $A^{-1}$ is $\frac{C_{12}}{|A|}$.`, r`It is $\frac{C_{21}}{|A|}$. The place turns round.`, written("row 1 column 2 takes cofactor 21", { m: [["•", "C21"], ["•", "•"]], mark: one(0, 1) }, "÷ |A|")),
        recap("One entry: turn the place round.", r`Unknowns: use one row of $A\,A^{-1} = I$.`, "AX = B: eliminate, or test options.", r`$(\text{adj}\,A)^{-1} = A / |A|$.`),
        ...homework("b00dbe85-3f4a-4d54-8eb7-35765486c61c", "9c158a5f-18d2-4b25-b70a-3019be6b5d64", "a4e14438-c7a4-45b9-a8e6-ec0745ce1f8b", "2600e0f2-b730-43fc-8598-1ad29977e679", "c9408bac-5e26-4958-8ae3-59a83e6a154b", "f726d9e2-52e3-4d24-a913-08e28d944a3d"),
      ],
    },
    {
      title: "Equations in A, and powers",
      goal: "Get A⁻¹ from an equation in A, and use powers that come back.",
      recall: [
        ask("Take one A away", r`What is $A^2 A^{-1}$? And $I A^{-1}$?`, r`$A$, and $A^{-1}$.`, undefined, after(written("multiplying by the inverse lowers the power by one", "A²", "→", "A", "→", "I", "→", "A⁻¹"))),
        ask("Trace and determinant", r`$A = ${m("1 2 / 3 4")}$. Find $a + d$ and $|A|$.`, "5 and −2.", "The sum of the diagonal is called the trace.", written("the diagonal of A", { m: [[1, 2], [3, 4]], mark: diagonal })),
      ],
      basic: [
        ask("Square and take away", r`$A = ${m("1 2 / 3 4")}$. Find $A^2 - 5A$.`, r`$${m("2 0 / 0 2")} = 2I$.`, undefined, after(written("A squared minus 5A", { m: [[7, 10], [15, 22]] }, "−", { m: [[5, 10], [15, 20]], step: 1 }, "=", { m: [[2, 0], [0, 2]], mark: diagonal, step: 2 }))),
        idea("Every 2 by 2 obeys this", r`A^2 - (a+d)A + |A|\,I = O`, ["Minus the trace, plus the determinant.", "No multiplying is needed.", r`So $A^{-1} = \frac{(a+d)I - A}{|A|}$.`], written("trace and determinant give the equation", "A²", "− (trace) A", "+ |A| I", "= O")),
        q("ac3269b9-4114-4ba1-95da-9e6046b18edd", after(product([[-3, 2], [1, 4]], [[-3, 2], [1, 4]])), { trap: r`$p = 2$, $q = 1$ come from $A^2$ alone. Take away $2A$ too.`, faster: r`Only $p$ and $q$ are asked: work out just those two places.` }),
        q("03b77021-6f29-43f8-8f51-10e5b5e65067", after(written("the diagonal of A", { m: [[2, -1], [0, 2]], mark: diagonal })), { trap: r`$x$ is minus the trace. A plus sign gives $x = 4$.` }),
      ],
      build: [
        ask("Multiply by the inverse", r`$A^2 - 3A + I = O$. Find $A^{-1}$.`, r`$A - 3I + A^{-1} = O$, so $A^{-1} = 3I - A$.`, undefined, after(written("each term drops one power", "A² → A", "3A → 3I", "I → A⁻¹"))),
        idea("From an equation to the inverse", r`A^2 - pA + qI = O \ \Rightarrow\ A^{-1} = \frac{pI - A}{q}`, [r`Multiply every term by $A^{-1}$.`, "Then keep the inverse alone.", "Brackets given? Open them first."], written("one step down in power", "A² − pA + qI", "→", "A − pI + qA⁻¹")),
        q("3a5010fd-9af3-48dc-a7a4-4708906d3dba", after(written("each term after multiplying by the inverse", "A − I + A⁻¹ = O")), { trap: r`$A - I$ has both signs the wrong way round.` }),
        q("c4e975fb-f693-4056-8d1b-6f0fc068f30a", after(written("trace 5 and determinant 6 give the inverse", "A⁻¹ =", "1/6", { m: [[4, -2], [1, 1]] }, "=", "(5I − A)/6")), { trap: r`$\frac83$ is $4(\alpha + \beta)$. The question asks for $\alpha - \beta$.` }),
        q("e4afd75e-f793-43ad-ac6e-eacf83055f94", after(written("open the brackets, then multiply by the inverse", "A − 8I + 15A⁻¹ = O")), { faster: r`$A = 3I$ fits the equation. Put it in every option: one gives $\frac58 I$.`, trap: r`$(A-3I)(A-5I) = O$ does not force $A = 3I$ or $A = 5I$.` }),
      ],
      exam: [
        idea("Powers that come back", r`A^{k} = I \ \Rightarrow\ A^{-1} = A^{k-1}`, [r`Find $A^2$, $A^3$, until $I$ or a number times $I$.`, r`$A^{m} = cI$ gives $A^{mn} = c^{n}I$.`, "Reduce a big power by the cycle."], turns(120, 3, ["A", "A²", "I"])),
        q("4ee6c75a-f4b6-4ec6-8f62-783ed3bcf5a9", after(product([[3, -3, 4], [2, -3, 4], [0, -1, 1]], [[3, -3, 4], [2, -3, 4], [0, -1, 1]])), { faster: r`Square once, then square that: $A^4 = I$.` }),
        q("3698e538-fe8b-4457-9106-1d6d61bfcbc9", after(turns(90, 4, ["A³", "A⁶", "A⁹", "A¹²"])), { trap: r`$A^3 = iI$ is not $I$. The cycle closes at $A^{12}$.` }),
        q("b18f5323-9eb4-4f31-897e-9465e7272e54", after(written("make a bracket with A plus 3I", "(A + 3I)(A − 7I) = −24I")), { faster: r`$A = I$ fits the equation, so the answer must equal $\frac14 I$.` }),
        challenge("c52faf75-4ed4-4bca-8f21-98c25e2f65e1", after(written("A squared is the inverse of A", "A² = A⁻¹ =", "1/2", { m: [["−1", "√3"], ["−√3", "−1"]], mark: diagonal, step: 1 })), { faster: r`$A$ turns by $120^\circ$, so $A^3 = I$ and $A^{-1} = A^2$.`, trap: "A null matrix is diagonal and scalar too. Only “unit matrix” fails." }),
      ],
      close: [
        wrong("The wrong sign", r`$A^2 - (a+d)A - |A|\,I = O$`, r`$A^2 - (a+d)A + |A|\,I = O$. Plus the determinant.`, written("minus the trace times A, plus the determinant times I", "A²", "− trace·A", "+ det·I", "= O")),
        recap("2 by 2: minus trace, plus determinant.", r`Multiply by $A^{-1}$ to free it.`, "Powers: find where they come back.", "A simple matrix that fits can test options."),
        ...homework("052c5e8d-4a9a-422b-b0ee-360e89bfae43", "1c675451-1b9c-4625-b14d-91eff6b6debe", "a83e7ad6-6f97-4dba-a1b7-8f4804d2440b", "408adcdd-cbad-4f7c-8bc6-76c18fd8b72f", "810f95bd-ba39-41ec-89be-ca3184e10c98", "134e7a88-9825-4b1e-9db4-f1a8483c4184"),
      ],
    },
  ]
);

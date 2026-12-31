import { meetingLines } from "../algebraFigures";
import { squares } from "../figures";
import { crossedOut, diagonals, orders, planes, product, squash, turns, written } from "../matrixFigures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
/** A matrix in maths: rows apart by "/", numbers by spaces. */
const m = (rows: string, kind = "pmatrix") => `\\begin{${kind}}${rows.split("/").map((row) => row.trim().split(/\s+/).join(" & ")).join(" \\\\ ")}\\end{${kind}}`;
const det = (rows: string) => m(rows, "vmatrix");
/** The two sides of the main diagonal in two colours, and the diagonal in the third. */
const overDiagonal = (row: number, col: number) => (row < col ? 0 : row > col ? 1 : 2);
const overSame = (row: number, col: number) => (row === col ? 0 : undefined);
const rowMarks = (...rows: number[]) => (row: number) => (rows.includes(row) ? rows.indexOf(row) % 3 : undefined);
const colMarks = (...cols: number[]) => (_: number, col: number) => (cols.includes(col) ? cols.indexOf(col) % 3 : undefined);

/** NDA Matrices & Determinants. From /notes/nda-maths/matrices-determinants and the past questions. */
export const NDA_MATRICES = chapter(
  { exam: "NDA", subject: "Mathematics", chapter: "Matrices & Determinants", slug: "nda-matrices" },
  [
    {
      title: "Orders and multiplying",
      goal: "Tell when a product exists, find its order, and work it out.",
      recall: [
        ask("Rows first", "A matrix has order $3 \\times 4$. How many rows, how many entries?", "3 rows, 12 entries.", undefined, written("a 3 by 4 matrix, rows shaded in turn", { m: Array.from({ length: 3 }, () => ["•", "•", "•", "•"]), mark: rowMarks(0, 1, 2), stepBy: "row", step: 1 })),
        ask("Row times column", r`$(1 \;\; 2)$ times $${m("3 / 4")}$. What is it?`, "1 × 3 + 2 × 4 = 11.", undefined, after(product([[1, 2]], [[3], [4]]))),
      ],
      basic: [
        ask("Does it fit?", r`A is $3 \times 2$ and B is $2 \times 2$. Which exist: AB, BA?`, "AB only. BA needs 2 = 3.", undefined, after(orders([3, 2], [2, 2]))),
        idea("When a product exists", r`(m \times n)(n \times p) = m \times p`, ["The INSIDE numbers must be equal.", "The OUTSIDE numbers give the order.", "Check AB and BA one at a time."], orders([2, 3], [3, 4])),
        q("802741dc-6a43-4f7e-a912-a2601ab71682", after(orders([2, 2], [3, 2])), { trap: "The picture is BA: 2 columns meet 3 rows. AB does fit." }),
        q("f0c1d668-98e8-458f-8c15-e2c25995a922", after(orders([2, 3], [3, 5])), { faster: "Inside: B starts with 3. Outside: B ends with 5." }),
        q("ed22764c-666a-4b81-b0a8-c3bc74369ff3", after(orders([5, 3], [3, 5])), { trap: "AB and BA both exist here, but their orders are different." }),
        q("1a3ad549-c690-435f-b841-e66f03f06394", { faster: r`Write the orders in a row: $(1 \times 3)(3 \times 3)(3 \times 1)$. The outside numbers give $1 \times 1$.` }),
      ],
      build: [
        ask("Fill one corner", r`$${m("1 2 / 3 4")}${m("5 6 / 7 8")}$: what is the first entry of the first row?`, "1 × 5 + 2 × 7 = 19.", undefined, after(product([[1, 2], [3, 4]], [[5, 6], [7, 8]]))),
        idea("Row meets column", r`c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots`, ["Row i of the first, column j of the second.", "Multiply in pairs, then add.", "One entry is often enough to choose the option."], product([[1, 0], [2, 1]], [[3, 1], [1, 2]])),
        q("3abe1591-6744-44ab-86e4-72a8c32f6a75", after(orders([3, 3], [3, 1])), { faster: "The answer is 3 × 1, and every row is a sum of three products." }),
        q("8d156bd6-f2ea-41dc-b1b1-16f36319e5be", { trap: "8 and 3 is the pair the wrong way round. x is for A, y for B.", faster: "AB: x + 5 = y. BA: 11 − y = x. Only 3 and 8 fit both." }),
        q("2200ecbe-16a4-4dab-a8ac-b1cf9887f9ea", after(orders([3, 2], [2, 3])), { faster: "ZY is 3 × 3 and XZ is 3 × 2. YZ is 2 × 2, so X(YZ) does not fit." }),
        q("c07b583e-53ac-40b6-8bd1-82e351ffade8", { faster: "Try x = 1: the product adds all nine numbers, 1 to 9, and that is 45." }),
      ],
      exam: [
        ask("How many shapes?", "A matrix has 4 entries. What orders can it have?", r`$1 \times 4$, $2 \times 2$ and $4 \times 1$.`, undefined, after(written("4 entries as 1 by 4, 2 by 2 and 4 by 1", { m: [["•", "•", "•", "•"]], step: 1 }, "or", { m: [["•", "•"], ["•", "•"]], step: 2 }, "or", { m: [["•"], ["•"], ["•"], ["•"]], step: 3 }))),
        idea("Counting matrices", undefined, ["Orders possible = number of factors of the number of entries.", "Each entry is chosen freely: multiply the choices.", "Then multiply by the number of orders."]),
        q("3e4c9c33-5a29-4a94-b271-2cbe38395a20", { trap: "16 counts only one order. Four entries make three orders." }),
        q("6acf2c72-3ed7-41b8-b1b6-ced8f1a6b593", { trap: "First count the primes below 30: there are 10. Then count the factors of 10." }),
        q("cb8adf97-ae0e-4871-8a67-7102ac34af7f", after(orders([2, 3], [3, 2])), { faster: r`Test with $2 \times 3$ and $3 \times 2$: AB is square, yet A and B are not.` }),
        challenge("fa2d4d01-1b70-471a-a2dc-3d93581b9a89", after(orders([2, 1], [1, 2])), { trap: r`AC is one number, but CA is a $2 \times 2$ matrix. Work out both.` }),
      ],
      close: [
        wrong("Swapping the order", "AB exists, so BA exists too.", r`Check BA by itself. $(2 \times 2)(3 \times 2)$ does not fit.`, orders([2, 2], [3, 2])),
        recap("Inside numbers equal: the product exists.", "Outside numbers: its order.", "Row times column, in pairs, then add.", "Counting: factors × choices."),
        ...homework("12d160c4-21c1-4b90-a2c7-f4a2c3f8a1bb", "90a19226-2b4b-4d33-9d36-343eecbc8730", "a79ab046-7433-4f42-96d5-821b7a6a763f", "be61f625-1e50-4385-9512-76bcc21ab01e"),
      ],
    },
    {
      title: "Powers, and rules that fail",
      goal: "Find powers from a pattern, and know which number rules matrices break.",
      recall: [
        ask("Square it", r`$A = ${m("1 1 / 0 1")}$. What is $A^2$?`, r`$${m("1 2 / 0 1")}$.`, undefined, after(product([[1, 1], [0, 1]], [[1, 1], [0, 1]]))),
        ask("Ordinary numbers", "For numbers, $ab = 0$. What can you say?", "a = 0 or b = 0. Today: not true for matrices."),
      ],
      basic: [
        ask("Both ways", r`$A = ${m("0 1 / 0 0")}$, $B = ${m("1 0 / 0 0")}$. Find AB and BA.`, r`$AB = O$, but $BA = ${m("0 1 / 0 0")}$.`, undefined, after(product([[1, 0], [0, 0]], [[0, 1], [0, 0]]))),
        idea("Order matters", r`AB \ne BA`, [r`$(A+B)^2 = A^2 + AB + BA + B^2$.`, r`$(A+B)(A-B) = A^2 - AB + BA - B^2$.`, "I is safe: AI = IA = A."]),
        q("30ec72c3-feeb-40e1-bba2-8f83b589eb96", after(product([[0, 1], [1, 0]], [[0, 1], [1, 0]])), { faster: "A² = I, so A⁴ = I." }),
        q("75ee6031-a446-4285-9279-ef83a30deab2", { faster: "Every power of I is I. So it is (23 − 19 − 4) I = O." }),
        q("4ed90870-90f2-4fb1-a2f1-03c511019a06", after(product([[-2, 2], [2, -2]], [[-2, 2], [2, -2]])), { faster: "Compare one corner: A² has 8, A has −2. So A² = −4A." }),
        q("f2570024-13a5-45b6-83e3-1d64a032c753", after(product([[1, -1], [-1, 1]], [[1, -1], [-1, 1]])), { faster: "A² = 2A, so A³ = 2A². The answer is O." }),
      ],
      build: [
        ask("Spot the pattern", r`$A = ${m("1 1 / 0 1")}$. What is $A^{10}$?`, r`$${m("1 10 / 0 1")}$. The corner counts the power.`, undefined, after(written("the powers of A: the corner grows by 1", { m: [[1, 1], [0, 1]] }, { m: [[1, 2], [0, 1]], step: 1 }, { m: [[1, 3], [0, 1]], step: 2 }, "…"))),
        idea("Three patterns", undefined, [r`$A^2 = kA$ gives $A^n = k^{n-1}A$.`, r`$A^2 = I$: even powers are I, odd powers are A.`, r`$${m("1 a / 0 1")}^n = ${m("1 na / 0 1")}$.`]),
        q("8da57d18-992f-4c5e-a539-8adccd9cf85f", { faster: "Look at the diagonal: 1 − 1 − 2 = −2. Only −2I has it." }),
        q("8771baff-655e-4b90-a4b7-636ccf90745b", after(product([[1, 2, 2], [2, 1, 2], [2, 2, 1]], [[1, 2, 2], [2, 1, 2], [2, 2, 1]])), { faster: "One corner decides it: 9 − 4 = 5." }),
        q("7f4780f4-0297-4386-bf3a-f03074951e60", after(product([[1, 2], [2, 3]], [[1, 2], [2, 3]])), { faster: "First corner: 5 − k − 1 = 0." }),
        q("c2a8ccbc-7389-4622-b112-a0f86c247603", { trap: "A² − B² has no AB and BA in it. They cancel only when AB = BA." }),
      ],
      exam: [
        ask("A zero product", "AB = O. Must A or B be O?", "No. Look: neither is O, but the product is.", undefined, after(product([[1, 0], [0, 0]], [[0, 0], [0, 1]]))),
        idea("When you may cancel", r`AB = AC,\ |A| \ne 0 \ \Rightarrow\ B = C`, [r`Multiply by $A^{-1}$. It needs $|A| \ne 0$.`, r`AB = O and $|A| \ne 0$: then B = O.`, "If |A| = 0, you may not cancel. It presses the plane flat."], squash([[1, 2], [0.5, 1]])),
        q("21054ccd-9ef0-44c3-b1fd-5f5030722493", { trap: "“Both singular” fails too: take A = I and B = O." }),
        q("59ffd2b1-5d43-42b7-abbc-b3d4fa08b7cc", { trap: "I says “not necessarily equal”. One example of B ≠ C is enough, so I is true as well." }),
        q("018d6a2d-bf6f-452c-bc9b-201e3629d94c", { trap: "1 is the number rule. Two matrices that are not O can multiply to O." }),
        challenge("1320aa34-ccf4-412d-bf4e-cb681cc1d498", after(product([[0, 2], [-2, 0]], [[0, 2], [-2, 0]])), { faster: r`$A^2 = -4I$. So $m^2 = 4n^2$ and $2mn = 1$: $n = \frac12$, $m = 1$.` }),
      ],
      close: [
        wrong("Cancelling a matrix", "AB = AC, so B = C.", r`Only if $|A| \ne 0$. Then multiply by $A^{-1}$ on the left.`, squash([[1, 2], [0.5, 1]])),
        recap("AB and BA are different in general.", "Small powers first, then the pattern.", "One corner often decides the option.", r`Cancel A only when $|A| \ne 0$.`),
        ...homework("48d5c0ec-367a-4095-8987-1467db7a6c93", "82db7631-ca25-406b-b0f4-d94d1b22f503", "66be5b2d-1d73-4dfe-a01b-724f4ee89f1f", "d9ea7b68-3dc0-4703-a270-50a5374c0e54"),
      ],
    },
    {
      title: "Transpose and special matrices",
      goal: "Use the transpose, and know symmetric, skew-symmetric and rotation matrices on sight.",
      recall: [
        ask("Flip it", r`$A = ${m("1 2 3 / 4 5 6")}$. What is the order of $A^T$?`, r`$3 \times 2$. Rows become columns.`, undefined, after(written("a matrix and its transpose", { m: [[1, 2, 3], [4, 5, 6]], mark: rowMarks(0, 1) }, "→", { m: [[1, 4], [2, 5], [3, 6]], mark: colMarks(0, 1), step: 1 }))),
        ask("A known sum", r`What is $\cos^2\theta + \sin^2\theta$?`, "1, for every θ."),
      ],
      basic: [
        ask("Same after the flip?", r`$${m("2 5 / 5 3")}$ and $${m("0 5 / -5 0")}$: what does the transpose do to each?`, "The first stays the same. The second changes sign.", undefined, after(written("a symmetric and a skew-symmetric matrix", { m: [[2, 5], [5, 3]], mark: overDiagonal, step: 1 }, "and", { m: [[0, 5], [-5, 0]], mark: overDiagonal, step: 2 }))),
        idea("Symmetric and skew", r`A^T = A, \qquad A^T = -A`, ["Skew: every number on the diagonal is 0.", r`$A + A^T$ is symmetric, $A - A^T$ is skew.`, "Skew of order 3: determinant 0."], written("a skew-symmetric matrix", { m: [[0, 3, 4], [-3, 0, 5], [-4, -5, 0]], mark: overDiagonal })),
        q("8e15d8f8-5f6b-422a-b22d-46c4107c3f95", after(written("the two numbers off the diagonal must be equal", { m: [["3", "x−1"], ["2x+3", "x+2"]], mark: (row, col) => (row === col ? undefined : 0) })), { faster: "Only the two off the diagonal matter: x − 1 = 2x + 3." }),
        q("51893d4a-03e1-4125-8ac5-28b63f815359", { trap: "Orthogonal matrices have an inverse. A skew matrix of order 3 has determinant 0, so it has none." }),
        q("e1e5e944-7378-4038-9c71-6f387ad2b2cc", { trap: "In NDA practice, 38 in 100 chose “square matrix”. True, but A = −A says more: every entry is 0." }),
        q("018b0cb6-7902-487c-afda-c697c548ae9b", after(product([[0, 1], [1, 0]], [[0, 1], [1, 0]])), { faster: "Square it. A² = I means involutory: it undoes itself." }),
      ],
      build: [
        ask("Which one fits?", r`A is $2 \times 3$, B is $3 \times 4$. Which exists: $A^TB^T$ or $B^TA^T$?`, r`$B^TA^T$: $(4 \times 3)(3 \times 2)$.`, undefined, after(orders([4, 3], [3, 2]))),
        idea("The order turns round", r`(AB)^T = B^TA^T`, [r`$(ABC)^T = C^TB^TA^T$.`, r`$(A + B)^T = A^T + B^T$: a sum keeps its order.`, "To test a statement, take the transpose of it."]),
        q("d26a370a-1dc8-48b4-a58e-2f3fc45eccb0", { trap: "Only 3 turns the order round. 2 keeps it, so 2 is wrong." }),
        q("1fb9ba34-b766-4f83-9704-cf792021a389", { trap: "In NDA practice, 42 in 100 said both. The transpose of AB − BA is BA − AB: its own minus." }),
        q("fba8d200-f2d7-419c-be34-73dd370ee02e", after(written("numbers off the diagonal cancel in pairs", { m: [[0, "p", "q"], ["−p", 0, "s"], ["−q", "−s", 0]], mark: overDiagonal })), { faster: "AB − BA is skew: 0 on the diagonal, and the rest cancel in pairs." }),
      ],
      exam: [
        ask("Turn again", r`$A$ turns the plane by $30^\circ$. What does $A^3$ do?`, r`It turns by $90^\circ$.`, undefined, turns(30, 3)),
        idea("Rotation matrices", r`${m("\\cos\\theta \\sin\\theta / -\\sin\\theta \\cos\\theta")}^{n} = ${m("\\cos{n\\theta} \\sin{n\\theta} / -\\sin{n\\theta} \\cos{n\\theta}")}`, ["Multiply the angle. Keep the signs where they are.", r`$AA^T = I$: the transpose turns back. Such a matrix is orthogonal.`, "Rows of an orthogonal matrix have length 1."], turns(40, 2, ["θ", "2θ"])),
        q("5db91f0b-f334-433d-9aa6-74e3c332e672", after(turns(35, 3, ["θ", "2θ", "3θ"])), { trap: "Two options have 3θ. Keep the minus sign at the bottom left, as in A." }),
        q("5d19ec48-56e4-4b59-9bb3-664301c7d12e", { faster: r`$A + A^T = 2\cos\theta\, I$. So $\cos\theta = \frac12$.` }),
        q("99395e22-fca0-40c3-8eb2-5cb8e1bfa937", { faster: r`A is symmetric, so $A^2 = AA^T$, and that is I.` }),
        challenge("7f617a37-dd60-4a33-971d-5ab3931fc0e4", { faster: "Every column of Q is a multiple of (a, b, c), and P times (a, b, c) is 0." }),
      ],
      close: [
        wrong("Keeping the order", r`$(AB)^T = A^TB^T$`, r`$(AB)^T = B^TA^T$. The order turns round.`, orders([4, 3], [3, 2])),
        recap("Symmetric: same after the flip.", "Skew: zeros on the diagonal.", "Transpose of a product: turn the order round.", "Rotation: multiply the angle."),
        ...homework("ebec6e13-bf71-4b7e-a8cb-94f6a77cbbf4", "9ad7b42d-d693-4a0b-beb5-f459c12236cf", "a382e482-1e9f-452d-9f55-eeac0535111e", "614bbd8f-2134-4a43-97a8-7d46fcd66aff", "d6034134-f11c-43ec-9306-f65509310da8"),
      ],
    },
    {
      title: "Working out a determinant",
      goal: "Find 2 by 2 and 3 by 3 determinants, and use a zero determinant.",
      recall: [
        ask("Cross and take away", r`What is $${det("3 2 / 1 4")}$?`, "12 − 2 = 10."),
        ask("Powers of i", r`What are $i^2$, $i^3$ and $i^4$?`, r`$-1$, $-i$ and $1$.`, undefined, after(turns(90, 4, ["i", "−1", "−i", "1"]))),
      ],
      basic: [
        ask("How much bigger?", r`$${m("2 1 / 1 3")}$ moves a square of area 1. What is the new area?`, "2 × 3 − 1 × 1 = 5.", undefined, after(squash([[2, 1], [1, 3]]))),
        idea("What a determinant tells", r`${det("a b / c d")} = ad - bc`, ["Its size is how much areas grow.", "It is one number, and only a square matrix has it.", "0 means pressed flat: singular, no inverse."], squash([[2, 4], [1, 2]])),
        q("13717c35-3372-413e-8ce6-0ca5e3502c22", { trap: "− (4)(−8) is +32, so 2x + 32 = 0 and x is negative." }),
        q("47beb5ba-8731-458c-b9fb-3a5b054ad811", after(squash([[-1, 2], [3, -4]])), { trap: r`$-2$ is $|A|$. The question asks $|A^{-1}| = \frac1{|A|}$.` }),
        q("31f076a7-9082-452c-bb63-e41458f44d03", { faster: "Try θ = 0: it is 1. Try θ = 90°: it is 0. Only cos θ gives both." }),
        q("46d73ab2-cc37-4c10-b073-0d5b8e4b29b6", { trap: "Row times column gives 2x + y = 3 and 3x + y = 2. Find x and y before the determinant." }),
      ],
      build: [
        ask("Which sign?", "Row 1, column 2: does its minor get + or −?", "Minus. The signs go like a chess board.", undefined, after(written("the chess board of signs", { m: [["+", "−", "+"], ["−", "+", "−"], ["+", "−", "+"]], mark: (row, col) => (row + col) % 2, step: 1, stepBy: "cell" }))),
        idea("Open along a row", r`\Delta = a_{11}C_{11} + a_{12}C_{12} + a_{13}C_{13}`, ["Cross out its row and column: the minor is left.", "Put in the sign: that is the cofactor.", "Take the row or column with most zeros.", "A row with ANOTHER row's cofactors gives 0."], crossedOut([[2, 0, 1], [3, 1, 4], [5, 2, 6]], 0, 0)),
        q("ca983083-fa6c-4a8e-ada8-a7353e9cd668", after(crossedOut([["x", 1, 3], [0, 0, 1], [1, "x", 4]], 1, 2)), { faster: "Row 2 has two zeros, so only 1 stays: x² − 1 = 0." }),
        q("3bee1af1-977a-4de9-855b-5ac213a0f101", { faster: "The first row gives bB + cC = Δ − aA. The first column gives the same for dD + gG." }),
        q("85d1de51-7c57-4d30-8f3e-c6d2272e19bc", { trap: "The question gives MINORS. The middle one still needs its minus sign.", faster: "Try x = 0, y = 1, z = 2: 2(1) − 0 + 0 = 2. Only the first option is 2." }),
      ],
      exam: [
        idea("The diagonal rule", undefined, ["Write the first two columns again.", "Add the three products going down.", "Take away the three going up.", "It works for 3 by 3 only."], diagonals([[1, 2, 3], [0, 1, 4], [5, 6, 0]])),
        q("67952243-2288-42c2-a454-f559527b7468", { faster: r`It opens to $(2x + 3y) + i(2y - x)$. Only $-3, 4$ gives $6$ and $11$.` }),
        q("6d8c7ec3-fcbe-4a4c-95fd-9a7627149201", { trap: r`Make the powers small first: $i^9 = i$, $i^{12} = 1$, $i^{15} = -i$.` }),
        challenge("74af873c-5ef8-432d-821f-137cf3a694dd", after(diagonals([[1, -1, -1], [-1, 1, -1], [-1, -1, -1]])), { faster: "Put a = b = c = 1. The determinant is −4, so k = −4." }),
      ],
      close: [
        wrong("Losing the middle sign", r`$a_{11}M_{11} + a_{12}M_{12} + a_{13}M_{13}$`, r`$a_{11}M_{11} - a_{12}M_{12} + a_{13}M_{13}$.`, written("the chess board of signs", { m: [["+", "−", "+"], ["−", "+", "−"], ["+", "−", "+"]], mark: (row, col) => (row + col) % 2 })),
        recap("2 by 2: ad − bc.", "3 by 3: open along the row with zeros.", "Signs go like a chess board.", "Determinant 0: no inverse."),
        ...homework("9ae33a0b-caab-4d87-9f53-9d79df24cc0d", "1c765021-28f3-46f7-835b-3992e3d9e65e", "21209e31-0e48-4d2a-8703-4d6dd3f5d06a", "74d9ea87-34e5-49a8-b058-5804984f8f11"),
      ],
    },
    {
      title: "Row and column moves",
      goal: "Make zeros, take out factors, and see a zero determinant without opening it.",
      recall: [
        ask("Two equal rows", r`What is $${det("4 7 / 4 7")}$?`, "28 − 28 = 0.", undefined, after(squash([[1, 2], [1, 2]]))),
        ask("Swap the rows", r`$${det("1 2 / 3 4")} = -2$. What is $${det("3 4 / 1 2")}$?`, "+2. One swap changes the sign.", undefined, after(written("the two rows change places", { m: [[1, 2], [3, 4]], bars: true, mark: rowMarks(0, 1) }, "→", { m: [[3, 4], [1, 2]], bars: true, mark: (row) => 1 - row, step: 1 }))),
      ],
      basic: [
        ask("Double one row", r`$${det("1 2 / 3 4")} = -2$. What is $${det("2 4 / 3 4")}$?`, "8 − 12 = −4. Twice as much.", undefined, after(written("the first row is doubled", { m: [[1, 2], [3, 4]], bars: true, mark: rowMarks(0) }, "→", { m: [[2, 4], [3, 4]], bars: true, mark: rowMarks(0), step: 1 }))),
        idea("Four moves", undefined, ["Swap two rows: the sign changes.", "A factor of one row comes out in front.", "Add a multiple of another row: no change.", "Two rows equal or in proportion: 0."], written("two equal rows give 0", { m: [["a", "b", "c"], ["a", "b", "c"], ["p", "q", "r"]], bars: true, mark: rowMarks(0, 1), step: 1, stepBy: "row" }, "= 0")),
        q("1e76ff0d-9c2a-42c2-8dc6-984703d7544b", { trap: "One swap gives minus. This answer needs two swaps, and the sign comes back." }),
        q("582e228e-a778-42ff-bd88-fe3d339a3f73", after(written("p comes out of column 1 and q out of column 3", { m: [["pa", "b", "qc"], ["pa", "b", "qc"], ["pa", "b", "qc"]], bars: true, mark: colMarks(0, 2) })), { trap: "The factors multiply. It is pq, not p + q." }),
        q("02adb29f-e764-4688-a0fe-2a53f6ed9ba3", { faster: "Add the three rows: every column adds to 0. So the determinant is 0." }),
        q("6ac6d285-b829-41d8-ab80-02850d005a28", after(written("column 1 is column 2 plus column 3", { m: [[71, 23, 48], [57, 28, 29], [65, 17, 48]], mark: colMarks(0, 1, 2) })), { faster: "71 = 23 + 48, 57 = 28 + 29, 65 = 17 + 48. The determinant is 0." }),
      ],
      build: [
        ask("Equal steps", r`$${det("1 2 3 / 4 5 6 / 7 8 9")}$: find it without opening.`, "Row 2 − row 1 and row 3 − row 2 are both (3, 3, 3). So it is 0.", undefined, after(written("two equal rows after the moves", { m: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], bars: true }, "→", { m: [[1, 2, 3], [3, 3, 3], [3, 3, 3]], bars: true, mark: rowMarks(1, 2), step: 1 }))),
        idea("Zero at sight", r`R_1 + R_3 = 2R_2 \ \Rightarrow\ \Delta = 0`, ["Rows or columns that go up in equal steps.", "One row is the sum of the others.", "One row is a multiple of another."], written("the first column is the sum of the other two", { m: [[5, 2, 3], [9, 4, 5], [7, 1, 6]], bars: true, mark: colMarks(0, 1, 2) }, "= 0")),
        q("31fb517b-8e1e-45b7-ba5b-6d478f7cedb6", { faster: "Logs of a GP go up in equal steps, so the rows do too. It is 0." }),
        q("9ba2794a-d1a6-44e2-8f6f-9e8748dd308f", { faster: r`Every entry in row 1 is twice the one in row 2, as $1 - 2\sin^2\theta = \cos2\theta$.` }),
        q("de0e9002-1c3f-4165-a5a8-575b68daf59f", after(written("rows that go up by 2", { m: [[4, 6, 8], [6, 8, 10], [8, 10, 12]], bars: true, mark: rowMarks(0, 1, 2), step: 1, stepBy: "row" })), { faster: "The rows go up in equal steps, so it is 0." }),
        q("9aee5e94-5ead-4b2b-8b76-fd1f2cffd112", { faster: "Row 1 + row 3 − 2 × row 2 is (0, 0, a + c − 2b), and an AP makes that 0 too." }),
      ],
      exam: [
        q("81bbff14-de8a-421d-b24a-57bc1e7f8cbe", after(written("row 1 taken away from the others", { m: [["1", "1", "1"], ["0", "xyz", "0"], ["0", "0", "xyz"]], bars: true, mark: (row, col) => (row === col ? 0 : undefined) })), { faster: "Take row 1 from the others: only xyz and xyz stay on the diagonal." }),
        q("e380250f-7e68-4315-8de4-ff1a8ec3cdc0", { trap: "3 × 4 × 6 = 72, but d stands before a. That one swap gives the minus sign." }),
        q("e61354ee-cbf4-4e47-bc31-25884bb9fded", { faster: r`Put $x = y = 0$, $z = 1$: it is 1. The options give 0, 0, −1 and 1.` }),
        challenge("dfcafd93-52b9-44e2-8eb7-9d1419aba01b", { faster: r`Row 2 − row 1 is $(\frac1b, ca, b^3)$. Row 3 − row 2 is $(\frac1c, ab, c^3)$. Now column 2 is abc × column 1.` }),
      ],
      close: [
        wrong("Changing the row you use", r`$R_1 \to 2R_1 + R_2$ keeps the value.`, r`It doubles it. Only $R_1 \to R_1 + kR_2$ keeps it.`, written("the row that changes stays with factor 1", { m: [[1, 2], [3, 4]], bars: true, mark: rowMarks(0) }, "→", { m: [[5, 8], [3, 4]], bars: true, mark: rowMarks(0), step: 1 })),
        recap("Look for equal steps and equal sums first.", "One swap: minus. Two swaps: plus.", "Factors come out row by row.", "Small numbers test the options."),
        ...homework("b19da535-a214-4887-9b16-03c8fd9b1605", "05630201-75ea-494a-8f24-f693334484f5", "9d859036-4827-4493-bbc8-f3e54c602a2e", "13739208-9703-4455-9ef9-d543cbdd3ffc"),
      ],
    },
    {
      title: "Rules for determinants",
      goal: "Work with |AB|, |kA|, |Aᵀ| and |A⁻¹| without ever seeing the entries.",
      recall: [
        ask("On the diagonal", r`What is $${det("2 0 0 / 0 3 0 / 0 0 4")}$?`, "2 × 3 × 4 = 24.", undefined, after(diagonals([[2, 0, 0], [0, 3, 0], [0, 0, 4]]))),
        ask("Minus signs", r`What are $(-1)^3$ and $(-1)^4$?`, "−1 and 1."),
      ],
      basic: [
        ask("Double both sides", "A square of side 1 becomes a square of side 2. How many times is the area?", "4 times, not 2.", undefined, after(squash([[2, 0], [0, 2]]))),
        idea("The rules", r`|AB| = |A||B|, \qquad |kA| = k^n|A|`, ["k comes out of every one of the n rows.", r`$|A^T| = |A|$.`, r`$|A^{-1}| = \frac1{|A|}$.`, r`$|A^m| = |A|^m$.`], squash([[3, 0], [0, 3]])),
        q("a4a2a239-f9ca-45ed-b080-819c33cf7c5f", { trap: "64 is |A|³. A flip changes nothing." }),
        q("40d67bcc-cc24-4b74-bbc5-c6a0caf0dc1d", { faster: r`$\frac1{|B|} \times |A| \times |B| = |A|$.` }),
        q("b22a925b-d5ac-487f-92c2-a625bdd40274", { trap: "−4 forgets that the minus is squared: (−2)(−2) = 4." }),
        q("46b5047e-0ee5-4557-9c1e-51f1f8b7fe5a", { faster: r`$|A|^3 = 125$, so $|A| = 5$ and $\alpha^2 - 4 = 5$.` }),
      ],
      build: [
        ask("Order 3", "A has order 3 and |A| = 3. What is |2A|?", "8 × 3 = 24.", undefined, after(written("a 2 comes out of each row", { m: [[2, 0, 0], [0, 2, 0], [0, 0, 2]], bars: true, mark: rowMarks(0, 1, 2), step: 1, stepBy: "row" }, "= 8"))),
        idea("What is NOT a rule", r`|A + B| \ne |A| + |B|`, [r`$|I + I| = |2I|$, which is $2^n$, not 2.`, r`$|-A| = (-1)^n|A|$. The order decides.`, r`$|kA| = k|A|$ is wrong for order 2 or more.`], squash([[2, 0], [0, 2]])),
        q("f297c1a4-ee74-4467-b71b-7682a09d8770", { trap: "“Minus |A|” is true only when the order is odd." }),
        q("0b464bdf-ecab-427b-b86d-e23725d05182", { faster: r`$2^3 \times \frac1{|A|} \times 2|A| = 16$.` }),
        q("89b6fbf8-9b7c-49c5-8c41-1a8ccddea6d6", { trap: "II is true only when |M| is 1 or −1." }),
        q("c772e5d3-3c37-4246-a1a8-6bd4c27f84c1", { trap: "In NDA practice, 39 in 100 said both. If M is symmetric, |M + Mᵀ| = |2M| = 4|M|, not 2|M|." }),
      ],
      exam: [
        idea("Skew, odd order", r`|A| = |A^T| = |-A| = (-1)^n|A|`, ["n odd: |A| = −|A|, so |A| = 0.", "Then every power of A has determinant 0 too.", "n even: no such rule."], written("a skew-symmetric matrix of order 3", { m: [[0, 3, 4], [-3, 0, 5], [-4, -5, 0]], bars: true, mark: overDiagonal })),
        q("5bea0dd2-f074-49ae-b2ed-766578c2d124", after(written("minus the identity matrix has determinant minus 1", { m: [[-1, 0, 0], [0, -1, 0], [0, 0, -1]], bars: true, mark: (row, col) => (row === col ? 0 : undefined) }, "= −1")), { trap: "The last one is not 0: |−I| = (−1)³ = −1." }),
        q("24f96732-a1e5-4224-b65e-29f4f775e016", after(squash([[1, 1], [-1, 1]])), { faster: r`|A| and |B| are both $1 + \tan^2\theta$, so their ratio is 1.` }),
        q("3bcc15b0-00ff-498c-944c-b86746150eb1", after(squares({ across: ["1", "2", "3", "4", "5"], down: ["1", "2", "3", "4", "5"], shade: (a, d) => Math.max(a, d) % 2 === 0, note: "each L is one |Mₖ|" })), { faster: r`$|M_k| = k^2 - (k-1)^2$. All cancels but $50^2$.` }),
        challenge("50f0efab-cd71-4cda-9d12-8ba14c8373a2", { faster: "Only column 1 changes with n. Add it up: 10, 30, 100. Then open one determinant." }),
      ],
      close: [
        wrong("One k only", "Order 3: |2A| = 2|A|.", r`$|2A| = 2^3|A|$. A 2 comes out of each row.`, squash([[2, 0], [0, 2]])),
        recap("|kA| = kⁿ|A|.", "|AB| = |A||B|. Sums have no rule.", "Skew and odd order: 0.", "Many determinants: add the column that changes."),
        ...homework("cb96362c-a449-43bf-8896-bef877b5f6f2", "48e4160c-be94-4d07-bdd1-1912c37d6eda", "9cb25813-95d1-4b1f-8df8-fe394e8ba43e", "7fd8e8d8-7ee5-4ea3-88f6-d62f36a75684", "a013b015-50fa-4fe2-a105-945a272fc3db"),
      ],
    },
    {
      title: "Determinants worth knowing",
      goal: "Know the a, b, c wheel, the powers pattern and the equal row sum.",
      recall: [
        ask("Sum zero", "If $a + b + c = 0$, what is $a^3 + b^3 + c^3$?", "3abc."),
        ask("Cube roots of 1", r`What is $1 + \omega + \omega^2$?`, "0.", undefined, after(turns(120, 3, ["ω", "ω²", "1"]))),
      ],
      basic: [
        ask("The wheel", r`Find $${det("1 2 3 / 2 3 1 / 3 1 2")}$.`, "18 − 36 = −18.", undefined, after(diagonals([[1, 2, 3], [2, 3, 1], [3, 1, 2]]))),
        idea("a, b, c go round", r`${det("a b c / b c a / c a b")} = -(a^3 + b^3 + c^3 - 3abc)`, [r`$= -(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$.`, "0 when a + b + c = 0 or a = b = c.", "Different positive numbers: always negative."], written("the letters move one place in each row", { m: [["a", "b", "c"], ["b", "c", "a"], ["c", "a", "b"]], bars: true, mark: (row, col) => (row + col) % 3 })),
        q("e39d86cd-d7b1-40c4-a04f-d0350a6a65ea", { faster: "Try 1, 2, 3: it is −18.", trap: "It is 0 only when all three are equal, and here they are not." }),
        q("9f108e52-3784-404f-8aac-cf4d201a1862", { trap: "2 and 3 are not new: each makes one factor, or the product of both, equal to 0." }),
        q("90f4bc8f-0c62-44a8-b275-fa0c88349c7e", { faster: "Sides go as sines, so a³ + b³ + c³ = 3abc. That is the wheel, and it is 0." }),
        q("56d185c4-a78d-4dc3-8d42-60d847440923", { faster: r`$a^2+b^2+c^2 = 16$, so it is $-(4)(16 - 0)$.` }),
      ],
      build: [
        ask("Make it zero", r`$${det("1 1 1 / a b c / a^2 b^2 c^2")}$: when is it 0?`, "When two of a, b, c are equal: two columns become the same.", undefined, after(written("with a = b two columns are the same", { m: [["1", "1", "1"], ["a", "a", "c"], ["a²", "a²", "c²"]], bars: true, mark: colMarks(0, 1) }))),
        idea("The powers pattern", r`${det("1 1 1 / a b c / a^2 b^2 c^2")} = (a-b)(b-c)(c-a)`, ["Two equal letters: 0. So each difference is a factor.", "Rows a, a², a³: take out abc first.", "The order of the letters fixes the sign."]),
        q("dac224d8-2419-455c-87c8-af6bd5339b93", after(written("a, b and c come out of the columns", { m: [["a", "b", "c"], ["a²", "b²", "c²"], ["a³", "b³", "c³"]], bars: true, mark: colMarks(0, 1, 2) })), { trap: "Take abc out first. 6 × 2, not just 2." }),
        q("52407c0a-fc7a-44fa-bc74-3630b360364c", after(written("with x = 3 columns 1 and 3 are the same", { m: [["3", "y", "3"], ["9", "5y³", "9"], ["27", "10y⁵", "27"]], bars: true, mark: colMarks(0, 2) })), { faster: "Put x = 3: columns 1 and 3 become equal. So x − 3 is a factor." }),
        q("0d866fc3-662f-41ff-a8b4-f6a9089544e8", after(written("the columns after adding", { m: [["1", "α", "α²"], ["1", "β", "β²"], ["1", "γ", "γ²"]], bars: true, mark: rowMarks(0, 1, 2) })), { trap: "The first two options differ only by a sign. The last factor is γ − α.", faster: r`Put $\alpha, \beta, \gamma = 0, 1, 2$: the determinant is 2. Only the second option gives 2.` }),
      ],
      exam: [
        idea("Every row has the same sum", r`${det("x+a b c / a x+b c / a b x+c")} = x^2(x+a+b+c)`, ["Add all columns into the first one.", "The sum comes out in front.", "If the sum is 0, the determinant is 0."], written("each row adds to x + a + b + c", { m: [["x+a", "b", "c"], ["a", "x+b", "c"], ["a", "b", "x+c"]], bars: true, mark: rowMarks(0, 1, 2), step: 1, stepBy: "row" })),
        q("ae65c967-ca79-4ce4-b69a-51db43bf7132", { faster: "Each row adds to 0, so it is 0. No need to open it." }),
        q("b030202b-f60b-46d8-b0a4-d6dd23e10ceb", { faster: r`Each row adds to $x + 1 + \omega + \omega^2 = x$. So x is a factor.` }),
        challenge("c7168f6e-853b-4319-81bc-72d8ddc0a196", { trap: "In NDA practice, 38 in 100 chose 0. The rows do not cancel here.", faster: r`This shape opens to $4p^2q^2r^2$, and $pqr = 1$.` }),
      ],
      close: [
        wrong("Forgetting the minus", r`Wheel $= a^3 + b^3 + c^3 - 3abc$`, r`Wheel $= -(a^3 + b^3 + c^3 - 3abc)$. Test 1, 2, 3: −18.`, diagonals([[1, 2, 3], [2, 3, 1], [3, 1, 2]])),
        recap("Wheel: minus (a³ + b³ + c³ − 3abc).", "Powers: product of the differences.", "Same row sum: take it out.", "A value that makes two rows equal gives a factor."),
        ...homework("2328de1b-485b-45b3-9e66-84dc46403bbc", "1d443095-7a8e-4650-9a4c-5df399205fe0", "300e04eb-4678-4f21-8e98-b3a37176c957", "9fe11390-d5a8-4b07-9e78-f088497a3fff", "0e739a8f-d821-4a34-8e28-6a011eeb1584"),
      ],
    },
    {
      title: "Adjoint and inverse",
      goal: "Find an inverse, and work with |adj A| and adj(adj A).",
      recall: [
        ask("Undo it", "What do you multiply 5 by to get 1?", r`$\frac15$. A matrix has such a partner too.`),
        ask("Its determinant", r`$A = ${m("1 2 / 3 4")}$. What is $|A|$?`, "4 − 6 = −2.", undefined, after(squash([[1, 2], [3, 4]]))),
      ],
      basic: [
        ask("Check the partner", r`Is $${m("1 -1 / -1 2")}$ the inverse of $${m("2 1 / 1 1")}$?`, "Yes. The product is I.", undefined, after(product([[2, 1], [1, 1]], [[1, -1], [-1, 2]]))),
        idea("Inverse of a 2 by 2", r`${m("a b / c d")}^{-1} = \frac1{ad-bc}${m("d -b / -c a")}`, ["Swap the diagonal, change the sign of the other two.", r`Divide by $|A|$. If $|A| = 0$, there is no inverse.`, r`$(AB)^{-1} = B^{-1}A^{-1}$: the order turns round.`], written("swap a and d, change the signs of b and c", { m: [["a", "b"], ["c", "d"]], mark: (row, col) => (row === col ? 0 : 1) }, "→", { m: [["d", "−b"], ["−c", "a"]], mark: (row, col) => (row === col ? 0 : 1), step: 1 })),
        q("6238e554-e98a-4a3e-b735-1496a72da7b7", after(product([[1, 2], [3, 4]], [[-2, 1], [1.5, -0.5]])), { faster: r`The given determinant is $-\frac12$, so $|A| = -2$. Only $1, 2, 3, 4$ gives $-2$ with no minus.` }),
        q("6a61de96-6507-46d6-8025-8c4817b19368", after(product([[2, 3], [5, -2]], [[2, 3], [5, -2]])), { trap: r`In NDA practice, 33 in 100 chose $-\frac1{19}$. The minus of $|A| = -19$ cancels: $A^2 = +19I$.` }),
        q("12445ecd-4d68-4347-88e9-0fbc530795c8", after(turns(-40, 1, ["back"])), { faster: "It is a turn. The inverse turns back, so just flip it: the transpose." }),
        q("8396be10-6d62-4528-b488-9971192202e0", { trap: "II looks right, but (BA)(AB)⁻¹ is I only when AB = BA." }),
      ],
      build: [
        ask("A times its adjoint", r`$${m("1 2 / 3 4")}${m("4 -2 / -3 1")}$: what is it?`, r`$-2I$, and $-2$ is $|A|$.`, undefined, after(product([[1, 2], [3, 4]], [[4, -2], [-3, 1]]))),
        idea("The one rule to learn", r`A(\text{adj}\,A) = |A|\,I`, [r`Take determinants: $|\text{adj}\,A| = |A|^{n-1}$.`, r`Divide by $|A|$: $A^{-1} = \frac{\text{adj}\,A}{|A|}$.`, "Order 3: |adj A| is |A| squared."], product([[3, 1], [1, 2]], [[2, -1], [-1, 3]])),
        q("5fccb9ff-3128-4446-a1e9-8042df80587d", { trap: "In NDA practice, 32 in 100 chose 8. The number on the diagonal IS |A|. No root." }),
        q("1f144181-e08f-47aa-9329-27b52b43e2ec", { faster: r`Only $|A|$ is needed: $2\sin^2\theta + 2\cos^2\theta = 2$.` }),
        q("a3e7165a-dc3a-4eb5-85eb-f38a626c9add", { trap: "64 is 4³. The power is n − 1 = 2." }),
        q("4e1a928e-c2ae-4d9b-971c-9d12459428a4", after(diagonals([[2, -1, 0], [-1, 3, 0], [1, 0, 1]])), { faster: r`$|A| = 5$. Each adj squares it: 25, then 625.` }),
      ],
      exam: [
        idea("A number inside adj", r`\text{adj}(kA) = k^{n-1}\,\text{adj}\,A`, [r`$\text{adj}(AB) = (\text{adj}\,B)(\text{adj}\,A)$.`, r`$\text{adj}(\text{adj}\,A) = |A|^{n-2}A$.`, "Work from the inside out, one step at a time."]),
        q("07f23f35-1362-4e09-8f37-119677bf123e", { faster: r`$|3A| = 108$, so $|\text{adj}(3A)| = 108^2$. Then $\times\, 2^3$: $2^7 \cdot 3^6$.` }),
        q("2c7f07b1-4d1d-4af8-a9c0-40268845f60a", { trap: "1 has the wrong order. 2 needs AB = BA. Only 3 always holds." }),
        q("d73c5c15-3d30-4a6e-baac-66f678b919e6", { faster: r`$|A|^{3-2}A = 2A$.` }),
        challenge("b4d28c47-c1e4-44f5-9596-e1b90b104faa", { trap: r`The 2 comes out as $2^3$, and the 3 as $(3^3)^2 = 729$.` }),
      ],
      close: [
        wrong("The wrong power", r`Order 3: $|\text{adj}\,A| = |A|^3$`, r`$|\text{adj}\,A| = |A|^{n-1} = |A|^2$. Here $8^2 = 64$.`, written("2I and its adjoint 4I", { m: [[2, 0, 0], [0, 2, 0], [0, 0, 2]], bars: true, mark: overSame }, "→", { m: [[4, 0, 0], [0, 4, 0], [0, 0, 4]], bars: true, mark: overSame, step: 1 })),
        recap("A (adj A) = |A| I.", "|adj A| = |A|ⁿ⁻¹.", "Inverse and adjoint of a product: order turns round.", "A turn: the inverse is the transpose."),
        ...homework("bdd164e4-9b0d-43c9-90ae-41764bccff26", "34caecb7-c544-4a0b-a9f5-d52723aae91b", "82e2f1b7-11a2-4958-a70a-17a0af466e7e", "5c12d97b-3297-469b-a255-1d5e9ddc8fa5", "753a4f97-8e5c-4673-87ae-e4c76a349050", "1adf2a40-730c-4d87-b7c6-76388b47e9e5"),
      ],
    },
    {
      title: "Systems of equations",
      goal: "Tell one solution, none or endless many, and find the k that changes it.",
      recall: [
        ask("Where they meet", "Solve $x + y = 3$ and $x - y = 1$.", "x = 2, y = 1.", undefined, after(meetingLines([1, 1, 3], [1, -1, 1], { from: -1, to: 4 }))),
        ask("Flat or not", r`What is $${det("1 2 / 2 4")}$?`, "4 − 4 = 0.", undefined, after(squash([[1, 2], [2, 4]]))),
      ],
      basic: [
        ask("Will they meet?", "Do $x + y = 1$ and $2x + 2y = 6$ have a common point?", "No. Same slope, different lines.", undefined, after(meetingLines([1, 1, 1], [1, 1, 3], { from: -2, to: 4 }))),
        idea("Two lines", r`\Delta \ne 0:\ \text{one solution}`, ["Δ = 0 and the lines are different: none.", "Δ = 0 and it is the same line: endless many.", "Consistent means at least one solution."], meetingLines([1, 1, 3], [1, -1, 1], { from: -1, to: 4 })),
        q("983e11f2-5de5-4b87-9369-f602b9deb442", after(meetingLines([2, -3, 5], [2, -3, 10], { from: -4, to: 7 })), { faster: "Divide the second by 5: 2x − 3y = 10. The first says 5. Never." }),
        q("246f7eea-d783-49f0-ba33-d831ca13f712", { trap: "k = 6 makes the slopes equal. Check the constants: 6x + 2y is 5 in one and 2 in the other. No solution." }),
        q("04473168-1f59-494a-b8f8-5d42cc633f16", after(planes("all parallel")), { trap: "The first two are the same plane. The third is parallel to it: 10 is not 12." }),
      ],
      build: [
        ask("Three planes", "Three planes share one whole line. How many solutions?", "Endless many: every point of the line.", undefined, planes("share a line")),
        idea("Three equations", r`\Delta \ne 0:\ \text{exactly one solution}`, ["Find Δ of the coefficients first.", "Δ = 0: none or endless many. Then look at the constants.", "Right sides all 0: always (0, 0, 0). More only if Δ = 0."], planes("triangle")),
        q("771d677e-1b0f-4f27-ac56-c30f03b13e41", after(diagonals([[1, 2, 3], [2, 1, 3], [5, 5, 9]])), { faster: "Δ = 54 − 51 = 3, not 0. Stop there: one solution." }),
        q("1da3625a-ca00-4fc9-9dfd-8530a9347b00", after(diagonals([[2, 1, -3], [3, -2, 2], [5, -3, -1]])), { faster: "Δ is 26, not 0. The right sides do not matter." }),
        q("2d507f45-0c66-4d7a-9df7-6ec511d9e1f6", { trap: "“Non-zero solution” with zeros on the right means Δ = 0, not Δ ≠ 0." }),
        q("caf4ce77-047f-48d2-9484-d301d6f48988", { faster: r`$A(aX_1 + bX_2) = aB + bB$. It has to be B, so $a + b = 1$.` }),
      ],
      exam: [
        idea("Find k, then check it", r`\Delta(k) = 0 \ \text{gives the values to test}`, ["Put each value back into the equations.", "0 = 0: endless many. 0 = 3: none.", "Three equations in x and y: the 3 by 3 determinant must be 0."]),
        q("87967701-a5bf-43ab-a13a-abf6a51b4f2e", { trap: "In NDA practice, 61 in 100 chose 1. With k = 1 all three are the same plane: endless many." }),
        q("9d3a9f19-b2ab-4489-8ce6-ee5880a1dca7", { faster: "x = 1, y = 0, z = 0 fits all three. The solution is unique, so the sum is 1." }),
        q("6b28b013-e38f-42a3-b184-9bf040dd0102", { trap: "The constants need the right signs: −1, 3 and 1, as printed on the left side." }),
        challenge("762e3e4f-de6e-4ee7-aeee-65fb95ac8cd6", { faster: r`Take $a = b = c$. Then $a = \frac12$ works, and the sum is $3 \times \frac23 = 2$.` }),
      ],
      close: [
        wrong("Stopping at Δ = 0", "Δ = 0, so there is no solution.", "Δ = 0 means none OR endless many. Put k back and look.", planes("share a line")),
        recap("Δ ≠ 0: one solution.", "Δ = 0: check the constants.", "Zeros on the right: other solutions only if Δ = 0.", "Test every k you find."),
        ...homework("4fd553bd-4c8d-4944-bd86-267d4fa94ee2", "3412e655-8367-4e90-8859-d3b40577d393", "4be1d250-8c9a-4fdc-831b-fb79c9c8bea2", "2bf432bb-cb8d-47b5-bc36-7964f5f37d3c"),
      ],
    },
  ],
);

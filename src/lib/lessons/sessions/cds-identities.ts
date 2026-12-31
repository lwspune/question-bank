import { areaGrid, differenceMove } from "../algebraFigures";
import { columns, cuboid, numberLine, numbers, squareCut } from "../figures";
import { equalParts, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** (x + 1/x) cut as a square, at x = 1.5 so every piece is to scale. */
const flip = () =>
  areaGrid(
    [[1.5, "x"], [2 / 3, "1/x"]],
    [[1.5, "x"], [2 / 3, "1/x"]],
    [["x²", "1"], ["1", "1/x²"]],
  );
/** (a + b + c)² as nine pieces. */
const nine = () =>
  areaGrid(
    [[4, "a"], [3, "b"], [2, "c"]],
    [[4, "a"], [3, "b"], [2, "c"]],
    [["a²", "ab", "ca"], ["ab", "b²", "bc"], ["ca", "bc", "c²"]],
  );

/** CDS Algebraic Identities and Simplification. From /notes/cds-maths/algebraic-identities and the past questions. */
export const CDS_IDENTITIES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Algebraic Identities and Simplification", slug: "cds-identities" },
  [
    {
      title: "Squares of two terms",
      goal: "Open and close a square, and use the difference of two squares.",
      recall: [
        ask("Two brackets", "Multiply $(x + 3)(x + 2)$.", r`$x^2 + 5x + 6$.`, undefined, after(areaGrid([[3, "x"], [3, "3"]], [[3, "x"], [2, "2"]], [["x²", "3x"], ["2x", "6"]]))),
        ask("Squares", "What are $13^2$ and $29^2$?", "169 and 841."),
      ],
      basic: [
        ask("No long multiplying", "Find $12 \\times 8$ using squares only.", r`$10^2 - 2^2 = 96$.`, undefined, after(differenceMove(10, 2, ["10", "2"]))),
        idea("Square of a sum", r`(a+b)^2 = a^2 + 2ab + b^2`, ["Two squares and two equal rectangles.", r`$(a-b)^2 = a^2 - 2ab + b^2$.`, r`Add them: $2(a^2 + b^2)$.`], squareCut(3, 2, "sum")),
        q("aa29b834-0b85-4da0-962a-61f49bf2b7c1", after(areaGrid([[5, "p"], [4, "q"]], [[5, "p"], [4, "q"]], [["p²", "pq"], ["pq", "q²"]])), { faster: r`$(p+q)^2 + (p-q)^2 = 2(p^2 + q^2)$, so the answer is 2.` }),
        idea("Difference of squares", r`a^2 - b^2 = (a-b)(a+b)`, ["Cut the small square, move one strip.", "It becomes a rectangle.", r`Also $(a+b)^2 - (a-b)^2 = 4ab$.`], differenceMove(5, 2, ["a", "b"])),
        q("8d49a92e-96ba-4d1d-b667-0bc8bfa1f1fd", { faster: r`$x^4 - 1 = (x+1)(x-1)(x^2+1)$. So $p = -1$.` }),
        q("4132c2e1-f3f0-40ab-b3a3-29c6a6c444fc", after(numbers(["x = 3", "y = 1", "9 + 9 = 18"])), { trap: r`The question asks $y : x$. The answer 3 : 1 is $x : y$.` }),
      ],
      build: [
        ask("Two squares make zero", "$(x-3)^2 + (y-2)^2 = 0$. Find $x$ and $y$.", "3 and 2. A square is never below zero.", undefined, after(numberLine(0, 6, [2, "y = 2"], [3, "x = 3"]))),
        idea("A sum of squares that is zero", r`p^2 + q^2 = 0 \Rightarrow p = q = 0`, ["Each square is zero or more.", r`$a^2+b^2+c^2-ab-bc-ca$ is half of $(a-b)^2+(b-c)^2+(c-a)^2$.`, "So it is zero only when a = b = c."]),
        q("6dc06b0e-e7a7-4718-b50a-bde1abecebd2", after(numbers(["2", "3", "6", "8", "9"], () => false)), { trap: r`$\frac xy + \frac yx = 2$ means $(x-y)^2 = 0$, but the question says $x \ne y$.` }),
        q("1fd1c7d4-5626-4570-b778-5b50ab51c270", { faster: r`$(a+b+c)^2 - 3(ab+bc+ca)$ is a sum of squares, so every part is zero.` }),
        q("149d3671-2254-40eb-8864-9873c821a7d1", after(numbers(["x − a = 5/4", "y − b = −3/4", "value = 1"])), { faster: r`Try $a = 0, b = 1$: $x = \frac54$, $y = \frac14$, value 1. Only $b^2$ is 1.` }),
      ],
      exam: [
        q("1712600e-3f7b-4a75-b103-05f9d8370c7a", { trap: "One factor is negative, so the answer has a minus sign.", faster: r`Try 5, 4, 3: $12 \cdot 6 \cdot 4 \cdot (-2) = -576 = -4b^2c^2$.` }),
        q("ec762c9d-4801-4ba4-ad7f-62f12d9e6712", after(differenceMove(6, 2, ["a", "b"])), { trap: "Do not open every bracket. Make each side a difference of two squares." }),
        q("bf928c39-3f91-432b-af08-fd792d6fff38", { trap: "Do not stop at Statement I. Statement II also forces a = b = c." }),
        challenge("d0e72a5f-a55c-429f-99d4-4dcfe0fd63ce", { faster: "Subtract to get x + y, add to get x² + y²." }),
      ],
      close: [
        wrong("Missing middle term", r`$(x+3)^2 = x^2 + 9$`, r`$(x+3)^2 = x^2 + 6x + 9$. The two rectangles count too.`, squareCut(3, 2, "sum")),
        recap("(a ± b)² has a middle term 2ab.", "a² − b² = (a − b)(a + b).", "Sum of squares = 0 means each is 0.", "Try small numbers in the options."),
        ...homework("1f80c37b-8084-48fe-a142-373963ddb3c1", "84882680-b1d0-494f-bcd8-fd28e1bc9bb8", "994dda8d-0793-46f3-8d33-89d2a2ac0ae0"),
      ],
    },
    {
      title: "Cubes of two terms",
      goal: "Find a sum or difference of cubes from a sum and a product.",
      recall: [
        ask("Cubes", "What are $5^3$ and $7^3$?", "125 and 343.", undefined, after(cuboid(5, 5, 5, ["5", "5", "5"], true))),
        ask("Square again", "Open $(a+b)^2$.", r`$a^2 + 2ab + b^2$.`, undefined, after(squareCut(3, 2, "sum"))),
      ],
      basic: [
        ask("Find the two numbers", "$a + b = 5$ and $ab = 6$. What are a and b? Then what is $a^3 + b^3$?", "2 and 3. So $8 + 27 = 35$.", undefined, after(areaGrid([[3, "3"]], [[2, "2"]], [["6"]]))),
        idea("Sum of cubes", r`a^3 + b^3 = (a+b)^3 - 3ab(a+b)`, [r`$a^3 - b^3 = (a-b)^3 + 3ab(a-b)$.`, "So a sum and a product are enough.", r`$a^2 + b^2 = (a+b)^2 - 2ab$.`], cuboid(5, 5, 5, ["a + b", "a + b", "a + b"])),
        q("17e6da14-953f-4b9c-94b9-65d5230b0947", after(columns(["a³", [[8, "8"]]], ["b³", [[27, "27"]]], ["sum", [[35, "35"]]])), { trap: "125 is (a + b)³. Take away 3ab(a + b) = 90.", faster: r`$a = 2, b = 3$: $8 + 27 = 35$.` }),
        ask("Factors", "What multiplies with $(a - b)$ to give $a^3 - b^3$?", r`$a^2 + ab + b^2$.`, undefined, after(areaGrid([[4, "a²"], [2, "ab"], [1, "b²"]], [[1, "a − b"]]))),
        idea("Cube factors", r`a^3 \pm b^3 = (a \pm b)(a^2 \mp ab + b^2)`, ["The signs go opposite inside.", "Top and bottom often cancel to a + b or a − b."], cuboid(3, 3, 3, ["a", "a", "a"])),
        q("e677432c-cc82-4def-a236-c54491ebcab8", after(cuboid(5, 5, 5, ["a", "a", "a"])), { faster: r`It is $\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b = 5.4 - 0.4$.` }),
      ],
      build: [
        ask("Spot the cube", "$x^3 + 6x^2 + 12x + 8$ is the cube of what?", r`$(x + 2)^3$.`, undefined, after(cuboid(3, 3, 3, ["x + 2", "x + 2", "x + 2"]))),
        idea("Spot a cube", r`(a-b)^3 = a^3 - 3a^2b + 3ab^2 - b^3`, ["Are the first and last terms cubes?", "Is the second term 3a²b?", "Then write it as one cube."], cuboid(3, 3, 3, ["a − b", "a − b", "a − b"])),
        q("befd780e-6ada-4f87-94b3-8ce0274b1953", after(cuboid(7, 7, 7, ["7", "7", "7"], true)), { trap: "7³ is 343, not 340. The answer is 343 − 340.", faster: r`$(2x - 3y)^3 - 340 = 343 - 340$.` }),
        q("839092a2-443c-44d9-8aa7-de52065939b6", after(numbers(["−8", "= t³", "t = −2"])), { faster: r`Try $a = 1$: $t^3 = -8$, so $a^2t + 4a^3 = -2 + 4 = 2$.` }),
        q("09ffcea7-9084-4a41-8e9f-d7115e065cfb", after(columns(["1/8", [[27, "27"]]], ["1/27", [[8, "8"]]], ["sum /216", [[35, "35"]]])), { faster: r`$a = 2, b = 3$ fit both facts: $\frac18 + \frac1{27} = \frac{35}{216}$.` }),
      ],
      exam: [
        worked("Root in a cube", "$a\\sqrt a + b\\sqrt b = 9$ and $\\sqrt{ab} = 2$. Find $\\sqrt a + \\sqrt b$.", [r`Put $p = \sqrt a$, $q = \sqrt b$. Then $p^3 + q^3 = 9$ and $pq = 2$.`, r`$(p+q)^3 = 9 + 6(p+q)$.`, "Try p + q = 3: 27 = 9 + 18."], "3", after(cuboid(3, 3, 3, ["p + q", "p + q", "p + q"]))),
        q("65dbd5c0-145b-45e8-b15a-cee86181cf43", after(areaGrid([[3, "p"], [2, "q"]], [[3, "p"], [2, "q"]], [["p²", "pq"], ["pq", "q²"]])), { trap: "32 and 31 are not a + b. Put p = √a and q = √b first." }),
        q("b22eb01d-2adf-4a6f-a889-214eedca86b2", after(numberLine(0, 6, [4.85, "x"])), { faster: "x is about 2 + 1.59 + 1.26 = 4.85. Put it in: the value is about 2." }),
        challenge("15d4ceda-5168-4a4b-b036-a919a7ce27d9", after(cuboid(3, 3, 3, ["p", "p", "p"])), { faster: r`Try $b = 0$: $p^3 = 2a$. Only $2a$ matches.` }),
      ],
      close: [
        wrong("Just adding the cubes", r`$(a+b)^3 = a^3 + b^3 + 3ab$`, r`$(a+b)^3 = a^3 + b^3 + 3ab(a+b)$. Do not lose (a + b).`, cuboid(5, 5, 5, ["a + b", "a + b", "a + b"])),
        recap("a³ + b³ = (a + b)³ − 3ab(a + b).", "Signs go opposite in the factors.", "Check the middle terms to spot a cube.", "Two small numbers can test an answer."),
        ...homework("474f3cd3-e923-4766-8aca-94232222cd4e", "ea730060-8c6d-4e52-aacb-c592bc82eb69"),
      ],
    },
    {
      title: "x and 1 over x",
      goal: "Climb from x + 1/x to higher powers, and find the least value.",
      recall: [
        ask("One and its flip", "$x = 3$. What is $x + \\frac1x$, and its square?", r`$\frac{10}{3}$ and $\frac{100}{9}$.`, undefined, after(numberLine(0, 4, [1 / 3, "1/3"], [3, "x = 3"]))),
        ask("Open the square", "What is $\\left(x + \\frac1x\\right)^2$?", r`$x^2 + 2 + \frac{1}{x^2}$.`, undefined, after(flip())),
      ],
      basic: [
        ask("Take away the two", "$x + \\frac1x = 3$. What is $x^2 + \\frac{1}{x^2}$?", "7, because 9 − 2.", undefined, after(flip())),
        idea("The ladder", r`\left(x \pm \tfrac1x\right)^2 = x^2 + \tfrac{1}{x^2} \pm 2`, ["x and 1/x multiply to 1.", "Going up: square, then take 2 away or add 2.", "Going down: add or take 2, then root."], flip()),
        q("d6c96e29-a1a5-4dec-a80d-d4ba91d45cb7", after(numberLine(0, 3, [0.5, "1/x"], [2, "x"])), { faster: r`$x = 2$ fits. Put it in: $\frac{10}{29}$.` }),
        q("c9fed200-ca99-46a2-81d5-15e2a17d35ea", after(flip()), { trap: r`$289/16$ is the square of the answer. Take the root: $17/4$.`, faster: r`$x = 2$ fits: $16 + \frac1{16} = \frac{257}{16}$. Then $4 + \frac14$.` }),
        q("08344ebf-8ca5-4a48-ae98-45cb80a51af7", after(flip()), { trap: r`$x^2 - \frac1{x^2}$ is a product, not a square. 4 is only $2^2$.` }),
      ],
      build: [
        ask("Now the cubes", "$x + \\frac1x = 2$. Guess $x$, then find $x^3 + \\frac{1}{x^3}$.", "x = 1, so the value is 2.", undefined, after(cuboid(2, 2, 2, ["x", "x", "x"]))),
        idea("Cubes and sixth powers", r`x^3 + \tfrac1{x^3} = u^3 - 3u`, [r`Here $u = x + \frac1x$.`, r`With $v = x - \frac1x$: $x^3 - \frac1{x^3} = v^3 + 3v$.`, "A sixth power is a cube of x²."], cuboid(3, 3, 3, ["x", "x", "x"])),
        q("0b646e19-90c8-43aa-84d3-88ae8e538213", after(cuboid(2, 2, 2, ["x", "x", "x"])), { faster: r`$x = 2$ fits the line above: $8 + \frac18 = \frac{65}{8}$.` }),
        q("e5727106-0f34-4345-92c3-5bf5c1ac9ee7", after(columns(["5³", [[125, "125"]]], ["3 × 5", [[15, "15"]]])), { trap: r`125 is $5^3$. Add $3 \times 5$ for the difference of cubes.` }),
        q("ea0205d7-cb3b-4455-a979-50882ce77d82", after(numbers(["47", "7", "3", "18"])), { trap: "Go down step by step: 47 gives 7, then 7 gives 3. Add 2, then take the root." }),
        q("3176799f-5b85-4758-bec1-a73bf44ecc28", after(numberLine(0, 3, [0.5, "1/x"], [2, "x"])), { faster: r`$x = 2$: $16 - \frac1{16} = \frac{255}{16}$.` }),
        q("5baee729-cccc-40ed-ae09-4e5ebec51d1d", after(numbers(["p = 3/2", "q = 15/4"])), { faster: r`$x = 2$: $p = \frac32$, $q = \frac{15}{4}$. Then $p^4 + 4p^2 = q^2$.` }),
      ],
      exam: [
        idea("Never below 2", r`t + \tfrac1t \ge 2 \quad (t > 0)`, ["The least value 2 comes at t = 1.", "It is true only for positive t.", r`For positive x, y: $x + y \ge 2\sqrt{xy}$.`], columns(["t = 1/2", [[2.5, "2.5"]]], ["t = 1", [[2, "2"]]], ["t = 2", [[2.5, "2.5"]]])),
        q("37857066-4399-4647-8d8a-980751ea4bbd", after(columns(["x = 1/2", [[3, "3"]]], ["x = 1", [[2.5, "2.5"]]], ["x = 2", [[3, "3"]]])), { trap: r`The expression is $x + \frac1x + \frac12$. Do not drop the $\frac12$.` }),
        q("d2d8d5e7-6aa4-4ac0-b251-047d0f7b1a3c", after(areaGrid([[5, "5"]], [[5, "5"]], [["25"]])), { faster: r`Both brackets are least at 1: $5 \times 5 = 25$.` }),
        challenge("fb5aafe0-7175-4ec8-98cd-501cdd3a1cfd", { faster: r`$t + \frac1t$ is least at $t = 1$. So put $a = b = 1$: $3 \times 3 = 9$.` }),
      ],
      close: [
        wrong("The wrong sign", r`$x^3 - \frac1{x^3} = v^3 - 3v$`, r`$x^3 - \frac1{x^3} = v^3 + 3v$. The difference takes plus.`, cuboid(3, 3, 3, ["v", "v", "v"])),
        recap("Square, then take away 2 or add 2.", "u = x + 1/x gives x³ + 1/x³ = u³ − 3u.", "v = x − 1/x gives x³ − 1/x³ = v³ + 3v.", "t + 1/t is at least 2 for t > 0."),
        ...homework("b461a253-36c5-4c44-b700-1c9f9ca8f120", "94cf9c27-d594-415c-8a24-1f9ac59be95f", "e3d3374e-70c9-4581-8a63-308a397cc85b"),
      ],
    },
    {
      title: "Three terms and the cube rule",
      goal: "Use the square of three terms, and the rule when three numbers add to zero.",
      recall: [
        ask("Three brackets", "What is $(a - b) + (b - c) + (c - a)$?", "0. Each letter comes once with plus and once with minus.", undefined, after(numberLine(-3, 3, [-3, "c − a"], [1, "a − b"], [2, "b − c"]))),
        ask("Square of a sum", "What is $(1 + 2 + 3)^2$?", "36.", undefined, after(numberLine(0, 6, [1, "1"], [3, "+2"], [6, "+3"]))),
      ],
      basic: [
        ask("Nine pieces", "Open $(a + b + c)^2$.", r`$a^2 + b^2 + c^2 + 2(ab + bc + ca)$.`, undefined, after(nine())),
        idea("Three terms", r`(a+b+c)^2 = \sum a^2 + 2\sum ab`, ["Sum of pairs = (square of sum − sum of squares) ÷ 2.", "A root gives two signs: ±.", "(x − a)(x − b)(x − c) has signs +, −, +, −."], nine()),
        q("dbb8cd7f-551d-4173-86ee-9059c8f3c443", after(nine()), { trap: "A square root gives two signs, so both + and − work." }),
        q("58953245-8c93-4bc6-9d44-498b502733c8", after(numberLine(-5, 5, [-5, "−5"], [0, "0"], [5, "5"])), { faster: "The numbers add to 0. So the answer is −(sum of squares) ÷ 2 = −55.", trap: "55 has the wrong sign: (0 − 110) ÷ 2 is negative." }),
        q("b358e1af-bdc5-44f6-af54-895fea54b449", { trap: "In (1 − a)(1 − b)(1 − c) the signs go plus, minus, plus, minus." }),
      ],
      build: [
        ask("Three that add to zero", "$1 + 2 - 3 = 0$. Find $1^3 + 2^3 + (-3)^3$ and $3 \\cdot 1 \\cdot 2 \\cdot (-3)$.", "Both are −18.", undefined, after(numberLine(-3, 3, [-3, "−3"], [1, "1"], [2, "2"]))),
        idea("The cube rule", r`a+b+c=0 \Rightarrow a^3+b^3+c^3 = 3abc`, ["Check the three really add to zero.", "(x − y), (y − z), (z − x) always do.", "Then a bracket like b + c is just −a."], numberLine(-3, 3, [-3, "a"], [1, "b"], [2, "c"])),
        q("728aa4ab-8a9a-4464-aab3-e45e20ba4ec7", { faster: r`$x=2, y=1, z=0$: top $-2$, bottom $-6$. So $\frac13$.` }),
        q("8728a477-7b22-451b-84e3-8e75ebdaa5a4", { faster: r`$x = y = 1, z = -2$: the value is $-6 = 3xyz$.` }),
        q("afcc437a-0e48-4fd9-9ae0-09633757eede", { trap: "Each bracket is −2x, −2y or −2z, so a minus sign comes out." }),
        q("428b18f6-124a-4fbd-a63d-2e38ab1f9113", { trap: "The fractions add to 3. Do not forget the −3 at the end." }),
      ],
      exam: [
        idea("The full identity", r`a^3+b^3+c^3-3abc = (a+b+c)(\sum a^2 - \sum ab)`, ["It is 0 when a + b + c = 0 or a = b = c.", "Second bracket = (a + b + c)² − 3(ab + bc + ca)."]),
        q("96ae7d0e-d07d-4fbe-a87a-6b9947cb61a4", after(columns(["(sum)²", [[100, "100"]]], ["3 × pairs", [[54, "54"]]], ["left", [[46, "46"]]])), { trap: "Second bracket is 100 − 3 × 18 = 46, not 100 − 18." }),
        q("885fcec7-3ccd-4df2-895c-4d7a14090172", after(numbers(["α = −5", "β = 1", "γ = 7"])), { faster: "Put a, b, c = 1, 2, 3: top 18, bottom 18. Only the answer 1 fits." }),
        q("e6d6c74c-ae57-4a51-9d16-f71f23962dff", { faster: r`Try $x=1, y=2, z=0$: the value is 65. Only the first option gives 65.` }),
        challenge("e4e0e04a-3b4f-463a-9e2f-1716976a7126", { faster: r`Try $a = b = 1, c = 0$: the value is 16, which is $8(a^3+b^3+c^3)$.` }),
      ],
      close: [
        wrong("Not adding to zero", r`$(x-y)^3 + (y-z)^3 + (x-z)^3 = 3(x-y)(y-z)(x-z)$`, "The third bracket must be (z − x). Read its order.", numberLine(0, 6, [2, "x − y"], [3, "y − z"], [5, "x − z"])),
        recap("Square of three: squares plus twice the pairs.", "Sum zero gives cubes = 3abc.", "All equal also makes it zero.", "Test with easy numbers that fit."),
        ...homework("6ce768c3-bb2b-468d-bc69-687daafc296f", "c2ca44d3-923d-4c64-b848-c0d1ab3532cf", "af8cf608-7cd3-4efb-9f3d-bfb2b338326c", "b7e1dfe2-dd1a-41e4-8fa6-5e81747f72a1", "9ce13469-4dda-483e-9a9e-08c898e36b60"),
      ],
    },
    {
      title: "Fractions and factors",
      goal: "Factorise first, cancel whole factors, and add fractions.",
      recall: [
        ask("Factorise", "Factorise $x^2 - 9x + 14$.", "(x − 2)(x − 7).", undefined, after(numbers(["−2 × −7 = 14", "−2 − 7 = −9"]))),
        ask("Take away", "What is $\\frac12 - \\frac13$?", r`$\frac16$.`, undefined, after(equalParts(["1/2", 3, ""], ["1/3", 2, ""]))),
      ],
      basic: [
        ask("Cancel", "Simplify $\\frac{x^2 + 3x}{x + 3}$.", "x, because the top is x(x + 3).", undefined, after(areaGrid([[3, "x"], [3, "3"]], [[3, "x"]], [["x²", "3x"]]))),
        idea("Cancel factors only", r`\frac{(x-1)(x^2+x+1)}{x^2+x+1} = x - 1`, ["Factorise top and bottom first.", "Cancel a whole bracket, never one term.", "With x = 9999, simplify first."], areaGrid([[3, "x"], [2, "2"]], [[3, "x"]], [["x²", "2x"]])),
        q("d910d9d9-7e0e-4bc3-8f94-ea26ad3c00cc", after(columns(["x", [[9999, "9999"]]], ["x ÷ 3", [[3333, "3333"]]])), { faster: "After cancelling it is x ÷ 3." }),
        q("e6ddd1c0-f725-46cc-8fdc-783859c0d7b1", after(numberLine(0, 8, [1, "1"], [2, "2"], [7, "7"])), { faster: r`Put $x = 2$: the top is 0. Only $x - 2$ does that.` }),
        q("9c95dae3-1d7f-4d58-aec8-88f1e18f17a4", after(numbers(["x = 0", "top = 0", "bottom = 144"])), { faster: r`Put $x = 0$: the value is 0. Only $x^2$ does that.`, trap: r`The bottom is $(x^2 - 12)^2$, not $x^4 - 144$.` }),
      ],
      build: [
        ask("What to add", "What do you add to $\\frac14$ to get $\\frac34$?", r`$\frac12$. Target minus given.`, undefined, after(equalParts(["1/4", 1, ""], ["3/4", 3, ""]))),
        idea("Adding fractions", r`\frac{1}{x-1} - \frac{1}{x+1} = \frac{2}{x^2-1}`, ["Factorise the bottoms first.", "b − a is −(a − b).", "Add A + B and A − B to find A or B."], equalParts(["1/4", 1, ""], ["1/2", 2, ""], ["3/4", 3, ""])),
        q("f77043d7-1319-46ba-83a8-6bb44b5c7fc3", after(numberLine(0, 5, [2, "2"], [3, "3"], [4, "4"])), { trap: "Add = target minus given. The other order flips the sign.", faster: r`At $x = 1$ the gap is $\frac16$. Only the first option is $\frac16$.` }),
        q("79723b49-cd85-4ed4-8987-f1ebf3a27483", after(columns(["given + ?", [[2, "2/3"]]], ["given", [[0.05, "0"]]])), { faster: r`At $x = 1$ the gap is $\frac23$. Only $\frac{x+1}{x+2}$ gives $\frac23$.` }),
        q("acfd8b99-a3ba-43af-8f98-53ec476b0cc0", after(numberLine(-2, 2, [-1, "−1"], [0, "x = 0"], [1, "1"])), { faster: "Put x = 0: the sum is 0." }),
        q("1eba7fbb-7384-450d-9377-b28a98141769", after(numbers(["y = 0", "z = 0", "sum = 2"])), { faster: r`Put $y = z = 0$: the value is 2. Only $\frac{2x}{x+y-z}$ gives 2.` }),
      ],
      exam: [
        idea("Round fractions", r`\sum \frac{a^2}{(a-b)(a-c)} = 1`, ["With a on top the sum is 0.", "With 1 on top the sum is 0.", "First write every bottom in the same order."], numbers(["1/(…) = 0", "a/(…) = 0", "a²/(…) = 1"], undefined, 3)),
        q("5f222a03-828d-479f-895f-3ed0d574265a", after(numbers(["1/2", "−1/2", "1/6"])), { faster: r`$x=1, y=2, z=3$: $\frac12 - \frac12 + \frac16$, which is $\frac1{xyz}$.` }),
        q("59fc2c91-5a1d-4595-bda0-ff88c87c0455", after(numbers(["−1/3", "4/3", "0"])), { faster: r`Put $z = 0$, $x=1$, $y=2$: $-\frac13 + \frac43 = 1$.` }),
        q("b04410c2-c905-42be-b8ba-55d2515e9948", after(numbers(["2/3", "2/3", "−1/3"])), { faster: r`$a = b = 2, c = -1$ fits: $\frac23 + \frac23 - \frac13 = 1$.` }),
        challenge("10b88909-4174-4458-b26f-fbf2504664bc", after(numbers(["a = 2", "c = 1", "value 2"])), { faster: r`$a = 2, c = 1$: the value is 2, which is $\frac{6}{a+c}$.` }),
      ],
      close: [
        wrong("Cancel a single term", r`$\frac{x^2 + 3x}{x + 3} = x^2 + x$`, "Factorise: x(x + 3) over (x + 3) is x.", areaGrid([[3, "x"], [3, "3"]], [[3, "x"]], [["x²", "3x"]])),
        recap("Factorise before anything.", "Cancel whole brackets only.", "What to add = target minus given.", "A small number can test the options."),
        ...homework("63573a1c-7a1e-4d3a-bd81-c9fe5f2b6567", "ed89bd00-7e55-46b3-ba2b-235ccb339f8e", "6f2493c5-992b-477a-b673-73ce8ad16a81", "57d26538-b637-4cf0-ad73-11b91ba5fb7f", "e9e69d05-7cff-426f-bd47-ea86c5ccf49f"),
      ],
    },
  ],
);

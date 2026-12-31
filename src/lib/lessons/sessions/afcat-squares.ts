import { areas, columns, cuboid, nest, numberLine, numbers, rootCut, squareCut, squares, tree } from "../figures";
import { bars, equalParts, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;
const side = (n: number, says = `${n}`) => areas([[`${n * n}`, n, n, says, says]], "true shape");
const cube = (n: number) => cuboid(n, n, n, undefined, true);
/** Powers of one number side by side with their values. */
/** One number raised to each power along the top. */
const toThe = (base: string, tops: string[], values: string[], mark: number) =>
  squares({ across: tops, down: [`${base} to the`], inside: (a) => values[a], shade: (a) => a === mark });
/** Two brackets multiplied out, piece by piece; the shaded pieces cancel or join. */
const product = (across: [string, string], down: [string, string], cells: [[string, string], [string, string]]) =>
  squares({ across, down, inside: (a, d) => cells[d][a], shade: (a, d) => a !== d });
const ends = numbers(["1", "4", "9", "16", "25", "36", "49", "64", "81", "100"]);

/** AFCAT Squares, Cubes and Roots. From /notes/afcat-maths/squares-cubes-roots, shortened. */
export const AFCAT_SQUARES = chapter(
  { exam: "AFCAT", subject: "Numerical Ability", chapter: "Squares, Cubes and Roots", slug: "afcat-squares" },
  [
    {
      title: "Perfect squares",
      goal: "Spot a perfect square, and find what a number needs to become one.",
      recall: [
        ask("Quick squares", r`Say $12^2$, $13^2$ and $14^2$.`, "144, 169, 196."),
        ask("Sign", r`What is $(-6)^2$?`, "36. A square is never negative."),
      ],
      basic: [
        ask("Make a square", "Can 12 coins make a full square? Can 16?", "12 cannot. 16 can: 4 rows of 4.", undefined, after(side(4))),
        idea("Look at the last digit", r`\text{squares end in } 0, 1, 4, 5, 6, 9`, ["Never in 2, 3, 7 or 8.", "Only the last digit of the number decides it.", "Ends in 5: the square ends in 25."], ends),
        q("712925aa-f633-415f-9110-e20834c64523", after(side(15))),
        q("b402cb22-8374-4751-abca-a861e6ddfc46", after(ends)),
        q("00e9d530-c5fe-4e0a-8276-f0af54f99f3e"),
        q("84840e5c-1995-46c1-aaaa-e8001d79ead1", after(side(13))),
        q("06d451c9-ac16-474e-b5da-56925830abcf"),
      ],
      build: [
        ask("Without long multiplication", r`Find $45^2$ from $40^2$.`, r`$1600 + 200 + 200 + 25 = 2025$.`, undefined, after(squareCut(40, 5, "sum"))),
        idea("Cut the square", r`(a + b)^2 = a^2 + 2ab + b^2`, [r`$(a - b)^2 = a^2 - 2ab + b^2$.`, r`$a^2 - b^2 = (a + b)(a - b)$.`, "Do not forget the two strips, 2ab."], squareCut(7, 3, "sum")),
        q("434b46ed-982f-4969-b17f-4d4e976bac9b"),
        q("297d911b-d5e9-4f2b-b536-659984d01ed7", after(squareCut(5, 3, "difference"))),
        q("64671973-f525-4a1e-bb94-248f70114468", after(side(37))),
        worked("Close to a round number", r`Find $98^2$.`, [r`$98 = 100 - 2$.`, r`$10000 - 400 + 4$.`], "9604"),
      ],
      exam: [
        ask("Pair them", r`$36 = 2 \times 2 \times 3 \times 3$. Is every prime in a pair? What about 72?`, "36: yes. 72 has one 2 alone.", undefined, after(tree(72))),
        idea("Every prime needs a partner", r`n \text{ is a square} \iff \text{every power is even}`, ["Write the primes.", "Multiply by the primes that are alone.", "Or divide by them."], tree(72)),
        q("a6550bad-3866-4f81-a996-93e14cbba827", after(tree(144))),
        q("00cf1365-027f-4a30-83b4-220f13cb14d1", after(tree(180))),
        q("beda52d2-fb6d-41a8-a752-b44553c6cb1e", after(tree(75))),
        q("f281ad04-b1d4-4342-afb2-3a12b301c52c", after(tree(450))),
        q("f81fcfb0-9427-41dd-b3cc-c9241552dbd9", after(tree(98))),
        challenge("0c3f4485-3a49-43f7-a82a-dc2bdf06d5ac", after(tree(180))),
      ],
      close: [
        wrong("Two strips", r`$(20 + 3)^2 = 400 + 9$`, r`$400 + 2 \times 60 + 9 = 529$`, squareCut(20, 3, "sum")),
        recap("Never ends in 2, 3, 7, 8.", "(a + b)² has two strips.", "Primes in pairs: a square.", "Alone? Multiply or divide by it."),
        ...homework("3062c532-c256-48de-82bc-2451b56169f6", "2515b944-6aa3-4fef-a353-9e28e3bef22a", "b6e3e55f-d9e1-48f3-9b73-1135cff6a8c9"),
      ],
    },
    {
      title: "Square roots",
      goal: "Find a root by two quick looks, place its point, and undo it in an equation.",
      recall: [
        ask("Back", r`$\sqrt{225}$?`, "15.", undefined, after(side(15))),
        ask("Between", r`Between which two whole numbers is $\sqrt{40}$?`, "6 and 7.", undefined, after(numberLine(34, 51, [36, "6²"], [40, "40"], [49, "7²"]))),
      ],
      basic: [
        ask("Two looks", r`$5329$ is a square. Is its root in the 60s, 70s or 80s? What can it end in?`, "70s, as 53 is between 49 and 64. It ends in 3 or 7."),
        idea("Tens first, then the last digit", r`5329: \quad 7^2 \le 53 < 8^2`, ["Drop the last two digits. That gives the tens.", "The last digit leaves two choices.", r`Test $75^2 = 5625$. 5329 is less, so take 73.`], numberLine(4800, 6500, [4900, "70²"], [5329, "5329"], [6400, "80²"])),
        q("24b64fd8-eb06-47e1-83b9-6842727abc12", after(side(19))),
        q("ead7673b-a5d0-447f-87b9-bea1bb1cc74d", after(side(134))),
        q("3d545bf1-78bc-4133-bc5a-f279eefc8fb5"),
        q("6d63af92-c411-4af6-8033-c526c5fec148"),
        q("781dfe7f-d846-437a-bc9e-1f95246257a9", after(nest("√225 = 15", "√(241 + 15) = 16", "√(273 + 16) = 17", "√(307 + 17) = 18", "√(343 + 18) = 19"))),
      ],
      build: [
        ask("Money", "Each of n friends gives n paise. ₹1.44 is collected. How many friends?", "144 paise, so 12.", undefined, after(side(12))),
        idea("Root of a decimal or a fraction", r`\sqrt{\frac{a}{b}} = \frac{\sqrt a}{\sqrt b} \qquad \sqrt{0.0144} = 0.12`, ["Root the top, root the bottom.", "Decimal: half as many places.", "Rupees: change to paise first."], areas([["whole", 5, 5, "5", "5"], ["16 of 25", 4, 4, "4", "4"]], "true shape")),
        q("31f2955a-f4ac-49f5-a523-f6bed7e747cc", after(areas([["whole", 4, 4, "4", "4"], ["9 of 16", 3, 3, "3", "3"]], "true shape"))),
        q("a7f0683a-f8f5-4e7d-b1e2-156fdfa61bc4"),
        q("e87e1d81-ecf7-4e98-abb2-8bcde556389e", after(side(57))),
        q("5c9c817d-c7a4-4776-a29f-e2d0b26d3dee"),
        q("2e66f159-c4ea-4d34-9ea5-a55effe7e8bc"),
      ],
      exam: [
        ask("Undo it", r`$\sqrt x = 6$. What is x?`, "36. Square both sides.", undefined, after(side(6))),
        idea("Free the root, then square", r`\sqrt{ax + b} = k \;\Rightarrow\; ax + b = k^2`, ["Get the root alone on one side.", "Square both sides.", "Put the answer back and check."]),
        q("cc323d76-79b2-4966-b7a3-19cf3cfd820d"),
        q("3043a217-0e61-46e5-a45e-df456725d218"),
        q("f85de1a8-b8ba-4e4d-98ef-54fa0390beee"),
        q("81671a7e-0902-48e8-8925-0535c5756c50"),
        q("17b3cd5a-7d96-421a-aa3b-bc2488798ae7", after(numberLine(1755, 1860, [1764, "42²"], [1780, "1780"], [1849, "43²"]))),
        challenge("41c407b6-0058-4f3a-8a21-437ddb5be1a5", after(numberLine(97, 125, [100, "10²"], [121, "11²"]))),
      ],
      close: [
        wrong("Not one by one", r`$\sqrt{9 + 16} = 3 + 4 = 7$`, r`$\sqrt{25} = 5$`, areas([["9", 3, 3, "3", "3"], ["16", 4, 4, "4", "4"], ["25", 5, 5, "5", "5"]], "true shape")),
        recap("Tens first, last digit next.", "Half the places.", "Root of a sum: add first.", "Square both sides, then check."),
        ...homework("0abdabe3-2e77-4198-947d-8b01e3aef9f7", "139279b3-472b-487f-9720-fb00c36f82e5", "a2db3701-eb58-42f9-b276-04c0cd5a42f2", "023a7714-e473-4e85-b7be-83cb6319ec1b", "6a5481a1-9db2-4541-91b0-3f22bd16f0fb"),
      ],
    },
    {
      title: "Cubes and cube roots",
      goal: "Find cube roots, also of negatives and decimals, and complete a cube.",
      recall: [
        ask("Three times", r`$2^3$, $3^3$, $4^3$?`, "8, 27, 64."),
        ask("Pairs", "72 needs what to become a square?", "One more 2.", undefined, after(tree(72))),
      ],
      basic: [
        ask("Small cubes", "How many small cubes make a big cube 3 on each side?", "27.", undefined, after(cube(3))),
        idea("Cube and cube root", r`3^3 = 27 \qquad \sqrt[3]{27} = 3`, ["Cube: side × side × side.", "Cube root: the side of the cube.", "Know the cubes of 1 to 12."], cube(3)),
        q("bdb0bcfd-09c8-4c75-91c7-bbc98a892ff9", after(cube(5))),
        q("228d8bbe-6372-4cec-8922-df06bb20b808", after(cube(7))),
        q("2c5d9e7f-81d0-40ae-a3a5-4c3634c422b4"),
        worked("A big one", r`$\sqrt[3]{17576}$`, ["Drop three digits: 17. 8 is the cube below it, so tens 2.", "It ends in 6, and only 6³ ends in 6."], "26"),
        q("d27489e8-b81a-4b7d-9e15-d44ae1ecd11e", after(cube(2))),
      ],
      build: [
        ask("Can it be negative?", r`Which number, three times, gives $-8$?`, r`$-2$.`),
        idea("Signs, decimals, fractions", r`\sqrt[3]{-27} = -3 \qquad \sqrt[3]{0.027} = 0.3`, ["Cube root keeps the sign.", "Decimal: a third as many places.", "Fraction: root the top, root the bottom."]),
        q("84fc48dc-ca72-4aea-895d-82facd01af3d"),
        q("56cf150e-0086-4e24-b6ff-3a6f0a05d02f"),
        q("64569065-c78f-47f1-b49b-faf72f390c9c"),
        q("a7569770-25b6-4177-b95d-3543736dafb0", after(cube(2))),
        q("1341302a-5ee4-4872-9e9f-ca91afe64c57"),
        q("27e70efc-7405-42fe-ba5b-a9c9aceb14a7"),
      ],
      exam: [
        ask("Groups of three", r`$24 = 2 \times 2 \times 2 \times 3$. What makes it a cube?`, "Two more 3s: × 9.", undefined, after(tree(24))),
        idea("Every prime in threes", r`n \text{ is a cube} \iff \text{every power is a multiple of 3}`, ["Multiply: fill up each group of three.", "Divide: throw out what is left over.", "Read which one is asked."], tree(24)),
        q("45c96189-2f5b-47b5-a424-0572325f2353", after(tree(54))),
        q("1a401f3e-9097-4161-bae1-66df7b86636f", after(tree(648))),
        q("b99ac0ac-856b-45cb-b3ac-544550bb022c", after(tree(216))),
        q("081bf832-417d-4b05-aea6-fb3b03014ee6"),
        q("4b68e3e2-dd5f-43f2-8407-e209fef1e2c3", after(nest("∛512 = 8", "∛8 = 2"))),
        challenge("26736a1d-e4b8-4e29-99c2-f8e081781f82"),
      ],
      close: [
        wrong("Threes, not pairs", r`$54 = 2 \times 3^3$: × 2 makes a cube`, r`One 2 needs two more: × 4`, tree(54)),
        recap("Cube root is the side.", "It keeps the sign.", "A third of the places.", "Primes in groups of three."),
        ...homework("05e973ee-0454-48f5-a4d6-8074bddd6b28", "4d8bf086-a46d-4d2b-b71a-62f90ff8540d", "311d507f-03fd-4675-a78b-2accb9399aaf", "bfc82c1b-0938-4541-a497-05e82396893e", "3cbdd3f3-f4f7-4cdc-ae77-8d7ff0465ab4", "5cbacb20-4e4a-42ba-9579-a655bc6ec688"),
      ],
    },
    {
      title: "Surds",
      goal: "Make a surd simple, add like surds, and clear a root from the bottom.",
      recall: [
        ask("Biggest square inside", "Which is the biggest square that divides 48?", "16.", undefined, after(tree(48))),
        ask("Difference", r`$(a + b)(a - b)$?`, r`$a^2 - b^2$.`, undefined, after(squareCut(7, 3, "difference"))),
      ],
      basic: [
        ask("Join them", r`$\sqrt4 \times \sqrt9$ and $\sqrt{36}$. Same?`, "Both are 6."),
        idea("Multiply under one root", r`\sqrt a \times \sqrt b = \sqrt{ab} \qquad \frac{\sqrt a}{\sqrt b} = \sqrt{\frac ab}`, ["Join first, then root.", "Cube roots work the same way.", "It does not work for + and −."]),
        q("9e557862-19b2-4910-a226-c1fd49dc24f4"),
        q("0ee66100-52a4-4d01-911d-8ba45b13a300", after(side(6))),
        q("60b14d1c-59c7-4d68-84b4-69505404b16f"),
        q("bc217b6f-1879-42af-9921-9e0ad2c3e711"),
      ],
      build: [
        ask("Take it out", r`Write $\sqrt{48}$ with a small number inside.`, r`$\sqrt{16 \times 3} = 4\sqrt3$.`, undefined, after(rootCut(4, 3))),
        idea("Take out the biggest square", r`\sqrt{12} = 2\sqrt3 \qquad \sqrt{27} = 3\sqrt3`, ["Split off the biggest square and take its root.", "Same number inside: like surds.", "Like surds add, as 2 + 3 apples do."], equalParts(["√12", 2, "√3"], ["√27", 3, "√3"])),
        q("6946c7f5-c1b2-43a5-84de-5f61853bc909", after(equalParts(["√48", 4, "√3"], ["√12", 2, "√3"]))),
        q("a1b8b9de-fc8d-4ab8-ae63-80330eb568a8", after(equalParts(["√12", 2, "√3"], ["√27", 3, "√3"], ["√3", 1, "√3"]))),
        q("8bc80147-6796-4d88-84b1-3c943b610fc4"),
        q("3672c740-5c8d-46b1-abce-80395e1e8075", after(equalParts(["√125", 5, "√5"], ["√80", 4, "√5"]))),
      ],
      exam: [
        ask("Make it whole", r`What is $(\sqrt7 + \sqrt5)(\sqrt7 - \sqrt5)$?`, r`$7 - 5 = 2$. No roots left.`, undefined, after(product(["√7", "√5"], ["√7", "−√5"], [["7", "√35"], ["−√35", "−5"]]))),
        idea("Clear the bottom", r`\frac{1}{\sqrt a - \sqrt b} = \frac{\sqrt a + \sqrt b}{a - b}`, ["Multiply top and bottom by the same thing with the sign changed.", r`$\sqrt{x \pm 2\sqrt y}$: find two numbers with sum x and product y.`], product(["√7", "√5"], ["√7", "−√5"], [["7", "√35"], ["−√35", "−5"]])),
        q("df6bd178-2f28-4a02-8cea-6a232dc21e00", after(product(["√7", "√5"], ["√7", "√5"], [["7", "√35"], ["√35", "5"]]))),
        q("59392c8b-a970-43bb-b476-fa96669b39ec", after(product(["√7", "−√2"], ["√7", "−√2"], [["7", "−√14"], ["−√14", "2"]]))),
        q("06b2b012-ba45-4024-a530-5062d441e09f"),
        worked("Neighbours", r`$\frac{1}{\sqrt3 - \sqrt2}$`, ["Multiply by √3 + √2.", "The bottom becomes 3 − 2 = 1."], r`$\sqrt3 + \sqrt2$`, product(["√3", "−√2"], ["√3", "√2"], [["3", "−√6"], ["√6", "−2"]])),
        q("c5defadf-d8a2-4c7a-bd34-beca166a31b3"),
        challenge("10ab2dec-6f25-4a23-ade5-1082e9a3976f", after(product(["√5", "1"], ["√5", "1"], [["5", "√5"], ["√5", "1"]]))),
      ],
      close: [
        wrong("Only like surds add", r`$\sqrt2 + \sqrt3 = \sqrt5$`, r`$1.41 + 1.73 = 3.14$, but $\sqrt5 = 2.24$`, numberLine(1, 3.5, [1.41, "√2"], [1.73, "√3"], [2.24, "√5"], [3.14, "√2 + √3"])),
        recap("× and ÷: under one root.", "Take out the biggest square.", "Add like surds only.", "Clear the bottom with the other sign."),
        ...homework("e9e3996b-9430-464a-94f1-9be2e0c2306c", "fadedef4-42df-4606-adaa-9801ad892565"),
      ],
    },
    {
      title: "Roots as powers",
      goal: "Write any root as a power, and solve powers that are equal.",
      recall: [
        ask("Add powers", r`$2^3 \times 2^2$?`, r`$2^5 = 32$.`, undefined, after(numbers(["2", "2", "2", "2", "2"], (_, i) => i < 3))),
        ask("Zero", r`$5^0$?`, "1."),
      ],
      basic: [
        ask("Half a power", r`$9^{?} \times 9^{?} = 9^1$. The same power twice. Which?`, r`$\frac12$. So $9^{\frac12} = \sqrt9 = 3$.`, undefined, after(side(3))),
        idea("Bottom is the root, top is the power", r`a^{\frac{m}{n}} = \left(\sqrt[n]{a}\right)^m`, ["Take the root first. The numbers stay small.", r`$27^{\frac23}$: cube root 3, then square: 9.`], toThe("27", ["0", "1/3", "2/3", "1"], ["1", "3", "9", "27"], 2)),
        q("c90ed3b4-95af-4810-aa07-40d431acd3b3"),
        q("377083e9-da61-4add-9ec1-90e6ba411fbf"),
        q("e88d9704-25d1-485a-bb54-88f965f6a7d8"),
        q("0e73bdce-c5f9-480b-b55d-613226101660", after(toThe("8", ["0", "1/3", "2/3", "1"], ["1", "2", "4", "8"], 2))),
        q("04f18003-40c5-4bf1-b75a-5624f8fb5512", after(toThe("2", ["1", "1 1/2", "2"], ["2", "2√2", "4"], 1))),
      ],
      build: [
        ask("Bounce", "A ball drops 8 m. Each bounce is half as high. How high is bounce 4?", "Half a metre: 8, 4, 2, 1, ½.", undefined, after(columns(["start", [[8, "8"]]], ["1", [[4, "4"]]], ["2", [[2, "2"]]], ["3", [[1, "1"]]], ["4", [[0.5, "½"]]]))),
        idea("Same laws for fractions", r`a^m a^n = a^{m+n} \quad \frac{a^m}{a^n} = a^{m-n} \quad (a^m)^n = a^{mn}`, ["Multiply: add the powers.", "Power of a power: multiply them.", "Minus power: turn it over."], bars(["power 1/2", [[2, "2 quarters"]]], ["1/2 + 1/4", [[2, "2 quarters"], [1, "+ 1"]]])),
        q("2d2ec48b-74a6-4aa9-b896-2e2ecd48f0d6"),
        q("da8d35e6-6476-469c-97da-665ca09f24d9", after(bars(["power 1/2", [[3, "3 sixths"]]], ["1/2 + 1/3", [[3, "3 sixths"], [2, "+ 2 sixths"]]]))),
        q("0d01ec7a-ad53-41a2-bc78-2f15d8438a61"),
        q("eb3f3f54-7102-4196-811e-4848b9995a99", after(columns(["start", [[64, "64"]]], ["1", [[32, "32"]]], ["2", [[16, "16"]]], ["3", [[8, "8"]]], ["4", [[4, "4"]]]))),
        q("08c24d90-d174-4a81-9266-6842e365dea6", after(bars(["the powers of 2, added", [[16, "1/2"], [8, "1/4"], [4, "1/8"], [2, ""], [1, ""], [1, "", "", "idle"]]]))),
      ],
      exam: [
        ask("Same base", r`$2^x = 32$. What is x?`, "5.", undefined, after(toThe("2", ["1", "2", "3", "4", "5"], ["2", "4", "8", "16", "32"], 4))),
        idea("Many powers, one number", r`a^x = k \;\Rightarrow\; a = k^{\frac1x}`, ["Write both sides in one base, then match the powers.", "All equal? Call them k.", "Compare roots: raise all to one common power."], toThe("2", ["1", "2", "3", "4", "5"], ["2", "4", "8", "16", "32"], 4)),
        q("465b8d96-eddb-404b-a708-a745920b5fcb"),
        q("ef1be294-71fe-4264-b48b-1e9a5dd40bdb"),
        q("9c84b725-dee1-4c54-9f23-dbc3b2a25981", after(columns(["6th root of 10", [[100, "100"]]], ["4th root of 3", [[27, "27"]]], ["12th root of 25", [[25, "25"]]]))),
        q("6352b116-7594-4529-951f-ffa44f231e3f"),
        q("fbead2b3-02b9-4f3c-a601-0d53d700a086"),
        challenge("f4edf191-b901-4150-bce9-0209b69adc94"),
      ],
      close: [
        wrong("Which is the root?", r`$8^{\frac23} = (\sqrt8)^3$`, r`$8^{\frac23} = (\sqrt[3]{8})^2 = 4$`, toThe("8", ["0", "1/3", "2/3", "1"], ["1", "2", "4", "8"], 2)),
        recap("Bottom: root. Top: power.", "Root first.", "Same laws for all powers.", "One base, then match."),
        ...homework("932c4182-0323-4c5f-89b6-ed033ba9ad8e", "04e95ec0-a20f-434a-b2a6-ac074b053232"),
      ],
    },
  ],
);

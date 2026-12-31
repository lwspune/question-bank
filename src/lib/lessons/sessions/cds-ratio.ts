import { areas, balls, columns, cross, tank } from "../figures";
import { bars, equalParts, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Ratio, Proportion and Variation. From /notes/cds-maths/ratio and the past questions. */
export const CDS_RATIO = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Ratio, Proportion and Variation", slug: "cds-ratio" },
  [
    {
      title: "Ratios, parts and chains",
      goal: "Read a ratio as equal parts, join two or more ratios, and value an expression.",
      recall: [
        ask("Equal parts", "Share ₹40 in the ratio 3 : 5.", "₹15 and ₹25.", "One part is ₹5.", after(equalParts(["₹15", 3, "5"], ["₹25", 5, "5"]))),
        ask("Lowest terms", r`Write 18 : 30 in lowest terms.`, "3 : 5. Divide both by 6.", undefined, after(equalParts(["18", 3, "6"], ["30", 5, "6"]))),
      ],
      basic: [
        ask("Share the sweets", "For every 2 sweets you take, your friend takes 3. There are 20. How many each?", "You 8, your friend 12.", "One round uses 5, so there are 4 rounds.", after(balls(["you", 8], ["friend", 12]))),
        idea("Put each ratio equal to k", r`\frac ab = \frac cd = k \;\Rightarrow\; a = kb,\ c = kd`, ["$a : b = p : q$ means $a = pk$, $b = qk$.", "$k$ is the size of one part.", "Fractions as a ratio: multiply by the LCM."], equalParts(["a", 2, "k"], ["b", 3, "k"])),
        q("8a26e04d-5791-45f1-b6eb-b48b2eb7696a", { faster: "2m = n and 4p = 3q, so the two sides are equal." }),
        q("ad02679f-8a3b-4646-b24a-16d5b164d29f", after(equalParts(["a² + c²", 2, "1"], ["b² + d²", 8, "9"])), { trap: "1/6 is a ÷ b. Squares give (1/6)², which is 1/36." }),
        q("6675a22a-1d70-452e-b3bd-dd47baf18c50", { faster: "Put every one equal to 36: a = 18, b = 12, c = 6, d = 4, e = 3, f = 2." }),
      ],
      build: [
        ask("Two ratios", "A : B = 2 : 3 and B : C = 4 : 5. What is A : C?", "8 : 15.", "Make B the same: 8 : 12 and 12 : 15.", after(equalParts(["A", 8, "1"], ["B", 12, "1"], ["C", 15, "1"]))),
        idea("Join a chain", r`A:B = p:q,\ B:C = r:s \;\Rightarrow\; A:B:C = pr:qr:qs`, ["Make the shared letter the same number.", "Ratios of the two ends: just multiply the fractions."], equalParts(["A : B = 2 : 3", 2, "4"], ["B : C = 4 : 5", 3, "4"])),
        q("2f294607-9324-4102-83dc-848aafc8cad5", { faster: r`$\frac BE = \frac34 \times \frac23 \times \frac34 = \frac38$.` }),
        q("5fbad4a3-c98e-4887-9ae3-7c5e08412942", after(bars(["350", [[8, "80"], [12, "120"], [15, "150"]]])), { faster: "First and third are 8 + 15 = 23 parts. Only 230 is a multiple of 23." }),
        q("170eb23a-dd7b-4795-acb9-a255ac4bca5b", { trap: "−27/43 is the answer turned upside down. Keep (d + a) on top.", faster: "Take d = 24: c = 28, b = 35, a = 105." }),
      ],
      exam: [
        q("ea22989e-f7da-4468-b527-84c8284ee84d", after(columns(["3", [[3, "3"]]], ["2", [[2, "2"]]])), { trap: "25 : 1 only squares 5 : 1. Find the two numbers first.", faster: "Sum 5 and difference 1: the numbers are 3 and 2." }),
        q("af033a4c-8362-4dac-b610-4b605ada13f9", { trap: "A = 3, B = 4 gives −43/55. But A = 6, B = 8 gives a different value." }),
        q("6c4008c9-9562-4ebe-beac-672c3cbb4e3a", after(bars(["x, y, z", [[4, "4"], [2, "2"], [8, "8"]]])), { trap: "The three pair sums add to TWICE x + y + z." }),
        q("8a54bb6f-75c5-4bb7-9087-bb490b41ee39", { faster: r`Pair them: $\frac{abc}{def} = \frac ad \times \frac be \times \frac cf$.` }),
        challenge("7f74bfdc-6026-46be-a2a2-b44f287e6656", { faster: "Put each equal to 12: a = 18, b = 15, c = 16." }),
      ],
      close: [
        wrong("Adding ratios", "A : B = 2 : 3 and B : C = 4 : 5, so A : B : C = 2 : 7 : 5", "Make B the same: 8 : 12 : 15.", equalParts(["A", 8, "1"], ["B", 12, "1"], ["C", 15, "1"])),
        recap("a : b = p : q means a = pk and b = qk.", "Join chains by making the shared letter equal.", "Same degree top and bottom: a ratio is enough.", "Pair sums add to twice the total."),
        ...homework("a82c4092-c4a6-480a-8635-818260a56a82", "e0da071d-5998-4f20-9773-76e0500a5450", "9bc1650e-3c2b-42ae-8793-9556a33990fc", "60ff8011-e878-49aa-9331-3b9d1e5f32d5", "123d4180-9005-4520-9e9c-ec2bc97cd6c5"),
      ],
    },
    {
      title: "Equal ratios, income and ages",
      goal: "Deduce a relation from equal ratios, and solve income, saving and age questions.",
      recall: [
        ask("Cross multiply", r`$\frac x4 = \frac{9}{12}$. What is x?`, "x = 3.", r`$12x = 36$.`, after(equalParts(["x", 3, "1"], ["4", 4, "1"]))),
        ask("Saving", "Income ₹900, spending ₹600. Saving?", "₹300.", undefined, after(bars(["income ₹900", [[600, "spent ₹600"], [300, "₹300"]]]))),
      ],
      basic: [
        ask("Same ratio", r`$\frac ab = \frac cd$ with $a = 1$, $b = 2$, $c = 3$. What is d?`, "d = 6.", undefined, after(equalParts(["1 : 2", 3, "1"], ["3 : 6", 9, "1"]))),
        idea("Three ways to use equal ratios", r`\frac PQ = \frac RS \iff PS = QR`, ["Cross multiply, then factor.", "Or put each ratio equal to k.", "Test options with numbers that fit."], equalParts(["P", 2, "k"], ["Q", 3, "k"])),
        q("2ae7cafe-e658-485d-b084-2cc2df3b4844", { faster: "Try a = 1, b = 2, c = 3, d = 6. Only a/b = c/d holds." }),
        q("3000e8d9-9f82-4f21-848b-630a51533bfa", { trap: "You get (a − c)(a + b + c + d) = 0. Since a ≠ c, the second part is 0." }),
        q("fa33ed0f-91f9-46fc-b249-6912130eb89f", { faster: "Try a = 1, b = 2, c = 3: x = 5, y = 4, z = 1. So x − y − z = 0." }),
      ],
      build: [
        ask("Equal saving", "Incomes are 4k and 3k. Both save ₹600. Spending of A and B?", "4k − 600 and 3k − 600.", undefined, after(bars(["A: 4k", [[3, "spends"], [1, "₹600"]]], ["B: 3k", [[2, "spends"], [1, "₹600"]]]))),
        idea("Income and spending", r`\text{saving} = \text{income} - \text{spending}`, ["Use one letter for incomes, another for spending.", "Two ratios alone do not give any rupee amount.", "For percent changes, multiply each part."], bars(["income", [[3, "spending"], [1, "saving"]]])),
        q("a747053a-6183-4405-b721-1e37d46e4aee", after(bars(["A ₹2400", [[1800, "₹1800"], [600, "₹600"]]], ["B ₹1800", [[1200, "₹1200"], [600, "₹600"]]])), { faster: "Test 2400: B earns 1800, spending 1800 : 1200 = 3 : 2." }),
        q("7d34bf40-34f7-4a84-b7b3-529fef344f24", { trap: "Try incomes 10, 20 and spending 3, 9, then spending 6, 18. The winner changes." }),
        q("7d50ebb6-c8e0-4959-bb2c-a2080c6ade69", { faster: "Take incomes 28, 36, 48. A saves 7, so A spends 21, and 8 parts are 21." }),
      ],
      exam: [
        idea("Ages", r`\frac{M - t}{D - t} = \frac pq`, ["$t$ years ago BOTH were $t$ years younger.", "The difference of two ages never changes.", "Ages are whole numbers: use that."], equalParts(["younger", 2, "1"], ["older", 5, "1"])),
        q("0942fbda-9244-4474-ac6a-7b2fdcb61699", after(columns(["M then", [[45, "45"]]], ["D then", [[15, "15"]]], ["M later", [[65, "65"]]], ["D later", [[35, "35"]]])), { faster: "Test 55 and 25: 45 : 15 = 3 : 1 and 65 : 35 = 13 : 7." }),
        q("3d13f258-c31e-4261-86cb-a232c5c4339a", after(equalParts(["P = 6", 2, "3"], ["Q = 9", 3, "3"])), { trap: "P : Q is 2 : 3, so x − y is negative." }),
        q("44aabb59-e660-47ea-85f1-f4e84a02cb7d", { trap: "The quadratic in a/b gives two ratios. 5 only keeps one of them." }),
        challenge("c14beb18-38e3-4f8f-a88b-786df96538a3", { faster: "Multiply the tops by c, b, a and add: you get 0, so each ratio is 0." }),
      ],
      close: [
        wrong("Shift one age only", r`Ten years ago: $\frac{M - 10}{D} = 3$`, r`Both were younger: $\frac{M - 10}{D - 10} = 3$.`, equalParts(["mother then", 3, "15"], ["daughter then", 1, "15"])),
        recap("Cross multiply, then factor.", "Saving = income − spending.", "Ratios alone give no rupee amount.", "Shift both ages together."),
        ...homework("cae752b1-1483-442e-9e48-1546b41a9239", "ac0f2ba0-30db-448d-b9c8-9b6cc93b9fa9", "69161cb4-909e-42dc-807b-9f8dd42b1488", "25f1dd29-408e-4ec3-9cb7-b0891567f750", "ccce7f1a-6414-4fc4-9548-7aa4d250e269"),
      ],
    },
    {
      title: "Direct and inverse variation",
      goal: "Find the constant of variation, and see which expressions move together.",
      recall: [
        ask("Pens", "3 pens cost ₹15. What do 5 pens cost?", "₹25.", undefined, after(columns(["3 pens", [[15, "15"]]], ["5 pens", [[25, "25"]]]))),
        ask("Painters", "4 men paint a wall in 6 days. How long for 8 men?", "3 days.", "Twice the men, half the days.", after(areas([["24", 4, 6, "4 men", "6 days"], ["24", 8, 3, "8 men", "3 days"]]))),
      ],
      basic: [
        ask("Same area", "A rectangle has area 36. If it gets wider, what happens to its height?", "It gets smaller. Width × height stays 36.", undefined, after(areas([["36", 4, 9, "4", "9"], ["36", 6, 6, "6", "6"], ["36", 9, 4, "9", "4"]], "true shape"))),
        idea("Direct and inverse", r`y = kx^n \qquad x^n y = k`, ["Direct: the ratio y ÷ x stays the same.", "Inverse: the product x × y stays the same.", "First find k from the pair given."], areas([["36", 4, 9, "4", "9"], ["36", 9, 4, "9", "4"]], "true shape")),
        q("760ec21e-8933-4d4d-a90b-2bf739e37ae2", { trap: r`$x = -1$ still adds 1, because it is squared.` }),
        q("8e813e8f-af6d-43dd-8e40-95a2a0844496", { faster: r`$y\sqrt x = 36 \times 6 = 216$, so $\sqrt x = 216 \div 54 = 4$.` }),
        q("43cae17d-0ca0-45a8-af67-b3b756842c47", { faster: r`$\sqrt[3]{x} \times \sqrt y$ stays the same. At the start it is $2\sqrt3$.` }),
      ],
      build: [
        ask("Which move together?", "x = 2y. Does x² ÷ y vary directly as y?", "Yes. It is 4y.", undefined, after(columns(["y = 1", [[4, "4"]]], ["y = 2", [[8, "8"]]], ["y = 3", [[12, "12"]]]))),
        idea("Count the degree", r`x = ky`, ["If every term has degree n, you get a constant times yⁿ.", "x² + y² and xy are both degree 2.", "Degree −1 means inverse variation."], columns(["y = 2", [[2, "2"]]], ["y²", [[4, "4"]]], ["y³", [[8, "8"]]])),
        q("a669e221-8245-4cc8-9ab8-79b2a73a033e", { faster: "Take x = y. Then x³ ÷ y⁴ = 1 ÷ y, which goes down when y goes up." }),
        q("036fbb55-a5b8-489b-906b-940275d6dc44", { faster: "Both statements give a = kb, so each side is a constant times b²." }),
        q("830595eb-a128-4e9e-aad5-2447a13ef478", { trap: "x/z is y itself. The question asks what y varies INVERSELY as." }),
        q("9bec4990-0cc1-4d87-85f4-e61289728408", { faster: "Put P² = aR and Q² = bR. Then PQ is √(ab) times R." }),
      ],
      exam: [
        ask("Change both", "p = q ÷ r. q doubles and r doubles. What happens to p?", "Nothing. p stays the same.", undefined, after(areas([["q", 3, 4, "r", "p"], ["2q", 6, 4, "2r", "p"]]))),
        q("d6e203eb-c0d1-4e7a-abe8-5e0c73ed0702", { faster: r`$1.2 \div 0.8^2 = 1.2 \div 0.64 = 1.875$.` }),
        q("712ab46f-4581-4819-bb38-e1f7046978d3", after(columns(["0 wagons", [[40, "40"]]], ["36", [[16, "16"]]], ["100", [[1, "0"]]])), { faster: "36 wagons take off 24, so each unit of √n takes off 4. 40 ÷ 4 = 10." }),
        challenge("1d890b18-adfa-471c-8c5e-1f73d7dcd73c", after(areas([["1", 1, 1, "1", "1"], ["4", 2, 2, "2", "2"], ["9", 3, 3, "3", "3"], ["16", 4, 4, "4", "4"]], "true shape")), { trap: "The value goes with the square of the weight, so pieces are worth less." }),
      ],
      close: [
        wrong("Direct for inverse", "y varies inversely as √x, so a bigger y needs a bigger x", "y × √x stays the same, so a bigger y needs a smaller x.", areas([["36", 4, 9, "4", "9"], ["36", 9, 4, "9", "4"]], "true shape")),
        recap("Direct: y = kx. Inverse: xy = k.", "Find k from the given pair first.", "After x = ky, count the degree.", "Percent changes: multiply the factors."),
        ...homework("eacafc41-fe93-4a9d-90cf-bc0cd2b0aba9", "6742660d-2efa-4885-aa2d-51881071e28e", "0a9ae1d2-a979-4922-875f-118ed3a17ca0", "e924079c-6be6-4f7b-9442-0e0d7b962807"),
      ],
    },
    {
      title: "Mixtures and partnership",
      goal: "Combine mixtures, use the alligation cross, and share profit by money and time.",
      recall: [
        ask("A part of it", "A 50 litre mixture is milk and water in 3 : 2. How much milk?", "30 litres.", undefined, after(tank(50, [[30, "milk 30 L"], [20, "water 20 L"]]))),
        ask("Profit share", "A puts ₹2000 and B puts ₹3000 for one year. Profit ₹500. A's share?", "₹200.", "Shares are 2 : 3.", after(equalParts(["A", 2, "100"], ["B", 3, "100"]))),
      ],
      basic: [
        ask("Add water", "A tank has 20 L of milk in 80 L. Add 20 L of water. Percent milk now?", "20%.", undefined, after(tank(100, [[20, "milk 20 L"], [60, "water 60 L"], [20, "water added 20 L"]]))),
        idea("Work with amounts", r`\text{amount of first} = \frac{a}{a + b}\times\text{quantity}`, ["Never add two ratios. Add the real amounts.", "Adding water keeps the other amount the same.", "Equal quantities: add the fractions."], equalParts(["milk", 3, "a"], ["water", 2, "b"])),
        q("98bcf715-7073-4af6-b61a-d0d741e764a3", after(equalParts(["alcohol 3 + 4", 7, "1"], ["water 2 + 1", 3, "1"])), { trap: "Adding the parts works here only because each glass has 5 parts." }),
        q("5954eb63-65fd-4f5b-91b0-058dc700c0af", { trap: "3 : 5 comes from adding the ratios. The weights 25 and 125 matter." }),
        q("d954a630-8bab-42a6-8399-8f25f0709df2", { faster: "Copper is 5/9 and 5/18. Equal amounts: the middle is 5/12, so 5 : 7." }),
        q("9cc34424-8e1e-4588-9330-da636357e4df", after(tank(100, [[20, "liquid 20 L"], [60, "water 60 L"], [20, "added 20 L"]])), { faster: "The liquid stays 20 L. 20 L is 20% of 100 L." }),
      ],
      build: [
        ask("Cross the gaps", "Tea at ₹200 and ₹300 a kg is mixed to cost ₹240. In what ratio?", "3 : 2.", "Cheap gets 60, dear gets 40.", after(cross(["cheap", 200], 240, ["dear", 300], "₹"))),
        idea("Alligation", r`\frac{\text{first}}{\text{second}} = \frac{c_2 - c}{c - c_1}`, ["Use the share of the SAME liquid in each.", "Spirit : water 1 : 4 means spirit 1/5.", "The first gets the far end's gap."], cross(["weak", 20], 35, ["strong", 80], "%")),
        q("94700099-e144-4504-b032-d52bafb82e04", { trap: "5 : 6 is turned over. X gets the gap from Y to the mixture." }),
        q("f7461fbf-6284-454a-996a-3f3e87744fd2", after(cross(["spirit first", 20], 25, ["spirit second", 80], "%")), { trap: "Use spirit shares 1/5, 4/5 and 1/4, not the ratios 1 : 4 and 4 : 1." }),
        q("bc13746a-d6aa-4bc2-9d8f-4be421537206", after(tank(100, [[60, "kerosene 60 L"], [40, "turpentine 40 L"]])), { trap: "Adding kerosene can only raise its share above 60%." }),
      ],
      exam: [
        q("eae9e589-1554-4b03-a0d4-896f7f35ee97", { faster: "Copper 8 + 12 = 20, tin 12 + 16 = 28. 6 : 7 needs copper 24." }),
        idea("Partnership", r`\text{share} \propto \text{money} \times \text{time}`, ["Money changes? Add the money × time pieces.", "Fraction capitals: make them whole numbers first."], areas([["A", 4, 3, "time", "money"], ["B", 3, 4, "time", "money"]])),
        q("118e6544-50a4-4bb2-85c3-b712c75fe3b4", after(columns(["A", [[12, "12"]]], ["B", [[15, "15"]]], ["C", [[16, "16"]]], ["D", [[15, "15"]]], ["E", [[12, "12"]]])), { trap: "E puts the most money but stays the shortest time." }),
        q("0965d8e8-3a14-4d30-90fc-f75f4d7f8f58", after(bars(["first", [[80, "20 × 4"], [80, "10 × 8"]]], ["second", [[180, "15 × 12"]]], ["third", [[144, "12 × 12"]]])), { faster: "Capitals 20 : 15 : 12. Money × time is 160 : 180 : 144." }),
        challenge("b6cecf8e-beac-4eb6-bd69-3dcb4ea91da1", { faster: r`Take sizes 1, 2, 3: milk $\frac13 + \frac45 + \frac94$, total 6.` }),
      ],
      close: [
        wrong("Average the ratios", "Mix 1 : 2 and 2 : 3, so the mix is 3 : 5", "Find each real amount, then add.", equalParts(["1 : 2", 3, "5"], ["2 : 3", 5, "3"])),
        recap("Add amounts, not ratios.", "Adding water keeps the other amount fixed.", "Alligation: cross the gaps.", "Profit: money × time."),
        ...homework("9381f365-880a-4070-bfa1-de1ffc1d7cb6", "e2a48bf5-a769-4000-b7d8-30c3a25a40c1", "66f73887-5763-416f-88ee-f36c6aec905d", "d6df4975-490b-4d1a-ab6b-d9fb01805416", "1fa4e05c-99c6-41cc-a7e5-7af6225c0e36"),
      ],
    },
  ]
);

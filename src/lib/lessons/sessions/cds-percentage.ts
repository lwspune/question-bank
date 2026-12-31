import { areas, columns, cross, grid } from "../figures";
import { bars, sale, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Percentage, Profit and Loss. From /notes/cds-maths/percentage and the past questions. */
export const CDS_PERCENTAGE = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Percentage, Profit and Loss", slug: "cds-percentage" },
  [
    {
      title: "Percent of what?",
      goal: "Name the base of every percentage, and compare two amounts through a common one.",
      recall: [
        ask("A part", "What is 30% of 200?", "60.", undefined, after(grid([30, "30% of 200 = 60"]))),
        ask("Fraction", "Write 3/8 as a percent.", "37.5%.", undefined, after(bars(["100%", [[3, "3 parts"], [5, "5 parts"]]]))),
      ],
      basic: [
        ask("More and less", "A is 25% more than B. By what percent is B less than A?", "20%, not 25%.", "B = 100, A = 125. 25 out of 125.", after(columns(["B", [[100, "100"]]], ["A", [[125, "125"]]]))),
        idea("The base", r`\frac{A}{B} \times 100`, [r`$r\%$ more: $\times\left(1 + \frac{r}{100}\right)$.`, "The base comes after 'than' or 'of'.", "Take the base as 100."], columns(["B = 100", [[100, "100"]]], ["A = 125", [[100, ""], [25, "+25"]]])),
        q("b83b0d87-c7e0-4f42-a883-601c08aa3be0", { faster: "1 tonne = 10 quintals, so both are 100 quintals." }),
        q("f7102d2e-e5d6-4336-8ea6-1c06592ab64e", after(grid([64, "64% = 0.64"])), { trap: "8% takes the root of 64 alone. Take the root of 0.64." }),
        q("c045a5aa-d39d-48bf-b8bf-b7f687d0d788", after(columns(["Y = 100", [[100, "100"]]], ["X = 120", [[120, "120"]]])), { trap: "20 is the rise from Y. The fall is measured on X.", faster: r`$\frac{20}{120} = \frac16$.` }),
        q("a55ce747-d206-42f6-a91c-33fce1ec5fbc", { faster: "Take z = 100: x = 30, y = 40, and 30 is 75% of 40." }),
      ],
      build: [
        ask("Pass mark", "You need 40% to pass. You get 70 and fail by 10. Maximum marks?", "200.", "Pass mark 80 is 40%.", after(bars(["200", [[70, "70"], [10, "10"], [120, "not needed"]]]))),
        idea("Chain two comparisons", r`X = 1.2Y = 0.8Z`, ["Pick one value and find the others from it.", "Then compare with the base asked for."], columns(["Y = 100", [[100, "100"]]], ["X = 120", [[120, "120"]]], ["Z = 150", [[150, "150"]]])),
        q("a15b61f7-0b1e-453a-9749-90d9163b5519", { trap: "50% adds 25 and 25. The bases are different.", faster: "Y = 100, X = 75, Z = 60." }),
        q("6cbd69d8-063d-4f85-b0cb-55702cbdd4af", after(bars(["125", [[45, "45"], [5, "5"], [75, "rest"]]])), { faster: "Pass mark is 45 + 5 = 50, and that is 40%." }),
        q("f33cd03e-783c-4c97-b55b-f261f3d6c767", { faster: "Take x = 40, y = 60, a = b = 10: the maximum is 100." }),
      ],
      exam: [
        q("61ce3598-1563-4032-846a-4b2d722a5413", after(bars(["total", [[3, "X = 3 parts"], [1, "Y"]]])), { faster: "X has 75% and Y has 25%, so 3 : 1." }),
        q("cf2a91f2-a943-429e-93ad-e9423d1240d3", after(bars(["mangoes", [[5, ""], [75, "sold"], [20, "left 95"]]])), { faster: "Left = 25% of 95% of all. 95 ÷ 0.95 = 100, then × 4." }),
        challenge("585db50a-9145-4ec1-8df1-d626aeec4719", { faster: "Try 50 men, 50 women, y = 60, z = 20: then x = 40. Only option a gives 50." }),
      ],
      close: [
        wrong("Same percent back", "A is 20% more than B, so B is 20% less than A", r`B is $\frac{20}{120} = 16\frac23\%$ less.`, columns(["B", [[100, "100"]]], ["A", [[120, "120"]]])),
        recap("Name the base first.", "Take the base as 100.", r`$r\%$ more reverses to $r \div (100 + r)$.`, "Marks: score + shortfall = pass mark."),
        ...homework("a6712281-7b97-40da-985a-04529cdb7cf0", "f5347d22-8ec5-4a31-8f0e-f6266b81e3f5", "2cc0d141-40df-4874-a243-862e767c4d88"),
      ],
    },
    {
      title: "Changes one after another",
      goal: "Multiply the factors for a chain of changes, and keep a spend or an area the same.",
      recall: [
        ask("Factor", "A price goes up 20%. By what do you multiply?", "1.2.", undefined, after(columns(["100", [[100, "100"]]], ["120", [[120, "120"]]]))),
        ask("Down", "Down 10% means multiply by?", "0.9."),
      ],
      basic: [
        ask("Up then down", "A price goes up 50% then down 50%. Same price?", "No, it falls by 25%.", "100 becomes 150, then 75.", after(columns(["start", [[100, "100"]]], ["up 50%", [[150, "150"]]], ["down 50%", [[75, "75"]]]))),
        idea("Multiply the factors", r`a + b + \frac{ab}{100}`, ["This is the net change of two changes.", "A fall counts as a minus.", "Up x then down x: a fall of x² ÷ 100."], areas([["100", 10, 10, "10", "10"], ["143", 13, 11, "13", "11"]], "true shape")),
        q("94e423af-9d83-4fdf-a619-2ddac9eb6b8e", after(areas([["100", 10, 10, "10", "10"], ["132", 12, 11, "12", "11"]], "true shape")), { trap: "30 adds 20 and 10. Multiply the factors." }),
        q("a7123a1e-b88c-47c1-93cf-5c78a3ba0d07", after(areas([["100", 10, 10, "10", "10"], ["99", 11, 9, "11", "9"]], "true shape")), { trap: "The area is not the same. 1.1 × 0.9 = 0.99." }),
        q("26433c05-b0c8-4ca7-a5ed-ffcb480e88d9", { trap: "40 adds the two rises. The second acts on the raised amount." }),
        q("29912b4b-3899-4571-b518-3bef3557a4f9", after(areas([["1", 1, 1, "1", "1"], ["9", 3, 3, "3", "3"]], "true shape")), { trap: "200% more makes a side 3 times, not 2 times." }),
      ],
      build: [
        ask("Same spend", "Sugar rises 50%. How much less must you buy to spend the same?", "33⅓% less.", "1 ÷ 1.5 = 2/3.", after(areas([["100", 10, 10, "price", "amount"], ["100", 15, 20 / 3, "up 50%", "down 33⅓%"]]))),
        idea("Keep the product", r`\text{cut} = \frac{r}{100 + r} \times 100`, ["Price × amount = spend.", "Price up r%, amount down r ÷ (100 + r).", "The same for length × width."], areas([["100", 10, 10, "10", "10"], ["100", 20, 5, "20", "5"]], "true shape")),
        q("93045fe4-6bf8-49a5-a5eb-8bb2a48020bd", { trap: "25% is the rise. The cut is measured on the old amount." }),
        q("674a1a6d-9244-450d-92c5-98db68981862", after(areas([["15", 3, 5, "3", "5"], ["15", 5, 3, "5", "3"]], "true shape")), { faster: "Length 5/3, so width 3/5: 40% less." }),
        q("9bf41717-6014-4201-9952-ac69c30f42c1", { faster: r`$\frac{12}{112} = \frac{3}{28}$.` }),
        q("c09cd465-92c2-4d6a-91cd-0b40cbdbddfc", { faster: "X is × 1.008 and Y is × 0.968." }),
      ],
      exam: [
        q("ee14d66a-7e63-4b24-9423-3a30bc4b1f79", after(columns(["N", [[100, "100"]]], ["up 10%", [[110, "110"]]], ["down 10%", [[99, "99"]]])), { faster: "Up then down x: always a fall of x² ÷ 100 percent." }),
        q("41132c04-ae84-4035-8246-791918b401c5", after(columns(["100", [[100, "100"]]], ["− 20%", [[80, "80"]]], ["− 10%", [[72, "72"]]], ["− 5%", [[68.4, "68.4"]]])), { trap: "35% adds the three cuts. Each is taken from what is left." }),
        challenge("d419fa4f-94c8-4f29-b545-325186e33849", { faster: "Try 20: 0.8 × 0.9 × 0.95 = 0.684." }),
      ],
      close: [
        wrong("Add the discounts", "20%, 10% and 5% off is 35% off", "0.8 × 0.9 × 0.95 = 0.684, so 31.6% off.", columns(["100", [[100, "100"]]], ["pay", [[68.4, "68.4"]]])),
        recap("Multiply the factors.", "Up x then down x: fall x² ÷ 100.", r`Same spend: cut $\frac{r}{100 + r}$.`, "Do not add percentages."),
        ...homework("9e0db31a-a210-444b-800c-3f4c2404d99b", "18918ad3-8d74-40df-a080-6948ecf7fb1b", "93e838ad-a1ff-4bf7-8004-5a6b1d85f00a", "347b3d34-b0ee-4d6a-b1a4-6ea0d1765abf"),
      ],
    },
    {
      title: "Profit, loss and marked price",
      goal: "Keep cost, marked and selling price apart, and solve two-article questions.",
      recall: [
        ask("Profit", "Buy at ₹80, sell at ₹100. Profit percent?", "25%.", "20 on a cost of 80.", after(sale(80, 100))),
        ask("Loss", "Cost ₹200, loss 10%. Selling price?", "₹180.", undefined, after(columns(["cost", [[200, "₹200"]]], ["sold", [[180, "₹180"]]]))),
      ],
      basic: [
        ask("Mark and cut", "Cost ₹100, marked ₹150, sold at 20% off. Profit?", "20%.", "150 × 0.8 = 120.", after(columns(["cost", [[100, "₹100"]]], ["marked", [[150, "₹150"]]], ["sold", [[120, "₹120"]]]))),
        idea("Three prices", r`\text{SP} = \text{MP}\left(1 - \frac{d}{100}\right)`, ["Profit is a percent of COST.", "Discount is a percent of MARKED price.", "Take the cost or marked price as 100."], bars(["cost", [[100, "100"]]], ["marked", [[150, "150"]]], ["sold", [[120, "120"], [30, "", "", "idle"]]])),
        q("4b10146c-8711-4837-9992-7f3002ec4266", after(bars(["marked 200", [[180, "sold 180"], [20, "off"]]], ["cost 150", [[150, "150"], [30, "profit"]]])), { trap: "160 takes 20% of 200. The profit is on the cost.", faster: "180 ÷ 1.2 = 150." }),
        q("78a40864-7654-4aaa-9326-2e2b22987198", { trap: "10 is 20 − 10. The discount is on the raised price.", faster: "1.2 × 0.9 = 1.08." }),
        q("59d5247e-c05e-4c0e-a754-48dab3ee763d", after(sale(75, 150)), { faster: "Listed 100: bought for 75, sold for 150." }),
        q("cb4ef0b7-75c1-41fc-8ed1-1f07bf6e38e5", { trap: "12% is 32 − 20. The new percent is on the new cost.", faster: r`$\frac{132}{120} = 1.1$.` }),
      ],
      build: [
        ask("Two halves", "Two things cost ₹100 each. One sells at +20%, one at −10%. Total profit percent?", "5%.", "Profit 10 on 200.", after(columns(["cost", [[200, "200"]]], ["sold", [[210, "210"]]]))),
        idea("Two articles", r`\frac{\text{first}}{\text{second}} = \frac{p_2 - p}{p - p_1}`, ["Profit in rupees adds. Percents do not.", "Mixed percent: cross the gaps.", "Same price, one +x% and one −x%: a loss."], cross(["first", 10], 15, ["second", 30], "%")),
        q("9734bfbc-bf3d-4fd8-8c5c-0758ba1dc27f", { faster: "X made ₹4500. Y lost ₹4500, which is 10% of 45000." }),
        q("110a7619-40a7-44c1-aa9e-cc8a9c8607c7", after(bars(["1340", [[800, "chairs"], [540, "stools"]]])), { faster: "10% of 1340 is 134. The extra 54 is 10% more on stools: 540, so chairs 800." }),
        q("183ad148-2184-4c61-8f0b-827c59ba1037", after(cross(["chair", 5], 16, ["table", 20], "%")), { faster: "Chair : table = 4 : 11, so the table is 550." }),
        q("00e2612b-a9f2-4ee1-8bbe-7c8f3bf7ee06", { trap: "No profit no loss is wrong: the two costs differ.", faster: r`Loss $= \frac{10^2}{100} = 1\%$.` }),
      ],
      exam: [
        q("c37cf4a2-c28a-484a-9990-cab480cb603b", { faster: r`Gain $\frac19$ means he gives $\frac{9}{10}$ of a kilo: 900 g.` }),
        q("dd531bfa-d236-49f7-99e2-ab956547b5f1", { faster: "SP = 0.54 MP = 1.08 CP, so MP = 2 CP. After one cut: 1.8 CP." }),
        challenge("be9d83d3-25f8-4c3a-88a3-95ca650a1adb", { faster: "Try p = 12 on costs 100 and 200: +12 and −72, so −60 on 300 = 20% loss." }),
      ],
      close: [
        wrong("Profit on the wrong base", r`Cost 100, sold 125, profit $= \frac{25}{125} = 20\%$`, "Profit is on cost: 25 out of 100 = 25%.", sale(100, 125)),
        recap("Profit and loss are on cost.", "Discount is on the marked price.", "Two articles: add rupees, not percents.", "False weight: divide by what was given."),
        ...homework("23facbfc-8b88-446e-a328-e2a679f0d80e", "54afd267-f8e7-4a1b-9bcf-e8c33d8a82f7", "f88088da-ff19-43b2-b8d0-48f5a0ac8601", "afaffaad-1839-4e30-943e-ccec39f4a848", "e74da6f0-fce6-4c32-b657-184845f711fe"),
      ],
    },
  ]
);

import { columns } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Simple and Compound Interest. From /notes/cds-maths/interest and the past questions. */
export const CDS_INTEREST = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Simple and Compound Interest", slug: "cds-interest" },
  [
    {
      title: "Simple interest",
      goal: "Use PRT ÷ 100, work with several loans, and bring money back to today.",
      recall: [
        ask("One year", "Interest on ₹1000 at 8% for one year?", "₹80.", undefined, after(bars(["₹1080", [[1000, "₹1000"], [80, ""]]]))),
        ask("Two years", "Simple interest on ₹1000 at 8% for two years?", "₹160.", "The same ₹80 each year.", after(columns(["year 1", [[80, "₹80"]]], ["year 2", [[80, "₹80"]]]))),
      ],
      basic: [
        ask("Triple", "A sum doubles in 10 years at simple interest. In how many years does it triple?", "20 years.", "Each 10 years add one more sum.", after(columns(["start", [[1, "P"]]], ["10 years", [[1, "P"], [1, "+P"]]], ["20 years", [[1, "P"], [1, "+P"], [1, "+P"]]]))),
        idea("Simple interest", r`\text{SI} = \frac{PRT}{100}`, ["Amount = sum + interest.", "The same interest comes every year.", "Sum k times: interest is k − 1 sums."], columns(["P", [[10, "P"]]], ["1 year", [[10, "P"], [2, "SI"]]], ["2 years", [[10, "P"], [2, ""], [2, "SI"]]])),
        q("f37881d2-a2b9-4bc1-a484-129cb2115d15", { trap: "25 is one year only. The money is out for two years." }),
        q("55e5fdbf-1528-4c1d-89d4-0c5ce3610a82", after(bars(["500", [[100, "1 year"], [100, "2"], [100, "3"], [100, "4"], [100, "5"]]])), { faster: "5% for 5 years is 25% of the sum. So 500 is a quarter." }),
        q("8b00a8eb-2d62-4cc9-b1be-f1b1ff427c3c", { faster: "1% more for 2 years is 2% of the sum. ₹24 is 2% of ₹1200." }),
      ],
      build: [
        ask("Equal interest", "Two sums give equal interest. One is at 5%, one at 10%, same time. Ratio of sums?", "2 : 1.", "Rate × sum must match.", after(bars(["at 5%", [[2, "2 parts"]]], ["at 10%", [[1, "1 part"]]]))),
        idea("Several loans", r`\text{total SI} = \sum \frac{P_i R_i T_i}{100}`, ["Find each year's interest, then add.", "Money borrowed later runs for fewer months."], columns(["loan 1", [[7, "SI"]]], ["loan 2", [[14, "SI"]]])),
        q("9ac2aaf8-e8c1-43d1-bf77-3f36e02be196", { faster: "Total money × 28% = 11200, so 40000. Take away 25000." }),
        q("66c83beb-d686-4cc1-bbab-23b40a6d91e8", after(bars(["4800", [[1600, "160R"], [3200, "320R"]]])), { trap: "The second loan runs only 8 months, not 12.", faster: "480R = 4800, so R = 10." }),
        q("0a09522c-0e4a-4ecd-9a16-f1ae80612a79", { faster: "160R against 320R: 1 : 2 at any rate." }),
        q("9cbe385e-d6cd-4b32-95b3-c5907a85756d", after(columns(["7%", [[630, "630"]]], ["8%", [[960, "960"]]], ["9%", [[1350, "1350"]]])), { faster: "Interest a year is 2940. 14700 ÷ 2940 = 5." }),
      ],
      exam: [
        q("9f21e3e2-725b-4253-ab91-3009745b9706", after(columns(["0 years", [[1, "P"]]], ["8 years", [[1, "P"], [2, "2P"]]], ["20 years", [[1, "P"], [5, "5P"]]])), { trap: "7.5 multiplies the amount. Only the interest grows evenly." }),
        challenge("abdc4f2a-5956-483f-86e1-80990e91c094", { faster: "Today: 20000 ÷ 1.25 and 12000 ÷ 1.2. Take the gap." }),
      ],
      close: [
        wrong("Three times the sum", "A sum triples, so the interest is 3P", "The amount has P in it. Interest is 2P.", columns(["start", [[1, "P"]]], ["triple", [[1, "P"], [2, "2P"]]])),
        recap("SI = PRT ÷ 100.", "Amount includes the sum.", "k times means interest (k − 1) sums.", "Today's value: divide by 1 + RT ÷ 100."),
        ...homework("c2a7eda1-1c77-4bfa-9c14-ceccb5d3711b", "d55a4fad-99e6-45be-8711-1d5fc5dd9a02"),
      ],
    },
    {
      title: "Compound interest",
      goal: "Use the growth factor, compound quarterly, and find the gap between the two interests.",
      recall: [
        ask("Factor", "A sum grows 10% a year. ₹100 becomes what after 2 years?", "₹121.", undefined, after(columns(["start", [[100, "100"]]], ["year 1", [[110, "110"]]], ["year 2", [[121, "121"]]]))),
        ask("Simple", "The same sum at 10% simple interest after 2 years?", "₹120.", "So compound gives ₹1 more.", after(columns(["simple", [[100, ""], [20, "20"]]], ["compound", [[100, ""], [21, "21"]]]))),
      ],
      basic: [
        ask("Quarterly", "12% a year, compounded every 3 months. Rate and periods in one year?", "3% for 4 periods.", undefined, after(bars(["1 year", [[3, "3 months"], [3, "3 months"], [3, "3 months"], [3, "3 months"]]]))),
        idea("The amount", r`A = P\left(1 + \frac{r}{100}\right)^n`, ["CI = A − P.", "Half-yearly: half the rate, twice the periods.", "Quarterly: a quarter of the rate, four times."], columns(["0", [[100, "100"]]], ["1", [[110, "110"]]], ["2", [[121, "121"]]], ["3", [[133.1, "133.1"]]])),
        q("8af4c864-fc8e-4e53-9cdc-b2bec5c8775d", { faster: "Four periods of 1%: about 4 plus 0.06, so 10406." }),
        q("484944e0-6b95-4a65-a14c-36da474b417d", { faster: "99 is 3% of 3300. That is one quarter at 3%." }),
        q("7d2b2337-3f62-4a49-80d7-62b7d6225380", after(columns(["start", [[10000, "10000"]]], ["3 m", [[10300, "10300"]]], ["6 m", [[10609, "10609"]]], ["9 m", [[10927, "10927"]]])), { faster: r`$1.03^3 = 1.092727$.` }),
      ],
      build: [
        ask("The gap", "Sum ₹10000 at 10% for 2 years. CI minus SI?", "₹100.", "CI 2100, SI 2000.", after(columns(["SI", [[1000, "1000"], [1000, "1000"]]], ["CI", [[1000, "1000"], [1000, "1000"], [100, "100"]]]))),
        idea("The gap formulas", r`\text{2 yrs: } P\left(\tfrac{r}{100}\right)^2 \quad \text{3 yrs: } P\left(\tfrac{r}{100}\right)^2\left(3+\tfrac{r}{100}\right)`, ["It is interest on interest.", "Use the formula of the right number of years."], columns(["SI", [[20, "20"]]], ["CI", [[20, "20"], [1, "1"]]])),
        q("60d16d1e-23b5-4ea0-8f52-adcb5b39da70", { faster: r`$P \times 0.0025 = 15$, so P = 6000.` }),
        q("eb62e646-73b0-4f35-8f5a-6dcca18a1c1f", { trap: "25 × 3.05, not 25. Three years need (3 + r).", faster: "25 × 3.05 = 76.25." }),
        q("18ba474c-f175-489f-8221-4adc53a2efbc", after(columns(["SI", [[4000, "4000"]]], ["CI", [[4641, "4641"]]])), { faster: "CI is 10000 × 1.4641 − 10000. SI is 4000." }),
      ],
      exam: [
        idea("Instalments", r`\frac{X}{1 + r} + \frac{X}{(1 + r)^2} = P`, ["Bring each payment back to today.", "The second is divided twice."], columns(["paid", [[100, "X"]]], ["1 yr back", [[91, "X ÷ 1.1"]]], ["2 yrs back", [[83, "X ÷ 1.21"]]])),
        q("715ac322-f79b-4e39-a738-4925f43063a7", { trap: "4200 halves the loan and forgets the interest.", faster: r`$X \times \frac{210}{121} = 8400$.` }),
        q("9bc3c8ac-bb68-434d-8944-f20618c235a5", after(columns(["0 yr", [[1, "P"]]], ["5 yr", [[2, "2P"]]], ["10 yr", [[4, "4P"]]])), { trap: "20 years adds. Four times is two doublings: 10 years." }),
        q("5dd94ccb-b7bc-4782-9fa7-60d4e70a77bc", after(columns(["1", [[1.2, "1.2"]]], ["2", [[1.44, "1.44"]]], ["3", [[1.728, "1.73"]]], ["4", [[2.0736, "2.07"]]])), { faster: "Multiply by 1.2 until it passes 2." }),
        q("8a5a8d2f-5a3c-4b1d-85cb-99f9b3734ac2", { faster: "1/1.1 + 1/1.21 + 1/1.331 is 2.487. 10000 ÷ 2.487." }),
        challenge("574af138-ad62-4cc5-bd3a-61fcc7ac1b4f", { faster: "At 5% money doubles about every 14 years: over 7 doublings." }),
      ],
      close: [
        wrong("Same rate, more periods", "12% quarterly: 12% four times a year", "3% four times a year.", bars(["1 year", [[3, "3%"], [3, "3%"], [3, "3%"], [3, "3%"]]])),
        recap("Amount = P × (1 + r/100) to the power n.", "Change both rate and periods together.", "2 years gap = P(r/100)².", "Each instalment is brought back on its own."),
        ...homework("7fdf498d-7b15-426e-88f8-42b59d40bc5c", "c5ff808d-5974-4a4f-960d-785fc0cb6afe", "22207e65-0d32-4358-b1c9-e79b18aab946", "b562a3e9-188e-4331-9369-2c94abffc604", "88eea6ca-c922-43f0-9d51-04f67a88f4e0"),
      ],
    },
  ]
);

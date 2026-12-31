import { columns, level, pie } from "../figures";
import { withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, wrong } from "../write";

const r = String.raw;
const cols = (...values: [string, number][]) => columns(...values.map(([name, v]): [string, [number, string][]] => [name, [[v, `${v}`]]]));
const budget = () => pie(["A 40%", 40], ["B 18%", 18], ["C 9%", 9], ["D 25%", 25], ["E 8%", 8]);

/** CDS Data Interpretation. From /notes/cds-maths/data-interpretation and the past questions. */
export const CDS_DATA_INTERPRETATION = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Data Interpretation", slug: "cds-data-interpretation" },
  [
    {
      title: "Pie charts",
      goal: "Move between share, angle and count in a pie chart.",
      recall: [
        ask("Quarter", "A circle is cut into 4 equal parts. What is the angle of each part?", r`$90^\circ$.`, undefined, after(pie(["1", 1], ["2", 1], ["3", 1], ["4", 1]))),
        ask("Per cent to angle", "What angle is 25% of a full circle?", r`$90^\circ$, as 25% of $360^\circ$.`, undefined, after(pie(["25%", 25], ["75%", 75]))),
      ],
      basic: [
        ask("Angle to share", r`A sector has angle $36^\circ$. What per cent is it?`, "10%.", undefined, after(pie(["10%", 10], ["90%", 90]))),
        idea("Share and angle", r`\theta = \frac{\text{value}}{\text{total}} \times 360^\circ`, [r`1% of the circle is $3.6^\circ$.`, r`Share $= \theta \div 360$.`, "All the angles add to 360."], pie(["A", 50], ["B", 30], ["C", 20])),
        q("14b4adca-b9b1-49cb-a53b-bbbc0e7f59f0", after(pie(["1", 1], ["2", 2], ["3", 3])), { faster: "Six equal parts of 60. The largest has three of them: 180." }),
        q("23e0b1eb-b976-4924-8e67-0195103b43a9", after(pie(["corporate tax 30%", 30], ["the rest", 70])), { faster: r`$108 \div 3.6 = 30$.` }),
        q("372dafa4-a047-4562-85e3-9f10b492d757", { trap: "3.6 times the per cent gives the angle. The per cent itself is not the angle." }),
        q("684e6071-b0b7-44f2-9230-885b0242134f"),
      ],
      build: [
        ask("Take one out", "Slices are 120, 120 and 120. Remove one. What are the other two now?", r`$180^\circ$ each.`, undefined, after(pie(["one", 1], ["two", 1]))),
        idea("Remove or add a slice", r`\text{new angle} = \theta \times \frac{360}{360 - \theta_{\text{out}}}`, ["The rest fill the whole circle again.", "Adding to one item adds to the total too.", "Area of a pie is proportional to the total."], pie(["150", 150], ["90", 90], ["60", 60])),
        q("ae1c53cd-b5d2-4493-8bc3-9f3bde53a6ff", after(pie(["150", 150], ["90", 90], ["60", 60])), { faster: r`300 is left. Each angle becomes $\frac{6}{5}$ of itself.` }),
        q("8146f94a-c571-4238-b9e7-de07f1dc40db", { trap: "Area, not radius, shows the total. Square the radius ratio: 256 : 81." }),
        q("3b30e905-c4d3-40ae-98b0-c72220c217b1", { trap: "A slice edge also has two radii, so the perimeter is not proportional." }),
        q("42c6aa65-9a73-4f38-9a98-19a5765a0b5b", { faster: "C + D is 1000 in both years: 400 + 600 and 550 + 450." }),
        q("c227745d-9e81-41bd-a01a-588c5a5436ad", { trap: "The share stays 27%, but the staff grows from 4000 to 5000." }),
      ],
      exam: [
        ask("A share of money", "A budget of ₹300 lakh gives 40% to one head. How much?", "₹120 lakh.", undefined, after(cols(["total", 300], ["head", 120]))),
        idea("Count from a share", r`\text{count} = \frac{p}{100} \times \text{total}`, ["Read the total of the right chart.", "Percentages from different totals cannot be compared.", "Add shares first, then multiply once."], budget()),
        challenge("3445ca2a-03cb-44fb-a712-c7e25df34420", after(budget()), { faster: "B + D + E is 51% and A + C is 49%. The gap is 2% of 300.4 = 6.008." }),
      ],
      close: [
        wrong("Old total", "Add 5000 to one item and keep the old total in the new angle.", "The total also grows by 5000. Use the new total.", pie(["old", 100], ["added", 5])),
        recap(r`1% is $3.6^\circ$.`, "Removing a slice rescales the rest.", "Area of a pie shows the total.", "Compare counts, not per cents."),
        ...homework("f3103947-7ca4-470c-9211-64826cc3dfb6", "6f8ae24f-5609-4502-bc81-51a3de0f73a8"),
      ],
    },
    {
      title: "Tables and percentage change",
      goal: "Find changes, averages and totals from a table or bar chart.",
      recall: [
        ask("Change", "A value goes from 100 to 125. Per cent increase?", "25%.", undefined, after(cols(["old", 100], ["new", 125]))),
        ask("Per day", "730 events in a year. How many a day?", "2.", undefined, after(cols(["days", 365], ["events", 730]))),
      ],
      basic: [
        ask("Down and up", "From 125 to 100: what per cent fall?", "20%. Divide by 125, the old value.", undefined, after(cols(["old", 125], ["new", 100]))),
        idea("Percentage change", r`\frac{\text{new} - \text{old}}{\text{old}} \times 100`, ["Divide by the old figure.", "A rise of 100% means the value doubled.", "'More than' leaves out the exact value."], cols(["old", 100], ["new", 150])),
        q("8ae03b0a-c737-4ae5-b33b-3562407150d7", { trap: "Divide the pedestrians of 2017 by 365, not the total of all rows." }),
        q("24d3602b-3dec-41a5-9617-859eaea6c2df", { faster: "5% of 35, 45, 88, 75, 58 is 1.75, 2.25, 4.4, 3.75, 2.9. Compare the rises." }),
        q("9949b44e-1cf3-4bda-abe5-d73f5ff075ba", { trap: "1000 to 2000 is a rise of 100%, not 200%." }),
        q("7640e623-52cb-4fd6-91c2-68ce2d3b1cb2"),
        q("0c283fec-f672-4e32-a697-4d7ac5ec47c8", { faster: r`200 on 1800 is $\frac{1}{9}$, so $11\frac{1}{9}$%.` }),
      ],
      build: [
        ask("Same rise", "A rise of 200 on 1000 and on 2000. Which is the bigger per cent?", "On 1000: 20% against 10%.", undefined, after(cols(["on 1000", 20], ["on 2000", 10]))),
        idea("Compare rises", undefined, ["Same rise, smaller base: bigger per cent.", "Check only the years that can win.", "Work out each company apart if asked."], level([["2014", 1000], ["2015", 1200], ["2016", 1500], ["2017", 1800], ["2018", 2000]])),
        q("4960d4ef-c3fc-4793-b588-e07b17fd59f3", { faster: "2014 and 2015 both rise by 2.7. The smaller base wins: 2014." }),
        q("fe5b890d-5c36-498b-ac31-3b273bc30f42", { trap: "A fall is not an increase. Only rises above 15% count." }),
        q("f8b32d9b-64df-445f-b99e-c3082744f3fe", { trap: "Exactly 20% is not greater than 20%." }),
      ],
      exam: [
        ask("Road data", "A total of 36500 in a year. How many per day?", "100.", undefined, after(cols(["per year", 365], ["per day", 1]))),
        idea("Big numbers", r`\bar x = \frac{\text{total}}{n}`, ["A daily figure is the yearly figure ÷ 365.", "Round to the nearest option.", "Read the right row of the table."], cols(["year", 365], ["day", 1])),
        challenge("27871717-efd6-4c40-8632-4eae77eef8c1", after(cols(["2014", 12330], ["2017", 20457])), { faster: "The rise is about 8100 on 12300, which is near two thirds." }),
      ],
      close: [
        wrong("Dividing by the new value", "125 to 100: 25 on 100, so 25% fall.", "25 on 125: 20% fall.", cols(["old", 125], ["new", 100])),
        recap("Divide by the old figure.", "Daily means divide by 365.", "Greater than is strict.", "Compare bases before rises."),
        ...homework("f3d6e52f-6743-4dd4-b39e-8142c8774600", "fd92bdbe-fd77-4140-b2a2-6b947f69a347"),
      ],
    },
    {
      title: "Caselets and two charts",
      goal: "Build a table from a passage and read two linked charts.",
      recall: [
        ask("Fraction", "One fourth of 1200 students study Physics. How many?", "300.", undefined, after(pie(["Physics 300", 300], ["others 900", 900]))),
        ask("Girls", "60% of 300 students are boys. How many girls?", "120.", undefined, after(pie(["boys 180", 180], ["girls 120", 120]))),
      ],
      basic: [
        ask("Remaining", "1200 students: 240 Maths, 300 Physics, 320 Statistics, rest Chemistry. How many in Chemistry?", "340.", undefined, after(cols(["Maths", 240], ["Physics", 300], ["Stat", 320], ["Chem", 340]))),
        idea("Build the table first", r`\text{cell} = \text{row total} - \text{known cells}`, ["One row for each subject, columns for boys and girls.", "Use the right total for each per cent.", "Fill the remaining cells last."], cols(["Maths", 240], ["Physics", 300], ["Stat", 320], ["Chem", 340])),
        q("8c0680c4-aad8-4024-a44c-b85929d9f47d", { faster: "Boys: Statistics 320 − 250 = 70, Physics 60% of 300 = 180." }),
        q("169df0f1-1478-4474-835c-486a8b9f652a", { trap: "The base is all Chemistry students, 340." }),
        q("e55d4065-979a-45c1-88ca-63d3b854a7ec", { faster: "Differences: Maths 60, Physics 60, Statistics 180, Chemistry 68." }),
      ],
      build: [
        ask("Share of total", "A showroom sold 19% of 6400 scooters. How many?", "1216.", undefined, after(pie(["A 19%", 19], ["others", 81]))),
        idea("Two rows of a table", r`Y = S_1 - X`, ["Change per cents to counts first.", "Company Y = both companies − company X.", "Use the right total for each row."], cols(["X and Y", 1216], ["X only", 720])),
        q("9684bda4-8af3-4cf6-b9f8-67aa4a3dc8e9"),
        q("c9717ea7-3b3e-4d18-8ae2-3eb21362e3f7", { trap: "'More than' means divide the gap by the smaller figure, 720." }),
        q("9d72a959-8cf0-49cb-8ce6-1dcc3e6856cb"),
      ],
      exam: [
        ask("Two totals", "27% of 4000 and 27% of 5000. Same count?", "No: 1080 and 1350.", undefined, after(cols(["2019", 1080], ["2020", 1350]))),
        idea("Two charts", r`\text{count} = \text{share} \times \text{total of that chart}`, ["Find counts in each year before comparing.", "Same share, bigger total: more people.", "A chart inside a chart: multiply the shares."], cols(["4000", 800], ["5000", 1100])),
        q("ca140056-476d-4c8f-a8fb-808326c3c994", { faster: r`One State is 15% of S: $S = 160000$, total $= 8$ lakh, B is 15% of it.` }),
        challenge("478e475a-e70d-46be-88e7-a5afd22ca6a3", { trap: "The total of 8 lakh comes from the last question. P − R is the widest gap." }),
      ],
      close: [
        wrong("Percentages across charts", "E is 27% in both years, so its staff did not change.", "The total grew, so E grew from 1080 to 1350: 25%.", cols(["2019", 1080], ["2020", 1350])),
        recap("Make the table before the questions.", "Turn each per cent into a count.", "Compare counts, not shares.", "Carry a total found earlier."),
        ...homework("b4ddd127-b28a-45a0-b115-809a5bbdbabd", "5b1f8efa-12f7-46e8-9ec9-88877d59edf9"),
      ],
    },
  ],
);

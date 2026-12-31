import { cross, level } from "../figures";
import { bars, withAnswer as after } from "../pictures";
import { ask, challenge, chapter, homework, idea, q, recap, worked, wrong } from "../write";

const r = String.raw;

/** CDS Averages. From /notes/cds-maths/averages and the past questions. */
export const CDS_AVERAGES = chapter(
  { exam: "CDS", subject: "Elementary Mathematics", chapter: "Averages", slug: "cds-averages" },
  [
    {
      title: "Sum, mean and changes",
      goal: "Turn a mean into a total, and fix a mean when a value is added or wrong.",
      recall: [
        ask("Mean", "Marks are 4, 6 and 11. What is the mean?", "7.", "21 ÷ 3.", after(level([["a", 4], ["b", 6], ["c", 11]], "mean 7"))),
        ask("Total", "The mean of 5 numbers is 15. What is their total?", "75.", undefined, after(bars(["total", [[15, "15"], [15, "15"], [15, "15"], [15, "15"], [15, "15"]]]))),
      ],
      basic: [
        ask("One joins", "Four friends have a mean age of 20. A fifth friend of 30 joins. New mean?", "22.", "Total 80 + 30 = 110.", after(level([["a", 20], ["b", 20], ["c", 20], ["d", 20], ["new", 30]], "22"))),
        idea("Sum and mean", r`\text{sum} = n \times \bar x`, ["Find the old total and the new total.", "The difference is the value that came or left.", "Every value up by c: the mean goes up by c."], level([["a", 4], ["b", 6], ["c", 11]], "7")),
        q("c43458a4-e325-42e3-948c-48d687564bca", { trap: "26 gives only one 5 to the class. Each student gets 5." }),
        q("c1d9d21d-634d-44e2-9022-01de0d0e74db", after(level([["1", 15], ["2", 15], ["3", 15], ["4", 15], ["5", 15], ["new", 27]], "17")), { faster: "The new number is 17 + 5 × 2 = 27." }),
        q("7b35056c-00d1-46ad-9fdc-503af428444e", { faster: "The whole total is nM. Take away the first n − 1." }),
      ],
      build: [
        ask("Wrong entry", "A 40 was written as 70 in a set of 10. Mean up or down, by how much?", "Down by 3.", "The total is 30 too big.", after(bars(["right total", [[10, "right"]]], ["wrong total", [[10, ""], [3, "30 extra"]]]))),
        idea("Fix a wrong entry", r`\bar x_{new} = \bar x + \frac{\text{right} - \text{wrong}}{n}`, ["Right total = old total − wrong + right.", "Keep every sign.", "Two wrong values: add their changes."], bars(["old total", [[7, "right part"], [3, "too big"]]])),
        q("db51f97a-3f4b-4e0d-b903-a821eb81ab40", { trap: "42 is the old average. The question asks the new one.", faster: "108 − 10 × 6 = 48." }),
        q("ade2c2b1-cbdb-4fd6-b480-882592a2028b", { faster: "Total rises by 8 + 9 − 3 − 6 = 8. 8 ÷ 20 = 0.4." }),
        q("d3d81b4b-292b-4cd9-b5c7-b4bd4ede567c", { trap: "One change adds 36, the other takes 27. Do not add both." }),
      ],
      exam: [
        q("d97685f6-de7f-4fc5-ac75-772655026c48", { faster: "The total rises by 100 + 50 = 150, so the mean rises by 1.5." }),
        q("80363019-0732-4982-a00a-47cbcbbb0866", { trap: "68.11 adds 27. The right mark is smaller, so subtract." }),
        q("b9a122f3-3ac3-4d65-9743-6bc630d2b07c", after(bars(["sum 50", [[40, "father 40"], [10, "son"]]])), { faster: "Son is 10 now, so father is 40. After 10 years: 50." }),
        challenge("17bd38b1-2a20-4df6-a3c8-c8bcd83c6933", after(level([["Mon", 30], ["Tue", 30], ["Wed", 30], ["Thu", 30], ["Fri", 30], ["Sat", 30], ["Sun", 37]], "31")), { faster: "Six days at 30. Sunday takes the whole extra 7 × 1." }),
      ],
      close: [
        wrong("Which average?", "Score 108 in the 11th innings raises the average by 6, so old average = 42 is the answer", "Old is 42, the NEW average is 48.", bars(["old 42", [[42, "42"]]], ["new 48", [[48, "48"]]])),
        recap("Sum = count × mean.", "Added value = new sum − old sum.", "Fix: add right, take wrong.", "Check which average is asked."),
        ...homework("4d1056b4-c101-44f4-9799-95bb66dfe62a", "15944550-a905-4998-9899-08f3cd7cbe4f"),
      ],
    },
    {
      title: "Groups and the combined mean",
      goal: "Combine group means, and find group sizes or the mean of the rest.",
      recall: [
        ask("Plain or weighted?", "10 boys average 50 and 30 girls average 60. Is the class mean 55?", "No, 57.5.", "(500 + 1800) ÷ 40.", after(cross(["boys", 50], 57.5, ["girls", 60]))),
        ask("Total of a group", "22 students average 140 cm. Total height?", "3080 cm."),
      ],
      basic: [
        ask("Two classes", "5 students average 20 and 15 students average 40. Together?", "35.", "(100 + 600) ÷ 20.", after(cross(["5 students", 20], 35, ["15 students", 40]))),
        idea("Weighted mean", r`\bar x = \frac{n_1\bar x_1 + n_2\bar x_2}{n_1 + n_2}`, ["The answer lies between the two means.", "It sits nearer the bigger group.", "Equal groups: exactly in the middle."], cross(["group 1", 20], 35, ["group 2", 40])),
        q("14ac4149-02a3-4852-8c76-d63b9a7c441c", after(cross(["3 values", 5], 8.5, ["7 values", 10])), { faster: "The gap is 5. It moves 7/10 of the way from 5: 8.5." }),
        q("3d3d2880-dec0-4957-b291-33538ccdaf8c", after(cross(["22 students", 140], 146.72, ["28 students", 152])), { faster: r`$140 + 12 \times \frac{28}{50} = 146.72$.` }),
        q("26e2a25a-8ac6-4777-855c-007c29027b42", after(cross(["A", 65], 67, ["B", 70])), { trap: "2 : 3 is turned over. 67 is nearer A, so A is the bigger class." }),
      ],
      build: [
        idea("The ratio of the sizes", r`\frac{n_1}{n_2} = \frac{\bar x_2 - \bar x}{\bar x - \bar x_1}`, ["Each group gets the OTHER group's gap.", "Then share the total in that ratio."], cross(["girls", 48], 58, ["boys", 62])),
        q("a4ab3ded-c501-488f-8763-7658eb4bf82b", after(cross(["girls", 55], 60, ["boys", 70])), { trap: "2 : 1 is turned over. Boys are the smaller group." }),
        q("4cb0d4b1-b8f2-4a7e-a03d-d73d92e47e5a", after(cross(["girls", 24], 30, ["boys", 32])), { faster: "Girls : boys = 2 : 6 = 1 : 3. So 25 girls." }),
        q("986ab707-c6f7-4c49-a911-8da5e33ef641", after(cross(["girls", 40], 46, ["boys", 50])), { faster: "Boys : girls = 3 : 2, so 60 and 40." }),
        q("416ba14b-be21-446f-9204-1b9aa903fb50", { faster: "Gaps from 58: +120 + 1100 − 900 = 320. School IV is 8 below, so x = 320 ÷ 8 = 40." }),
      ],
      exam: [
        q("2bffac93-d8ab-4d7e-a9bb-386321ee329a", after(bars(["1st six", [[5, "five"], [1, "6th"]]], ["last six", [[5, "five"], [1, "6th"]]])), { faster: "6 × 10.5 + 6 × 11.5 − 11 × 11 = 11." }),
        q("773baf5a-fd7c-4883-afe4-a8a5fd0f8139", after(cross(["new 5", 17], 18.5, ["old 15", 19])), { faster: "15 students drop 0.5 each. 5 new ones give 7.5: 18.5 − 1.5 = 17." }),
        q("dc1a9b61-91b4-4a00-aaa7-e7b890bba254", { faster: "Boys are 0.2 above, 4 of them. 3 girls share 0.8 below: 4.33." }),
        challenge("43077c78-d446-4550-ad88-f050be54d324", { faster: "X : Y = 3 : 4 and Y : Z = 4 : 5. Sizes 3, 4, 5." }),
      ],
      close: [
        wrong("Average the averages", "Means 140 and 152, so together 146", "Unequal groups: weight them. Here 146.72.", cross(["22 students", 140], 146.72, ["28 students", 152])),
        recap("Weighted mean = all totals ÷ all people.", "Nearer mean means the bigger group.", "Ratio of sizes: cross the gaps.", "Rest of a group: total minus parts."),
        ...homework("dc0e54b8-d521-44c6-8002-0a4c6576d026", "f863890a-e424-4000-bc17-e08ecbddc6f0", "0942b17c-cd88-4bee-b148-d74a1b4e989b", "f6e5e2c4-7b81-4197-898f-d188c806c15d", "4b44447b-78a2-42e1-bd95-ebc61197254d"),
      ],
    },
    {
      title: "Consecutive numbers and rates",
      goal: "Use the middle term, and average a price by what was bought.",
      recall: [
        ask("Middle", "Mean of 7, 9, 11, 13, 15?", "11.", "The middle one.", after(level([["7", 7], ["9", 9], ["11", 11], ["13", 13], ["15", 15]], "11"))),
        ask("Odd numbers", "Mean of the first 3 odd numbers 1, 3, 5?", "3.", undefined, after(level([["1", 1], ["3", 3], ["5", 5]], "3"))),
      ],
      basic: [
        ask("Longer list", "The mean of 5 in a row is 10. Two more are added at the end. Mean now?", "11.", "Numbers 8 to 14.", after(level([["8", 8], ["9", 9], ["10", 10], ["11", 11], ["12", 12], ["13", 13], ["14", 14]], "11"))),
        idea("Equal steps", r`\text{mean} = \frac{\text{first} + \text{last}}{2}`, ["Equal steps: mean is the middle.", "First n odd numbers: mean n.", "First n even numbers: mean n + 1."], level([["2", 2], ["4", 4], ["6", 6], ["8", 8]], "5")),
        q("09a63b53-049e-4f3d-ade7-227bc276da75", after(level([["x", 2], ["x+2", 4], ["x+4", 6], ["x+6", 8], ["x+8", 10]])), { trap: "m − 1 forgets that the terms go up by 2." }),
        q("8a85c262-d9e9-4cc8-ac1a-fe33d147019b", { faster: "Each even number is 1 more than an odd number." }),
        q("c31633e1-47f2-4481-af43-9083217ef7b4", after(bars(["odd mean", [[100, "100"]]], ["even mean", [[101, "101"]]])), { trap: "M + 1 is the wrong way: odd numbers are smaller." }),
        q("a8a4dad2-27a1-4b5c-bcd9-a39b14456a0d", { trap: "60 adds 5. The largest is 4 places after the middle.", faster: "55 + 4 = 59." }),
      ],
      build: [
        ask("Not equal steps", "Mean of 4, 6, 8, 9, 10? Is it first plus last over 2?", "7.4. No, that would give 7.", undefined, after(level([["4", 4], ["6", 6], ["8", 8], ["9", 9], ["10", 10]], "7.4"))),
        q("92f6bed1-baf7-46c8-b234-f951a54cf0f2", { trap: "x + 4 adds the count. Half the count moves the mean." }),
        q("230ef4a6-bac2-4367-8864-534b62c4ef3e", { trap: "7 and 5 numbers: weight each list by its own count." }),
        q("930ab4a6-be72-415f-abc1-6156abe36ae3", { trap: "Composites are not equally spaced. Add all ten: 112." }),
        q("b5d92dcf-8e35-418f-94fb-da265e13bef7", after(bars(["30 days", [[5, "5 Sun"], [25, "25 other days"]]])), { trap: "276 counts 4 Sundays. Saturday start gives 5." }),
      ],
      exam: [
        q("b96f4f89-8856-4fcf-a4f4-70440517ab61", { faster: "Take m = 1, n = 3: mean 5/3. Only one option gives it." }),
        q("b3bd65a1-2d04-4412-ae8c-fb31dbf113da", { faster: "Try 30: 100 rupees buy 80 pencils, so 1.25 each." }),
        challenge("c56e94b2-080c-4ed8-87f4-80225b4c0eeb", { faster: "You only need: is d − c bigger than b − a? Statement I answers it." }),
      ],
      close: [
        wrong("First plus last", "Mean of 4, 6, 8, 9, 10 is (4 + 10) ÷ 2 = 7", "Only for equal steps. Add: 37 ÷ 5 = 7.4.", level([["4", 4], ["6", 6], ["8", 8], ["9", 9], ["10", 10]], "7.4")),
        recap("Equal steps: mean is the middle.", "First n odd: n. First n even: n + 1.", "Average price = money ÷ things.", "Check the list has equal steps."),
        ...homework("6bb9f6fb-0c28-46f2-8b3a-59115cba4a79", "494a0bb5-94ef-4185-bbca-f75423e1361c", "922cbd3a-375d-4652-9759-e0d0695e8dfa", "dd0022fd-276e-4bb5-b97b-edfa7c697a34", "805d1dd8-86e4-4623-a332-3e6a458b3369"),
      ],
    },
  ]
);

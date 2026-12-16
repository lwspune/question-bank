import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_DA_GRAPHS_NOTE: SubtopicNote = {
  subtopicName: "Tables and Bar Graphs",
  title: "Tables and Bar Graphs",
  oneLineDefinition:
    "A table lists values in rows and columns, and a bar graph shows each value as the height of a bar against a scale; read the right value first, then compare or add.",
  whyItMatters:
    "All ten questions of the chapter are on this page. Five come with a table of temperatures and five with a bar graph. Three read one value or pick the highest or lowest, five find how much more, lower or further one value is, and two add values to a total.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais6dagr-read",
      name: "Reading a table and a bar graph",
      intuition:
        "A table is like a register: find the row (the name) and the column (what is measured), and the value sits where they meet. A bar graph shows the same kind of facts as bars: the taller the bar, the bigger the value. To read a bar, look across from its top to the scale on the side.",
      definition:
        "- In a **table**, find the **row** you want, then the **column**. Read the value where they cross.\n" +
        "- Check the column heading: a table can have two columns for different times, like **3 AM** and **3 PM**.\n" +
        "- **Highest, warmest, most** mean the **largest** number. **Lowest, coolest, fewest** mean the **smallest** number.\n" +
        "- In a **bar graph**, first find the **gap between two grid lines** (it may be 5 or 10, not 1).\n" +
        "- A bar stopping **halfway** between two lines shows the number halfway between them.",
      formula: {
        label: "Value of a bar",
        latex: "\\text{value} = \\text{lines above zero} \\times \\text{gap between two lines}",
        symbols: [
          { symbol: "lines above zero", meaning: "how many grid lines the top of the bar has climbed" },
          { symbol: "gap", meaning: "how much the scale goes up from one grid line to the next" },
        ],
      },
      authoredExample: {
        prompt:
          "A bar graph shows the number of cars sold. Its grid lines are marked 0, 10, 20, 30 and 40. The Monday bar stops exactly at the 30 line, and the Tuesday bar stops halfway between the 10 line and the 20 line. How many cars were sold on each day, and on which day were more sold?",
        steps: [
          "The scale goes up by 10 from one line to the next.",
          "Monday's bar stops at the 30 line, so 30 cars were sold on Monday.",
          "Tuesday's bar stops halfway between 10 and 20, so it shows 15 cars.",
          "30 is more than 15, so more cars were sold on Monday.",
        ],
        answer: "Monday 30, Tuesday 15; more on Monday",
      },
      selfCheckExample: {
        prompt:
          "At noon the temperatures were Delhi 31.4 °C, Shimla 18.2 °C, Pune 29.7 °C and Leh 9.5 °C. Which city was the warmest?",
        steps: ["Warmest means the largest number. 31.4 is larger than 29.7, 18.2 and 9.5."],
        answer: "Delhi",
      },
      practiceSet: [
        { prompt: "In a test Anu scored 42, Bala 38, Chitra 45 and Dev 40. Who scored the lowest?", answer: "Bala (38)" },
        { prompt: "A bar graph has grid lines every 4 units, starting at 0. A bar stops at the third line above 0. What value does the bar show?", answer: "3 × 4 = 12" },
        { prompt: "On a bar graph with grid lines at 0, 20, 40 and 60, a bar stops halfway between the 40 line and the 60 line. What value does the bar show?", answer: "50" },
        { prompt: "The rainfall in four months was June 21.5 cm, July 30.2 cm, August 28.9 cm and September 12.4 cm. Which month had the least rainfall?", answer: "September" },
      ],
      pyqExampleId: "3b1fec26-1673-4f9a-9272-4e8b73897902",
      traps: [
        {
          title: "Reading the wrong column",
          body: "When a table gives temperatures at 3 AM and at 3 PM, a question about 3 AM must be answered from the 3 AM column only.",
        },
        {
          title: "Taking coolest as the biggest number",
          body: "Coolest means the lowest temperature, so pick the smallest number in the column, not the largest.",
        },
        {
          title: "Counting each grid line as 1",
          body: "If the scale reads 0, 5, 10, 15, each line adds 5. A bar three lines up shows 15, not 3.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6dagr-diff",
      name: "How much more, how much less",
      intuition:
        "To see how much more one value is than another, take the smaller from the larger. It is the same when a question asks how much a value must rise to reach a target: the rise is the gap between where it is now and where it must get to.",
      definition:
        "- **How much more / higher / lower / fewer**: larger value − smaller value.\n" +
        "- **How much must it rise to reach a target**: target − present value.\n" +
        "- With decimals, **line up the decimal points** before you take away (\\(29.9 - 26.6 = 3.3\\)).\n" +
        "- Read both values first, then subtract once.",
      formula: {
        label: "Difference",
        latex: "\\text{Difference} = \\text{larger} - \\text{smaller} \\qquad \\text{Rise needed} = \\text{target} - \\text{present value}",
        symbols: [
          { symbol: "larger, smaller", meaning: "the two values read from the table or graph" },
          { symbol: "target", meaning: "the value it must reach" },
        ],
      },
      authoredExample: {
        prompt:
          "A bar graph shows the trees planted by three classes: Class A 35, Class B 20 and Class C 28. How many more trees did Class A plant than Class B? How many more trees must Class C plant to reach 50?",
        steps: [
          "Class A and Class B: \\(35 - 20 = 15\\) more trees.",
          "Class C must reach 50 from 28: \\(50 - 28 = 22\\) more trees.",
        ],
        answer: "15 more; 22 more",
      },
      selfCheckExample: {
        prompt: "A town read 14.6 °C at 6 AM and 27.3 °C at 2 PM. By how many degrees did the temperature rise?",
        steps: ["Line up the decimal points: \\(27.3 - 14.6 = 12.7\\)."],
        answer: "12.7 °C",
      },
      practiceSet: [
        { prompt: "In a school, 46 students chose cricket and 29 chose football. How many more students chose cricket?", answer: "46 − 29 = 17" },
        { prompt: "A city was 18.4 °C at night. By how many degrees must the temperature rise to reach 30 °C?", answer: "30 − 18.4 = 11.6" },
        { prompt: "At 3 AM Town P read 15.2 °C and Town Q read 9.7 °C. How much lower was Town Q?", answer: "15.2 − 9.7 = 5.5 °C" },
        { prompt: "A bar graph shows 24 visitors on Monday and 31 visitors on Tuesday. How many fewer visitors came on Monday?", answer: "31 − 24 = 7" },
      ],
      pyqExampleId: "53b26a05-f44b-491e-acf5-14edd13d18da",
      traps: [
        {
          title: "Not lining up the decimal points",
          body: "29.9 − 26.6 is 3.3, not 3 or 33. Write one number under the other with the decimal points in a line.",
        },
        {
          title: "Giving the present value as the rise",
          body: "A temperature of 21.6 °C must rise 40 − 21.6 = 18.4 degrees to reach 40 °C. The answer is the gap, not 21.6.",
        },
        {
          title: "Mixing up the two times",
          body: "When a question asks for the difference at 3 AM and at 3 PM, find one difference from the 3 AM column and a separate one from the 3 PM column.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais6dagr-total",
      name: "Totals from a graph",
      intuition:
        "When every child in a class chooses exactly one activity, the bars together count the whole class. So the total number of children is all the bars added up. The least popular choices are simply the shortest bars.",
      definition:
        "- **Total** = add the values of **every** bar (or every row).\n" +
        "- Count the bars first, so that none is missed when you add.\n" +
        "- **Most popular** = the **tallest** bar; **least popular** = the **shortest** bar.\n" +
        "- **The 2 least popular** = the two shortest bars: add just those two.",
      formula: {
        label: "Total",
        latex: "\\text{Total} = \\text{value}_1 + \\text{value}_2 + \\dots + \\text{value}_n",
        symbols: [{ symbol: "value₁ … valueₙ", meaning: "the value shown by each bar" }],
      },
      authoredExample: {
        prompt:
          "A bar graph shows the fruit chosen by each child in a class: Apple 9, Banana 14, Mango 17 and Grapes 6. How many children are in the class? How many children chose the two least popular fruits?",
        steps: [
          "There are 4 bars. Total: \\(9 + 14 + 17 + 6 = 46\\) children.",
          "The two shortest bars are Grapes (6) and Apple (9).",
          "Together: \\(6 + 9 = 15\\) children.",
        ],
        answer: "46 children; 15 children",
      },
      selfCheckExample: {
        prompt: "A library lent 23 books on Monday, 18 on Tuesday and 27 on Wednesday. How many books did it lend in all?",
        steps: ["Add all three days: \\(23 + 18 + 27\\)."],
        answer: "68",
      },
      practiceSet: [
        { prompt: "In a class vote, Rani got 12 votes, Sam 17, Tara 9 and Uday 14. How many votes were cast in all?", answer: "52" },
        { prompt: "In a class vote, Rani got 12 votes, Sam 17, Tara 9 and Uday 14. How many votes did the two least popular candidates get together?", answer: "Tara and Rani: 9 + 12 = 21" },
        { prompt: "Class 5A has 20 boys and 25 girls, and Class 5B has 18 boys and 22 girls. How many children are there in the two classes together?", answer: "85" },
        { prompt: "A shop sold 15, 22, 0 and 13 kites on four days. How many kites did it sell in all?", answer: "50" },
      ],
      pyqExampleId: "b334e813-3efe-4ad4-951a-46fc77e4aed8",
      traps: [
        {
          title: "Taking the tallest bars for least popular",
          body: "Least popular means the fewest children, so it is the shortest bars, not the tallest.",
        },
        {
          title: "Missing a bar in the total",
          body: "A graph with five activities needs five numbers in the sum. Count the bars, then count the numbers you added.",
        },
      ],
    },
  ],
};

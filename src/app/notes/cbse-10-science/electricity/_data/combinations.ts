import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_EL_COMBINATIONS_NOTE: SubtopicNote = {
  subtopicName: "Resistors in Series and Parallel",
  title: "Resistors in Series and Parallel",
  oneLineDefinition:
    "In series the same current flows through every resistor and the resistances add, Rs = R1 + R2 + R3; in parallel every resistor has the same potential difference and the reciprocals add, 1/Rp = 1/R1 + 1/R2 + 1/R3, which is why houses are wired in parallel.",
  whyItMatters:
    "80 questions, sixty-one of them from the board papers, the most of any page in this chapter. A circuit to reduce was set every year from 2022 to 2026: find the total resistance, the current from the battery and the potential difference across one resistor, or arrange given resistors to make a given value. Why homes use parallel wiring is the reasoning question.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsel-series",
      name: "Resistors in series",
      intuition:
        "Resistors in series are like toll booths one after another on a single road: every car passes every booth, so the delays add up, and the same number of cars passes each booth.",
      definition:
        "- In **series**, resistors are joined **end to end**, so there is only **one path** for the current.\n" +
        "- The **current is the same** through every resistor (and every bulb, whatever its wattage).\n" +
        "- The **potential difference divides**: \\(V = V_1 + V_2 + V_3\\), and the largest resistor gets the largest share, \\(V_1 = IR_1\\).\n" +
        "- Equivalent resistance: \\(R_s = R_1 + R_2 + R_3\\). It is **larger than the largest** single resistance.\n" +
        "- n identical resistors R in series give nR.\n" +
        "- Bulbs rated 4 V in series on a 240 V supply: 240 ÷ 4 = 60 bulbs, so each gets its rated voltage.",
      formula: {
        label: "Series combination",
        latex: "R_s = R_1 + R_2 + R_3, \\qquad I \\text{ same}, \\qquad V = V_1 + V_2 + V_3",
      },
      authoredExample: {
        prompt: "A lamp of 30 Ω and a conductor of 6 Ω are joined in series to a 9 V battery. Find the total resistance, the current, and the potential difference across each.",
        steps: [
          "\\(R_s = 30 + 6 = 36\\ \\Omega\\).",
          "\\(I = \\dfrac{V}{R_s} = \\dfrac{9}{36} = 0.25\\) A.",
          "Lamp: \\(V_1 = 0.25 \\times 30 = 7.5\\) V; conductor: \\(V_2 = 0.25 \\times 6 = 1.5\\) V. Check: 7.5 + 1.5 = 9 V.",
        ],
        answer: "36 Ω; 0.25 A; 7.5 V across the lamp, 1.5 V across the conductor",
      },
      selfCheckExample: {
        prompt: "A 12 V battery is joined in series with resistors of 1 Ω, 2 Ω, 3 Ω and 18 Ω. How much current flows through the 18 Ω resistor?",
        steps: [
          "\\(R_s = 1 + 2 + 3 + 18 = 24\\ \\Omega\\).",
          "\\(I = \\dfrac{12}{24} = 0.5\\) A, the same through every resistor.",
        ],
        answer: "0.5 A",
      },
      practiceSet: [
        { prompt: "Two LED bulbs of 12 W and 6 W are in series. The 12 W bulb carries 0.06 A. What does the 6 W bulb carry?", answer: "0.06 A (same current in series)" },
        { prompt: "Resistors of 3 Ω and 6 Ω are in series with a 6 V battery. Find the current.", answer: "About 0.67 A" },
        { prompt: "In series, which quantity is the same for every resistor?", answer: "The current" },
        { prompt: "How many 4 V, 6 W bulbs in series work properly on 240 V?", answer: "60" },
      ],
      pyqExampleId: "928db4bd-c69d-4fcc-9519-6e8dbc06cae6",
      traps: [
        {
          title: "A brighter bulb carries more current in series",
          body: "In series every bulb carries the same current, whatever its wattage (board 2023, twice).",
        },
        {
          title: "Same potential difference in series",
          body: "In series the current is the same and the potential difference divides; in parallel it is the other way round (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsel-parallel",
      name: "Resistors in parallel",
      intuition:
        "Resistors in parallel are like extra lanes opened side by side: each lane is a new path, so the road as a whole lets more traffic through and the total resistance drops.",
      definition:
        "- In **parallel**, resistors are connected **between the same two points**, so each gets the **same potential difference**.\n" +
        "- The **current divides**: \\(I = I_1 + I_2 + I_3\\), with the **largest current through the smallest resistor**, \\(I_1 = \\dfrac{V}{R_1}\\).\n" +
        "- Equivalent resistance: \\(\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}\\). It is **smaller than the smallest** single resistance.\n" +
        "- For two resistors: \\(R_p = \\dfrac{R_1 R_2}{R_1 + R_2}\\). n identical resistors R in parallel give R/n.\n" +
        "- 1 Ω in parallel with \\(10^6\\) Ω is just under 1 Ω: a huge resistor in parallel hardly matters.\n" +
        "- A wire of resistance R **cut into n equal parts** joined in parallel: each part is R/n, so \\(R_p = \\dfrac{R}{n^2}\\) and \\(\\dfrac{R}{R_p} = n^2\\).",
      formula: {
        label: "Parallel combination",
        latex: "\\dfrac{1}{R_p} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}, \\qquad V \\text{ same}, \\qquad I = I_1 + I_2 + I_3",
      },
      authoredExample: {
        prompt: "Resistors of 2 Ω, 3 Ω and 6 Ω are joined in parallel across a 6 V battery. Find the equivalent resistance and the current from the battery.",
        steps: [
          "\\(\\dfrac{1}{R_p} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{3 + 2 + 1}{6} = 1\\), so \\(R_p = 1\\ \\Omega\\).",
          "\\(I = \\dfrac{V}{R_p} = \\dfrac{6}{1} = 6\\) A.",
          "Check: currents 3 A, 2 A and 1 A add up to 6 A.",
        ],
        answer: "1 Ω; 6 A",
      },
      selfCheckExample: {
        prompt: "A wire of resistance R is cut into three equal parts, which are joined in parallel. Find the new resistance.",
        steps: [
          "Each part has resistance R/3.",
          "Three equal resistors R/3 in parallel give \\(\\dfrac{R/3}{3} = \\dfrac{R}{9}\\).",
        ],
        answer: "R/9",
      },
      practiceSet: [
        { prompt: "How many 176 Ω resistors in parallel carry 5 A on a 220 V line?", answer: "4" },
        { prompt: "Judge the equivalent resistance of 1 Ω and 10⁶ Ω in parallel.", answer: "Just under 1 Ω" },
        { prompt: "Find Rp for 3 Ω and 6 Ω in parallel.", answer: "2 Ω" },
        { prompt: "A wire of resistance R is cut into five equal parts joined in parallel. Find R/R'.", answer: "25" },
      ],
      pyqExampleId: "f1ae392b-1a49-4ba1-8e08-3a71fe83ebe7",
      traps: [
        {
          title: "R/R' = 3 for three parts in parallel",
          body: "Cutting makes each part R/3, and joining three in parallel divides again by 3: R' = R/9, so R/R' = 9 (board 2025).",
        },
        {
          title: "Adding the reciprocals and stopping",
          body: "1/Rp is the sum; turn it upside down at the end to get Rp.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsel-networks",
      name: "Mixed networks, and the largest and smallest values",
      intuition:
        "A tangled circuit is just series and parallel pieces nested inside each other. Collapse the innermost group into one resistor, redraw, and repeat until one resistor is left.",
      definition:
        "- **Reduce step by step:** find a group that is purely series or purely parallel, replace it by one equivalent resistor, redraw, and repeat.\n" +
        "- Then use \\(I = \\dfrac{V}{R_{eq}}\\) for the battery current, and \\(V = IR\\) on each part for the potential differences.\n" +
        "- For n identical resistors R: the **maximum** is **all in series**, nR; the **minimum** is **all in parallel**, R/n. So \\(\\dfrac{R_s}{R_p} = n^2\\).\n" +
        "- **Making a value** from three resistors of 6 Ω: two in parallel (3 Ω) plus one in series gives **9 Ω**; two in series (12 Ω) in parallel with one gives **4 Ω**.\n" +
        "- Four equal resistors R forming a **square**: between **opposite corners**, two paths of 2R in parallel give R; between **adjacent corners**, R in parallel with 3R gives \\(\\dfrac{3R}{4}\\).",
      formula: {
        label: "Identical resistors",
        latex: "R_{\\max} = nR \\ \\text{(series)}, \\qquad R_{\\min} = \\dfrac{R}{n} \\ \\text{(parallel)}, \\qquad \\dfrac{R_s}{R_p} = n^2",
      },
      authoredExample: {
        prompt: "A 10 Ω resistor is joined in series with a parallel pair of 10 Ω and 15 Ω, across a 12 V battery. Find the total resistance, the battery current and the potential difference across the parallel pair.",
        steps: [
          "Parallel pair: \\(R_p = \\dfrac{10 \\times 15}{10 + 15} = 6\\ \\Omega\\).",
          "Total: \\(R = 10 + 6 = 16\\ \\Omega\\); \\(I = \\dfrac{12}{16} = 0.75\\) A.",
          "Across the pair: \\(V = I R_p = 0.75 \\times 6 = 4.5\\) V.",
        ],
        answer: "16 Ω; 0.75 A; 4.5 V",
      },
      selfCheckExample: {
        prompt: "How would you join three 10 Ω resistors to get 15 Ω?",
        steps: [
          "Two 10 Ω in parallel give 5 Ω.",
          "Add the third in series: 5 + 10 = 15 Ω.",
        ],
        answer: "Two in parallel, the third in series with them",
      },
      practiceSet: [
        { prompt: "Find the maximum and minimum resistance from five resistors of 1/5 Ω each.", answer: "1 Ω (series) and 1/25 Ω (parallel)" },
        { prompt: "Four 8 Ω resistors give Rs in series and Rp in parallel. Find Rs/Rp.", answer: "16" },
        { prompt: "How can 2 Ω, 3 Ω and 6 Ω give a total of 4 Ω?", answer: "3 Ω and 6 Ω in parallel (2 Ω), in series with 2 Ω" },
        { prompt: "Four 12 Ω resistors form a square. Find the resistance between two adjacent corners.", answer: "9 Ω" },
      ],
      pyqExampleId: "88f7e126-5ef9-4e72-b45c-e8144890720a",
      traps: [
        {
          title: "Minimum resistance from five 10 Ω resistors",
          body: "All five in parallel give 10/5 = 2 Ω, not 1/50 Ω (board 2024).",
        },
        {
          title: "Adding series and parallel parts in one step",
          body: "Collapse each parallel group to its own Rp first, then add the series parts.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsel-house-wiring",
      name: "Series or parallel at home",
      intuition:
        "If the lights in your house were in series, switching off the fan would plunge the whole house into darkness. Parallel wiring gives each appliance its own path and its own switch.",
      definition:
        "- **Series is not used** for domestic circuits: one fault or switch-off **breaks the whole circuit**, the voltage is **shared**, and every device must carry the **same current**, though a heater and a bulb need very different currents.\n" +
        "- **Parallel** wiring: each appliance gets the **full mains voltage (220 V)**; each can be **switched on and off independently**; a **fault in one** does not stop the others; each draws the current it needs; the **total resistance is lower**.\n" +
        "- In parallel, switching on more appliances draws **more total current** from the mains.\n" +
        "- In a series string, if one bulb fuses, all go out; in parallel, the rest keep glowing.",
      table: {
        columns: ["Basis", "Series", "Parallel"],
        rows: [
          { cells: ["Voltage across each device", "Shared", "Full supply voltage"] },
          { cells: ["Current", "Same for all", "Each draws what it needs"] },
          {
            cells: ["One bulb fuses", "All go off", "Others keep working"],
            noteAmber: "Board 2023: three 100 W bulbs in series and three in parallel; only the parallel set keeps glowing after one fuses.",
          },
          { cells: ["Switching", "All together", "Each separately"] },
          { cells: ["Total resistance", "High", "Low"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the series arrangement not used for domestic circuits?", answer: "One fault breaks the whole circuit, the voltage is shared, and all devices get the same current" },
        { prompt: "List three advantages of parallel wiring.", answer: "Full voltage to each, independent switching, one fault does not stop the others" },
        { prompt: "How should a heater, a bulb and a fan be connected to the mains?", answer: "In parallel" },
        { prompt: "What happens to the current drawn from the mains as more appliances are switched on in parallel?", answer: "It increases" },
      ],
      pyqExampleId: "579de718-a66e-4f11-83e0-4af8a7cbbfbc",
      traps: [
        {
          title: "Parallel wiring has higher total resistance",
          body: "Adding devices in parallel lowers the total resistance and raises the total current.",
        },
      ],
    },
  ],
};

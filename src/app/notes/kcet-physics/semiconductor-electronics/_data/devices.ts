import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_SC_DEVICES_NOTE: SubtopicNote = {
  subtopicName: "Diodes and Logic Gates",
  title: "Diodes and Logic Gates",
  oneLineDefinition:
    "The junction and its bias, diodes in circuits, and gates made from other gates.",
  whyItMatters:
    "10 questions, 2 from 2026 and 3 from 2024. Compare the potentials of the two ends.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpsc-junction",
      name: "p-n junction and bias",
      intuition:
        "A diode is a one-way door. A higher potential on the p-side pushes the door open. A higher potential on the n-side presses it shut.",
      definition:
        "- Depletion region: no free electrons and no holes, only fixed ions.\n" +
        "- Forward bias: p at higher potential than n. The region gets thinner, current flows.\n" +
        "- Reverse bias: n at higher potential. The region gets wider, almost no current.\n" +
        "- Barrier: about 0.7 V for Si, 0.3 V for Ge.\n" +
        "- In the metal wires only free electrons move.",
      visualizationSlug: "cet-diode-bias",
      formula: {
        label: "Forward bias",
        latex: "V_p>V_n",
      },
      authoredExample: {
        prompt: "A diode has its p-side at \\(-3\\) V. For which potentials of the n-side does it conduct, if it is ideal?",
        steps: [
          "\\(V_n<-3\\) V.",
        ],
        answer: "Below −3 V, for example −8 V",
      },
      selfCheckExample: {
        prompt: "The p-side is at 2 V and the n-side at 6 V. Which bias is it?",
        steps: [
          "\\(V_p<V_n\\).",
        ],
        answer: "Reverse",
      },
      practiceSet: [
        { prompt: "Resistance of an ideal diode in forward bias?", answer: "Zero" },
        { prompt: "Which bias makes the depletion region wider?", answer: "Reverse" },
        { prompt: "Direction of the field in the depletion region?", answer: "From n to p" },
        { prompt: "Diffusion current: carriers move from high to low?", answer: "Concentration" },
      ],
      pyqExampleId: "87509313-f140-44f2-8302-20f9dffb78fc",
      traps: [
        {
          title: "Negative numbers",
          body: "\\(-20\\) V is lower than \\(-10\\) V. So the p-side is lower, and the diode is reverse biased. Both ends may be positive or negative. Only the difference counts.",
        },
        {
          title: "Arsenic or indium",
          body: "Arsenic makes X n-type. The \\(+\\) plate at the n-side means reverse bias. Find the types first, then look at the battery.",
        },
        {
          title: "Holes stay inside",
          body: "Holes exist only in the semiconductor. In the connecting wire only free electrons flow.",
        },
        {
          title: "Empty, but with ions",
          body: "\"Neither free electrons nor holes\" is right. The fixed ions remain, and they make the barrier.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpsc-circuits",
      name: "Diode circuits and rectifiers",
      intuition:
        "Decide for each diode: open or closed. A closed door is a gap in the circuit, an open one is a plain wire. Then the circuit has only cells and resistors.",
      definition:
        "- Forward diode with barrier: \\(I=\\dfrac{E-V_b}R\\).\n" +
        "- Ideal: forward a wire, reverse a gap.\n" +
        "- Half-wave: 50 pulses per second at 50 Hz. Full-wave: 100.\n" +
        "- In a full-wave rectifier each diode conducts once in a cycle.\n" +
        "- Zener diode (reverse): constant \\(V_Z\\), \\(I_Z=\\dfrac{V_0-V_Z}{R_s}-I_L\\).",
      visualizationSlug: "cet-rectifier-waves",
      formula: {
        label: "Forward diode",
        latex: "I=\\dfrac{E-V_b}{R}",
      },
      authoredExample: {
        prompt: "A 9 V supply feeds a Zener diode of 6 V through \\(150\\ \\Omega\\). The load beside the diode takes 5 mA. Find the current in the diode.",
        steps: [
          "\\(\\dfrac{3}{150}=20\\) mA.",
          "\\(20-5\\).",
        ],
        answer: "15 mA",
      },
      selfCheckExample: {
        prompt: "A cell of 2 V, an ideal diode in reverse and \\(10\\ \\Omega\\) are in series. Find the current.",
        steps: [
          "The diode is a gap.",
        ],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Full-wave output at 60 Hz: pulses per second?", answer: "120" },
        { prompt: "What smooths the output of a rectifier?", answer: "A capacitor" },
        { prompt: "Barrier 0.7 V, E = 3.7 V, R = 1 kΩ: I?", answer: "3 mA" },
        { prompt: "Zener diode used as?", answer: "Voltage regulator" },
      ],
      pyqExampleId: "3d8ad069-1a0e-4e6d-993f-729db7708245",
      traps: [
        {
          title: "Subtract the barrier",
          body: "\\(\\dfrac{5.7}0=1.14\\) mA was printed. The resistor gets only 5 V, so 1 mA.",
        },
        {
          title: "One diode or the output",
          body: "Each diode conducts 50 times a second. 100 is the number of pulses at the output.",
        },
        {
          title: "Leave out the closed branch",
          body: "\\(D_1\\) and \\(D_2\\) point in opposite ways, so one \\(30\\ \\Omega\\) branch is dead: \\(\\dfrac3{30+70}=0.03\\) A.",
        },
        {
          title: "Zener",
          body: "KEA left the 2024 question on the Zener diode out of the marks, as outside the syllabus. Learn it last.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpsc-gates",
      name: "Logic gates",
      intuition:
        "A gate answers with 1 or 0. AND says 1 only if both inputs are 1. OR says 1 if at least one is. NOT turns the answer round. All others are built from these.",
      definition:
        "- NAND: \\(\\overline{AB}\\). NOR: \\(\\overline{A+B}\\).\n" +
        "- De Morgan: \\(\\overline{A+B}=\\bar A\\bar B\\), \\(\\overline{AB}=\\bar A+\\bar B\\).\n" +
        "- NOR with both inputs inverted: AND. NAND with both inverted: OR.\n" +
        "- NAND and NOR are universal gates.\n" +
        "- For a circuit, write the value after each gate for all four pairs of inputs.",
      formula: {
        label: "De Morgan",
        latex: "\\overline{\\bar A+\\bar B}=AB",
      },
      authoredExample: {
        prompt: "Both inputs of a NAND gate are inverted first. Which gate is the whole?",
        steps: [
          "\\(\\overline{\\bar A\\,\\bar B}=A+B\\).",
        ],
        answer: "OR",
      },
      selfCheckExample: {
        prompt: "The two inputs of a NAND gate are joined. What does it do?",
        steps: [
          "\\(\\overline{AA}=\\bar A\\).",
        ],
        answer: "NOT",
      },
      practiceSet: [
        { prompt: "NOR for (0,0)?", answer: "1" },
        { prompt: "NAND for (1,1)?", answer: "0" },
        { prompt: "OR for (1,0)?", answer: "1" },
        { prompt: "AND followed by NOT?", answer: "NAND" },
      ],
      pyqExampleId: "1c1742c5-d0a9-44ad-93b6-cddd2f3d1ea1",
      traps: [
        {
          title: "Small circles invert",
          body: "A circle at the output of a gate means NOT. In the 2022 figure both inputs and the output are inverted, and together they give AND.",
        },
        {
          title: "Can both be 1?",
          body: "In the 2023 circuit NOR and AND are never 1 at the same time. So the NAND after them gives 1 for all four inputs.",
        },
      ],
    },
  ],
};

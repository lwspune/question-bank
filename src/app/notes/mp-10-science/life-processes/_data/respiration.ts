import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Respiration: Releasing Energy from Glucose",
  oneLineDefinition:
    "Respiration oxidises glucose in the cells to release energy: the first step makes pyruvate in the cytoplasm, and with oxygen the pyruvate is broken down fully in the mitochondria.",
  whyItMatters:
    "4 questions. Three are one-mark parts: respiration as an oxidation (2023), where pyruvate is broken into carbon dioxide and water (2024), and respiration matched with an exothermic reaction (2026). The 2026 long answer asked three differences between aerobic and anaerobic respiration, with a one-mark part on tooth decay.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtslp-glucose-oxidation",
      name: "Breaking down glucose, step by step",
      intuition:
        "Burning sugar in a flame lets all its energy out at once as heat. A cell does the same oxidation in small, controlled steps, so the energy can be caught and used. The first step is the same in every cell; what follows depends on whether oxygen is there.",
      definition:
        "- Respiration is an **oxidation** of food, and it gives out energy, so it is an **exothermic** reaction.\n" +
        "- **Step 1, in the cytoplasm:** glucose (a six-carbon molecule) is broken into **pyruvate** (a three-carbon molecule). No oxygen is needed.\n" +
        "- **With oxygen, in the mitochondria:** pyruvate is broken into carbon dioxide and water, releasing a lot of energy. This is aerobic respiration.\n" +
        "- **Without oxygen, in yeast:** pyruvate becomes ethanol and carbon dioxide (fermentation).\n" +
        "- **Short of oxygen, in our muscles:** pyruvate becomes lactic acid, whose build-up causes cramps.\n" +
        "- The energy released is stored as **ATP**, the energy currency of the cell.",
      formula: {
        label: "Aerobic respiration overall",
        latex: "\\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2 \\rightarrow 6\\text{CO}_2 + 6\\text{H}_2\\text{O} + \\text{energy}",
      },
      authoredExample: {
        prompt: "Copy and complete the three pathways: glucose → pyruvate → (a) in yeast, (b) in a muscle short of oxygen, (c) in the mitochondria. Say where each happens.",
        steps: [
          "Glucose → pyruvate happens first, in the cytoplasm of every cell.",
          "(a) Yeast, no oxygen: pyruvate → ethanol + carbon dioxide + energy, in the cytoplasm.",
          "(b) Muscle short of oxygen: pyruvate → lactic acid + energy, in the cytoplasm.",
          "(c) With oxygen: pyruvate → carbon dioxide + water + energy, in the mitochondria.",
        ],
        answer: "(a) ethanol and carbon dioxide; (b) lactic acid; (c) carbon dioxide and water, with the most energy",
      },
      selfCheckExample: {
        prompt: "After a long run a girl feels a cramp in her calf. What has collected in the muscle, and why?",
        steps: [
          "Running fast, the muscle used oxygen faster than the blood could bring it.",
          "Short of oxygen, the muscle cells turned pyruvate into lactic acid.",
          "The lactic acid collecting in the muscle causes the cramp.",
        ],
        answer: "Lactic acid, made when the muscle was short of oxygen",
      },
      practiceSet: [
        { prompt: "Which cell part completes aerobic respiration?", answer: "The mitochondria" },
        { prompt: "Is respiration an exothermic or an endothermic reaction?", answer: "Exothermic: it releases energy" },
        { prompt: "How many carbon atoms does one pyruvate molecule have?", answer: "Three" },
        { prompt: "Name the energy currency of the cell.", answer: "ATP" },
      ],
      pyqExampleId: "c4150d9e-3cc9-46b1-839a-d7b15d582c51",
      traps: [
        {
          title: "Respiration called a reduction",
          body: "Glucose is OXIDISED in respiration; reduction of carbon dioxide happens in photosynthesis. The two are easily swapped in an MCQ.",
        },
        {
          title: "Pyruvate broken down in the cytoplasm",
          body: "Glucose becomes pyruvate in the cytoplasm, but the breakdown of pyruvate into carbon dioxide and water is in the MITOCHONDRIA.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-with-without-oxygen",
      name: "Aerobic and anaerobic respiration",
      intuition:
        "With oxygen, the cell takes glucose apart completely and gets the full value. Without oxygen it can only take it apart half way, so it gets much less energy and leaves a by-product such as alcohol or lactic acid.",
      definition:
        "- **Aerobic respiration** uses oxygen; **anaerobic respiration** goes on without it.\n" +
        "- For three marks, give three points that each name BOTH sides, as in the table below.\n" +
        "- **Tooth decay** (often added to this question as a one-mark part): bacteria in the mouth act on sugar and food bits left on the teeth and make acids. Once the pH in the mouth falls below 5.5, the acid softens the enamel. Brushing after meals removes the sticky plaque before the acid forms.",
      table: {
        columns: ["Point", "Aerobic respiration", "Anaerobic respiration"],
        rows: [
          { cells: ["Oxygen", "Needed", "Not needed"] },
          { cells: ["Where", "Cytoplasm, then mitochondria", "Cytoplasm only"] },
          { cells: ["Products", "Carbon dioxide and water", "Ethanol and carbon dioxide (yeast), or lactic acid (muscle)"] },
          { cells: ["Breakdown of glucose", "Complete", "Partial"] },
          { cells: ["Energy released", "Much more", "Much less"] },
        ],
      },
      practiceSet: [
        { prompt: "Name one organism that respires anaerobically.", answer: "Yeast" },
        { prompt: "Why does anaerobic respiration release less energy?", answer: "Glucose is broken down only partly" },
        { prompt: "Below what pH of the mouth does tooth decay start?", answer: "5.5" },
      ],
      pyqExampleId: "d44cfa66-f556-4846-a0aa-82fea8b053a5",
      traps: [
        {
          title: "Anaerobic always makes alcohol",
          body: "Only yeast makes ethanol. Our muscles, short of oxygen, make lactic acid instead.",
        },
        {
          title: "Tooth decay blamed on sugar alone",
          body: "Sugar does not dissolve the enamel by itself. Bacteria turn the sugar into ACID, and the acid does the damage.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_RESPIRATION_NOTE: SubtopicNote = {
  subtopicName: "Respiration",
  title: "Aerobic and Anaerobic Respiration, and Breathing",
  oneLineDefinition:
    "In every cell, glucose is first broken into pyruvate in the cytoplasm; with oxygen, the mitochondria break pyruvate into carbon dioxide and water and release much energy, while without oxygen it becomes ethanol or lactic acid with less energy.",
  whyItMatters:
    "2 questions. In 2024 the paper asked the product of the first step of respiration in the cytoplasm and two differences between aerobic and anaerobic respiration. In 2026 it asked whether a human or a fish breathes faster, and why.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktslp-pathways",
      name: "The three pathways of breaking down glucose",
      intuition:
        "Every cell starts the same way, cutting glucose in half to pyruvate. What happens next depends on oxygen: with plenty, the cell burns pyruvate fully and gets lots of energy; without it, the cell takes a short cut and gets far less.",
      definition:
        "- **Step 1, in the cytoplasm, in all organisms:** glucose (six carbons) is broken into **pyruvate** (three carbons).\n" +
        "- **Without oxygen, in yeast:** pyruvate gives **ethanol and carbon dioxide** (fermentation). This is **anaerobic** respiration.\n" +
        "- **Lack of oxygen, in our muscle cells:** pyruvate gives **lactic acid**. Its build-up causes cramps.\n" +
        "- **With oxygen, in the mitochondria:** pyruvate is broken into **carbon dioxide and water**. This is **aerobic** respiration and releases a lot more energy.\n" +
        "- The energy released is used to make **ATP**, the energy currency of the cell, from ADP and inorganic phosphate.",
      formula: {
        label: "Break-down of glucose",
        latex: "\\text{glucose} \\xrightarrow{\\text{cytoplasm}} \\text{pyruvate} \\begin{cases} \\xrightarrow{\\text{no O}_2,\\ \\text{yeast}} \\text{ethanol} + \\text{CO}_2 + \\text{energy} \\\\ \\xrightarrow{\\text{lack of O}_2,\\ \\text{muscle}} \\text{lactic acid} + \\text{energy} \\\\ \\xrightarrow{\\text{O}_2,\\ \\text{mitochondria}} \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{energy} \\end{cases}",
      },
      authoredExample: {
        prompt: "Yeast is added to sugar solution in a test tube closed with a cork, and the gas formed is led through a bent tube into lime water. What happens to the lime water, what else forms in the tube, and which kind of respiration is this?",
        steps: [
          "Inside the closed tube there is almost no air, so the yeast respires without oxygen.",
          "Glucose from the sugar is first broken into pyruvate in the cytoplasm.",
          "In yeast, without oxygen, pyruvate gives ethanol and carbon dioxide.",
          "The carbon dioxide turns the lime water milky. The ethanol stays in the tube and can be smelt.",
        ],
        answer: "The lime water turns milky (carbon dioxide); ethanol forms; this is anaerobic respiration (fermentation)",
      },
      practiceSet: [
        { prompt: "What are the products when yeast breaks down pyruvate without oxygen?", answer: "Ethanol and carbon dioxide" },
        { prompt: "In which cell organelle does aerobic respiration finish?", answer: "Mitochondria" },
        { prompt: "What is called the energy currency of the cell?", answer: "ATP" },
      ],
      pyqExampleId: "11e32f81-5963-451a-96e2-c674f6eda9ad",
      traps: [
        {
          title: "Saying the first step needs oxygen",
          body: "Glucose to pyruvate happens in the cytoplasm in every organism, with or without oxygen. Only the next step differs.",
        },
        {
          title: "A difference stated for one side only",
          body: "Each difference must name both: aerobic needs oxygen, anaerobic does not; aerobic gives carbon dioxide and water, anaerobic gives ethanol and carbon dioxide or lactic acid; aerobic releases much more energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-breathing",
      name: "Breathing on land and in water",
      intuition:
        "Water holds far less oxygen than air. An animal that takes its oxygen from water has to move much more of it past its gills, so it breathes much faster.",
      definition:
        "- Animals on land take oxygen from the **air**; animals in water take the **oxygen dissolved in water**.\n" +
        "- The amount of dissolved oxygen is **fairly low** compared with the oxygen in air, so the **rate of breathing in aquatic organisms is much faster** than in land organisms.\n" +
        "- **Fish** take in water through the mouth and force it past the **gills**, where blood takes up the dissolved oxygen.\n" +
        "- **Humans:** air passes through the nostrils, pharynx, larynx and trachea (kept open by rings of cartilage) into the lungs. The tubes end in **alveoli**, balloon-like sacs with thin walls and many blood vessels, where gases are exchanged.\n" +
        "- Breathing in: the ribs lift and the diaphragm flattens, the chest cavity grows, and air is sucked into the lungs.",
      table: {
        columns: ["Point", "Fish (aquatic)", "Human (terrestrial)"],
        rows: [
          { cells: ["Source of oxygen", "Oxygen dissolved in water", "Oxygen in air"] },
          { cells: ["Organ of exchange", "Gills", "Lungs (alveoli)"] },
          { cells: ["Rate of breathing", "Much faster", "Slower"] },
        ],
      },
      practiceSet: [
        { prompt: "What are the balloon-like structures at the ends of the air tubes in the lungs called?", answer: "Alveoli" },
        { prompt: "What keeps the trachea from collapsing?", answer: "Rings of cartilage" },
        { prompt: "What happens to the diaphragm when we breathe in?", answer: "It flattens, making the chest cavity larger" },
      ],
      pyqExampleId: "31b112d4-df10-41da-9a3e-e2e0e9fba9c5",
      traps: [
        {
          title: "The reason left out",
          body: "Saying 'fish breathe faster' gets only part of the marks. Give the reason: water holds much less dissolved oxygen than air holds.",
        },
        {
          title: "Breathing and respiration treated as one",
          body: "Breathing moves air or water past the lungs or gills. Respiration is the break-down of food in cells to release energy.",
        },
      ],
    },
  ],
};

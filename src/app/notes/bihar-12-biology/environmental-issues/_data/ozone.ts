import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_EI_OZONE_NOTE: SubtopicNote = {
  subtopicName: "Ozone Depletion in the Stratosphere",
  title: "Ozone Depletion in the Stratosphere",
  oneLineDefinition:
    "The ozone layer in the stratosphere absorbs harmful UV-B rays; chlorine set free from CFCs breaks ozone down, and the layer's thickness is measured in Dobson units.",
  whyItMatters:
    "2 Bihar Board questions: a 2-mark answer on the Dobson unit (2024) and a Section A MCQ on the substance most harmful to the ozone layer (2025). Learn the unit, how CFCs destroy ozone, and what UV-B does to the skin, the eyes and DNA.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbei-dobson",
      name: "The ozone layer and the Dobson unit",
      intuition:
        "Press all the ozone above your head into one layer of pure gas at ground-level pressure, and it would be only a few millimetres thick.",
      definition:
        "- **Good ozone** is the ozone of the upper atmosphere, the **stratosphere**. It acts as a **shield** that absorbs **ultraviolet (UV) radiation** from the sun. **Bad ozone** is ozone in the lower atmosphere, the troposphere, where it harms plants and animals.\n" +
        "- In the stratosphere ozone is formed all the time by the action of UV rays on molecular oxygen, and is broken back into molecular oxygen. The two processes stay in balance.\n" +
        "- The total ozone in a column of air from the ground to the top of the atmosphere is measured in **Dobson units (DU)**.\n" +
        "- **1 DU** is a layer of pure ozone **0.01 mm thick** at standard temperature and pressure (0°C and 1 atmosphere).\n" +
        "- A healthy ozone layer is about **300 DU**, which is only about 3 mm of pure ozone. An area where it falls below **220 DU** is called an **ozone hole**; the largest forms over **Antarctica**.",
      formula: {
        label: "Thickness of pure ozone from a Dobson reading",
        latex: "\\(t = \\text{DU} \\times 0.01\\ \\text{mm}\\)",
        symbols: [
          { symbol: "\\(t\\)", meaning: "thickness of the column's ozone as a pure layer at standard temperature and pressure" },
          { symbol: "\\(\\text{DU}\\)", meaning: "the reading in Dobson units" },
        ],
      },
      authoredExample: {
        prompt:
          "An ozone station reads a column of 280 DU. How thick would this ozone be as a pure layer at standard temperature and pressure?",
        steps: [
          "Given: ozone column = 280 DU.",
          "Formula: \\(t = \\text{DU} \\times 0.01\\ \\text{mm}\\).",
          "Substitution: \\(t = 280 \\times 0.01\\ \\text{mm} = 2.8\\ \\text{mm}\\).",
          "Answer: 2.8 mm of pure ozone.",
        ],
        answer: "2.8 mm",
      },
      selfCheckExample: {
        prompt:
          "In spring a station over Antarctica reads 150 DU. Find the thickness of pure ozone, and say whether the area counts as an ozone hole.",
        steps: [
          "\\(t = 150 \\times 0.01\\ \\text{mm} = 1.5\\ \\text{mm}\\).",
          "An ozone hole is an area below 220 DU, and 150 DU is below that.",
        ],
        answer: "1.5 mm; yes, it is an ozone hole",
      },
      practiceSet: [
        {
          prompt: "A pure ozone layer is 3.2 mm thick at standard temperature and pressure. What is its reading in Dobson units?",
          answer: "\\(\\dfrac{3.2}{0.01} = 320\\ \\text{DU}\\)",
        },
        {
          prompt: "In which layer of the atmosphere is 'good' ozone found?",
          answer: "The stratosphere",
        },
        {
          prompt: "Below what Dobson reading is an area called an ozone hole?",
          answer: "220 DU",
        },
      ],
      pyqExampleId: "c548e7a1-ffc3-44b9-b78b-67737893bd03",
      traps: [
        {
          title: "A Dobson unit is a thickness",
          body: "The Dobson unit gives the total ozone in a column of air as the thickness of a pure ozone layer at standard temperature and pressure. Calling it a unit of ozone concentration in ppm loses the mark.",
        },
        {
          title: "Ground-level ozone is not the shield",
          body: "Ozone in the troposphere is 'bad ozone' that harms plants and animals. Only the ozone of the stratosphere shields us from UV rays.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbei-cfc",
      name: "How CFCs destroy ozone, and the harm of UV-B",
      intuition:
        "A chlorine atom works like a pair of scissors that never wears out: it cuts one ozone molecule after another.",
      definition:
        "- **Chlorofluorocarbons (CFCs)**, sold as **freons**, are used as refrigerants in fridges and air conditioners and in aerosol sprays. CFCs released at the ground drift up to the stratosphere.\n" +
        "- There, **UV rays** split **chlorine atoms** off them. A chlorine atom breaks ozone into molecular oxygen and is set free again, so it acts as a **catalyst** and is **not used up**. One atom destroys many ozone molecules, and the damage keeps going for years.\n" +
        "- The two steps: \\(\\text{Cl} + \\text{O}_3 \\rightarrow \\text{ClO} + \\text{O}_2\\), then \\(\\text{ClO} + \\text{O} \\rightarrow \\text{Cl} + \\text{O}_2\\).\n" +
        "- Sulphur dioxide and carbon dioxide are air pollutants, but they do not destroy the ozone of the stratosphere.\n" +
        "- **UV-B** has a shorter wavelength than UV-A and does more harm. It damages **DNA** and can cause **mutations**. In the skin it causes ageing, damage to skin cells and several kinds of **skin cancer**.\n" +
        "- The **cornea** of the eye absorbs UV-B. A high dose inflames the cornea, causing **snow-blindness** and **cataract**, and can damage the cornea for good.\n" +
        "- The **Montreal Protocol**, signed at Montreal in Canada in **1987** and in force from **1989**, is the international treaty to control ozone-depleting substances.",
      table: {
        columns: ["What is harmed", "How it is harmed"],
        rows: [
          {
            cells: ["The ozone layer", "Chlorine set free from CFCs (freons) breaks ozone into molecular oxygen"],
            noteAmber: "Board 2025 asked which substance is most harmful to the ozone layer.",
          },
          { cells: ["DNA", "Damaged by UV-B, which can cause mutations"] },
          { cells: ["Skin", "Ageing, damage to skin cells and skin cancers"] },
          { cells: ["Eye", "The cornea is inflamed: snow-blindness and cataract"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Explain why a ban on CFC sprays does not heal the ozone layer at once.",
        steps: [
          "CFCs already released take years to reach the stratosphere, and they last there for a long time.",
          "Each chlorine atom set free acts as a catalyst and is not used up, so it keeps breaking ozone.",
        ],
        answer: "Chlorine from CFCs already in the air keeps destroying ozone for years, because it is not used up",
      },
      practiceSet: [
        {
          prompt: "Name the treaty signed in 1987 to control ozone-depleting substances.",
          answer: "The Montreal Protocol",
        },
        {
          prompt: "Which part of the eye absorbs UV-B, and what does a high dose cause?",
          answer: "The cornea; its inflammation causes snow-blindness and cataract.",
        },
        {
          prompt: "Why is a chlorine atom said to act as a catalyst in ozone depletion?",
          answer: "It breaks ozone and is set free again, so it is not used up and destroys many ozone molecules.",
        },
      ],
      pyqExampleId: "549c89af-7c4f-495a-8179-1dcd04cb21c4",
      traps: [
        {
          title: "CO₂ warms, CFCs thin the ozone",
          body: "Carbon dioxide is the main greenhouse gas, but it does not destroy ozone. CFCs (freons) do both: they thin the ozone layer and add to global warming.",
        },
        {
          title: "An ozone hole is not empty air",
          body: "An ozone hole is an area where the ozone layer is much thinner than normal, below 220 DU, and the largest forms over Antarctica. It is not a place with no ozone at all.",
        },
      ],
    },
  ],
};

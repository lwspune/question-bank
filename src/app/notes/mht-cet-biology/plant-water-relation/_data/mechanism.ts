import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_PW_MECHANISM_NOTE: SubtopicNote = {
  subtopicName: "Mechanism of Absorption of Water",
  title: "Mechanism of Water Absorption: Passive, Active and Facilitated Diffusion",
  oneLineDefinition:
    "Passive absorption pulled by transpiration and active absorption pushed by root pressure, the osmotic and non-osmotic kinds, and facilitated diffusion through aquaporins and ion channels.",
  whyItMatters:
    "8 questions: six from 2026 and two from 2025. The shifts ask the driving force of passive absorption (transpiration pull), the share absorbed passively (98%), when it runs, active absorption against the DPD gradient with ATP, the drop in active uptake without oxygen, a match of theories with their scientists, and what facilitated diffusion does and does not need.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbpw-passive-active",
      name: "Passive and active absorption side by side",
      intuition:
        "Passive absorption is water being sucked up a straw by the leaves; the root just lets it through. Active absorption is the root itself pumping, which costs it energy and mostly happens at night when the leaves stop sucking.",
      definition:
        "- **Passive absorption** is absorption **through** the roots, not by them. The **driving force is transpiration pull** in the leaves; rapid transpiration puts the xylem under tension, which is passed down to the roots.\n" +
        "- It follows the **DPD gradient**, uses **no ATP**, so respiration is not affected. About **98%** of all the water a plant absorbs is taken up passively.\n" +
        "- Passive absorption runs **by day** while transpiration goes on and **stops at night** when transpiration stops.\n" +
        "- **Active absorption** is due to the activity of root cells. The **driving force is root pressure** built up in living root cells.\n" +
        "- It usually happens **at night**, when stomata are closed. Water moves **against the DPD gradient**, so **ATP** from respiration is spent.",
      table: {
        columns: ["Feature", "Passive absorption", "Active absorption"],
        rows: [
          { cells: ["Driving force", "Transpiration pull", "Root pressure"], pyqExampleId: "03fb147e-0ccc-48ca-bb18-95091ccb2761" },
          { cells: ["Direction", "Along the DPD gradient", "Against the DPD gradient"] },
          { cells: ["ATP spent", "None", "Yes, from respiration"] },
          { cells: ["Share of water absorbed", "About 98%", "The small remainder"], pyqExampleId: "a7746c8f-e11c-4b52-bb02-f778d451e45e" },
          {
            cells: ["When", "Day, while transpiration goes on", "Usually night, stomata closed"],
            noteAmber: "21 April 2026 Shift II: passive absorption runs by day and stops at night, both statements true.",
            pyqExampleId: "de35f9d2-d8c3-489e-b6c8-6c028cef539e",
          },
        ],
      },
      pyqExampleId: "6fe94929-8964-4da9-8e55-e5f359a5f502",
      selfCheckExample: {
        prompt: "A potted plant is kept in the dark overnight with its stomata closed. Which mode of water absorption still works, and what drives it?",
        steps: [
          "With stomata closed there is no transpiration, so passive absorption stops.",
          "Root cells can still absorb water by spending ATP, driven by root pressure.",
        ],
        answer: "Active absorption, driven by root pressure.",
      },
      practiceSet: [
        { prompt: "Does passive absorption change the rate of respiration in root cells?", answer: "No, it uses no ATP" },
        { prompt: "What is the driving force of active absorption of water?", answer: "Root pressure in living root cells" },
        { prompt: "Passive absorption is absorption by the roots or through the roots?", answer: "Through the roots" },
        { prompt: "In which mode do plants absorb most of their water?", answer: "Passive absorption" },
      ],
      traps: [
        {
          title: "Root pressure drives active, not passive",
          body: "For passive absorption, a student reaches for 'root pressure' because it sounds like the root's force. Passive absorption is pulled by **transpiration in the leaves**; root pressure drives **active** absorption.",
        },
        {
          title: "Against the gradient means energy",
          body: "Active absorption is **against** the DPD gradient **with** ATP. 'Along the gradient with ATP' and 'against the gradient without ATP' are the two half-right options.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-active-kinds",
      name: "Osmotic and non-osmotic absorption and who proposed what",
      intuition:
        "Active absorption comes in two flavours. In one, the root spends energy to build up salts so that water follows by osmosis. In the other, the root spends energy to drag water in directly, even against the gradient.",
      definition:
        "- **Osmotic absorption** (**Atkins and Priestley**, 1922): water enters the root xylem along an **osmotic gradient**. Energy is spent to set up the osmotic conditions, but the absorption itself does not use energy directly. A DPD gradient forms from the epiblema to the pericycle and root pressure pushes water into the xylem.\n" +
        "- **Non-osmotic absorption** (**Kramer and Thimann**, 1959): water is absorbed **against the concentration gradient**, using energy from **respiration directly**.\n" +
        "- Because it rests on respiration, active absorption **drops sharply** when roots are **short of oxygen**, at **low temperature**, or with **metabolic inhibitors**.\n" +
        "- The theories of ascent of sap from the same chapter: **capillarity** by **Boehm** (1863), **cohesion-tension** by **Dixon and Jolly** (1894).",
      table: {
        columns: ["Idea", "Proposed by"],
        rows: [
          { cells: ["Osmotic absorption", "Atkins and Priestley"] },
          { cells: ["Non-osmotic absorption", "Kramer and Thimann"] },
          { cells: ["Capillarity theory", "Boehm"] },
          { cells: ["Cohesion-tension theory", "Dixon and Jolly"] },
          { cells: ["Term DPD", "B. S. Meyer"] },
        ],
      },
      pyqExampleId: "e43b1e99-3862-493c-9eeb-19015acf7638",
      selfCheckExample: {
        prompt: "Roots of a plant are treated with a chemical that blocks respiration. Which kind of water absorption is hit first, and why?",
        steps: [
          "Non-osmotic absorption takes energy from respiration directly.",
          "Blocking respiration cuts that energy, so the uptake falls.",
        ],
        answer: "Active (non-osmotic) absorption, because it needs respiratory energy.",
      },
      practiceSet: [
        { prompt: "Who proposed the theory of osmotic absorption?", answer: "Atkins and Priestley" },
        { prompt: "Who put forward the cohesion-tension theory?", answer: "Dixon and Jolly" },
        { prompt: "Name the two scientists linked with non-osmotic absorption.", answer: "Kramer and Thimann" },
        { prompt: "Why does low soil temperature slow active absorption?", answer: "It lowers the rate of respiration" },
      ],
      traps: [
        {
          title: "Oxygen, not carbon dioxide",
          body: "When roots are deprived of **oxygen**, active absorption drops at once. Carbon dioxide, iron and manganese are the distractors.",
        },
        {
          title: "Pairs that get swapped",
          body: "Atkins and Priestley go with **osmotic**, Kramer and Thimann with **non-osmotic**. Dixon and Jolly belong to cohesion-tension, not to absorption.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbpw-facilitated",
      name: "Facilitated diffusion",
      intuition:
        "Fat-loving molecules slip straight through the oily membrane. Water-loving ones need a door. Facilitated diffusion is the membrane's set of doors: proteins that let substances through downhill, free of charge.",
      definition:
        "- **Facilitated diffusion** is the **passive** absorption of solutes **mediated by a carrier**.\n" +
        "- **Lipid-soluble** particles cross the lipoprotein membrane easily on their own. **Hydrophilic** solutes find it hard, so **their** diffusion has to be facilitated.\n" +
        "- **Membrane proteins** give the sites: **aquaporins** and **ion channels**.\n" +
        "- These proteins move substances **without any expenditure of energy**.\n" +
        "- A **concentration gradient** must be present.",
      table: {
        columns: ["Needed for facilitated diffusion", "Yes or no"],
        rows: [
          { cells: ["Concentration gradient", "Yes"] },
          { cells: ["Membrane proteins (aquaporins, ion channels)", "Yes"], pyqExampleId: "8113b72e-0603-4c45-b492-b8672849ab9a" },
          { cells: ["Expenditure of energy (ATP)", "No"] },
        ],
      },
      pyqExampleId: "aea746cf-808e-41fa-ad68-d361cd567510",
      selfCheckExample: {
        prompt: "Glucose, a water-loving molecule, enters a cell through a carrier protein from a region where it is more concentrated. Is this active transport or facilitated diffusion?",
        steps: [
          "It moves down its concentration gradient.",
          "A carrier is used but no energy is mentioned or needed.",
        ],
        answer: "Facilitated diffusion.",
      },
      practiceSet: [
        { prompt: "Name the membrane proteins through which water moves by facilitated diffusion.", answer: "Aquaporins" },
        { prompt: "Do lipid-soluble particles need facilitated diffusion to cross the membrane?", answer: "No, they diffuse through easily" },
        { prompt: "Is facilitated diffusion active or passive?", answer: "Passive" },
        { prompt: "What must exist across the membrane for facilitated diffusion to occur?", answer: "A concentration gradient" },
      ],
      traps: [
        {
          title: "A protein does not make it active",
          body: "Because it uses a membrane protein, students call facilitated diffusion 'active'. It is **passive**: no energy is spent.",
        },
      ],
    },
  ],
};

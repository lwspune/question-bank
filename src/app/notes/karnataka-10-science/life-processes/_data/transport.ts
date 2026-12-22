import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Plants",
  title: "Xylem, Transpiration and Translocation",
  oneLineDefinition:
    "Xylem carries water and minerals up from the roots, pushed by root pressure and pulled by transpiration through the stomata; phloem carries food made in the leaves to other parts in both directions, using energy from ATP.",
  whyItMatters:
    "3 questions. In 2023 a long answer asked the roles of xylem and phloem. In 2024 the paper asked how wastes are stored in old xylem and how the products of photosynthesis reach every part of the plant. A 2026 MCQ asked the role of stomata in moving water up.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslp-xylem",
      name: "Transport of water: root pressure and transpiration pull",
      intuition:
        "Water climbs a tall tree in two ways. The roots push it from below, and evaporation from the leaves sucks it from above, like drinking through a long straw.",
      definition:
        "- In **xylem**, the **vessels and tracheids** of roots, stems and leaves join into one continuous set of water channels.\n" +
        "- **Root pressure:** root cells take up ions from the soil. The difference in ion concentration makes water enter the root from the soil and pushes it up the xylem. Its effect matters most **at night**.\n" +
        "- **Transpiration:** the loss of water as vapour from the aerial parts of the plant, mostly through the **stomata**. The water lost is replaced from the xylem, which creates a **suction** that pulls water up.\n" +
        "- In the **day**, when the stomata are open, this **transpiration pull** is the main driving force for water in the xylem.\n" +
        "- Transpiration also helps in **temperature regulation**.",
      table: {
        columns: ["Force", "How it works", "When it matters most"],
        rows: [
          { cells: ["Root pressure", "Ions taken up by root cells draw water in and push it up", "At night"] },
          { cells: ["Transpiration pull", "Water evaporating through stomata creates suction from above", "In the day, with stomata open"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the two kinds of water-conducting elements in xylem.", answer: "Vessels and tracheids" },
        { prompt: "What is transpiration?", answer: "The loss of water as vapour from the aerial parts of the plant" },
        { prompt: "Which force moves water up the xylem mainly at night?", answer: "Root pressure" },
      ],
      pyqExampleId: "1d200f90-8f26-42ed-bec1-cb5d438d07ce",
      traps: [
        {
          title: "Transpiration called a waste of water only",
          body: "Transpiration does lose water, but it is also what pulls water and minerals up from the roots, and it cools the plant.",
        },
        {
          title: "Root pressure taken as the main force in the day",
          body: "Root pressure matters most at night. In the day the transpiration pull through open stomata is the major driving force.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-phloem",
      name: "Transport of food: translocation in phloem",
      intuition:
        "Phloem is a delivery service that runs on fuel. The plant spends ATP to load sugar into the phloem, water follows the sugar, and the pressure pushes the food to wherever it is needed.",
      definition:
        "- **Translocation:** the transport of the soluble products of photosynthesis from the leaves to other parts of the plant. It happens in the **phloem**.\n" +
        "- Phloem also carries amino acids and other substances, especially to storage organs (roots, fruits, seeds) and growing parts.\n" +
        "- It takes place in the **sieve tubes**, helped by **companion cells**, in **both upward and downward** directions.\n" +
        "- **How:** sucrose is moved into the phloem using energy from **ATP**. This raises the osmotic pressure, so water moves in. The pressure moves material to tissues with less pressure.\n" +
        "- So phloem moves food by the plant's needs: in spring, sugar stored in roots or stems goes up to buds that need energy to grow.\n" +
        "- Transport in xylem is largely explained by simple physical pressures; translocation in phloem **uses energy**.",
      table: {
        columns: ["Point", "Xylem", "Phloem"],
        rows: [
          { cells: ["Carries", "Water and minerals", "Food (sucrose), amino acids"] },
          { cells: ["Direction", "Upward, roots to leaves", "Upward and downward"] },
          { cells: ["Energy", "Largely simple physical pressures", "Uses energy from ATP"] },
        ],
      },
      practiceSet: [
        { prompt: "In which cells of phloem does translocation take place?", answer: "Sieve tubes, helped by companion cells" },
        { prompt: "Why does water move into the phloem after sucrose is loaded?", answer: "The sucrose raises the osmotic pressure of the tissue" },
        { prompt: "Where does stored sugar go in spring?", answer: "From roots or stems to the buds, which need energy to grow" },
      ],
      pyqExampleId: "4361b314-d90e-4cad-bc12-c6a487b7d03b",
      traps: [
        {
          title: "Phloem said to carry food only downward",
          body: "Translocation goes both upward and downward, to wherever food is needed, for example from roots to buds in spring.",
        },
        {
          title: "No energy mentioned",
          body: "Loading sucrose into the phloem uses energy from ATP. An answer that leaves this out misses the key step.",
        },
      ],
    },
  ],
};

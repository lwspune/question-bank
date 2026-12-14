import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_GM_KONKAN_NOTE: SubtopicNote = {
  subtopicName: "The Konkan Coast and the Ghats",
  title: "The Konkan Coast and the Ghats",
  oneLineDefinition:
    "The Konkan's boundaries and landforms, its creeks, sea forts and fishing ports in order along the coast, and the ghats that carry roads over the Sahyadri.",
  whyItMatters:
    "Fourteen questions in the bank, and five of them match a ghat with its road. Learn the ghats from north to south with the two places each joins, and the creeks and forts from south to north.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscggmko-coast",
      name: "The coast, its creeks and forts",
      intuition:
        "The Konkan is a narrow coastal strip cut by many creeks (खाडी), with a sea fort guarding many of them.",
      definition:
        "- The Konkan runs from the **Damanganga** river in the north to the **Terekhol** in the south.\n" +
        "- The low, flat land along the shore is **khalati** (खलाटी); the higher land inland, towards the Sahyadri, is **valati** (वलाटी).\n" +
        "- Creeks from **south to north**: **Terekhol**, **Vijaydurg**, **Dabhol**, **Rajapuri**. Creek and river: **Manori** with the Dahisar, **Bhatye** with the Kajali, **Jaitapur** with the Kajvi, **Dharamtar** with the Patalganga.\n" +
        "- Sea forts from **south to north**: **Sindhudurg**, **Vijaydurg**, **Janjira**.\n" +
        "- Fishing ports: **Dahanu** (Palghar), **Mahim** (Mumbai), **Dabhol** (Ratnagiri), **Vijaydurg** (Sindhudurg).",
      table: {
        columns: ["Subject", "Fact"],
        rows: [
          { cells: ["Konkan, north to south", "Damanganga to Terekhol"], pyqExampleId: "232f2b1f-6d0d-47a4-b384-4707a51bfe96" },
          { cells: ["Low flat shore land", "Khalati"], pyqExampleId: "725f0c0e-02d7-4c37-be25-359bb2df9f24" },
          { cells: ["Creeks, south to north", "Terekhol, Vijaydurg, Dabhol, Rajapuri"], pyqExampleId: "881c15ac-8e48-4281-b671-1736c903e57e" },
          { cells: ["Manori, Bhatye, Jaitapur, Dharamtar", "Dahisar, Kajali, Kajvi, Patalganga"], pyqExampleId: "e7b8ee0b-6177-4c6f-bd91-515d55bec46c" },
          { cells: ["Sea forts, south to north", "Sindhudurg, Vijaydurg, Janjira"], pyqExampleId: "09beafa1-f236-40a6-af3e-23234808e463" },
          { cells: ["Dahanu, Mahim, Dabhol, Vijaydurg", "Palghar, Mumbai, Ratnagiri, Sindhudurg"], pyqExampleId: "11be5527-655f-4341-8eb9-db8dad489887" },
        ],
      },
      pyqExampleId: "09beafa1-f236-40a6-af3e-23234808e463",
      selfCheckExample: {
        prompt: "Arrange Janjira, Sindhudurg and Vijaydurg from south to north.",
        steps: [
          "Sindhudurg is off Malvan, in the far south.",
          "Vijaydurg is further north in the same district's coast, and Janjira is off Murud in Raigad.",
        ],
        answer: "Sindhudurg, Vijaydurg, Janjira.",
      },
      practiceSet: [
        { prompt: "Which two rivers mark the northern and southern ends of the Konkan?", answer: "The Damanganga and the Terekhol" },
        { prompt: "What is the low, flat shore land of the Konkan called?", answer: "Khalati" },
        { prompt: "With which river is Dharamtar creek linked?", answer: "The Patalganga" },
      ],
      traps: [
        {
          title: "Khalati is low, valati is high",
          body: "The two Marathi words are offered together. **Khalati** is the **low** shore land; **valati** is the **higher** land inland.",
        },
        {
          title: "South to north starts at Terekhol",
          body: "Options start from **Rajapuri** or **Dabhol**. From the south the first creek is **Terekhol**, at the Goa border.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscggmko-ghats",
      name: "The ghats and their roads",
      intuition:
        "A ghat (घाट) is a pass that carries a road up the Sahyadri scarp from the Konkan to the plateau.",
      definition:
        "- From **north to south**: **Thal** Ghat (Mumbai to Nashik), **Malshej** Ghat (Thane to Ahmednagar), **Bor** Ghat (Mumbai to Pune), **Kumbharli** Ghat (Satara to Ratnagiri), **Amba** Ghat (Kolhapur to Ratnagiri), **Phonda** Ghat (Kolhapur to Panaji, into Sindhudurg), **Amboli** Ghat (Vengurla and Sawantwadi to Nipani).\n" +
        "- **Hanumante** Ghat carries the Kolhapur to Kudal road.\n" +
        "- On the plateau: **Diva** Ghat on the Pune to Baramati road and **Khambatki** Ghat on the Pune to Satara road.",
      table: {
        columns: ["Ghat", "Road"],
        rows: [
          { cells: ["Thal", "Mumbai to Nashik"], pyqExampleId: "7b9efaf3-9493-4e4b-a18d-565debefe1e9" },
          { cells: ["Malshej", "Thane to Ahmednagar"], pyqExampleId: "d7539e07-6c04-43bf-96e7-6d785fcbbf2f" },
          { cells: ["Bor", "Mumbai to Pune"], pyqExampleId: "7b9efaf3-9493-4e4b-a18d-565debefe1e9" },
          { cells: ["Kumbharli", "Satara to Ratnagiri"], pyqExampleId: "5ee3a15a-74aa-4f43-b989-57ecbc435a37" },
          { cells: ["Amba", "Kolhapur to Ratnagiri"], pyqExampleId: "896810b4-996a-4c6d-85a8-fe0b9b5fd702" },
          { cells: ["Phonda", "Kolhapur to Panaji"], pyqExampleId: "896810b4-996a-4c6d-85a8-fe0b9b5fd702" },
          { cells: ["Hanumante", "Kolhapur to Kudal"], pyqExampleId: "d7539e07-6c04-43bf-96e7-6d785fcbbf2f" },
          { cells: ["Diva; Khambatki", "Pune to Baramati; Pune to Satara"], pyqExampleId: "896810b4-996a-4c6d-85a8-fe0b9b5fd702" },
        ],
      },
      pyqExampleId: "aab67fab-6c61-47f1-8504-5dc4f71f2bf1",
      selfCheckExample: {
        prompt: "Put Amba, Thal, Amboli and Kumbharli Ghats in order from north to south.",
        steps: [
          "Thal is on the Nashik road in the north, and Kumbharli on the Satara road.",
          "Amba is on the Kolhapur road, and Amboli is in Sindhudurg in the far south.",
        ],
        answer: "Thal, Kumbharli, Amba, Amboli.",
      },
      practiceSet: [
        { prompt: "Which ghat carries the Mumbai to Nashik road?", answer: "Thal Ghat" },
        { prompt: "Which ghat joins Kolhapur and Panaji?", answer: "Phonda Ghat" },
        { prompt: "Which ghat is on the Pune to Satara road?", answer: "Khambatki Ghat" },
      ],
      traps: [
        {
          title: "Thal is Nashik, Bor is Pune",
          body: "The two Mumbai ghats are swapped in the options. **Thal** goes to **Nashik**; **Bor** goes to **Pune**.",
        },
        {
          title: "Amba and Phonda both start at Kolhapur",
          body: "**Amba** goes down to **Ratnagiri**; **Phonda** goes to **Panaji** through Sindhudurg. Read the far end of the road.",
        },
      ],
    },
  ],
};

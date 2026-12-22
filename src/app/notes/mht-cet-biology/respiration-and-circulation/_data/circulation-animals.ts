import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RC_CIRCULATION_ANIMALS_NOTE: SubtopicNote = {
  subtopicName: "Circulation in Animals",
  title: "Circulation in Animals: Open and Closed",
  oneLineDefinition:
    "Open and closed blood vascular systems, which animals have each, and single circulation in fish against double circulation in birds and mammals.",
  whyItMatters:
    "2 questions, both EASY, both from the 2026 shifts: which phyla besides vertebrates have a closed system, and which statements about an open system are right. The deciding facts are low against high pressure and the animal groups.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrc-open-closed",
      name: "Open and closed circulation",
      intuition:
        "In an open system the blood leaves the pipes and floods the body cavity, bathing the organs slowly. In a closed system it never leaves the pipes, so it can be pushed hard and fast.",
      definition:
        "From Annelida to Chordata, animals have **blood** pumped by a **heart** through **vessels**.\n" +
        "- **Open circulation:** blood flows through **body cavities (haemocoels)**; organs lie in the blood. Exchange is **direct between blood and cells**. Blood flows at **low pressure** and usually has **no respiratory pigment**, so it does not carry respiratory gases. Seen in **arthropods (cockroach) and most molluscs**.\n" +
        "- **Closed circulation:** blood stays inside **vessels** and never touches the cells; exchange is through an intermediate fluid, **lymph**. Blood flows at **high pressure** and carries a **respiratory pigment** such as haemoglobin. Seen in **all vertebrates, higher molluscs and annelids**.\n" +
        "- **Single circulation (fish):** blood passes the heart **once** per cycle; the heart pumps deoxygenated blood to the gills, so the fish heart is a **venous heart**.\n" +
        "- **Double circulation (birds, mammals, humans):** blood passes the heart **twice**: **pulmonary** (heart to lungs and back) and **systemic** (heart to the body and back).",
      table: {
        columns: ["Feature", "Open", "Closed"],
        rows: [
          { cells: ["Blood flows through", "Body cavities (haemocoel)", "Vessels only"] },
          { cells: ["Exchange", "Directly with cells", "Through lymph"], pyqExampleId: "cc6f0e33-4bd0-4244-9217-d645e6174a5a" },
          { cells: ["Pressure", "Low", "High"] },
          { cells: ["Respiratory pigment", "Usually absent", "Present (haemoglobin)"] },
          { cells: ["Animals", "Arthropods, most molluscs", "Vertebrates, annelids, higher molluscs"] },
        ],
      },
      pyqExampleId: "69bfbc01-da5a-4047-a7fa-7e207ab39556",
      selfCheckExample: {
        prompt: "Why does a fish heart hold only deoxygenated blood, while a human heart holds both kinds?",
        steps: [
          "A fish has single circulation: the heart pumps blood to the gills, and the oxygenated blood goes on to the body without coming back to the heart first.",
          "Humans have double circulation: blood returns from the lungs to the heart before it is pumped to the body.",
        ],
        answer: "In a fish's single circulation oxygenated blood never returns to the heart before reaching the body; in human double circulation it does.",
      },
      practiceSet: [
        { prompt: "In which circulation does blood go from the heart to the lungs and back?", answer: "Pulmonary circulation" },
        { prompt: "How many times does blood pass through the heart in one cycle in a bird?", answer: "Twice (double circulation)" },
        { prompt: "What intermediate fluid carries materials between blood and cells in a closed system?", answer: "Lymph" },
        { prompt: "What is the blood-filled body cavity of an open system called?", answer: "The haemocoel" },
      ],
      traps: [
        {
          title: "Arthropods are open",
          body: "Every option pairing **arthropods** with a closed system is wrong. Besides vertebrates, the closed groups are **annelids and higher molluscs**.",
        },
        {
          title: "Open means low pressure",
          body: "\"Blood flows with high pressure\" is a feature of the **closed** system. In an open system it is **low**.",
        },
      ],
    },
  ],
};

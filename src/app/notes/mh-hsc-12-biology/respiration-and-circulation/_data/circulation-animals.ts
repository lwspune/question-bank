import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RC_CIRCULATION_ANIMALS_NOTE: SubtopicNote = {
  subtopicName: "Circulation in Animals",
  title: "Circulation in Animals: Open and Closed, Single and Double",
  oneLineDefinition:
    "Open circulation in arthropods and molluscs, closed circulation in annelids and vertebrates, and single circulation in fish versus double circulation in birds and mammals.",
  whyItMatters:
    "Four exercise questions: open versus closed circulation, why closed is more efficient, the cockroach's system and which animal lacks closed circulation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrc-open-closed",
      name: "Open and closed circulation",
      intuition:
        "In open circulation blood is poured into a body cavity and soaks the organs. In closed circulation it stays inside pipes, so it can be pushed hard and sent exactly where needed.",
      definition:
        "- **Open circulation:** blood flows through body cavities (**haemocoel**) and bathes the organs directly; low pressure; usually **no respiratory pigment**, so it does not carry respiratory gases. Examples: **arthropods** (cockroach, butterfly) and molluscs.\n" +
        "- **Closed circulation:** blood flows **within vessels**; exchange with tissues is through **lymph**; **high pressure**; has respiratory pigments like **haemoglobin**. Examples: annelids, higher molluscs and all vertebrates. It is **more efficient**: faster, controlled flow under pressure.\n\n" +
        "Closed circulation is **single** or **double**:\n" +
        "- **Single** (fishes): blood passes through the heart **once** per cycle (heart, gills, body, heart). The fish heart carries only deoxygenated blood: a **venous heart**.\n" +
        "- **Double** (birds and mammals): blood passes through the heart **twice**: **pulmonary circulation** (heart, lungs, heart) and **systemic circulation** (heart, body, heart).",
      table: {
        columns: ["Feature", "Open", "Closed"],
        rows: [
          { cells: ["Blood flows in", "Body cavities (haemocoel)", "Vessels"], pyqExampleId: "bfc681e5-b52d-4e6b-bfff-2f368b435881" },
          { cells: ["Pressure", "Low", "High"], pyqExampleId: "936fdbf6-ec46-462a-b359-721786a1cffc" },
          { cells: ["Respiratory pigment", "Usually absent", "Present (haemoglobin)"] },
          { cells: ["Examples", "Cockroach, butterfly, molluscs", "Earthworm, shark, rabbit"], pyqExampleId: "2d383b64-719b-4458-b6a4-bcbf617a96db" },
        ],
      },
      pyqExampleId: "6c69a8a5-6f5f-4dc3-bd81-9801b9fed5a9",
      selfCheckExample: {
        prompt: "Which of earthworm, rabbit, butterfly and shark does not have closed circulation?",
        steps: ["Earthworm (annelid), rabbit and shark (vertebrates) have closed circulation.", "A butterfly is an arthropod."],
        answer: "The butterfly.",
      },
      practiceSet: [
        { prompt: "What kind of circulatory system does a cockroach have?", answer: "Open" },
        { prompt: "Why is the fish heart called a venous heart?", answer: "It carries only deoxygenated blood" },
        { prompt: "Name the two circuits of double circulation.", answer: "Pulmonary and systemic circulation" },
      ],
      traps: [
        {
          title: "Earthworm is closed",
          body: "An **earthworm** (annelid) has **closed** circulation, though it is an invertebrate. Insects are the open ones.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_TRANSPORT_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "Transportation in Human Beings: The Heart and Blood Vessels",
  oneLineDefinition:
    "Blood carries food, oxygen and wastes round the body; the heart is the pump, and arteries, veins and capillaries are the tubes.",
  whyItMatters:
    "1 question: a 2024 MCQ asking which system the human heart belongs to. The answer is circulation. A twin MCQ in 2025 asked the same of the kidney, so learn which organ goes with which life process, and keep the four chambers of the heart ready for a longer answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtslp-heart-pump",
      name: "The heart, the tubes and double circulation",
      intuition:
        "A town's water supply needs a pump, pipes to every house, and a way to fix a burst pipe. The body's transport system has the same three: the heart pumps, the blood vessels reach every tissue, and platelets plug a leak.",
      definition:
        "- **Blood** is a fluid connective tissue. Its **plasma** carries food, carbon dioxide and nitrogenous wastes in dissolved form; its **red blood corpuscles** carry oxygen.\n" +
        "- The **heart** is a muscular organ about as big as a fist, with **four chambers**. The wall between the right and left sides keeps oxygen-rich and carbon dioxide-rich blood apart.\n" +
        "- **Left side:** oxygen-rich blood from the lungs enters the left atrium, passes to the left ventricle, and is pumped to the body.\n" +
        "- **Right side:** deoxygenated blood from the body enters the right atrium, passes to the right ventricle, and is pumped to the lungs.\n" +
        "- Ventricles have **thicker** walls than atria because they pump blood out to the organs. **Valves** stop blood flowing backwards.\n" +
        "- Blood passes through the heart **twice** in each round of the body: this is **double circulation**, and it gives the body a very efficient supply of oxygen.\n" +
        "- **Platelets** help the blood clot at a wound. **Lymph** (tissue fluid) carries absorbed fat from the intestine and drains extra fluid back into the blood.",
      table: {
        columns: ["Blood vessel", "Carries blood", "Its wall"],
        rows: [
          { cells: ["Artery", "Away from the heart, under high pressure", "Thick and elastic"] },
          { cells: ["Vein", "Back to the heart, not under pressure", "Thinner, with valves for one-way flow"] },
          { cells: ["Capillary", "Through the tissues, between arteries and veins", "One cell thick, so materials pass across"] },
        ],
      },
      practiceSet: [
        { prompt: "Which chamber of the heart pumps oxygen-rich blood to the body?", answer: "The left ventricle" },
        { prompt: "Why do the ventricles have thicker walls than the atria?", answer: "They pump blood out into the organs" },
        { prompt: "What keeps blood in a vein flowing in one direction?", answer: "Valves" },
        { prompt: "Which vessels are only one cell thick?", answer: "Capillaries" },
      ],
      pyqExampleId: "5868d792-da36-470f-b7db-4bc9145c96f7",
      traps: [
        {
          title: "Heart put in the respiratory system",
          body: "The heart pumps blood, so it belongs to the CIRCULATORY (transport) system. The lungs are the organs of the respiratory system.",
        },
        {
          title: "Arteries always carry oxygen-rich blood",
          body: "Arteries are named for carrying blood AWAY from the heart. The artery from the right ventricle carries deoxygenated blood to the lungs.",
        },
      ],
    },
  ],
};

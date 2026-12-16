import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_SN_BODY_NOTE: SubtopicNote = {
  subtopicName: "The Human Body and Health",
  title: "The Human Body and Health",
  oneLineDefinition:
    "The body is built from cells, tissues and organs, each organ has its own job, and each disease has its own cause and way of spreading.",
  whyItMatters:
    "Seven questions are here: three EASY, three MODERATE and one HARD. Four are about the body (breathing, tissues, the stomach and the fastest-healing part) and three about health (a disease of dirty water, a disease of the brain, and what to drink after loose motions).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6snbo-organs",
      name: "Cells, tissues and organs",
      intuition:
        "A school has many teachers, and each teaches one subject, so the work is shared. The body works the same way: groups of cells form tissues, tissues form organs, and each organ does one main job.",
      definition:
        "- The **cell** is the smallest living unit of the body.\n" +
        "- A **tissue** is a group of similar cells that do one job together. Because different tissues do different jobs, the work of the body is shared out. This is called **division of labour**.\n" +
        "- Tissues join to make **organs**, like the heart and the stomach.\n" +
        "- The **stomach** churns food and mixes it with digestive juices. Most digestion is finished in the **small intestine**.\n" +
        "- Cuts on the **tongue** and inside the mouth heal faster than cuts on the skin, because these parts have a rich blood supply and stay moist with saliva.",
      table: {
        columns: ["Organ", "Main job"],
        rows: [
          { cells: ["Brain", "controls the whole body"] },
          { cells: ["Heart", "pumps blood to every part of the body"] },
          { cells: ["Lungs", "take in air when we breathe in and let it out when we breathe out"] },
          { cells: ["Stomach", "churns food and mixes it with digestive juices"] },
          { cells: ["Small intestine", "finishes digestion and takes food into the blood"] },
          { cells: ["Kidneys", "clean the blood and make urine"] },
          { cells: ["Skin", "the largest organ; covers the body and feels touch"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which organ pumps blood to every part of the body?",
        steps: ["Pumping blood is the heart's job."],
        answer: "The heart",
      },
      practiceSet: [
        { prompt: "Which organs clean the blood and make urine?", answer: "The kidneys" },
        { prompt: "What is a group of similar cells doing one job together called?", answer: "A tissue" },
        { prompt: "Which organ churns food and mixes it with digestive juices?", answer: "The stomach" },
        { prompt: "Which is the largest organ of the human body?", answer: "The skin" },
      ],
      pyqExampleId: "6decf4e2-2ca9-4858-8d0f-aac0a5097ff4",
      traps: [
        {
          title: "The right order: cell, tissue, organ",
          body: "Cells join to make tissues and tissues join to make organs. A tissue is a group of cells, not a group of organs.",
        },
        {
          title: "The stomach does not finish digestion",
          body: "The stomach churns food, but most digestion is finished in the small intestine.",
        },
        {
          title: "Heart and lungs",
          body: "The heart pumps blood. Breathing in and out is done by the lungs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6snbo-health",
      name: "Diseases and first care",
      intuition:
        "Every disease has a cause. Some germs come in dirty food and water, some are carried by mosquitoes, and some illnesses are not caught from anyone at all. Knowing the cause tells you how to stay safe.",
      definition:
        "- **Dirty food and water** spread cholera, typhoid and jaundice. Clean water, covered food and washing hands keep them away.\n" +
        "- **Mosquitoes** spread malaria (the female Anopheles mosquito) and dengue (the Aedes mosquito). Mosquito nets and no standing water keep them away.\n" +
        "- **Meningitis** is a disease of the brain: germs swell the coverings of the brain and spinal cord. **Migraine** is a kind of very bad headache.\n" +
        "- **Loose motions and vomiting** make the body lose water and salts. The patient is given **ORS**, or a pinch of salt and a spoonful of sugar mixed in a glass of clean, boiled water.",
      table: {
        columns: ["Disease", "Cause or how it spreads", "What it affects"],
        rows: [
          { cells: ["Cholera", "dirty food and water", "the stomach and intestines (loose motions)"] },
          { cells: ["Typhoid", "dirty food and water", "the intestines, with a long fever"] },
          { cells: ["Jaundice", "dirty food and water", "the liver (yellow eyes and skin)"] },
          { cells: ["Malaria", "the female Anopheles mosquito", "the blood, with fever and shivering"] },
          { cells: ["Dengue", "the Aedes mosquito", "fever and strong body pain"] },
          { cells: ["Meningitis", "germs", "the coverings of the brain and spinal cord"] },
          { cells: ["Diabetes", "not caught from anyone", "the sugar in the blood"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which mosquito spreads malaria?",
        steps: ["Malaria is spread by one kind of mosquito, the female Anopheles."],
        answer: "The female Anopheles mosquito",
      },
      practiceSet: [
        { prompt: "Which organ does jaundice affect?", answer: "The liver" },
        { prompt: "Which mosquito spreads dengue?", answer: "The Aedes mosquito" },
        { prompt: "Name a disease that spreads through dirty water.", answer: "Cholera (or typhoid, or jaundice)" },
        { prompt: "Diabetes affects the amount of what in the blood?", answer: "Sugar" },
      ],
      pyqExampleId: "e8c01690-78e3-46ab-b36f-ab6dc29fb25c",
      traps: [
        {
          title: "Plain water is not enough after loose motions",
          body: "The body loses salts as well as water. That is why the drink has salt and sugar in it.",
        },
        {
          title: "Malaria and dengue are not water diseases",
          body: "Malaria and dengue come from mosquito bites. Cholera, typhoid and jaundice come from dirty food and water.",
        },
        {
          title: "Migraine and meningitis",
          body: "Migraine is a very bad headache. Meningitis is an infection of the coverings of the brain.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_NU_BODY_NOTE: SubtopicNote = {
  subtopicName: "Food, Breathing and Excretion",
  title: "Food, Breathing and Excretion",
  oneLineDefinition:
    "Green plants make food with chlorophyll; our food is digested with the help of juices such as bile; the alveoli of the lungs exchange gases; and animals get rid of nitrogen waste as ammonia, urea or uric acid.",
  whyItMatters:
    "All six questions of the chapter are on this page: 4 EASY and 2 MODERATE, three from 2020 and three from 2026. Three are on food (the metal in chlorophyll, what bile does, and ORS), and three on breathing and waste (the pleura round the lungs, the alveoli, and how a tadpole and a frog remove nitrogen waste).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9nubo-food",
      name: "Making and digesting food",
      intuition:
        "A leaf is a small food factory: its green chlorophyll traps sunlight to make food from water and air. We cannot do that, so we eat, and our body breaks the food into small pieces the blood can carry. Different juices handle different foods.",
      definition:
        "- **Photosynthesis:** green plants make food (glucose, stored as starch) from **carbon dioxide** and **water**, using **sunlight** trapped by **chlorophyll**. Oxygen is given out.\n" +
        "- A chlorophyll molecule has **magnesium** at its centre. (**Iron** is in haemoglobin, the red pigment of blood.)\n" +
        "- **Saliva** in the mouth starts breaking down **starch** into sugar. The **stomach** digests proteins with its juices and acid.\n" +
        "- **Bile**, made in the **liver** (the largest gland) and stored in the gall bladder, helps digest **fats** by breaking them into tiny droplets.\n" +
        "- Digested food is absorbed in the **small intestine**; the **large intestine** absorbs water.\n" +
        "- In **diarrhoea** the body loses water and salts. **ORS** (**Oral Rehydration Solution**): boiled and cooled water with a pinch of salt and sugar.",
      table: {
        columns: ["Juice or part", "Job"],
        rows: [
          { cells: ["Saliva", "starch into sugar"] },
          { cells: ["Stomach juices", "digest proteins"] },
          { cells: ["Bile (from the liver)", "helps digest fats"] },
          { cells: ["Small intestine", "absorbs digested food"] },
          { cells: ["Large intestine", "absorbs water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which metal is found at the centre of a chlorophyll molecule?",
        steps: ["Chlorophyll has magnesium; haemoglobin has iron."],
        answer: "Magnesium",
      },
      practiceSet: [
        { prompt: "Which organ makes bile?", answer: "The liver" },
        { prompt: "Which juice in the mouth starts breaking down starch?", answer: "Saliva" },
        { prompt: "What is ORS made of?", answer: "Boiled and cooled water with a pinch of salt and sugar" },
        { prompt: "Which metal is present in haemoglobin?", answer: "Iron" },
      ],
      pyqExampleId: "3e798c49-7ac3-4f40-9b4a-ed3d020aaae1",
      traps: [
        {
          title: "Magnesium in chlorophyll, iron in blood",
          body: "Chlorophyll has magnesium at its centre. Iron belongs to haemoglobin in the blood.",
        },
        {
          title: "Bile is for fats",
          body: "Bile helps digest fats only. Starch is begun by saliva and proteins by the stomach's juices.",
        },
        {
          title: "Bile is made in the liver",
          body: "The gall bladder only stores bile. The liver makes it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9nubo-breathing",
      name: "Breathing and removing waste",
      intuition:
        "Air you breathe in travels down the windpipe into millions of tiny balloon-like sacs in the lungs. Their thin walls are wrapped in blood vessels, so oxygen slips into the blood and carbon dioxide slips out. Separately, the body must get rid of the nitrogen waste left over from proteins.",
      definition:
        "- Air passes from the **nostrils** through the **windpipe (trachea)** and its branches into the **lungs**. The **diaphragm** below the lungs helps us breathe.\n" +
        "- The lungs end in tiny air sacs, the **alveoli**, surrounded by blood vessels. Their job is the **exchange of gases**: oxygen into the blood, carbon dioxide out.\n" +
        "- Each lung is wrapped in a double membrane, the **pleura**. The **visceral pleura** covers the **surface of the lung**; the **parietal pleura** lines the **chest wall**.\n" +
        "- **Excretion** removes nitrogen waste. Animals that live in water, such as fish and **tadpoles**, remove it as **ammonia**. Humans and the **adult frog** remove it as **urea**. Birds, lizards and snakes remove it as **uric acid**.\n" +
        "- In humans the **kidneys** remove urea in the **urine**.",
      table: {
        columns: ["Animal", "Main nitrogen waste"],
        rows: [
          { cells: ["Fish, tadpole", "ammonia"] },
          { cells: ["Human, adult frog", "urea"] },
          { cells: ["Birds, lizards, snakes", "uric acid"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which membrane lines the inside of the chest wall around each lung?",
        steps: ["The pleura on the lung itself is visceral; the one on the chest wall is parietal."],
        answer: "The parietal pleura",
      },
      practiceSet: [
        { prompt: "In what form does a tadpole remove its nitrogen waste?", answer: "Ammonia" },
        { prompt: "In what form do birds remove their nitrogen waste?", answer: "Uric acid" },
        { prompt: "Which organs remove urea from the human body?", answer: "The kidneys" },
        { prompt: "What is the double membrane around each lung called?", answer: "The pleura" },
      ],
      pyqExampleId: "aa3f5cfb-3252-447d-9340-4034c27d78fb",
      traps: [
        {
          title: "Alveoli exchange gases",
          body: "The nose and windpipe carry and clean the air; the alveoli are where oxygen and carbon dioxide are exchanged with the blood.",
        },
        {
          title: "Tadpole ammonia, frog urea",
          body: "A tadpole lives in water and removes ammonia. The adult frog, partly on land, removes urea. The order is not the other way round.",
        },
        {
          title: "Visceral is on the lung",
          body: "The visceral pleura sticks to the lung's surface. The parietal pleura lines the chest wall.",
        },
      ],
    },
  ],
};

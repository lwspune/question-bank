import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_BLOOD_NOTE: SubtopicNote = {
  subtopicName: "Transportation in Human Beings",
  title: "Blood, the Heart and Double Circulation",
  oneLineDefinition:
    "Blood is a fluid connective tissue of plasma and cells that the heart pumps round the body, and in birds and mammals it passes through the heart twice in each round: double circulation.",
  whyItMatters:
    "6 questions. The MCQs ask what blood is and what it holds besides plasma (2025, 2026), which cells clot blood (2024), which animal lacks double circulation (2025) and to which system the heart belongs (2026). A 2024 short answer asked what the sinoauricular node is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-blood-parts",
      name: "What blood is made of",
      intuition:
        "Blood is a river with boats. The river is plasma, which carries dissolved food, carbon dioxide and wastes. The boats are the cells: red cells carry oxygen, white cells guard against germs, and platelets act as a repair team that plugs leaks.",
      definition:
        "- **Blood** is a **fluid connective tissue**: its cells float in a liquid matrix called **plasma**.\n" +
        "- **Plasma** carries food, carbon dioxide and nitrogenous wastes in dissolved form.\n" +
        "- **Red blood cells (RBC)** carry oxygen, using the pigment **haemoglobin**.\n" +
        "- **White blood cells (WBC)** fight germs and protect the body from infection.\n" +
        "- **Platelets** help the blood to **clot** at a cut and stop bleeding.\n" +
        "- **Lymph** (tissue fluid) is formed when some plasma, proteins and blood cells leak out of the capillaries. It is like plasma but colourless, carries digested fat from the intestine and drains extra fluid back into the blood.",
      table: {
        columns: ["Part of blood", "Job"],
        rows: [
          { cells: ["Plasma", "Carries dissolved food, CO₂ and nitrogenous wastes"] },
          { cells: ["Red blood cells", "Carry oxygen (haemoglobin)"] },
          { cells: ["White blood cells", "Fight infection"] },
          { cells: ["Platelets", "Clot the blood at a wound"] },
        ],
      },
      practiceSet: [
        { prompt: "Which part of blood carries oxygen?", answer: "Red blood cells" },
        { prompt: "What is the liquid part of blood called?", answer: "Plasma" },
        { prompt: "Which colourless fluid carries digested fat from the intestine?", answer: "Lymph" },
      ],
      pyqExampleId: "bb2aa95d-0edb-4d95-b675-68bdebf2fdf9",
      traps: [
        {
          title: "Blood called epithelium",
          body: "Blood is a CONNECTIVE tissue (a fluid one), because its cells lie in a matrix, the plasma. Epithelium is a covering tissue.",
        },
        {
          title: "WBC or RBC for clotting",
          body: "Clotting is the work of PLATELETS. Red cells carry oxygen and white cells fight germs.",
        },
        {
          title: "Picking one cell for \"apart from plasma\"",
          body: "Blood holds red cells, white cells and platelets, all three. When each option names one of them, the answer is \"all of these\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-double-circuit",
      name: "The heart and double circulation",
      intuition:
        "Think of two loops joined at the heart: a short loop to the lungs to pick up oxygen and a long loop to the body to deliver it. The four-chambered heart keeps the two loops apart, so oxygen-rich blood never mixes with used blood.",
      definition:
        "- The **heart** pumps blood through the blood vessels, so it belongs to the **transportation (circulatory) system**.\n" +
        "- The human heart has **four chambers**: two atria above and two ventricles below. The right side handles deoxygenated blood and the left side oxygenated blood.\n" +
        "- **Double circulation:** blood passes through the heart **twice** in each round of the body, once on the way to the lungs and once on the way to the body. Found in birds and mammals (and in frogs, whose three-chambered heart allows some mixing).\n" +
        "- **Fish** have a **two-chambered** heart. Blood goes from the heart to the gills, picks up oxygen and goes straight on to the body, passing the heart only **once**: single circulation.\n" +
        "- **Sinoauricular (SA) node:** a small patch of special muscle in the wall of the right atrium. It starts each heartbeat and sets its rhythm, so it is called the **pacemaker** of the heart. The present NCERT chapter does not describe it; Bihar asked it in 2024.",
      table: {
        columns: ["Animal", "Chambers in the heart", "Circulation"],
        rows: [
          { cells: ["Fish", "Two", "Single"] },
          { cells: ["Frog (amphibian)", "Three", "Double, with some mixing"] },
          { cells: ["Birds", "Four", "Double"] },
          { cells: ["Human beings", "Four", "Double"] },
        ],
      },
      selfCheckExample: {
        prompt: "In one complete round of the body, how many times does a drop of blood pass through the heart of a pigeon, and through the heart of a rohu fish?",
        steps: [
          "A pigeon is a bird with a four-chambered heart and double circulation: the blood goes heart, lungs, heart, body.",
          "A rohu has a two-chambered heart: the blood goes heart, gills, body, then back.",
        ],
        answer: "Twice in the pigeon, once in the rohu",
      },
      practiceSet: [
        { prompt: "Which part of the heart starts each heartbeat?", answer: "The sinoauricular (SA) node in the right atrium" },
        { prompt: "How many chambers does a bird's heart have?", answer: "Four" },
        { prompt: "Which side of the human heart carries oxygenated blood?", answer: "The left side" },
      ],
      pyqExampleId: "20c727b9-680b-4496-b5e1-f7821d712ecf",
      traps: [
        {
          title: "Frog chosen for single circulation",
          body: "A frog's heart has three chambers and blood passes through it twice, so frogs have double circulation. Only the fish, with two chambers, has single circulation.",
        },
        {
          title: "Heart placed in the respiratory system",
          body: "The heart pumps blood; it is an organ of the TRANSPORTATION system. The lungs belong to the respiratory system.",
        },
        {
          title: "SA node in the wrong chamber",
          body: "The SA node lies in the wall of the RIGHT ATRIUM, not in a ventricle. Write \"pacemaker\" and say that it sets the heartbeat.",
        },
      ],
    },
  ],
};

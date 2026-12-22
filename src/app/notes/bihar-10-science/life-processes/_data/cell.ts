import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_CELL_NOTE: SubtopicNote = {
  subtopicName: "The Cell and its Organelles",
  title: "Cell Organelles Behind the Life Processes",
  oneLineDefinition:
    "Organelles are the small working parts inside a cell, each with its own job, and two of them run life processes of this chapter: mitochondria release energy and chloroplasts make food.",
  whyItMatters:
    "1 question: a 2025 short answer asking the names of four organelles of a cell. It is a Class 9 idea, but this chapter keeps using it, because respiration happens in the mitochondria and photosynthesis in the chloroplasts.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-organelle-jobs",
      name: "Organelles and their jobs",
      intuition:
        "A cell is like a small factory. One section makes the power, one builds proteins, one packs and sends goods out, one clears the rubbish. Each section is an organelle, and most of them are wrapped in their own membrane.",
      definition:
        "- **Cell organelles:** the special structures inside a cell that each do one job.\n" +
        "- **Mitochondria:** where glucose is broken down fully using oxygen, releasing energy stored as ATP. Called the **powerhouse** of the cell.\n" +
        "- **Plastids:** found in plant cells. The green ones, **chloroplasts**, hold chlorophyll and carry out photosynthesis.\n" +
        "- **Ribosomes:** make proteins.\n" +
        "- **Endoplasmic reticulum:** a network of membrane tubes that carries materials through the cell.\n" +
        "- **Golgi apparatus:** packs and sends out materials made in the cell.\n" +
        "- **Lysosomes:** hold enzymes that digest worn-out parts and germs.\n" +
        "- **Vacuoles:** store water and substances; plants also keep some wastes in them.",
      table: {
        columns: ["Organelle", "Job", "Link to this chapter"],
        rows: [
          { cells: ["Mitochondria", "Release energy from glucose", "Aerobic respiration"] },
          { cells: ["Chloroplasts", "Make food using sunlight", "Photosynthesis"] },
          { cells: ["Ribosomes", "Make proteins", "Digestive enzymes such as pepsin are proteins"] },
          { cells: ["Vacuoles", "Store water and substances", "Plants store some wastes here"] },
          { cells: ["Golgi apparatus", "Pack and send out materials", "Sends out substances such as enzymes"] },
        ],
      },
      practiceSet: [
        { prompt: "Which organelle is called the powerhouse of the cell?", answer: "Mitochondria" },
        { prompt: "In which organelle does photosynthesis take place?", answer: "Chloroplast" },
        { prompt: "Which organelle makes proteins?", answer: "Ribosome" },
      ],
      pyqExampleId: "0b08f260-551a-44dd-9b00-30cf0f687497",
      traps: [
        {
          title: "Naming parts that are not organelles",
          body: "The cell wall and the cell membrane are boundaries, not organelles inside the cell. For \"four organelles\" give four from mitochondria, ribosomes, endoplasmic reticulum, Golgi apparatus, lysosomes, plastids and vacuoles.",
        },
        {
          title: "Chloroplasts in animal cells",
          body: "Plastids, chloroplasts among them, are found in plant cells only. Mitochondria are found in both plant and animal cells.",
        },
      ],
    },
  ],
};

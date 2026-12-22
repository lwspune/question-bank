import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_INTRO_NOTE: SubtopicNote = {
  subtopicName: "What are Life Processes",
  title: "Life Processes and the Modes of Nutrition",
  oneLineDefinition:
    "Life processes are the jobs that keep a living body maintained all the time, and nutrition, the first of them, is how an organism gets its food: by making it or by taking it from others.",
  whyItMatters:
    "2 questions, both written. \"Define nutrition\" came as a short answer in 2024, and in 2026 the long answer asked what nutrition is and then the different modes of nutrition found in living organisms.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-maintenance-jobs",
      name: "Life processes and the meaning of nutrition",
      intuition:
        "A bicycle left in the rain rusts, and a body left alone also wears out. Cells keep breaking down, so they keep being repaired, and repair needs energy and raw material. Getting that material in, burning it for energy, moving it around and throwing out the leftovers are the life processes.",
      definition:
        "- **Life processes:** the processes that together do the **maintenance** of a living organism. They go on all the time, even in sleep.\n" +
        "- The four main ones are **nutrition, respiration, transportation and excretion**.\n" +
        "- **Nutrition:** the process by which an organism takes in food (or makes it) and uses it for **energy** and for the **materials** of growth and repair.\n" +
        "- Food is the outside source of both energy and body material, which is why nutrition comes first.",
      table: {
        columns: ["Life process", "What it does", "Where you meet it in this chapter"],
        rows: [
          { cells: ["Nutrition", "Gets food, the source of energy and body material", "Photosynthesis, digestion in the human gut"] },
          { cells: ["Respiration", "Breaks food down in cells to release energy", "Glucose broken down to pyruvate and beyond"] },
          { cells: ["Transportation", "Moves food, oxygen, water and wastes around the body", "Heart and blood, xylem and phloem"] },
          { cells: ["Excretion", "Throws out harmful wastes made by the body", "Kidneys and urine, gums and resins in plants"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the four main life processes.", answer: "Nutrition, respiration, transportation and excretion" },
        { prompt: "Give the two things an organism gets from its food.", answer: "Energy, and material for growth and repair" },
        { prompt: "Do life processes stop while an animal sleeps?", answer: "No: maintenance goes on all the time" },
      ],
      pyqExampleId: "2209dee1-6cef-4493-a2ad-3713dcd6f338",
      traps: [
        {
          title: "Nutrition is not just eating",
          body: "A definition of nutrition must say what the food is USED for: energy, growth and repair. \"Taking in food\" alone is half an answer, and a green plant does not eat at all.",
        },
        {
          title: "Life processes only when the body is busy",
          body: "These jobs never pause. Write that they keep going even when the organism is resting or asleep.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-nutrition-modes",
      name: "Modes of nutrition",
      intuition:
        "There are only two ways to get a meal: cook it yourself or get it from someone else. Plants cook their own from air, water and light. Everyone else depends on others, and they differ in whom they depend on: living food swallowed whole, dead and rotting matter, or a living host that is not killed.",
      definition:
        "- **Autotrophic nutrition:** the organism makes its own food from simple inorganic substances (carbon dioxide and water) using sunlight. Example: green plants, by photosynthesis.\n" +
        "- **Heterotrophic nutrition:** the organism cannot make its food and depends on other organisms. It has three main types:\n" +
        "- **Holozoic:** whole food is taken in and digested inside the body. Examples: Amoeba, human beings.\n" +
        "- **Saprophytic:** food is broken down OUTSIDE the body, on dead and decaying matter, and then absorbed. Examples: mushroom, bread mould.\n" +
        "- **Parasitic:** food is taken from a living host without killing it. Examples: Cuscuta (amarbel), lice, ticks, leeches, tapeworm.\n" +
        "- For a long answer: define nutrition, then write each mode as a heading with one line on how food is got and one example.",
      table: {
        columns: ["Mode", "How food is got", "Examples"],
        rows: [
          { cells: ["Autotrophic", "Made by the organism from CO₂ and water with sunlight", "Green plants"] },
          { cells: ["Holozoic", "Whole food taken in and digested inside", "Amoeba, human beings"] },
          { cells: ["Saprophytic", "Dead matter broken down outside, then absorbed", "Mushroom, bread mould"] },
          { cells: ["Parasitic", "Taken from a living host, which is not killed", "Cuscuta, tapeworm, lice"] },
        ],
      },
      selfCheckExample: {
        prompt: "A student writes: \"A leech is a saprophyte because it does not make its own food.\" Correct the statement.",
        steps: [
          "Not making its own food only shows that the leech is a heterotroph.",
          "A saprophyte feeds on dead and decaying matter; a leech sucks blood from a living animal.",
          "Feeding on a living host without killing it is parasitic nutrition.",
        ],
        answer: "A leech is a parasite, not a saprophyte: it feeds on a living host",
      },
      practiceSet: [
        { prompt: "Which mode of nutrition breaks food down outside the body?", answer: "Saprophytic" },
        { prompt: "Name the mode of nutrition in which an organism makes its own food.", answer: "Autotrophic" },
        { prompt: "Give one parasite that is a plant.", answer: "Cuscuta (amarbel)" },
      ],
      pyqExampleId: "e3784e4e-9405-4569-83e8-186a5b290e94",
      traps: [
        {
          title: "Heterotrophic given as a fourth mode",
          body: "Holozoic, saprophytic and parasitic are the TYPES of heterotrophic nutrition. The two modes are autotrophic and heterotrophic; the long answer should show this split.",
        },
        {
          title: "Modes without examples",
          body: "Each mode in a long answer needs an example. A heading and a definition with no organism named loses marks.",
        },
      ],
    },
  ],
};

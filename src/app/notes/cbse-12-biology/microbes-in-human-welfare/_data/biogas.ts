import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MW_BIOGAS_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Production of Biogas",
  title: "Microbes in Production of Biogas",
  oneLineDefinition:
    "Methanogens such as Methanobacterium, growing anaerobically on cellulose, make biogas, mostly methane; cattle dung is rich in them, so a dung slurry in a closed tank gives a fuel for cooking and lighting.",
  whyItMatters:
    "11 questions, 10 of them from board papers: four in 2022, one in 2023, two in 2024, two in 2025 and one in 2026. The board asks for the bacterium and where it lives, the gases of biogas, the parts of a biogas plant and why such plants are built in villages.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmw-methanogens",
      name: "Methanogens and biogas",
      intuition:
        "The gas a microbe gives off depends on the microbe and its food. On cellulose without air, one group of bacteria makes methane.",
      definition:
        "- **Biogas** is a mixture of gases, **predominantly methane**, produced by microbial activity, and used as fuel.\n" +
        "- The gas produced depends on the **microbes** and the **organic substrates** they use. In dough, cheese and beverages the main gas was **CO₂**.\n" +
        "- Certain bacteria growing **anaerobically on cellulosic material** produce large amounts of **methane along with CO₂ and H₂**. They are called **methanogens**; a common one is **Methanobacterium**.\n" +
        "- Methanogens are found in the **anaerobic sludge** of sewage treatment and in the **rumen** of cattle, where they help break down **cellulose** and play an important role in the nutrition of cattle.\n" +
        "- So the **dung (gobar)** of cattle is rich in these bacteria, and it is used to make biogas, called **gobar gas**.",
      table: {
        columns: ["Place", "Methanogens there"],
        rows: [
          { cells: ["Rumen of cattle", "Break down cellulose for the animal"] },
          { cells: ["Cattle dung (gobar)", "Rich in methanogens; used for biogas"] },
          {
            cells: ["Anaerobic sludge digesters of STPs", "Digest the sludge and give off biogas"],
            pyqExampleId: "2f88de0d-e437-4764-937c-0ff3dec2b39d",
            noteAmber: "Board 2022: the fuel from cattle excreta and its components.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is cattle dung, and not just any waste, the usual feed for a gobar gas plant?",
        steps: [
          "Methanogens live in the rumen of cattle, where they break down cellulose.",
          "So cattle dung is rich in these methane-making bacteria, and it also carries cellulosic material for them.",
        ],
        answer: "Cattle dung is rich in methanogens from the rumen, which make methane from cellulosic material",
      },
      practiceSet: [
        { prompt: "In which part of cattle do methanogens live?", answer: "The rumen, a part of the stomach" },
        { prompt: "Which gas makes up most of biogas?", answer: "Methane" },
        { prompt: "Name the three gases methanogens release from cellulose.", answer: "Methane, carbon dioxide and hydrogen" },
      ],
      pyqExampleId: "bb83fbc1-2771-42c1-a3e7-9aca6f8d3730",
      traps: [
        {
          title: "Methanogens are anaerobic",
          body: "They grow anaerobically on cellulose. Biogas does not come from aerobic microbes like those in flocs.",
        },
        {
          title: "Not only methane",
          body: "Methanogens give methane along with CO2 and H2. Write all three when the question asks for the gases.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-plant",
      name: "The biogas plant",
      intuition:
        "A deep tank, a lid that floats up as gas collects, one pipe out for the gas and one outlet for the spent slurry.",
      definition:
        "- The plant is a **concrete tank 10 to 15 feet deep** in which bio-wastes are collected and a **slurry of dung** is fed.\n" +
        "- A **floating cover** over the slurry **keeps rising** as gas is produced by microbial activity.\n" +
        "- An **outlet** is connected to a **pipe** to supply biogas to nearby houses.\n" +
        "- The **spent slurry** is removed through another outlet and may be used as **fertiliser**.\n" +
        "- Cattle dung is available in large quantities in **rural areas**, so biogas plants are more often built there. The biogas is used for **cooking and lighting**.\n" +
        "- The technology was developed in India mainly by the **Indian Agricultural Research Institute (IARI)** and the **Khadi and Village Industries Commission (KVIC)**.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          {
            cells: ["Concrete tank (10 to 15 feet deep)", "Holds the dung slurry and bio-wastes"],
            pyqExampleId: "1373ed64-5e26-459e-8d8e-a31aa06720d0",
            noteAmber: "Board 2024: label the parts of a typical biogas plant.",
          },
          { cells: ["Floating cover", "Rises as gas collects"] },
          { cells: ["Gas outlet and pipe", "Carries biogas to houses"] },
          {
            cells: ["Sludge outlet", "Removes spent slurry, used as fertiliser"],
            pyqExampleId: "d634224f-4fc1-41d2-b7ba-cd19bbcbc049",
            noteAmber: "Board 2024: one use of the spent slurry.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Name the two institutes behind India's biogas technology.",
        steps: [
          "NCERT credits the Indian Agricultural Research Institute (IARI).",
          "And the Khadi and Village Industries Commission (KVIC).",
        ],
        answer: "IARI and KVIC",
      },
      practiceSet: [
        { prompt: "Why does the cover of a biogas plant rise?", answer: "Gas made by the microbes collects under it" },
        { prompt: "Give two uses of biogas.", answer: "Cooking and lighting" },
      ],
      pyqExampleId: "cb83b675-c9b2-436b-8424-e030c3136289",
      traps: [
        {
          title: "The cover floats",
          body: "The cover is not fixed: it keeps rising as gas is produced. Label it the floating cover.",
        },
        {
          title: "Spent slurry is useful",
          body: "The spent slurry is not waste; it may be used as fertiliser.",
        },
      ],
    },
  ],
};

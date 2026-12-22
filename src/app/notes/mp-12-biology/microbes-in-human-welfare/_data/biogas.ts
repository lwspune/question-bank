import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_BIOGAS_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Production of Biogas",
  title: "Microbes in Production of Biogas",
  oneLineDefinition:
    "Biogas is a fuel gas, mostly methane, made when methanogenic bacteria such as Methanobacterium digest cattle dung without oxygen in a closed concrete tank.",
  whyItMatters:
    "2 questions, both asking for a labelled diagram of a biogas plant: in 2024 the diagram alone, and in 2026 with what biogas is and its uses in daily life. The labels carry the marks, so learn all five parts of the plant.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-gobar",
      name: "Methanogens and the labelled biogas plant",
      intuition:
        "A cow's stomach is already a small biogas plant: bacteria inside it break down grass without air and give off methane. A village biogas plant simply copies that stomach in a buried concrete tank and pipes the gas to the kitchen.",
      definition:
        "- **Biogas** is a **mixture of gases, mainly methane**, produced by microbial activity, and it can be used as **fuel**.\n" +
        "- **Methanogens** are bacteria that grow **anaerobically on cellulosic material** and produce large amounts of **methane along with carbon dioxide and hydrogen**. A common one is **Methanobacterium**.\n" +
        "- They live in the **rumen** (a chamber of the stomach) of **cattle**, digesting the cellulose of the fodder, and also in the oxygen-free **anaerobic sludge** of sewage plants. So **cattle dung (gobar)** is rich in them, and biogas from it is often called **gobar gas**.\n" +
        "- **The plant (draw and label these)**: (1) a **concrete tank (digester) 10 to 15 feet deep**, into which bio-wastes and a **slurry of dung** are fed; (2) the **dung and water inlet**; (3) a **floating cover (gas holder)** over the slurry, which **keeps rising** as gas is produced; (4) a **gas outlet** with a pipe to supply nearby houses; (5) a **sludge outlet** from which the **spent slurry** is removed and used as **fertiliser**.\n" +
        "- **Uses**: fuel for **cooking** and for **lighting**. Biogas plants are built more in **rural areas**, where dung is easily available. The technology in India was developed mainly by **IARI** and **KVIC**.",
      table: {
        columns: ["Label", "Its job"],
        rows: [
          { cells: ["Digester (concrete tank)", "Holds the dung slurry where methanogens work without air"] },
          { cells: ["Dung and water inlet", "Feeds fresh slurry into the tank"] },
          { cells: ["Floating gas holder", "Collects the gas and rises as it fills"] },
          { cells: ["Gas outlet pipe", "Carries biogas to homes"] },
          { cells: ["Sludge outlet", "Removes spent slurry, used as manure"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer in Vidisha sees that the floating cover of his biogas plant stays low after he feeds it only dry straw with no dung. Why?",
        steps: [
          "Biogas is made by methanogens, which come mainly from cattle dung.",
          "Without dung few methanogens reach the tank, so little methane is made and the cover does not rise.",
        ],
        answer: "No dung means few methanogens, so little gas is produced and the gas holder does not rise",
      },
      practiceSet: [
        { prompt: "Which gas makes up most of biogas?", answer: "Methane" },
        { prompt: "Why must the digester of a biogas plant be closed?", answer: "Methanogens grow only in anaerobic conditions, and the gas has to be collected" },
        { prompt: "What is the spent slurry of a biogas plant used for?", answer: "As fertiliser (manure)" },
      ],
      pyqExampleId: "131c3072-7505-46ac-bf0d-6c373b65f554",
      traps: [
        {
          title: "Five labels, not two",
          body: "A biogas plant drawn with only a tank and a pipe scores little. Label the digester, the dung inlet, the floating gas holder, the gas outlet and the sludge outlet.",
        },
        {
          title: "Methane, not carbon dioxide",
          body: "Biogas is mainly methane; carbon dioxide and hydrogen are smaller parts. Writing carbon dioxide as the main gas mixes it up with bread and curd fermentation.",
        },
      ],
    },
  ],
};

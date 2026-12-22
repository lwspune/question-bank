import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_BIOGAS_NOTE: SubtopicNote = {
  subtopicName: "Microbes in Production of Biogas",
  title: "Microbes in Production of Biogas",
  oneLineDefinition:
    "Biogas, mostly methane, is made by methanogens such as Methanobacterium, bacteria that grow without oxygen on cellulose; cattle dung is full of them, so a dung slurry in a closed tank gives fuel for cooking and lighting.",
  whyItMatters:
    "1 Rajasthan Board question, an MCQ on the 2025 paper asking which kind of microorganism produces biogas. Learn the plant's parts too, since a written answer on biogas is built around the tank, the cover and the two outlets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-methanogens",
      name: "Methanogens and the gobar gas plant",
      intuition:
        "Which gas a microbe gives off depends on the microbe and what it eats. Yeast on sugar gives carbon dioxide; methanogens on cellulose, with no air, give methane, a gas that burns.",
      definition:
        "- **Biogas** is a mixture of gases, **mostly methane**, produced by microbes and used as a **fuel**.\n" +
        "- In dough, cheese and drinks the main gas is **carbon dioxide**. But some **bacteria** that grow **anaerobically on cellulosic material** give off a lot of **methane, with carbon dioxide and hydrogen**. They are called **methanogens**; a common one is **Methanobacterium**.\n" +
        "- Methanogens live in the **anaerobic sludge** of sewage treatment and in the **rumen** (a part of the stomach) of **cattle**, where they help break down cellulose and so help feed the animal.\n" +
        "- Cattle **dung (gobar)** is therefore rich in methanogens, and the biogas made from it is called **gobar gas**.\n" +
        "- **The plant:** a **concrete tank 10 to 15 feet deep** takes the bio-waste and a **slurry of dung**. A **floating cover** on top **rises** as gas collects. One outlet leads the gas through a **pipe** to nearby houses; another removes the **spent slurry**, which is used as **fertiliser**.\n" +
        "- Plants are built more in **rural areas**, where cattle dung is plentiful. The gas is used for **cooking and lighting**. In India the technology was developed mainly by **IARI** (Indian Agricultural Research Institute) and **KVIC** (Khadi and Village Industries Commission).",
      table: {
        columns: ["Part of the plant", "What it does"],
        rows: [
          { cells: ["Concrete tank (10 to 15 feet deep)", "Holds the dung slurry where methanogens work without air"] },
          { cells: ["Floating cover", "Rises as gas collects under it"] },
          { cells: ["Gas outlet with pipe", "Sends biogas to houses for cooking and lighting"] },
          { cells: ["Slurry outlet", "Removes spent slurry, used as manure"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is cattle dung the usual feed for a biogas plant, and why must the tank be closed?",
        steps: [
          "Methanogens live in the rumen of cattle, so their dung is full of these bacteria, along with cellulose for them to feed on.",
          "Methanogens grow anaerobically, so the slurry must be kept away from air; the closed tank and cover also trap the gas.",
        ],
        answer: "Dung is rich in methanogens and cellulose; the tank is closed because methanogens need anaerobic conditions and the gas must be collected",
      },
      practiceSet: [
        { prompt: "Name a common methanogen.", answer: "Methanobacterium" },
        { prompt: "In which part of a cow do methanogens live?", answer: "The rumen, a part of the stomach" },
        { prompt: "What happens to the floating cover of a biogas plant as gas is made?", answer: "It keeps rising" },
        { prompt: "Name the two Indian bodies that developed biogas technology.", answer: "IARI and KVIC" },
      ],
      pyqExampleId: "ad2d7e67-1501-4718-937b-1312baa26613",
      traps: [
        {
          title: "Methanogens are bacteria",
          body: "Biogas is made by bacteria (methanogens). Fungi, protozoa and viruses do not make it.",
        },
        {
          title: "No oxygen in the tank",
          body: "Methanogens grow anaerobically. An answer that says air is pumped into a biogas plant mixes it up with the aeration tank of a sewage plant.",
        },
        {
          title: "The slurry is not waste",
          body: "The spent slurry is taken out and used as fertiliser. Mention it when you describe the plant.",
        },
      ],
    },
  ],
};

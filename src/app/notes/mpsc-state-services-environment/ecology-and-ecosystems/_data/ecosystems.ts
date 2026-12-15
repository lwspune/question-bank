import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_EC_ECOSYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Ecosystem Structure and Function",
  title: "Ecosystem Structure and Function",
  oneLineDefinition:
    "Decomposers, ecological pyramids, biomagnification, the processes that run an ecosystem, keystone species and coral reefs.",
  whyItMatters:
    "Seven questions in the bank, four of them on how energy and matter move through an ecosystem.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsecsy-flow",
      name: "Energy, food chains and toxins",
      intuition:
        "An ecosystem (परिसंस्था) runs on four processes: productivity, decomposition, energy flow and nutrient cycling.",
      definition:
        "- **Decomposers** (विघटक), mainly bacteria and fungi, break down dead matter and return simple substances to the soil.\n" +
        "- The three **ecological pyramids** (परिस्थितिकी मनोरा): of **numbers**, of **biomass** and of **energy**. There is no pyramid of food web.\n" +
        "- **Biomagnification** (जैवआवर्धन): a toxin's concentration rises at each step up a food chain. **Bioaccumulation** is its build-up inside one organism.\n" +
        "- Productivity, decomposition, **nutrient cycling** and **energy flow** link the living and non-living parts.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Bacteria and fungi that break down dead matter", "Decomposers"], pyqExampleId: "85d361b2-38bb-45c1-9733-dcbf5458e2c1" },
          { cells: ["Not a type of ecological pyramid", "Pyramid of food web"], pyqExampleId: "f794c67d-4085-43e0-bac8-95ee850837af" },
          { cells: ["Toxicant rising at each trophic level", "Biomagnification"], pyqExampleId: "f6d1b95a-1452-40ea-9870-f2d15de1f085" },
          { cells: ["Processes linking an ecosystem's parts", "All four"], pyqExampleId: "172bac8b-f9d4-4959-adb1-8ab6c87b6de7" },
        ],
      },
      pyqExampleId: "f6d1b95a-1452-40ea-9870-f2d15de1f085",
      selfCheckExample: {
        prompt: "Which ecological pyramid can never be upside down?",
        steps: [
          "Energy is lost as heat at every step up a food chain.",
          "So each level always holds less energy than the level below it.",
        ],
        answer: "The pyramid of energy.",
      },
      practiceSet: [{ prompt: "Are fungi producers, consumers or decomposers?", answer: "Decomposers" }],
      traps: [
        {
          title: "Biomagnification goes up the chain",
          body: "Build-up inside **one** organism is bioaccumulation. A rise **from level to level** is biomagnification.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsecsy-types",
      name: "Keystone species and coral reefs",
      intuition:
        "Some species hold a whole community together, and coral reefs (प्रवाळ रांगा) are among the richest communities on Earth.",
      definition:
        "- A **keystone species** (किस्टोन) has an effect far larger than its numbers: remove it, and the community changes.\n" +
        "- An ecosystem is a **natural resource system** in which the physical environment and living things work together as one unit.\n" +
        "- **Coral reefs** are shallow, warm-water tropical ecosystems: among the **oldest** living communities, with **high biomass** and very rich plant and animal life.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["An ecosystem is a natural resource system: assertion and reason", "Both true, and the reason explains it"], pyqExampleId: "a675cfa3-03c7-40ec-b946-36222626f79f" },
          { cells: ["Characteristics of coral reefs (four listed)", "All four"], pyqExampleId: "bbaf1a79-82ac-4d59-9597-96e4e026acbf" },
          { cells: ["Species whose loss seriously affects the ecosystem", "Keystone species"], pyqExampleId: "7a45c801-6e18-46b6-b4f3-f1f843140a7d" },
        ],
      },
      pyqExampleId: "7a45c801-6e18-46b6-b4f3-f1f843140a7d",
      selfCheckExample: {
        prompt: "Sea otters eat sea urchins, and sea urchins eat kelp. If the otters are hunted out, what happens to the kelp forest?",
        steps: ["Without otters, the urchins multiply.", "The urchins graze the kelp down."],
        answer: "The kelp forest is lost: the otter is a keystone species.",
      },
      practiceSet: [{ prompt: "Do coral reefs grow mainly in shallow or in deep water?", answer: "Shallow, warm tropical water" }],
      traps: [
        {
          title: "Keystone is the only real term",
          body: "Blue, red and yellow stone are made-up options; **keystone** is the ecology term.",
        },
      ],
    },
  ],
};

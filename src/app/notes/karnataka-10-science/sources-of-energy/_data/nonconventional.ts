import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_SE_NONCONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Non-conventional Sources of Energy",
  title: "Biogas, the Solar Cooker and the Solar Cell",
  oneLineDefinition:
    "Biogas is made when bacteria break down cow dung and plant waste without air, and is mostly methane; a solar cooker traps the sun's heat in a black box under glass, and a silicon solar cell turns sunlight straight into electricity.",
  whyItMatters:
    "3 questions. Two are MCQs: why the inside of a solar cooker is black (2023) and the element in a solar cell (2024). One is a written answer on the main gas in biogas and its properties (2023). The paper has not set this page since 2024.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktsse-biogas",
      name: "Biogas and the biogas plant",
      intuition:
        "A biogas plant is a closed stomach for cow dung. Bacteria inside digest the slurry without any air and give out a gas that burns with a clean blue flame.",
      definition:
        "- **Raw material:** cow dung, plant waste, vegetable waste and sewage, mixed with water to make a **slurry**.\n" +
        "- In a closed **digester** the slurry is broken down by bacteria **without oxygen** (anaerobic). The gas collects in a tank above and is piped out.\n" +
        "- **Main constituent: methane**, up to about **75%**. Much of the rest is carbon dioxide.\n" +
        "- **Properties:** an excellent fuel that **burns without smoke**, has a **high heating capacity** and **leaves no ash**.\n" +
        "- The **slurry left behind** is rich in nitrogen and phosphorus and makes **good manure**.\n" +
        "- It is used for cooking and for lighting, mainly in villages.",
      table: {
        columns: ["Property of biogas", "What it means for the user"],
        rows: [
          { cells: ["Mostly methane (up to about 75%)", "Burns well as a fuel"], pyqExampleId: "61b13988-5852-492a-b17d-367591333cb7", noteAmber: "Board 2023 asked: the main constituent of biogas and its properties" },
          { cells: ["Burns without smoke", "No smoke in the kitchen, no harm to the eyes and lungs"] },
          { cells: ["Leaves no residue", "No ash to clear away, unlike wood or cow-dung cakes"] },
          { cells: ["High heating capacity", "Cooks food quickly"] },
          { cells: ["Slurry left behind", "Used as manure in the fields"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the main gas in biogas.", answer: "Methane" },
        { prompt: "Why is biogas made in a closed tank?", answer: "The bacteria that make it work without oxygen (anaerobic breakdown)" },
        { prompt: "Give one use of the slurry left in a biogas plant.", answer: "As manure, since it is rich in nitrogen and phosphorus" },
      ],
      pyqExampleId: "61b13988-5852-492a-b17d-367591333cb7",
      traps: [
        {
          title: "Carbon dioxide as the main gas",
          body: "Biogas does contain some carbon dioxide, but its main constituent is methane, up to about 75%.",
        },
        {
          title: "Properties replaced by uses",
          body: "\"Write the properties\" wants what the gas is like: smokeless, no ash, high heating capacity. \"Used for cooking\" is a use, not a property.",
        },
        {
          title: "Air let into the digester",
          body: "Biogas forms only when there is no oxygen. A digester open to air will not give the gas.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktsse-solar",
      name: "Solar cooker and solar cell",
      intuition:
        "On a sunny afternoon a black school bag gets hot to touch while a white shirt stays cool. A solar cooker uses that fact: a black box soaks up the heat, and a glass lid keeps it in.",
      definition:
        "- **Solar cooker (box type):** an insulated box, **painted black inside**, covered with a **glass sheet**, often with a **mirror** to send more sunlight in.\n" +
        "- A **black surface absorbs more heat** than a white or shiny one. The glass lets sunlight in but keeps much of the heat from leaving, so the inside gets hot enough to cook.\n" +
        "- **Solar cell:** turns sunlight **directly into electricity**. It is made of **silicon**, a semiconductor. Many cells joined together make a **solar panel**.\n" +
        "- **Uses of solar cells:** artificial satellites and space probes, calculators, traffic signals and remote places with no power line.\n" +
        "- **Limits:** a cooker does not work at night or on cloudy days, and solar cells cost a lot to make.",
      table: {
        columns: ["Device", "Key part", "What it does"],
        rows: [
          { cells: ["Solar cooker", "Black inner surface", "Absorbs more heat"], pyqExampleId: "796bc043-6ba6-432c-96f5-708a5750aa4e", noteAmber: "Board 2023 asked: why the inside of a solar cooker is painted black" },
          { cells: ["Solar cooker", "Glass cover", "Lets sunlight in and keeps heat from escaping"] },
          { cells: ["Solar cooker", "Mirror (reflector)", "Sends more sunlight into the box"] },
          { cells: ["Solar cell", "Silicon", "Turns sunlight into electricity"], pyqExampleId: "56c909a3-e9b1-4d65-91c7-68be67f5e898", noteAmber: "Board 2024 asked: the element used in a solar cell" },
        ],
      },
      practiceSet: [
        { prompt: "Why is a glass sheet placed over a box-type solar cooker?", answer: "It lets sunlight in but stops much of the heat from escaping" },
        { prompt: "Name one place where solar cells are the main power source.", answer: "Artificial satellites (also space probes)" },
        { prompt: "Name the device that changes sunlight directly into electricity.", answer: "The solar cell" },
      ],
      pyqExampleId: "56c909a3-e9b1-4d65-91c7-68be67f5e898",
      traps: [
        {
          title: "Black paint said to reflect light",
          body: "Black absorbs heat; a mirror reflects light. The inside is black so that it takes in more heat.",
        },
        {
          title: "Black said to converge the rays",
          body: "Gathering the rays is the mirror's job. Paint colour only decides how much heat the surface absorbs.",
        },
        {
          title: "Carbon or phosphorus for the solar cell",
          body: "Solar cells are made of silicon. Carbon and phosphorus are wrong options that sound scientific.",
        },
        {
          title: "A cooker that works at night",
          body: "A solar cooker needs direct sunlight. It cannot cook at night or on a cloudy day, which is its main drawback.",
        },
      ],
    },
  ],
};

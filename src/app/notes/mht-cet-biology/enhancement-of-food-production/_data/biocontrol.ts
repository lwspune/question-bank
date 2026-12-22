import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_EF_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Biocontrol: Microbes Against Insect Pests and Weeds",
  oneLineDefinition:
    "Using bacteria, fungi, protozoans and viruses to kill insect pests and weeds in place of chemical sprays, with the target of each named agent.",
  whyItMatters:
    "5 questions: one from 2025 (9 April, Shift I) and four from 2026 (21 April Shift I, 22 April Shift I, 25 April Shift II, 26 April Shift I). Two ask which fungus clears water hyacinth, one matches four agents to four pests, one asks what Bt spores kill, and one asks which groups of microbes count as biocontrol agents. Two short tables cover all five.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbef-bioinsecticides",
      name: "Microbial pesticides and the pests they control",
      intuition:
        "Every pest has natural enemies, and some of them are microbes. Spray the right microbe and it sickens or kills only its own target, while chemical pesticides poison people and the land as well.",
      definition:
        "**Biocontrol** is controlling insects, pests and disease agents with their natural biological enemies. Microbial biocontrol agents fall in **four groups: bacteria, fungi, viruses and protozoans**. They act in three ways: they cause disease in the pest, compete with it, or kill it. Using them cuts our dependence on toxic chemical pesticides.\n" +
        "- *Bacillus thuringiensis* (**Bt**): dried spores are mixed with water and sprayed on Brassicas and fruit trees. Insect larvae eat them, the **cry protein** toxin is released in the larval gut, and the larvae die. It is used against butterfly and moth caterpillars.\n" +
        "- *Trichoderma* species are free-living fungi of the root zone (rhizosphere). They control soil-borne fungal pathogens by releasing viridin, gliotoxin and gliovirin.",
      table: {
        columns: ["Group", "Agents", "Target pests"],
        rows: [
          {
            cells: ["Bacteria", "*Bacillus thuringiensis* (Bt), *B. popilliae*, *B. lentimorbus*", "Caterpillars, cabbage worm, adult beetles"],
            noteAmber: "MHT-CET 2025 (9 April, Shift I): the spores used against butterflies are Bt's; the three fungi offered work against aphids, mealy bugs and white flies.",
            pyqExampleId: "61a8e510-69f6-4d3c-9468-127e104aaeda",
          },
          { cells: ["Fungi", "*Beauveria bassiana*, *Entomophthora pallidaroseum*, *Zoophthora radicans*", "Aphids, mealy bugs, mites, white flies"] },
          { cells: ["Protozoans", "*Nosema locustae*", "Grasshoppers, caterpillars, crickets"] },
          { cells: ["Viruses", "Nucleopolyhedrovirus (NPV), granulovirus (GV)", "Caterpillars, gypsy moth, ants, wasps, beetles"] },
        ],
      },
      pyqExampleId: "eb348802-c9d9-411b-8fc1-6ceeaf89ace6",
      selfCheckExample: {
        prompt: "A tomato field suffers root rot caused by a soil fungus. Which free-living fungus of the root zone can be added to control it, and how does it act?",
        steps: [
          "The book's free-living fungi of the rhizosphere used against soil-borne fungal pathogens are *Trichoderma* species.",
          "They release substances such as viridin, gliotoxin and gliovirin that inhibit the other pathogens.",
        ],
        answer: "*Trichoderma*; it releases viridin, gliotoxin and gliovirin, which inhibit the pathogen.",
      },
      practiceSet: [
        { prompt: "Name two *Bacillus* species, other than Bt, used against adult beetles.", answer: "*B. popilliae* and *B. lentimorbus*" },
        { prompt: "Which toxin does Bt release in the gut of an insect larva?", answer: "The cry protein" },
        { prompt: "On which plants does the book say Bt spores are sprayed?", answer: "Brassicas and fruit trees" },
        { prompt: "In which three ways do microbial biocontrol agents act on a pest?", answer: "They cause disease in it, compete with it, or kill it" },
      ],
      traps: [
        {
          title: "Four groups, and no algae",
          body: "The biocontrol microbes are **bacteria, fungi, protozoans and viruses**. Options that slip in algae, viroids, prions or lichens are wrong.",
        },
        {
          title: "Beauveria is a fungus for mealy bugs",
          body: "*Beauveria bassiana* is a **fungus** used against mealy bugs, aphids and white flies. The **gypsy moth** is the virus line (NPV), and **grasshoppers** the protozoan line (*Nosema*).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbef-bioherbicides",
      name: "Microbial herbicides and their weeds",
      intuition:
        "A weed in a field or a lake can be made to fall sick on purpose. A fungus that attacks only that weed clears it without harming the crop or the water.",
      definition:
        "**Weeds** are unwanted plants in fields, ponds and lakes. They compete with the crop for water, space, minerals, light and air, and act as collateral hosts for pathogens. Many dicot weeds in cereal fields can be killed by microbes.\n" +
        "- **Fungi as mycoherbicides:** *Phytophthora palmivora* controls **milkweed vine** in orchards; *Alternaria crassa* controls **water hyacinth**; *Fusarium* spp. control most weeds.\n" +
        "- **Bacteria as herbicides:** *Pseudomonas*, *Xanthomonas* and *Agrobacterium* species attack several weeds.\n" +
        "- **Insects as herbicides:** the Tyria moth controls the weed *Senecio jacobaea*; *Cactoblastis cactorum* controls cactus weeds.",
      table: {
        columns: ["Agent", "Kind", "Weed it controls"],
        rows: [
          { cells: ["*Phytophthora palmivora*", "Fungus", "Milkweed vine in orchards"] },
          {
            cells: ["*Alternaria crassa*", "Fungus", "Water hyacinth (Terror of Bengal)"],
            noteAmber: "MHT-CET 2026 (21 April, Shift I) asked which bioherbicide to use on a lake covered by water hyacinth: *Alternaria crassa*.",
            pyqExampleId: "a0d3386f-87b5-4e3f-b3db-06fb166a1f4a",
          },
          { cells: ["*Fusarium* spp.", "Fungus", "Most weeds"] },
          { cells: ["*Pseudomonas*, *Xanthomonas*, *Agrobacterium* spp.", "Bacteria", "Several weeds"] },
          { cells: ["*Cactoblastis cactorum*", "Insect", "Cactus weeds"] },
        ],
      },
      pyqExampleId: "1e00d3ac-8ef8-47f1-8404-a02ed5f892b4",
      selfCheckExample: {
        prompt: "An orange orchard is overrun by milkweed vine. Which fungus would you use as a mycoherbicide here?",
        steps: [
          "The weed is milkweed vine in an orchard.",
          "The book's fungus for milkweed vine is *Phytophthora palmivora*.",
        ],
        answer: "*Phytophthora palmivora*.",
      },
      practiceSet: [
        { prompt: "Name one bacterium used as a herbicide.", answer: "Any of: *Pseudomonas*, *Xanthomonas*, *Agrobacterium* species" },
        { prompt: "Which insect is used to control cactus weeds?", answer: "*Cactoblastis cactorum*" },
        { prompt: "Which fungus is used to control most weeds?", answer: "*Fusarium* species" },
        { prompt: "Give two ways in which weeds harm a crop.", answer: "Any two of: they compete for water, space, minerals, light and air, and they host pathogens" },
      ],
      traps: [
        {
          title: "Phytophthora is for milkweed",
          body: "*Phytophthora palmivora* is the first fungus on the list, so it is the hurried pick for water hyacinth. Water hyacinth needs *Alternaria crassa*; *Phytophthora* controls **milkweed vine**.",
        },
        {
          title: "Agrobacterium has two jobs",
          body: "*Agrobacterium* is a bacterial herbicide here and a phosphate-solubilizing biofertilizer on the biofertilizer page. A pairing with either job can be correct.",
        },
      ],
    },
  ],
};

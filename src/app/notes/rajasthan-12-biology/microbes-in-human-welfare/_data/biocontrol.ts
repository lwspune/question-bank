import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_MW_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents",
  oneLineDefinition:
    "Biocontrol fights plant pests and diseases with living things in place of toxic chemicals: Bacillus thuringiensis kills caterpillars, Trichoderma checks plant pathogens, and baculoviruses attack insects.",
  whyItMatters:
    "3 Rajasthan Board questions: what a biopesticide is and how Bacillus thuringiensis works (2020), the role of microbes as biocontrol agents with examples (2026, an OR choice), and the fungus used against plant diseases (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbmw-bt",
      name: "Bacillus thuringiensis, a microbial biopesticide",
      intuition:
        "Instead of spraying poison that kills every insect, spray a bacterium that harms only the caterpillar that eats it.",
      definition:
        "- **Biocontrol** means using **biological methods** to control **plant diseases and pests**. Chemical insecticides and pesticides are toxic to people and animals and pollute soil, ground water, fruits and vegetables.\n" +
        "- A **biopesticide** is a living organism, or its product, used to control pests in place of chemicals.\n" +
        "- **Bacillus thuringiensis (Bt)** is a **bacterium** used against **butterfly caterpillars**. It is sold as **dried spores** in sachets, mixed with water and sprayed on plants such as **brassicas and fruit trees**.\n" +
        "- The insect **larvae eat** the spores. In the larva's **gut the toxin is released** and the larva dies. The bacterial disease kills the caterpillars but **leaves other insects unharmed**.\n" +
        "- Scientists have also put **Bt toxin genes into plants**, which then resist insect pests; **Bt cotton** is one, grown in some states of India.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          { cells: ["Spray", "Dried Bt spores in water are sprayed on the crop"] },
          { cells: ["Eat", "Caterpillars feed on the sprayed leaves and take in the spores"] },
          { cells: ["Toxin", "The toxin is released in the larva's gut"] },
          { cells: ["Result", "The larva dies; other insects are not harmed"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer sprays Bt spores on his cabbage crop. Ladybirds living on the same plants survive, but the caterpillars die. Explain.",
        steps: [
          "Bt spores harm only the insect larvae that eat them: the toxin is released in the larva's gut.",
          "The bacterial disease kills the caterpillars and leaves other insects such as the ladybird unharmed.",
        ],
        answer: "The Bt toxin acts in the gut of the caterpillars that eat the spores; it does not harm other insects",
      },
      practiceSet: [
        { prompt: "In what form is Bacillus thuringiensis sold to farmers?", answer: "As dried spores in sachets, mixed with water before spraying" },
        { prompt: "Name a crop plant into which Bt toxin genes have been introduced.", answer: "Cotton (Bt cotton)" },
        { prompt: "Give two harms of chemical pesticides.", answer: "They are toxic to people and animals, and they pollute soil, ground water and food crops" },
      ],
      pyqExampleId: "e662c459-e3f4-4479-8c06-812780a1c330",
      traps: [
        {
          title: "The larva must eat it",
          body: "Bt does not kill on contact. The toxin works only after the larva eats the spores and it is released in the gut.",
        },
        {
          title: "Bt is a bacterium",
          body: "Bacillus thuringiensis is a bacterium. Trichoderma is the fungus and baculoviruses are viruses; keep the three apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbmw-agents",
      name: "Trichoderma, baculoviruses and natural predators",
      intuition:
        "An organic farmer does not try to wipe out every pest. He keeps pests low by letting their natural enemies, insects, fungi and viruses, do the work.",
      definition:
        "- The **organic farmer** believes that **biodiversity furthers health**. Pests are not wiped out but kept at **manageable levels** by checks and balances in the ecosystem, because the useful predators and parasites need them as food or hosts.\n" +
        "- **Ladybird** (the red and black beetle) eats **aphids**; **dragonflies** eat **mosquitoes**.\n" +
        "- **Trichoderma** species are **free-living fungi** common in **root ecosystems**. They are effective biocontrol agents of **several plant pathogens**.\n" +
        "- **Baculoviruses** attack **insects and other arthropods**. Most used in biocontrol belong to the genus **Nucleopolyhedrovirus**. They are **species-specific and narrow spectrum**, with no harm to plants, mammals, birds, fish or non-target insects, so they suit **integrated pest management (IPM)** and ecologically sensitive areas.",
      table: {
        columns: ["Agent", "Type", "Controls"],
        rows: [
          { cells: ["Ladybird", "Beetle (predator)", "Aphids"] },
          { cells: ["Dragonfly", "Insect (predator)", "Mosquitoes"] },
          { cells: ["Bacillus thuringiensis", "Bacterium", "Butterfly caterpillars"] },
          { cells: ["Trichoderma", "Free-living fungus", "Several plant pathogens"] },
          { cells: ["Baculoviruses (Nucleopolyhedrovirus)", "Virus", "Insects and other arthropods"] },
        ],
      },
      selfCheckExample: {
        prompt: "A forest reserve has rare butterflies, and a moth pest is damaging its trees. Why would a baculovirus be a better choice than a broad chemical insecticide?",
        steps: [
          "Baculoviruses are species-specific and narrow spectrum: they attack the target insect only.",
          "They do no harm to plants, birds, fish, mammals or non-target insects, so the butterflies are safe in this sensitive area.",
        ],
        answer: "The baculovirus attacks only the target pest and spares the butterflies and other life, while the chemical kills widely",
      },
      practiceSet: [
        { prompt: "Which pest does the ladybird help control?", answer: "Aphids" },
        { prompt: "Name the genus to which most biocontrol baculoviruses belong.", answer: "Nucleopolyhedrovirus" },
        { prompt: "Where are Trichoderma species commonly found?", answer: "In the root ecosystems, as free-living fungi" },
      ],
      pyqExampleId: "337ed4e1-3941-4809-a26e-73ae5bc84bb8",
      traps: [
        {
          title: "Do not swap the predators",
          body: "Ladybirds eat aphids and dragonflies eat mosquitoes. Swapping them is a common slip in a one-line answer.",
        },
        {
          title: "Name the example with the method",
          body: "\"Explain with an example\" wants at least one named organism and what it controls. A definition of biocontrol alone earns only part of the marks.",
        },
      ],
    },
  ],
};

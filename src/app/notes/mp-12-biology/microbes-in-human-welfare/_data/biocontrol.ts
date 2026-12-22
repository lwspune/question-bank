import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_MW_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents",
  oneLineDefinition:
    "Biocontrol uses living organisms such as Bacillus thuringiensis, Trichoderma and baculoviruses to keep pests and plant diseases down, in place of toxic chemical pesticides.",
  whyItMatters:
    "1 question, a 2024 written answer: three differences between biopesticides and chemical pesticides. Each difference must say what both sides are, so learn the pairs along with one biocontrol agent for every kind of pest.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpbmw-btspore",
      name: "Biocontrol agents and biopesticides versus chemical pesticides",
      intuition:
        "Spraying poison on a field kills the pest, but also the bees, the frogs and the birds, and it stays in the soil. Sending in the pest's own natural enemy kills only the pest and leaves the rest of the field alone.",
      definition:
        "- **Biocontrol** is the use of **biological methods** to control plant diseases and pests. Chemical sprays **poison** people and animals along with the pests, and **contaminate** soil, water and food.\n" +
        "- **Organic farming** relies on natural predation: the farmer aims to **keep pests at manageable levels** by a balance of predators and pests, not to wipe them out, and knows that eradicating 'pests' would also kill **useful insects**.\n" +
        "- **Ladybird** (red and black beetle) controls **aphids**; **dragonflies** control **mosquitoes**.\n" +
        "- **Bacillus thuringiensis (Bt)**: spores sold in sachets are mixed with water and sprayed on plants such as **brassicas and fruit trees**. Eaten by **butterfly caterpillars**, the **toxin** is released in their **gut** and kills them, while other insects stay unharmed. Its toxin genes have also been put into plants (**Bt cotton**).\n" +
        "- **Trichoderma**: free-living fungi common in **root ecosystems**, effective biocontrol agents of several **plant pathogens**.\n" +
        "- **Baculoviruses**, mostly of the genus **Nucleopolyhedrovirus**, attack insects and other arthropods. They are **species-specific**, narrow-spectrum and have **no negative effect** on plants, mammals, birds, fish or non-target insects, so they suit **integrated pest management (IPM)**.",
      table: {
        columns: ["Point", "Biopesticides", "Chemical pesticides"],
        rows: [
          { cells: ["Made from", "Living organisms such as Bt, Trichoderma, baculoviruses", "Synthetic chemicals"] },
          { cells: ["Target", "Specific pests only", "Also kill useful insects and other animals"] },
          { cells: ["Effect on environment", "Biodegradable, do not pollute", "Persist and pollute soil, water and food"] },
          { cells: ["Effect on humans", "Safe for humans and animals", "Toxic to humans and animals"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cabbage farmer in Chhindwara has caterpillars eating his crop and does not want to harm the honeybees visiting his mustard nearby. What should he spray, and why is it safe for the bees?",
        steps: [
          "Caterpillars of butterflies are killed by the toxin of Bacillus thuringiensis.",
          "The toxin is released only in the gut of caterpillars that eat the sprayed leaves, so other insects such as bees are not harmed.",
        ],
        answer: "Bt spores in water; the toxin acts only in the caterpillar's gut, so bees are unharmed",
      },
      practiceSet: [
        { prompt: "Which insect controls aphids?", answer: "The ladybird beetle" },
        { prompt: "Name the genus of most baculoviruses used in biocontrol.", answer: "Nucleopolyhedrovirus" },
        { prompt: "Name a fungus used against plant pathogens.", answer: "Trichoderma" },
      ],
      pyqExampleId: "5e5578a9-f407-4f4f-88f3-64e404ad3d12",
      traps: [
        {
          title: "Each difference needs both sides",
          body: "Writing 'biopesticides are eco-friendly' is half a difference. Pair it: biopesticides are biodegradable, while chemical pesticides persist and pollute.",
        },
        {
          title: "Control, not eradication",
          body: "Biocontrol keeps pests at manageable levels. Killing every pest would also remove the predators and useful insects that depend on them.",
        },
      ],
    },
  ],
};

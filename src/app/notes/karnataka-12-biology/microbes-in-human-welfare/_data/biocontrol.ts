import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_MW_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents",
  oneLineDefinition:
    "Biocontrol fights crop pests and diseases with living things, such as predators, Bacillus thuringiensis, Trichoderma and baculoviruses, instead of toxic chemicals.",
  whyItMatters:
    "2 questions: a 5-mark question in 2025 on the predators of aphids and mosquitoes and how Bacillus thuringiensis is used, and a 2026 (Exam 2) MCQ on which method reduces our dependence on toxic chemicals and pesticides.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabmw-organic",
      name: "Biocontrol and the organic farmer",
      intuition:
        "A chemical spray kills friend and foe alike. The organic farmer keeps pests at a level the field can live with and lets their natural enemies do the work.",
      definition:
        "- **Biocontrol** is the use of **biological methods** to control **plant diseases and pests**.\n" +
        "- **Insecticides and pesticides** are toxic and harm people and animals, and they pollute **soil, ground water, fruits, vegetables and crops**. Weedicides pollute the soil too.\n" +
        "- The **organic farmer** believes that **biodiversity furthers health**: the more varied a landscape, the more sustainable it is.\n" +
        "- Pests are **not wiped out** but kept at **manageable levels** by checks and balances, because the useful **predatory and parasitic insects** need them as food or hosts.\n" +
        "- So biocontrol **greatly reduces our dependence on toxic chemicals and pesticides**.\n" +
        "- Known predators: the **ladybird** (beetle with red and black markings) controls **aphids**, and **dragonflies** control **mosquitoes**.",
      table: {
        columns: ["Method", "What it does"],
        rows: [
          {
            cells: ["Biocontrol", "Controls pests and plant diseases with living things, cutting toxic pesticides"],
            pyqExampleId: "47297f0c-eee8-464f-9921-a32e0692c1e7",
            noteAmber: "Board 2026 (Exam 2) asked this as an MCQ.",
          },
          { cells: ["Biofertilisers", "Enrich the soil's nutrients, cutting chemical fertilisers"] },
          { cells: ["Biogas production", "Gives a fuel from bio-wastes"] },
          { cells: ["Sewage treatment", "Cleans waste water before it reaches rivers"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer sprays a strong insecticide that kills every insect in his field, pests and all. Give one reason an organic farmer would not do this.",
        steps: [
          "The spray also kills the predatory and parasitic insects that feed on pests or live on them.",
          "Without pests as food or hosts, these useful insects cannot survive, so the field loses its natural check.",
        ],
        answer: "It kills the useful predators and parasites too, which need the pests as food or hosts; the organic farmer keeps pests at manageable levels instead",
      },
      practiceSet: [
        { prompt: "Define biocontrol.", answer: "The use of biological methods for controlling plant diseases and pests" },
        { prompt: "What is the key belief of an organic farmer about biodiversity?", answer: "Biodiversity furthers health: a more varied landscape is more sustainable" },
        { prompt: "Name two parts of the environment that chemical pesticides pollute.", answer: "Any two of soil, ground water, fruits, vegetables and crop plants" },
      ],
      pyqExampleId: "47297f0c-eee8-464f-9921-a32e0692c1e7",
      traps: [
        {
          title: "Biofertilisers do not replace pesticides",
          body: "Biofertilisers cut the use of chemical fertilisers. It is biocontrol that cuts the use of toxic pesticides.",
        },
        {
          title: "Pests are not to be eradicated",
          body: "The organic farmer holds that wiping out pests is undesirable. An answer saying biocontrol 'kills all pests' is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabmw-bt",
      name: "Bacillus thuringiensis, Trichoderma and baculoviruses",
      intuition:
        "Each microbial agent is a disease aimed at one target: Bt at caterpillars, Trichoderma at plant pathogens, baculoviruses at insects. Narrow aim is what makes them safe for everything else.",
      definition:
        "- **Bacillus thuringiensis (Bt)** controls **butterfly caterpillars**. It is sold in sachets as **dried spores**.\n" +
        "- The spores are **mixed with water** and **sprayed** onto vulnerable plants such as **brassicas and fruit trees**, where the **insect larvae eat** them.\n" +
        "- In the **gut of the larva** the **toxin is released**, and the larva is **killed**. The disease kills caterpillars but **leaves other insects unharmed**.\n" +
        "- By **genetic engineering**, Bt toxin genes have been put into plants, which then resist insect pests. **Bt-cotton** is grown in some states of India.\n" +
        "- **Trichoderma** species are **free-living fungi** common in **root ecosystems**; they control several **plant pathogens**.\n" +
        "- **Baculoviruses** attack **insects and other arthropods**; most used in biocontrol belong to the genus **Nucleopolyhedrovirus**. They are **species-specific and narrow spectrum**, with no harm to plants, mammals, birds, fish or non-target insects, which suits **integrated pest management (IPM)** and ecologically sensitive areas.",
      table: {
        columns: ["Agent", "Kind", "Controls"],
        rows: [
          {
            cells: ["Bacillus thuringiensis", "Bacterium", "Butterfly caterpillars"],
            pyqExampleId: "8bd6fa5a-0bae-42f8-aca6-adacf974b6a2",
            noteAmber: "Board 2025 asked how Bt is used, with the predators of aphids and mosquitoes.",
          },
          { cells: ["Trichoderma", "Free-living fungus", "Several plant pathogens"] },
          { cells: ["Nucleopolyhedrovirus (baculovirus)", "Virus", "Insects and other arthropods"] },
          { cells: ["Ladybird", "Beetle", "Aphids"] },
          { cells: ["Dragonfly", "Insect", "Mosquitoes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tomato grower's plants suffer from a disease caused by a pathogen in the soil around the roots. Name a fungal biocontrol agent that could help and say where it is normally found.",
        steps: [
          "NCERT names the fungus Trichoderma as a biocontrol agent of several plant pathogens.",
          "Trichoderma species are free-living fungi, very common in root ecosystems.",
        ],
        answer: "Trichoderma, a free-living fungus common in root ecosystems",
      },
      practiceSet: [
        { prompt: "To which genus do most baculoviruses used in biocontrol belong?", answer: "Nucleopolyhedrovirus" },
        { prompt: "Why are baculoviruses suited to an ecologically sensitive area?", answer: "They are species-specific and narrow spectrum, with no harm to plants, mammals, birds, fish or non-target insects" },
        { prompt: "What does IPM stand for?", answer: "Integrated pest management" },
      ],
      pyqExampleId: "8bd6fa5a-0bae-42f8-aca6-adacf974b6a2",
      traps: [
        {
          title: "The toxin acts in the gut",
          body: "Bt spores are harmless on the leaf. The toxin is released in the larva's gut after the larva eats them. Leave out the gut and the 3-mark answer loses a step.",
        },
        {
          title: "Ladybird for aphids, dragonfly for mosquitoes",
          body: "When the question says 'respectively', keep the order. Swapping the two makes both names wrong.",
        },
        {
          title: "Caterpillars, not all insects",
          body: "Bt kills butterfly caterpillars and leaves other insects unharmed. Do not describe it as a general insecticide.",
        },
      ],
    },
  ],
};

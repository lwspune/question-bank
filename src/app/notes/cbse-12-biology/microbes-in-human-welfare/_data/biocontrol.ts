import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_MW_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents",
  oneLineDefinition:
    "Biocontrol uses living organisms, not toxic chemicals, to keep pests and plant diseases in check: insect predators, the bacterium Bacillus thuringiensis, the fungus Trichoderma and baculoviruses.",
  whyItMatters:
    "20 questions, all from board papers: six in 2022, two in 2023, one in 2024, three in 2025 and eight in 2026. Bacillus thuringiensis against caterpillars and Nucleopolyhedrovirus as a narrow-spectrum agent are asked almost every year, often as assertion-reason items.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbmw-organic",
      name: "Organic farming and biological control",
      intuition:
        "The organic farmer does not try to wipe out pests. Pests feed the predators, so a varied field keeps everything in balance.",
      definition:
        "- **Biocontrol** is the use of **biological methods** for controlling **plant diseases and pests**.\n" +
        "- Chemical insecticides and pesticides are **toxic** to humans and animals and pollute soil, ground water, fruits, vegetables and crops; weedicides also pollute the soil.\n" +
        "- A key belief of the organic farmer is that **biodiversity furthers health**: the more variety a landscape has, the more sustainable it is.\n" +
        "- Pests are **not eradicated** but kept at **manageable levels** by a complex system of checks and balances. Eradication is undesirable, because without pests the **beneficial predatory and parasitic insects** that depend on them as food or hosts could not survive.\n" +
        "- Conventional farming often kills useful and harmful life forms alike with chemicals; the organic approach is **holistic**.\n" +
        "- The farmer learns the field's predators and pests, their **life cycles, feeding patterns and habitats**.\n" +
        "- The **Ladybird** (red and black beetle) gets rid of **aphids**; **dragonflies** get rid of **mosquitoes**.",
      table: {
        columns: ["Agent", "Controls"],
        rows: [
          {
            cells: ["Ladybird beetle", "Aphids"],
            pyqExampleId: "30308faa-11d1-4775-a0ad-a93b64f56f71",
            noteAmber: "Board 2025: match ladybird, mycorrhiza, biocontrol and biogas.",
          },
          { cells: ["Dragonflies", "Mosquitoes"] },
          { cells: ["Bacillus thuringiensis", "Butterfly caterpillars"] },
          { cells: ["Trichoderma", "Several plant pathogens"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why does biocontrol reduce harm to people who eat the crop?",
        steps: [
          "Chemical pesticides are toxic and leave residues on fruits, vegetables and crops.",
          "Biocontrol keeps pests in check with living organisms, so dependence on these toxic chemicals falls.",
        ],
        answer: "It reduces the use of toxic chemical pesticides that pollute food crops",
      },
      practiceSet: [
        { prompt: "Which insect eats aphids?", answer: "The Ladybird beetle" },
        { prompt: "What is the key belief of the organic farmer?", answer: "Biodiversity furthers health" },
      ],
      pyqExampleId: "88f96e88-331d-4d1a-b19c-5b8e9b5044d7",
      traps: [
        {
          title: "Manage pests, do not eradicate them",
          body: "Organic farmers keep pests at manageable levels. Wiping them out would starve the predators and parasites that depend on them.",
        },
        {
          title: "Dragonflies for mosquitoes",
          body: "Ladybirds control aphids; dragonflies control mosquitoes. Do not swap them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-bt",
      name: "Bacillus thuringiensis",
      intuition:
        "Bt spores are harmless until a caterpillar eats them; inside its gut the toxin is released and the larva dies, while other insects are spared.",
      definition:
        "- **Bacillus thuringiensis (Bt)**, a bacterium, is a microbial biocontrol agent introduced to control **butterfly caterpillars**.\n" +
        "- It is sold in sachets as **dried spores**, **mixed with water** and **sprayed** onto vulnerable plants such as **brassicas and fruit trees**.\n" +
        "- The spores are **eaten by the insect larvae**. In the **gut of the larvae** the **toxin is released** and the larvae are killed.\n" +
        "- The bacterial disease kills the **caterpillars** but leaves **other insects unharmed**.\n" +
        "- By genetic engineering, scientists have put **B. thuringiensis toxin genes into plants**, making them resistant to insect pests; **Bt-cotton** is grown in some states of India.",
      table: {
        columns: ["Step", "What happens"],
        rows: [
          {
            cells: ["Sold as", "Dried spores in sachets"],
            pyqExampleId: "6632aabb-5ce8-4d6e-9989-d67aac2bbc87",
            noteAmber: "Board 2023: spores sprayed on Brassica; name the bacterium.",
          },
          { cells: ["Applied", "Mixed with water and sprayed on brassicas and fruit trees"] },
          { cells: ["Acts", "Eaten by larvae; toxin released in the gut"] },
          {
            cells: ["Genetic engineering", "Toxin genes put into plants, as in Bt-cotton"],
            pyqExampleId: "b4ccb90e-9511-4f3a-a6b7-dbee31a0cb3f",
            noteAmber: "Board 2022: Bt in integrated pest management and the crops it protects.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer sprays Bt spores on cabbage. Why are the honeybees visiting nearby flowers not harmed?",
        steps: [
          "The toxin is released only in the gut of the larvae that eat the spores.",
          "The bacterial disease kills the caterpillars but leaves other insects unharmed.",
        ],
        answer: "Bt kills only the caterpillars that eat it; other insects are left unharmed",
      },
      practiceSet: [
        { prompt: "Where in the insect is the Bt toxin released?", answer: "In the gut of the larva" },
        { prompt: "Name a crop that carries Bt toxin genes.", answer: "Bt-cotton" },
      ],
      pyqExampleId: "0c63c816-e01b-4619-be6a-088c116cf56a",
      traps: [
        {
          title: "Bt is a bacterium",
          body: "Bacillus thuringiensis is a bacterium. Trichoderma is the fungus; Nucleopolyhedrovirus is the virus.",
        },
        {
          title: "It works only when eaten",
          body: "The spores must be eaten by the larvae: the toxin is released in their gut, not on contact.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbmw-trichoderma",
      name: "Trichoderma and baculoviruses",
      intuition:
        "A fungus from the roots fights plant diseases; a virus that infects only its target insect spares everything else.",
      definition:
        "- The fungus **Trichoderma** is being developed for treating **plant diseases**. Trichoderma species are **free-living fungi**, very common in **root ecosystems**, and are effective **biocontrol agents of several plant pathogens**.\n" +
        "- **Baculoviruses** are pathogens that attack **insects and other arthropods**. Most baculoviruses used as biocontrol agents are in the genus **Nucleopolyhedrovirus**.\n" +
        "- They are excellent for **species-specific, narrow-spectrum insecticidal** use, with **no negative impacts** on plants, mammals, birds, fish or even **non-target insects**.\n" +
        "- This is especially desirable when **beneficial insects** are being conserved in an **integrated pest management (IPM)** programme, or when an **ecologically sensitive area** is being treated.",
      table: {
        columns: ["Agent", "Kind", "Acts against"],
        rows: [
          {
            cells: ["Trichoderma", "Free-living fungus of root ecosystems", "Several plant pathogens"],
            pyqExampleId: "4cd3bcbd-b83f-46b4-861c-0556c9c50da8",
            noteAmber: "Board 2022: Trichoderma and baculovirus in organic farming.",
          },
          {
            cells: ["Baculoviruses", "Viruses", "Insects and other arthropods, species-specifically"],
            pyqExampleId: "ee2bb169-6033-44d1-800c-7ec7be8b2940",
            noteAmber: "Board 2022: why they suit an ecologically sensitive area.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A forest reserve has a pest outbreak, and rare butterflies live there too. Why would a narrow-spectrum viral agent be preferred to a chemical spray?",
        steps: [
          "A chemical spray kills useful and harmful insects alike.",
          "Baculoviruses are species-specific: they attack the target pest and leave non-target insects, plants and animals unharmed, which suits an ecologically sensitive area.",
        ],
        answer: "The virus attacks only the target pest and spares the butterflies and other non-target life",
      },
      practiceSet: [
        { prompt: "Where is Trichoderma commonly found?", answer: "In root ecosystems, as free-living fungi" },
        { prompt: "What do baculoviruses attack?", answer: "Insects and other arthropods" },
      ],
      pyqExampleId: "43c565c1-6f6f-42f7-aa57-10d7153863a3",
      traps: [
        {
          title: "Trichoderma fights plant pathogens",
          body: "Trichoderma is used against plant diseases, not insect pests. Bt and baculoviruses are the ones against insects.",
        },
        {
          title: "Narrow spectrum is the point",
          body: "Baculoviruses are prized because they are species-specific. Calling them broad-spectrum insecticides is wrong.",
        },
      ],
    },
  ],
};

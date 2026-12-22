import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MW_BIOCONTROL_NOTE: SubtopicNote = {
  subtopicName: "Microbes as Biocontrol Agents",
  title: "Microbes as Biocontrol Agents",
  oneLineDefinition:
    "Biocontrol keeps pests and plant diseases in check with living organisms instead of toxic chemicals: predators such as ladybirds and dragonflies, the bacterium Bacillus thuringiensis, the fungus Trichoderma and baculoviruses.",
  whyItMatters:
    "2 questions on this page, both one-mark MCQs: the wrong statement about organic farming (2024) and the microbe used against butterfly caterpillars (2026). Learn each agent with its target, and why an organic farmer keeps chemicals out of the field.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbmw-organicfarm",
      name: "Organic farming and natural predators",
      intuition:
        "An organic farmer treats a field as a living web. Pests are food for useful insects, so the aim is to keep pests few, never to wipe them out, and to grow the crop without chemical fertilisers or pesticides.",
      definition:
        "- **Biocontrol** means controlling **plant diseases and pests** by **biological methods**.\n" +
        "- **Chemical insecticides and pesticides** are toxic to people and animals and pollute **soil, ground water, fruits, vegetables and crops**. **Weedicides** pollute the soil too.\n" +
        "- The organic farmer believes that **biodiversity furthers health**: the more varied a landscape, the more **sustainable** it is.\n" +
        "- Pests are kept at **manageable levels**, not **eradicated**, because the **predatory and parasitic insects** that use them as food or hosts would die out without them.\n" +
        "- The farmer studies the field's predators and pests: their **life cycles, feeding patterns and habitats**. The **Ladybird** beetle (red with black spots) removes **aphids**, and **dragonflies** remove **mosquitoes**.\n" +
        "- In place of chemical fertilisers the organic farmer uses **manure, biofertilisers and biocontrol agents**. Integrated organic farming is **cyclical** and **zero-waste**: the waste of one process becomes the input of the next, so resources are used to the full. Bihar Board asked these ideas in 2024, but the present NCERT chapter does not use the words cyclical or zero-waste, so learn them as short facts.",
      table: {
        columns: ["Idea", "What it means"],
        rows: [
          { cells: ["Biodiversity furthers health", "A more varied field is more sustainable"] },
          { cells: ["Manage, do not eradicate", "Pests stay few so their predators survive"] },
          { cells: ["Ladybird beetle", "Eats aphids"] },
          { cells: ["Dragonflies", "Eat mosquitoes"] },
          { cells: ["Cyclical and zero-waste", "The waste of one process feeds the next"] },
          { cells: ["Inputs used", "Manure, biofertilisers and biocontrol agents, never chemical fertilisers"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A farmer sprays a strong insecticide that kills every insect in his field, aphids and ladybirds alike. Why would an organic farmer call this a mistake?",
        steps: [
          "The spray kills the useful predators, such as ladybirds, along with the pests.",
          "An organic farmer keeps pests at manageable levels so that predators have food, and avoids toxic chemicals that pollute soil and crops.",
        ],
        answer: "It kills the useful predators too and pollutes soil and crops; pests should be managed, not wiped out",
      },
      practiceSet: [
        { prompt: "Which insects are used to control mosquitoes?", answer: "Dragonflies" },
        {
          prompt: "Why does an organic farmer not try to wipe out pests completely?",
          answer: "Predatory and parasitic insects depend on them as food or hosts and would not survive",
        },
        {
          prompt: "Name two inputs an organic farmer uses in place of chemical fertilisers.",
          answer: "Any two of manure, biofertilisers and biocontrol agents",
        },
      ],
      pyqExampleId: "c4f8e82c-0ab8-411d-8ed1-b11e4fad4a3d",
      traps: [
        {
          title: "Chemical fertilisers are the odd one out",
          body: "Any statement that puts chemical fertilisers or pesticides into organic farming is the wrong statement. Cyclical, zero-waste and full use of resources are all true.",
        },
        {
          title: "Ladybirds for aphids, dragonflies for mosquitoes",
          body: "The book pairs the ladybird with aphids and the dragonfly with mosquitoes. Swapping them loses the mark.",
        },
        {
          title: "Eradication is not the goal",
          body: "Organic farming keeps pests at manageable levels. An answer saying it aims to destroy every pest is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmw-btspores",
      name: "Bt, Trichoderma and baculoviruses",
      intuition:
        "Each microbial agent has its own target. Bt poisons the caterpillars that eat it, Trichoderma fights the germs that make plants sick, and a baculovirus picks one kind of insect and leaves the rest alone.",
      definition:
        "- **Bacillus thuringiensis (Bt)** is a **bacterium**. Its **dried spores** come in sachets; they are **mixed with water** and **sprayed** on vulnerable plants such as **brassicas and fruit trees**.\n" +
        "- **Insect larvae eat** the spores, the **toxin is released in the larval gut**, and the larvae die. The disease kills the **caterpillars** but **spares other insects**.\n" +
        "- **Bt toxin genes** have been put into plants by genetic engineering, making them resistant to insect pests. **Bt-cotton** is grown in some states of India.\n" +
        "- **Trichoderma** is a **free-living fungus** common in **root ecosystems**. It is a biocontrol agent of several **plant pathogens** and is being developed to treat plant disease.\n" +
        "- **Baculoviruses** attack **insects and other arthropods**; most used in biocontrol belong to the genus **Nucleopolyhedrovirus**. They are **species-specific and narrow-spectrum**, with no harm to plants, mammals, birds, fish or **non-target insects**. That suits an **integrated pest management (IPM)** programme and an **ecologically sensitive area**.",
      table: {
        columns: ["Agent", "Kind", "Target"],
        rows: [
          { cells: ["Bacillus thuringiensis (Bt)", "Bacterium", "Butterfly caterpillars that eat its spores"] },
          { cells: ["Trichoderma", "Free-living fungus of root ecosystems", "Several plant pathogens"] },
          {
            cells: ["Baculoviruses (Nucleopolyhedrovirus)", "Virus", "Insects and other arthropods, one species at a time"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A cotton farmer grows a variety that makes its own Bt toxin. Why do the caterpillars that feed on its leaves die?",
        steps: [
          "Genes for the Bt toxin were put into the cotton plant by genetic engineering, so its leaves carry the toxin.",
          "A caterpillar eating the leaves takes in the toxin, which acts in its gut and kills it.",
        ],
        answer: "The leaves carry Bt toxin from the inserted genes, and it kills the caterpillar in its gut",
      },
      practiceSet: [
        { prompt: "Which fungus of root ecosystems is used against plant pathogens?", answer: "Trichoderma" },
        {
          prompt: "To which genus do most baculoviruses used in biocontrol belong?",
          answer: "Nucleopolyhedrovirus",
        },
        {
          prompt: "Why are baculoviruses suited to an ecologically sensitive area?",
          answer: "They are species-specific and do not harm plants, mammals, birds, fish or non-target insects",
        },
      ],
      pyqExampleId: "f0fe55d4-ee37-41b9-85dd-0f5551235db4",
      traps: [
        {
          title: "Bt must be eaten",
          body: "The spray works only after the larvae eat the spores: the toxin is released in their gut, not on touching the leaf.",
        },
        {
          title: "Trichoderma is for plant disease",
          body: "Trichoderma acts against plant pathogens, not insect pests. An option offering Trichoderma for caterpillars is a distractor.",
        },
        {
          title: "Write the book's example",
          body: "For butterfly caterpillars, write Bacillus thuringiensis, the agent the book names. Baculoviruses are taught as species-specific agents of insects in general.",
        },
      ],
    },
  ],
};

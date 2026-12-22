import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions",
  oneLineDefinition:
    "Two species living together may both gain (mutualism), both lose (competition), or one may gain while the other is harmed (predation, parasitism) or left unaffected (commensalism).",
  whyItMatters:
    "6 questions, the most in this chapter, three each in 2025 and 2026. The board asks the interaction that helps both species with examples (2025), parasitism with an example (2026), an example of commensalism (2026), fill-ins on ectoparasites and on mycorrhiza (2025), and a 2026 MCQ that names the interaction in which one species gains and the other is harmed.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbop-parasitism",
      name: "Gain for one, harm for the other: parasitism and predation",
      intuition:
        "A parasite is a lodger who never pays rent and eats from the landlord's kitchen. A predator does not move in at all; it catches its meal and eats it.",
      definition:
        "- No species lives alone in a habitat, so populations of different species interact. Mark a gain as \\(+\\), a harm as \\(-\\) and no effect as \\(0\\): **mutualism** \\((+, +)\\), **competition** \\((-, -)\\), **predation** and **parasitism** \\((+, -)\\), **commensalism** \\((+, 0)\\), **amensalism** \\((-, 0)\\).\n" +
        "- In **predation** the predator catches and eats its prey; a sparrow eating seeds counts as much as a tiger eating a deer. In **parasitism** the parasite lives on or inside its host and takes food and shelter from it, while the host is harmed: its survival, growth and reproduction fall.\n" +
        "- Many parasites are **host-specific**, and host and parasite **co-evolve**: when the host evolves a way to resist, the parasite must evolve a way around it.\n" +
        "- Parasites have lost unneeded sense organs and often the digestive system, carry **suckers or adhesive organs**, and reproduce in huge numbers. The **human liver fluke** needs two intermediate hosts, a snail and a fish; the **malarial parasite** needs a mosquito as its vector.\n" +
        "- **Ectoparasites** feed on the **outer surface** of the host: lice on humans, ticks on dogs, copepods on many marine fish. **Cuscuta**, a parasitic plant on hedge plants, has lost its chlorophyll and leaves and draws its food from the host.\n" +
        "- **Endoparasites** live **inside** the host, in organs such as the liver, kidney or lungs, or in red blood cells.\n" +
        "- In **brood parasitism** the cuckoo (koel) lays its eggs in a crow's nest, and its eggs look like the host's in size and colour, so the crow incubates them.\n" +
        "- An MCQ that gives only the signs \\((+, -)\\) fits both predation and parasitism. Look for a clue in the stem: killing and eating points to predation, living on or in a host points to parasitism.",
      table: {
        columns: ["Interaction", "First species", "Second species", "Example"],
        rows: [
          { cells: ["Mutualism", "Gains", "Gains", "Fungus and alga in a lichen"] },
          { cells: ["Competition", "Loses", "Loses", "Flamingoes and fishes feeding on zooplankton in South American lakes"] },
          { cells: ["Predation", "Gains (predator)", "Harmed (prey)", "Tiger and deer"] },
          { cells: ["Parasitism", "Gains (parasite)", "Harmed (host)", "Ticks on a dog"] },
          { cells: ["Commensalism", "Gains", "Unaffected", "Barnacles on a whale"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A tapeworm lives in the intestine of a pig and absorbs the pig's digested food, weakening the pig. Name the interaction, give the sign for each species, and say whether the tapeworm is an ectoparasite or an endoparasite.",
        steps: [
          "The tapeworm gains food and shelter; the pig is harmed. That is parasitism, \\((+, -)\\).",
          "It lives inside the host's body, not on its surface, so it is an endoparasite.",
        ],
        answer: "Parasitism, \\((+, -)\\): the tapeworm gains and the pig is harmed; the tapeworm is an endoparasite",
      },
      practiceSet: [
        { prompt: "Are ticks on a dog ectoparasites or endoparasites?", answer: "Ectoparasites, as they feed on the outer surface of the dog" },
        { prompt: "Which vector does the malarial parasite need to reach new hosts?", answer: "The mosquito" },
        { prompt: "Name the parasitic plant of hedges that has lost its chlorophyll and leaves.", answer: "Cuscuta" },
      ],
      pyqExampleId: "d4110a6e-32e3-47fe-89c8-cb1d4d641d75",
      traps: [
        {
          title: "Ecto means outside",
          body: "Ectoparasites feed on the outer surface of the host (lice, ticks). Parasites living in the liver, lungs or blood are endoparasites. The blank \"feed on the external surface\" wants ectoparasites.",
        },
        {
          title: "Name the host and the parasite",
          body: "A question that asks parasitism \"by giving example\" wants a named pair, such as lice and humans or Cuscuta and a hedge plant. A definition with no example loses part of the marks.",
        },
        {
          title: "The signs alone do not separate predation and parasitism",
          body: "Both are \\((+, -)\\). Mutualism is \\((+, +)\\) and competition \\((-, -)\\), so those two options can be ruled out at once.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbop-commensalism",
      name: "Commensalism",
      intuition:
        "One partner gets a free ride or easy food; the other does not even notice.",
      definition:
        "- **Commensalism** is the interaction in which **one species gains** and the **other is neither harmed nor helped**, \\((+, 0)\\).\n" +
        "- An **orchid** grows as an **epiphyte** on a mango branch: the orchid gains, and the mango tree gets no apparent benefit or harm.\n" +
        "- **Barnacles** grow on the back of a **whale**; the barnacles gain and the whale is unaffected.\n" +
        "- The **cattle egret** forages beside **grazing cattle**: as the cattle walk they stir up insects from the grass that the egret would otherwise find hard to catch.\n" +
        "- The **clown fish** lives among the stinging tentacles of a **sea anemone** and is safe from predators, which keep away from the tentacles; the anemone seems to gain nothing.\n" +
        "- Do not mix it up with **amensalism** \\((-, 0)\\), where one species is harmed and the other is unaffected.",
      table: {
        columns: ["Pair", "The partner that gains", "What it gains"],
        rows: [
          { cells: ["Orchid and mango tree", "Orchid", "A branch to grow on"] },
          { cells: ["Barnacles and whale", "Barnacles", "A surface to live on"] },
          { cells: ["Cattle egret and grazing cattle", "Cattle egret", "Insects flushed out by the moving cattle"] },
          { cells: ["Clown fish and sea anemone", "Clown fish", "Safety from predators among the tentacles"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A small remora fish clings to a shark, travels with it and eats scraps from its meals. The shark is neither helped nor harmed. Name the interaction and give its signs.",
        steps: [
          "The remora gains transport and food; the shark is unaffected.",
          "One gains and the other is unaffected: commensalism.",
        ],
        answer: "Commensalism, \\((+, 0)\\)",
      },
      practiceSet: [
        { prompt: "Which interaction harms one species and leaves the other unaffected?", answer: "Amensalism" },
        { prompt: "Name the animals that grow on the back of a whale as commensals.", answer: "Barnacles" },
      ],
      pyqExampleId: "a4f7d1a9-ac58-4e18-a1fa-5b2523e3c0e5",
      traps: [
        {
          title: "An orchid on a mango tree is not a parasite",
          body: "The orchid only uses the branch for support and takes no food from the tree. Cuscuta, which draws food from its host, is the parasite.",
        },
        {
          title: "Commensalism has a gainer",
          body: "Commensalism is \\((+, 0)\\): one partner does gain. If one is harmed and the other unaffected, the answer is amensalism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbop-mutualism",
      name: "Mutualism: both partners gain",
      intuition:
        "Mutualism is a fair trade. Each partner hands over something it can spare and gets something it cannot make for itself.",
      definition:
        "- **Mutualism** is the interaction in which **both** species benefit, \\((+, +)\\).\n" +
        "- A **lichen** is a close partnership between a **fungus** and a **photosynthesising alga or cyanobacterium**.\n" +
        "- **Mycorrhizae** are associations between **fungi** and the **roots of higher plants**. The fungi help the plant absorb essential nutrients from the soil, and the plant gives the fungi energy-yielding carbohydrates.\n" +
        "- Plants and animals give the clearest cases. Plants pay a fee: pollen and nectar to their pollinators, juicy fruit to the animals that scatter their seeds. Because cheaters may steal nectar without pollinating, the partners often **co-evolve**.\n" +
        "- Many **fig** species have a one-to-one tie with a **wasp** species. The female wasp lays her eggs in the fig fruit and pollinates the fig's inflorescence while searching for a place to lay them; some of the fig's developing seeds feed her larvae.\n" +
        "- The Mediterranean orchid **Ophrys** offers no reward. One of its petals looks like a female bee, the male bee **pseudocopulates** with it and carries the pollen to the next flower; this is sexual deceit.",
      table: {
        columns: ["Partnership", "Partners", "What each gets"],
        rows: [
          {
            cells: ["Lichen", "A fungus and a photosynthesising alga or cyanobacterium", "The two live as one close partnership that benefits both"],
          },
          {
            cells: ["Mycorrhiza", "Fungi and roots of higher plants", "The plant gets nutrients absorbed from the soil; the fungi get carbohydrates"],
          },
          {
            cells: ["Fig and fig wasp", "A fig species and its partner wasp", "The fig is pollinated; the wasp gets a place to lay eggs and seeds for its larvae"],
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Honey bees visit mustard flowers for nectar and carry pollen from one flower to the next. Name the interaction and say what each partner gains.",
        steps: [
          "The bee gains nectar as food.",
          "The mustard plant gains pollination.",
          "Both benefit, so it is mutualism.",
        ],
        answer: "Mutualism: the bee gets nectar, the plant gets pollinated",
      },
      practiceSet: [
        {
          prompt: "What fee does a plant pay to the birds that scatter its seeds?",
          answer: "Juicy, nutritious fruit",
        },
        { prompt: "For what does the female fig wasp use the fig fruit?", answer: "As the place where she lays her eggs; the developing seeds feed her larvae" },
      ],
      pyqExampleId: "4d89758c-ddb4-40c0-8e64-2fa207b9f05c",
      traps: [
        {
          title: "The root partner in mycorrhiza is a fungus",
          body: "Mycorrhiza joins fungi with the roots of higher plants. Rhizobium in the root nodules of legumes is a bacterium and a different association, so it does not fill this blank.",
        },
        {
          title: "Name both partners in the example",
          body: "\"Lichen\" alone is thin for a written answer. Write that it is a fungus living with an alga or a cyanobacterium, and add a second pair such as the fig and its wasp.",
        },
        {
          title: "Ophrys gives the bee nothing",
          body: "Ophrys is pollinated by deceit: the male bee gets no nectar, only a petal that looks like a female bee.",
        },
      ],
    },
  ],
};

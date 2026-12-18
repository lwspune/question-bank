import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions",
  oneLineDefinition:
    "Two species can help each other (mutualism), harm each other (competition), or one gains while the other loses (predation, parasitism), is unaffected (commensalism) or one is harmed while the other is unaffected (amensalism).",
  whyItMatters:
    "26 UP Board questions, the most in this chapter, in every year from 2023 to 2026. The board asks competition and Gause's principle, parasitism and ectoparasites, commensalism and amensalism, mutualism with the lichen and the fig and wasp, symbiosis, and essays on all the population interactions.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbop-predation",
      name: "Predation and its roles",
      intuition:
        "A predator is how the energy plants trap moves up the food chain, and also the brake that keeps any one prey from taking over.",
      definition:
        "- No habitat holds a single species; populations of different species interact. Writing + for benefit, minus for harm and 0 for neither: **mutualism** (+, +), **competition** (minus, minus), **predation** and **parasitism** (+, minus), **commensalism** (+, 0), **amensalism** (minus, 0).\n" +
        "- **Predation, parasitism and commensalism** share a feature: the interacting species **live closely together**.\n" +
        "- Predation is nature's way of **transferring the energy fixed by plants to higher trophic levels**. A sparrow eating a seed is no less a predator than a tiger eating a deer; herbivores are, broadly, not very different from predators.\n" +
        "- Predators **keep prey populations under control**. Exotic species become **invasive** where they have no natural predators: the **prickly pear cactus** introduced into Australia in the early 1920s spread over millions of hectares of rangeland until a **cactus-feeding moth** from its natural habitat was introduced.\n" +
        "- **Biological control** of agricultural pests is based on the ability of the predator to regulate the prey population.\n" +
        "- Predators **maintain species diversity** by reducing the intensity of competition among prey species. When the starfish **Pisaster** was removed from an enclosed intertidal area of the American Pacific Coast, **more than 10 species of invertebrates became extinct** within a year because of interspecific competition.\n" +
        "- A predator that overexploits its prey may drive it extinct and then die out itself for lack of food. That is why predators in nature are **'prudent'**.",
      table: {
        columns: ["Role of predators", "Example or basis"],
        rows: [
          {
            cells: ["Keeping prey in check", "Prickly pear cactus in Australia, controlled by a cactus-feeding moth"],
          },
          {
            cells: ["Biological control of pests", "The ability of a predator to regulate its prey population"],
          },
          {
            cells: ["Not wiping out the prey", "Predators are 'prudent', or they would die out with their prey"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A rabbit species brought to a new island has no natural predators there. Predict what happens to it, and suggest a remedy NCERT's examples point to.",
        steps: [
          "Without predators an exotic species becomes invasive and spreads fast.",
          "Introducing a predator from its natural habitat can bring it under control, as the moth did for the prickly pear cactus.",
        ],
        answer: "It turns invasive and spreads; a predator from its native habitat can control it",
      },
      practiceSet: [
        { prompt: "Name the two interactions in which one species benefits and the other is harmed.", answer: "Predation and parasitism" },
        { prompt: "Which interaction is (minus, 0)?", answer: "Amensalism" },
      ],
      pyqExampleId: "92d0b4f3-05d8-4c39-ad06-cf7fa41180d5",
      traps: [
        {
          title: "A seed-eater is a predator too",
          body: "A sparrow eating seeds counts as a predator in a broad ecological sense, just as a tiger eating a deer does.",
        },
        {
          title: "Predators protect diversity",
          body: "Removing a predator can cut diversity: without Pisaster, more than 10 invertebrate species were lost to competition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-competition",
      name: "Competition",
      intuition:
        "Competition is not about how alike two species are but about whether one species does worse when the other is around.",
      definition:
        "- Darwin believed **interspecific competition** is a potent force in organic evolution.\n" +
        "- It is not only between closely related species: **unrelated species** can compete for the same resource. In some shallow South American lakes, visiting **flamingoes and resident fishes** compete for **zooplankton**.\n" +
        "- Resources need not be limiting: in **interference competition**, one species' feeding efficiency falls because of the interfering presence of the other, even when food and space are abundant.\n" +
        "- So competition is best defined as a process in which the **fitness of one species** (measured by **r**) is **significantly lower in the presence of another species**.\n" +
        "- Evidence in nature: the **Abingdon tortoise** of the Galapagos Islands became extinct within a decade of **goats** being introduced, apparently because of the goats' greater browsing efficiency.\n" +
        "- **Competitive release:** a species restricted by a superior competitor expands its range when the competitor is removed. In **Connell's** experiments on the rocky sea coasts of **Scotland**, the larger barnacle **Balanus** dominates the intertidal area and excludes the smaller **Chthamalus** (NCERT prints Chathamalus).\n" +
        "- **Gause's Competitive Exclusion Principle:** two closely related species competing for the same resources cannot co-exist indefinitely, and the competitively inferior one is eliminated eventually. This may hold when resources are limiting, but not otherwise.\n" +
        "- Species may instead evolve **resource partitioning**, such as feeding at different times or foraging differently. **MacArthur** showed that **five closely related species of warblers** on the same tree avoided competition by differences in foraging.\n" +
        "- Herbivores and plants appear to be more adversely affected by competition than carnivores.",
      table: {
        columns: ["Case", "What it shows"],
        rows: [
          {
            cells: ["Balanus and Chthamalus on the Scottish coast", "The superior barnacle excludes the smaller one (Connell)"],
          },
          {
            cells: ["Five warbler species on one tree", "Resource partitioning lets competitors co-exist (MacArthur)"],
          },
          {
            cells: ["Flamingoes and fishes in South American lakes", "Unrelated species can compete for one resource, zooplankton"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two bird species share a tree. One feeds at the top in the morning, the other near the trunk in the evening. Will one be eliminated? Why?",
        steps: [
          "Competing species can avoid competition by feeding at different times or in different ways.",
          "This resource partitioning promotes co-existence rather than exclusion.",
        ],
        answer: "Not necessarily: resource partitioning lets them co-exist",
      },
      practiceSet: [
        { prompt: "State Gause's Competitive Exclusion Principle.", answer: "Two closely related species competing for the same resources cannot co-exist indefinitely; the inferior one is eliminated eventually" },
        { prompt: "What is interference competition?", answer: "Competition in which one species' feeding efficiency falls because of the other's presence, even when resources are abundant" },
      ],
      pyqExampleId: "8771aa49-7e04-4f70-a8e8-ec2eda7e16f5",
      traps: [
        {
          title: "Competition needs neither relatives nor scarcity",
          body: "Unrelated species can compete, and in interference competition resources need not be limiting.",
        },
        {
          title: "Gause holds only when resources are limiting",
          body: "Competitive exclusion may happen when resources are limiting, but not otherwise; resource partitioning can allow co-existence.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-parasitism",
      name: "Parasitism",
      intuition:
        "Free lodging and free meals: the parasite gains, and the host pays.",
      definition:
        "- Parasitism ensures free lodging and meals, so it has evolved in many groups, from plants to higher vertebrates.\n" +
        "- Many parasites are **host-specific**, and host and parasite tend to **co-evolve**: if the host evolves a way to resist, the parasite must evolve a way to counteract it.\n" +
        "- Adaptations: **loss of unnecessary sense organs**, **adhesive organs or suckers**, **loss of digestive system** and **high reproductive capacity**. Life cycles are often complex: the **human liver fluke** needs two intermediate hosts (a **snail and a fish**); the **malarial parasite** needs a vector (mosquito).\n" +
        "- Most parasites **harm the host**, reducing its survival, growth, reproduction and population density, and may make it more vulnerable to predation.\n" +
        "- **Ectoparasites** feed on the host's external surface: **lice on humans**, **ticks on dogs**, and **copepods on many marine fish**. **Cuscuta**, a parasitic plant on hedge plants, has lost its chlorophyll and leaves and draws its nutrition from the host. The **female mosquito is not considered a parasite**, though it needs our blood for reproduction.\n" +
        "- **Endoparasites** live inside the host (liver, kidney, lungs, red blood cells); their life cycles are more complex and their bodies simplified, with emphasis on reproductive potential.\n" +
        "- **Brood parasitism:** the parasitic bird lays its eggs in the host's nest and lets the host incubate them. Its eggs have evolved to **resemble the host's eggs in size and colour**, as in the **cuckoo (koel) and the crow**.",
      table: {
        columns: ["Kind of parasite", "Examples"],
        rows: [
          { cells: ["Ectoparasite (animal)", "Lice on humans, ticks on dogs"] },
          { cells: ["Parasitic plant", "Cuscuta on hedge plants"] },
          { cells: ["Endoparasite with intermediate hosts", "Human liver fluke: a snail and a fish"] },
          {
            cells: ["Brood parasite", "Cuckoo (koel) laying eggs in a crow's nest"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why do the eggs of a brood parasite look like the eggs of its host?",
        steps: [
          "The host would eject eggs it recognises as foreign.",
          "Eggs resembling the host's in size and colour are less likely to be detected, so they survive to hatch.",
        ],
        answer: "To reduce the chance that the host detects and ejects them",
      },
      practiceSet: [
        { prompt: "Name the two intermediate hosts of the human liver fluke.", answer: "A snail and a fish" },
        { prompt: "Give two adaptations of parasites.", answer: "Any two: loss of unnecessary sense organs, suckers or adhesive organs, loss of digestive system, high reproductive capacity" },
      ],
      pyqExampleId: "f90a85a6-ba68-41c2-a0eb-321c77ef0fe6",
      traps: [
        {
          title: "The female mosquito is not a parasite",
          body: "NCERT notes that the female mosquito is not considered a parasite, though it needs our blood for reproduction.",
        },
        {
          title: "Cuscuta lost its chlorophyll",
          body: "Cuscuta has lost its chlorophyll and leaves in evolution and depends on its host for nutrition.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-commensalism",
      name: "Commensalism",
      intuition:
        "One partner gains a home, protection or food; the other carries on as if nothing had happened.",
      definition:
        "- **Commensalism** is the interaction in which **one species benefits** and the **other is neither harmed nor benefited**.\n" +
        "- An **orchid growing as an epiphyte on a mango branch** benefits; the mango tree derives no apparent benefit.\n" +
        "- **Barnacles growing on the back of a whale** benefit; the whale derives no apparent benefit.\n" +
        "- The **cattle egret and grazing cattle** are a classic example. The egrets forage close to the grazing cattle because the moving cattle **stir up and flush out insects** from the vegetation that the egrets would otherwise find hard to catch.\n" +
        "- The **clown fish** lives among the **stinging tentacles of the sea anemone** and gets **protection from predators**, which stay away from the tentacles. The anemone does not appear to benefit.",
      table: {
        columns: ["Pair", "Who benefits"],
        rows: [
          {
            cells: ["Orchid on a mango branch", "The orchid; the mango tree is unaffected"],
          },
          {
            cells: ["Cattle egret and grazing cattle", "The egret, which catches the insects the cattle stir up"],
          },
          {
            cells: ["Clown fish and sea anemone", "The clown fish, protected by the stinging tentacles"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "A fern grows on the trunk of a tall tree, taking nothing from it. Name the interaction and give the sign for each species.",
        steps: [
          "The fern gains a place to grow; the tree is neither harmed nor helped.",
          "One benefits and the other is unaffected: commensalism, (+, 0).",
        ],
        answer: "Commensalism: + for the fern, 0 for the tree",
      },
      practiceSet: [
        { prompt: "What does the clown fish gain from the sea anemone?", answer: "Protection from predators" },
        { prompt: "Why do egrets forage close to grazing cattle?", answer: "The cattle stir up and flush out insects that egrets would otherwise find hard to catch" },
      ],
      pyqExampleId: "83130dc4-5ff8-4dfb-bd65-d6244d306ddd",
      traps: [
        {
          title: "Commensalism is (+, 0), not (0, 0)",
          body: "In commensalism one species does benefit; only the other is unaffected.",
        },
        {
          title: "An epiphyte is not a parasite",
          body: "The orchid on a mango tree only uses it for support. Cuscuta, which draws food from its host, is the parasite.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-mutualism",
      name: "Mutualism and co-evolution",
      intuition:
        "Each partner pays the other a fee, and their evolution becomes tied together.",
      definition:
        "- **Mutualism** confers benefits on **both** interacting species.\n" +
        "- **Lichens** are an intimate mutualism between a **fungus** and **photosynthesising algae or cyanobacteria**. **Mycorrhizae** are associations of **fungi and the roots of higher plants**: the fungi help absorb nutrients, the plant gives the fungi carbohydrates.\n" +
        "- The most spectacular examples are **plant-animal** relationships. Plants pay **fees**: pollen and nectar to pollinators, juicy fruits to seed dispersers. The system must be guarded against **cheaters** that steal nectar without pollinating, so plant-animal interactions often involve **co-evolution** of the mutualists.\n" +
        "- In many **fig** species there is a **tight one-to-one relationship** with a pollinator species of **wasp**: a fig can be pollinated only by its 'partner' wasp. The female wasp uses the fruit as an **oviposition site** and its developing seeds to **nourish its larvae**. The wasp **pollinates the fig inflorescence while searching for egg-laying sites**, and the fig repays it with some developing seeds.\n" +
        "- Many orchids have floral patterns that attract the right pollinator (bees and bumblebees). Not all offer rewards: the Mediterranean orchid **Ophrys** uses **'sexual deceit'**. One petal resembles the **female bee** in size, colour and markings; the male bee **'pseudocopulates'** with the flower, is dusted with pollen, and transfers it to the next flower.\n" +
        "- If the female bee's colour patterns change even slightly during evolution, pollination success falls unless the **orchid co-evolves** to keep the resemblance.",
      table: {
        columns: ["Mutualists", "What each gives"],
        rows: [
          { cells: ["Fungus and alga or cyanobacterium (lichen)", "An intimate partnership of the two"] },
          { cells: ["Fungi and roots of higher plants (mycorrhizae)", "Nutrient absorption for the plant; carbohydrates for the fungi"] },
          {
            cells: ["Ophrys orchid and a bee species", "Pollination for the orchid by pseudocopulation of the male bee"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Over many generations the female bee that Ophrys mimics changes its markings slightly. What must happen to the orchid, and what is this process called?",
        steps: [
          "Male bees are drawn to the petal only while it resembles the female bee.",
          "Unless the petal changes to keep the resemblance, pollination success falls: the flower must co-evolve with its pollinator.",
        ],
        answer: "The orchid's petal must evolve to keep resembling the female bee: co-evolution",
      },
      practiceSet: [
        { prompt: "What do the fungi and the plant each gain in mycorrhizae?", answer: "The plant gets help absorbing nutrients; the fungi get energy-yielding carbohydrates" },
        { prompt: "What 'fees' do plants pay their animal partners?", answer: "Pollen and nectar for pollinators, juicy and nutritious fruits for seed dispersers" },
      ],
      pyqExampleId: "f868e286-06e9-4167-8728-e77a5d4fe0e0",
      traps: [
        {
          title: "Ophrys offers no reward",
          body: "Ophrys gets pollinated by sexual deceit; the male bee gets no nectar, only a petal that looks like a female bee.",
        },
        {
          title: "The fig pays in seeds",
          body: "The fig's fee to its wasp is some of its developing seeds, which feed the wasp larvae.",
        },
      ],
    },
  ],
};

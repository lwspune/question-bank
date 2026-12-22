import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions",
  oneLineDefinition:
    "When two species meet, each can gain, lose or stay unaffected: mutualism, competition, predation, parasitism, commensalism and amensalism are the six outcomes.",
  whyItMatters:
    "9 questions, the most in this chapter, from every paper of 2024 to 2026. Four were short answers: parasitic adaptations (2024), camouflage and commensalism with two examples (2025), and three advantages of predation (2026). The MCQs asked about Calotropis, the five warblers, the lichen, the moth that saved Australia's rangeland from cactus, and the pollinator of Ophrys.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbop-predation",
      name: "Predation and how prey defend themselves",
      intuition:
        "A predator moves food energy up the chain and stops any one prey from taking over. The prey, in turn, hide, taste bad or carry poison so they are eaten less.",
      definition:
        "- No habitat has only one species. Give each species + for gain, minus for loss and 0 for no effect: **mutualism** (+, +), **competition** (minus, minus), **predation** and **parasitism** (+, minus), **commensalism** (+, 0), **amensalism** (minus, 0). In predation, parasitism and commensalism the two species **live closely together**.\n" +
        "- **Predation** is nature's way of passing the energy fixed by plants to **higher trophic levels**. A sparrow eating seeds is as much a predator as a tiger eating a deer.\n" +
        "- Predators **keep prey numbers in check**. An exotic species with no natural predator turns invasive: the **prickly pear cactus** brought to Australia in the early 1920s covered millions of hectares of rangeland until a **cactus-feeding moth** from its home was brought in. **Biological control** of crop pests rests on the same idea.\n" +
        "- Predators **keep species diversity** by easing competition among prey. When the starfish **Pisaster** was removed from an enclosed rocky shore on the American Pacific coast, more than 10 invertebrate species died out within a year.\n" +
        "- A predator that eats too well would wipe out its prey and then starve, so predators in nature are **'prudent'**.\n" +
        "- **Prey defences:** some insects and frogs are **cryptically coloured (camouflaged)** so predators miss them. Some are **poisonous**: the **Monarch butterfly** tastes bad to birds because of a chemical it takes in as a caterpillar from a poisonous weed.\n" +
        "- **Plant defences:** about 25 per cent of insects are **phytophagous** (they feed on plant sap and parts), and plants cannot run away. **Thorns** (Acacia, cactus) are the commonest physical defence. **Calotropis** makes highly poisonous **cardiac glycosides**, so cattle and goats never browse it. Nicotine, caffeine, quinine, strychnine and opium are also plant defences against grazers.",
      table: {
        columns: ["Point", "Example from the book"],
        rows: [
          { cells: ["Passes energy up the food chain", "A sparrow eating seeds, a tiger eating a deer"] },
          {
            cells: ["Keeps an invader in check", "Prickly pear cactus in Australia, controlled by a cactus-feeding moth"],
            pyqExampleId: "b0035baf-7a23-4f1a-81fd-72f4de1686a0",
            noteAmber: "Board 2026 asked what was used to control the cactus.",
          },
          { cells: ["Keeps species diversity", "Removing the starfish Pisaster wiped out more than 10 invertebrate species"] },
          {
            cells: ["Camouflage", "Cryptically coloured insects and frogs, the stick insect"],
            pyqExampleId: "71b76263-3f30-4de6-8145-999f31a602f2",
            noteAmber: "Board 2025 asked what camouflage means.",
          },
          { cells: ["Distasteful prey", "Monarch butterfly"] },
          {
            cells: ["Poison in a plant", "Calotropis, which makes cardiac glycosides"],
            pyqExampleId: "b5b93bb1-ad9e-4297-9461-fa6809123839",
            noteAmber: "Board 2024 asked which plant makes cardiac glycosides.",
          },
          { cells: ["Thorns", "Acacia, cactus"] },
        ],
      },
      selfCheckExample: {
        prompt: "A farmer lets frogs and spiders live in his paddy field instead of spraying a pesticide, and the insect pests stay few. Which role of predators is he using, and what is the method called?",
        steps: [
          "Frogs and spiders eat the insects, so they keep the pest population down.",
          "Using a predator's power to regulate its prey in farming is biological control.",
        ],
        answer: "Predators keeping prey numbers in check; biological control",
      },
      practiceSet: [
        { prompt: "How does the Monarch butterfly become distasteful to birds?", answer: "As a caterpillar it feeds on a poisonous weed and keeps a special chemical from it in its body" },
        { prompt: "Why are predators in nature called 'prudent'?", answer: "A predator that overeats its prey would drive it extinct and then die out itself for lack of food" },
        { prompt: "Name three chemicals that plants make as defences and that we extract commercially.", answer: "Any three: nicotine, caffeine, quinine, strychnine, opium" },
      ],
      pyqExampleId: "bc3ab2f0-c665-4828-b3ca-4661c17c7cfd",
      traps: [
        {
          title: "Herbivores count as predators",
          body: "For plants, the animals that eat them are the predators. A seed-eating bird is a predator in the broad ecological sense.",
        },
        {
          title: "The book names a moth",
          body: "The Australian cactus was controlled by a cactus-feeding moth from the cactus's home. 'Phytophagous insects' is the vague option; write 'a moth'.",
        },
        {
          title: "Camouflage needs an example",
          body: "A 2-mark answer on camouflage gives the meaning (blending with the surroundings to avoid being seen) and one named example, such as cryptically coloured frogs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-competition",
      name: "Competition and resource partitioning",
      intuition:
        "Two species compete when one does worse just because the other is around. They can also learn to share, each taking a different slice of the same resource.",
      definition:
        "- Darwin saw **interspecific competition** as a strong force in evolution.\n" +
        "- Competitors need not be related: in some shallow South American lakes, visiting **flamingoes** and resident **fishes** compete for **zooplankton**.\n" +
        "- Resources need not be short: in **interference competition** one species feeds less well because the other gets in its way, even when food and space are plenty.\n" +
        "- So competition is a process in which the **fitness of one species** (its r) is **clearly lower when another species is present**.\n" +
        "- The **Abingdon tortoise** of the Galapagos Islands died out within ten years of **goats** being brought there, apparently because the goats browsed better.\n" +
        "- **Competitive release:** a species held to a small area by a stronger rival spreads widely when the rival is removed. Connell showed that on the rocky coasts of Scotland the larger barnacle **Balanus** keeps the smaller **Chthamalus** (spelt Chathamalus in NCERT) out of the intertidal zone.\n" +
        "- **Gause's Competitive Exclusion Principle:** two closely related species competing for the same resources cannot live together for ever; the weaker one is finally removed. This may hold when resources are limiting, not otherwise.\n" +
        "- **Resource partitioning:** competitors can co-exist by feeding at different times or in different ways. **MacArthur** found **five closely related warbler species** on one tree living together because they foraged differently.\n" +
        "- Herbivores and plants seem to suffer more from competition than carnivores do.",
      table: {
        columns: ["Case", "What it shows"],
        rows: [
          { cells: ["Flamingoes and fishes in South American lakes", "Unrelated species can compete for one food"] },
          { cells: ["Abingdon tortoise and goats, Galapagos", "A stronger competitor can drive another extinct"] },
          { cells: ["Balanus and Chthamalus, Scotland", "Competitive release when the stronger barnacle is removed (Connell)"] },
          { cells: ["Five warbler species on one tree", "Resource partitioning lets rivals co-exist (MacArthur)"] },
        ],
      },
      selfCheckExample: {
        prompt: "On a rocky shore a small barnacle lives only on the high rocks, while a larger barnacle covers the rocks below. When the larger one is scraped away, the small one spreads down the rocks. What is this called?",
        steps: [
          "The small species was held back by a stronger competitor.",
          "Spreading out once the rival is removed is competitive release.",
        ],
        answer: "Competitive release",
      },
      practiceSet: [
        { prompt: "State Gause's Competitive Exclusion Principle.", answer: "Two closely related species competing for the same resources cannot co-exist indefinitely; the competitively weaker one is eliminated in the end" },
        { prompt: "Why did the Abingdon tortoise of the Galapagos die out?", answer: "Goats brought to the island browsed more efficiently and outcompeted it, within about a decade" },
      ],
      pyqExampleId: "debfe029-f00c-4299-9c2f-0094b94af4d9",
      traps: [
        {
          title: "Co-existence is not exclusion",
          body: "Species that share a tree and all survive are partitioning resources. Competitive exclusion is the opposite outcome, where one is removed.",
        },
        {
          title: "Scarcity is not always needed",
          body: "In interference competition, food and space can be plentiful and one species still loses out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-parasitism",
      name: "Parasitism",
      intuition:
        "A parasite gets a home and its meals from the host for nothing, so its body drops what it no longer needs and puts its effort into holding on and breeding.",
      definition:
        "- Free lodging and free food explain why parasitism has evolved in so many groups, from plants to higher vertebrates.\n" +
        "- Many parasites are **host-specific**, and host and parasite **co-evolve**: when the host evolves a defence, the parasite must evolve a way round it.\n" +
        "- **Adaptations:** loss of unneeded **sense organs**; **adhesive organs or suckers** to cling to the host; loss of the **digestive system**; a **high reproductive capacity**.\n" +
        "- Life cycles are often complex. The **human liver fluke** (a trematode) needs two intermediate hosts, a **snail and a fish**. The **malarial parasite** needs a **vector**, the mosquito.\n" +
        "- Most parasites **harm the host**: they cut its survival, growth and reproduction, lower its population density, and may weaken it so predators catch it more easily.\n" +
        "- **Ectoparasites** feed on the outside of the host: lice on humans, ticks on dogs, copepods on many marine fish. **Cuscuta**, which grows on hedge plants, has lost its chlorophyll and leaves and takes its food from the host.\n" +
        "- **Endoparasites** live inside the host (liver, kidney, lungs, red blood cells). Their bodies are greatly simplified, with the stress on reproduction.\n" +
        "- **Brood parasitism:** the cuckoo (koel) lays its eggs in a crow's nest and the crow hatches them. The parasite's eggs look like the host's in size and colour, so they are not thrown out.",
      table: {
        columns: ["Kind", "Examples"],
        rows: [
          { cells: ["Ectoparasite", "Lice on humans, ticks on dogs, copepods on marine fish"] },
          { cells: ["Parasitic plant", "Cuscuta on hedge plants"] },
          { cells: ["Endoparasite with intermediate hosts", "Human liver fluke: a snail and a fish"] },
          { cells: ["Parasite with a vector", "Malarial parasite, spread by the mosquito"] },
          { cells: ["Brood parasite", "Koel laying eggs in a crow's nest"] },
        ],
      },
      selfCheckExample: {
        prompt: "A female mosquito bites a person, takes blood and flies away. Why is she not called a parasite of humans?",
        steps: [
          "A parasite lives on or in its host and depends on it over a long time.",
          "The mosquito only visits for a short blood meal, needed for her eggs, and then leaves.",
        ],
        answer: "She does not live on or in the host; she only takes a brief blood meal for reproduction",
      },
      practiceSet: [
        { prompt: "Give one example each of an ectoparasite and an endoparasite.", answer: "Ectoparasite: lice on humans (or ticks on dogs); endoparasite: the human liver fluke (or the malarial parasite)" },
        { prompt: "Why do the eggs of the koel look like a crow's eggs?", answer: "So that the crow does not spot the foreign eggs and throw them out of the nest" },
      ],
      pyqExampleId: "58af5e32-f3f4-4213-a34f-de9aa6eda63d",
      traps: [
        {
          title: "Losses are adaptations too",
          body: "Losing sense organs and the gut is an adaptation for a parasite, not a defect. List them alongside suckers and high reproduction.",
        },
        {
          title: "Cuscuta is a parasite, an orchid is not",
          body: "Cuscuta draws food from its host plant. An orchid on a mango branch only sits there, which is commensalism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbop-mutualism",
      name: "Commensalism and mutualism",
      intuition:
        "In commensalism one partner gets a free ride and the other does not notice. In mutualism both partners pay and both are paid.",
      definition:
        "- **Commensalism (+, 0):** one species gains and the other is **neither harmed nor helped**. An **orchid** growing as an epiphyte on a **mango branch**, and **barnacles** on a **whale's back**, gain while the mango tree and the whale gain nothing.\n" +
        "- The **cattle egret** feeds close to **grazing cattle** because the moving cattle flush insects out of the grass. The **clown fish** lives among the stinging tentacles of a **sea anemone** and is safe from predators; the anemone gains nothing.\n" +
        "- **Mutualism (+, +):** both species gain. A **lichen** is a close partnership of a **fungus** with **photosynthesising algae or cyanobacteria**. In **mycorrhizae**, fungi help plant roots absorb nutrients and the plant gives the fungi carbohydrates.\n" +
        "- Plants pay animals **fees**: pollen and nectar to pollinators, juicy fruits to seed dispersers. Cheaters steal nectar without pollinating, so flower and pollinator often **co-evolve**.\n" +
        "- Many **fig** species have a one-to-one tie with one **wasp** species. The female wasp lays eggs in the fruit and its larvae feed on some developing seeds; while looking for a place to lay, the wasp **pollinates** the fig.\n" +
        "- The Mediterranean orchid **Ophrys** uses **sexual deceit**: one petal looks like the **female of a bee species** in size, colour and markings. The male bee **pseudocopulates** with it, is dusted with pollen and carries it to the next flower. If the female bee's markings change, the orchid must co-evolve to keep up.",
      table: {
        columns: ["Pair", "Interaction and who gains"],
        rows: [
          {
            cells: ["Orchid on a mango branch; barnacles on a whale", "Commensalism: the orchid and barnacles gain, the host is unaffected"],
            pyqExampleId: "cf67a88c-5461-4516-8902-2404a38fcacb",
            noteAmber: "Board 2025 asked to define commensalism with two examples.",
          },
          { cells: ["Cattle egret and grazing cattle", "Commensalism: the egret catches the insects the cattle stir up"] },
          {
            cells: ["Fungus and alga or cyanobacterium (lichen)", "Mutualism: both partners gain"],
            pyqExampleId: "3d34fd7d-2578-4b69-9a6d-b14e69812c32",
            noteAmber: "Board 2026 asked what a lichen is an example of.",
          },
          { cells: ["Fig and its wasp", "Mutualism: pollination for the fig, seeds for the wasp larvae"] },
          { cells: ["Ophrys and a bee species", "Pollination by sexual deceit; the bee gets no reward"] },
        ],
      },
      selfCheckExample: {
        prompt: "What does a fig wasp do for its fig tree, and what does the fig give the wasp in return?",
        steps: [
          "While searching for a place to lay eggs inside the fruit, the female wasp pollinates the fig inflorescence.",
          "The fig lets the wasp use the fruit to lay eggs and gives some developing seeds as food for the larvae.",
        ],
        answer: "The wasp pollinates the fig; the fig gives an egg-laying site and some seeds to feed the larvae",
      },
      practiceSet: [
        { prompt: "In mycorrhizae, what does each partner give the other?", answer: "The fungi help the plant absorb nutrients from the soil; the plant gives the fungi carbohydrates" },
        { prompt: "Why does the clown fish live among the tentacles of a sea anemone?", answer: "The stinging tentacles keep its predators away, so it is protected" },
      ],
      pyqExampleId: "d43d4186-07bd-4c35-9230-015dec396ce9",
      traps: [
        {
          title: "A bee, not a wasp",
          body: "Ophrys is pollinated by a species of bee. The wasp belongs with the fig, and a hurried student swaps them.",
        },
        {
          title: "Commensalism is (+, 0)",
          body: "One partner does gain in commensalism. If both gain it is mutualism; if one is harmed and the other unaffected it is amensalism (minus, 0).",
        },
        {
          title: "Two examples means two pairs",
          body: "When a question asks for two examples, name both species of each pair, such as 'orchid on a mango branch'. 'Orchid' alone loses the mark.",
        },
      ],
    },
  ],
};

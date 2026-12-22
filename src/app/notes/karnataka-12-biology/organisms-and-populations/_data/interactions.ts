import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_OP_INTERACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Population Interactions",
  title: "Population Interactions",
  oneLineDefinition:
    "Two species living together can help, harm or leave each other unaffected, which gives six interactions: mutualism, competition, predation, parasitism, commensalism and amensalism.",
  whyItMatters:
    "5 questions here, the most of any page in this chapter. Part A asked ectoparasites (fill in the blank, 2024), herbivores as predators (MCQ, 2026) and mycorrhiza (fill in the blank, 2026 Exam 2). The 5-mark answers asked mutualism with four examples (2024) and a term for each of five interaction examples (2025); commensalism against amensalism came inside a 2026 long answer on growth.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabop-signtable",
      name: "Six interactions by sign, and competition",
      intuition:
        "Give each partner a + if it gains, a − if it loses and a 0 if nothing changes. The pair of signs names the interaction.",
      definition:
        "- **Interspecific interactions** arise between populations of two different species. No habitat holds just one species: even a plant needs soil microbes to return nutrients and an animal to pollinate it.\n" +
        "- Both gain in **mutualism**; both lose in **competition**. In **predation** and **parasitism** only one gains (predator, parasite) and the other is harmed (prey, host).\n" +
        "- **Commensalism**: one gains, the other is neither benefited nor harmed. **Amensalism**: one is harmed, the other is unaffected.\n" +
        "- Predation, parasitism and commensalism share one feature: the two species **live closely together**.\n" +
        "- **Competition** is best defined as a process in which the fitness of one species (its r) is significantly lower in the presence of another. Unrelated species can compete too: flamingoes and resident fishes compete for zooplankton in some shallow South American lakes. In **interference competition** one species lowers the other's feeding efficiency even when food is plentiful.\n" +
        "- **Gause's competitive exclusion principle**: two closely related species competing for the same resources cannot co-exist indefinitely, and the inferior one is eliminated. This may hold when resources are limiting.\n" +
        "- Evidence from nature: the **Abingdon tortoise** of the Galapagos died out within a decade of goats being brought to the island; **competitive release**, as when the smaller barnacle Chthamalus spreads once the superior Balanus is removed (Connell, Scotland).\n" +
        "- **Resource partitioning**: species facing competition may evolve ways to co-exist, such as feeding at different times or foraging differently. MacArthur's five closely related warblers lived on the same tree this way.",
      table: {
        columns: ["Interaction", "Signs (A, B)", "Book example"],
        rows: [
          { cells: ["Mutualism", "+, +", "Lichen: a fungus with an alga or cyanobacterium"] },
          { cells: ["Competition", "−, −", "Flamingoes and fishes sharing zooplankton"] },
          { cells: ["Predation", "+, −", "A sparrow eating a seed"] },
          { cells: ["Parasitism", "+, −", "Cuscuta on hedge plants"] },
          {
            cells: ["Commensalism", "+, 0", "Barnacles on a whale; clown fish among a sea anemone's tentacles"],
            noteAmber: "Board 2025 asked the term for the cattle egret and grazing cattle: commensalism. The egret catches the insects the cattle stir up.",
            pyqExampleId: "5ce2f916-c2c8-45a1-94c4-ef2654e4bd5b",
          },
          { cells: ["Amensalism", "−, 0", "The mould Penicillium, whose penicillin kills nearby bacteria"] },
        ],
      },
      selfCheckExample: {
        prompt: "Goats are brought to an island where a native tortoise eats the same plants. Within ten years the tortoise is extinct. Name the interaction and the principle this case supports.",
        steps: [
          "Both species use the same food; the goats browse more efficiently.",
          "The weaker competitor is eliminated, so the interaction is competition.",
          "Elimination of the inferior competitor is what Gause's principle predicts.",
        ],
        answer: "Interspecific competition, supporting Gause's competitive exclusion principle",
      },
      practiceSet: [
        { prompt: "When the barnacle Balanus is removed from a rocky shore, Chthamalus spreads into its zone. What is this called?", answer: "Competitive release" },
        { prompt: "Write the sign pair for amensalism.", answer: "−, 0: one species harmed, the other unaffected" },
        { prompt: "Which three interactions share the feature that the two species live closely together?", answer: "Predation, parasitism and commensalism" },
      ],
      pyqExampleId: "5ce2f916-c2c8-45a1-94c4-ef2654e4bd5b",
      traps: [
        {
          title: "Commensalism and amensalism are mirror images",
          body: "Both have one species at 0. In commensalism the other gains (+, 0); in amensalism the other is harmed (−, 0). A differentiate answer must give both sides and an example of each.",
        },
        {
          title: "Competition does not need related species",
          body: "Totally unrelated species, such as flamingoes and fishes, can compete for the same food. Resources need not even be limiting in interference competition.",
        },
        {
          title: "Co-existence is not a failure of Gause's principle",
          body: "Gause's principle holds when resources are limiting. Species that partition resources, by time or way of feeding, avoid competition and live together.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabop-predators",
      name: "Predation and the defences of prey and plants",
      intuition:
        "A predator is any organism that eats another to pass energy up the food chain. A goat chewing a leaf is doing the same job as a tiger catching a deer.",
      definition:
        "- **Predation** is nature's way of transferring the energy fixed by plants to higher trophic levels. A sparrow eating a seed is as much a predator as a tiger eating a deer.\n" +
        "- Animals eating plants are called **herbivores**, but in a broad ecological context they are **not very different from predators**. For plants, herbivores are the predators.\n" +
        "- Predators **keep prey populations under control**. The prickly pear cactus, brought into Australia in the early 1920s, spread over millions of hectares until a cactus-feeding moth from its home range was introduced. **Biological control** of pests rests on this.\n" +
        "- Predators **maintain species diversity** by reducing competition among prey. When the starfish **Pisaster** was removed from an enclosed intertidal area of the American Pacific coast, more than 10 invertebrate species became extinct within a year.\n" +
        "- Predators are **prudent**: one that overexploits its prey drives the prey, and then itself, to extinction.\n" +
        "- **Prey defences**: camouflage (some insects and frogs), being poisonous. The **Monarch butterfly** is distasteful to birds because of a chemical it takes in as a caterpillar by feeding on a poisonous weed.\n" +
        "- **Plant defences**: nearly 25 per cent of insects are phytophagous, and plants cannot run away. Morphological: **thorns** (Acacia, cactus). Chemical: **Calotropis** makes highly poisonous **cardiac glycosides**, so cattle and goats do not browse it; nicotine, caffeine, quinine, strychnine and opium are also defences against grazers.",
      table: {
        columns: ["Role or defence", "Book example"],
        rows: [
          {
            cells: ["Herbivore as a predator of plants", "Any animal eating plants, a sparrow eating a seed"],
            noteAmber: "Board 2026 asked what herbivores are not very different from: predators, not parasites or commensals.",
            pyqExampleId: "50132731-6399-44db-9dc7-49ccbf4762c9",
          },
          { cells: ["Controlling an invasive species", "Prickly pear cactus in Australia, controlled by a moth"] },
          { cells: ["Keeping species diversity", "Starfish Pisaster on the American Pacific coast"] },
          { cells: ["Distasteful prey", "Monarch butterfly, chemical taken in as a caterpillar"] },
          { cells: ["Morphological plant defence", "Thorns of Acacia and cactus"] },
          { cells: ["Chemical plant defence", "Cardiac glycosides of Calotropis"] },
        ],
      },
      selfCheckExample: {
        prompt: "A weed grows freely in an abandoned field, yet cattle and goats grazing there never eat it. The weed is Calotropis. Explain why it is left alone.",
        steps: [
          "Plants cannot run from herbivores, so many defend themselves with chemicals.",
          "Calotropis produces highly poisonous cardiac glycosides.",
          "Grazers avoid it, so it is a chemical defence against herbivory.",
        ],
        answer: "It makes poisonous cardiac glycosides, a chemical defence that keeps grazers away",
      },
      practiceSet: [
        { prompt: "How was the prickly pear cactus finally brought under control in Australia?", answer: "By introducing a cactus-feeding moth from the cactus's natural habitat" },
        { prompt: "Why is the Monarch butterfly avoided by birds?", answer: "It is distasteful because of a chemical it takes in as a caterpillar by feeding on a poisonous weed" },
        { prompt: "Name the most common morphological defence of plants against herbivores, with an example.", answer: "Thorns, as in Acacia and cactus" },
      ],
      pyqExampleId: "50132731-6399-44db-9dc7-49ccbf4762c9",
      traps: [
        {
          title: "Herbivores do not live on their food",
          body: "A hurried student picks parasites because a grazer harms a plant. A parasite lives on or in its host; a herbivore eats plants and moves on, the way a predator eats prey.",
        },
        {
          title: "A good predator is prudent",
          body: "A predator that overexploits its prey makes the prey extinct and then starves. Predators in nature do not wipe out their prey.",
        },
        {
          title: "Removing a predator can lower diversity",
          body: "Without Pisaster, prey species competed and more than 10 of them went extinct. Predators reduce competition among prey.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabop-hostparasite",
      name: "Parasitism: ectoparasites, endoparasites and brood parasites",
      intuition:
        "A parasite gets free lodging and meals from a host and usually weakens it, but must not lose its host, so the two keep evolving against each other.",
      definition:
        "- Parasitism has evolved in many groups, from plants to higher vertebrates, because it gives free lodging and meals.\n" +
        "- Many parasites are **host-specific**, so host and parasite **co-evolve**: when the host evolves a way to resist, the parasite evolves a way to counter it.\n" +
        "- **Adaptations**: loss of unnecessary sense organs, adhesive organs or suckers to cling on, loss of the digestive system, and high reproductive capacity.\n" +
        "- Life cycles are often complex. The **human liver fluke** (a trematode) needs two intermediate hosts, a **snail and a fish**; the **malarial parasite** needs a vector, the **mosquito**.\n" +
        "- Most parasites harm the host: they may reduce its survival, growth and reproduction, lower its population density, and make it easier prey.\n" +
        "- **Ectoparasites** feed on the external surface of the host: lice on humans, ticks on dogs, copepods on many marine fish. **Cuscuta** has lost its chlorophyll and leaves and draws food from the hedge plants it grows on. The female mosquito is not considered a parasite, though it needs our blood for reproduction.\n" +
        "- **Endoparasites** live inside the host (liver, kidney, lungs, red blood cells). Their structure is greatly simplified while their reproductive potential is emphasised.\n" +
        "- **Brood parasitism** in birds: the parasitic bird lays its eggs in the host's nest and lets the host incubate them. Its eggs have evolved to resemble the host's in size and colour, so the host does not eject them. Example: the cuckoo (koel) and the crow.",
      table: {
        columns: ["Type", "Where it lives or feeds", "Book example"],
        rows: [
          {
            cells: ["Ectoparasite", "On the external surface of the host", "Lice on humans, ticks on dogs"],
            noteAmber: "Board 2024 asked this as a fill in the blank. Endoparasite was also in the word list: ecto means outside.",
            pyqExampleId: "6ec0c4fc-0cc2-451a-824e-cfa37029a70d",
          },
          { cells: ["Parasitic plant", "On the stem of a host plant, without chlorophyll", "Cuscuta on hedge plants"] },
          { cells: ["Endoparasite", "Inside the host: liver, kidney, lungs, red blood cells", "Human liver fluke, malarial parasite"] },
          { cells: ["Brood parasite", "Its eggs in the host's nest", "Cuckoo (koel) laying in the crow's nest"] },
        ],
      },
      selfCheckExample: {
        prompt: "A yellow, leafless plant twines round a hedge and has no chlorophyll. It draws its food from the hedge. Name the plant and the interaction, and say whether the hedge gains, loses or is unaffected.",
        steps: [
          "A plant without chlorophyll cannot make its own food, so it takes it from the host.",
          "The book's example of such a parasitic plant is Cuscuta.",
          "The parasite gains and the host loses: parasitism, signs +, −.",
        ],
        answer: "Cuscuta; parasitism; the hedge loses",
      },
      practiceSet: [
        { prompt: "Name the two intermediate hosts of the human liver fluke.", answer: "A snail and a fish" },
        { prompt: "Why do the eggs of a brood parasite look like the host bird's eggs?", answer: "So the host does not detect the foreign eggs and eject them from the nest" },
        { prompt: "Give two adaptations of parasites to their way of life.", answer: "Any two: loss of unnecessary sense organs, suckers or adhesive organs, loss of the digestive system, high reproductive capacity" },
      ],
      pyqExampleId: "6ec0c4fc-0cc2-451a-824e-cfa37029a70d",
      traps: [
        {
          title: "Ecto outside, endo inside",
          body: "A parasite feeding on the external surface is an ectoparasite; one living in the liver, lungs or blood is an endoparasite. Read the word list carefully before writing.",
        },
        {
          title: "The female mosquito is not a parasite",
          body: "It takes blood for reproduction but does not live on the host. The mosquito is the vector of the malarial parasite.",
        },
        {
          title: "Brood parasitism is still parasitism",
          body: "The cuckoo does not feed on the crow, but it uses the crow's care to raise its young at the crow's cost, so it is a form of parasitism.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabop-bothgain",
      name: "Mutualism: lichens, mycorrhizae, fig and wasp, orchids",
      intuition:
        "Mutualism is a fair trade: each partner pays the other with something it needs, food for pollination, carbohydrates for minerals.",
      definition:
        "- **Mutualism** confers benefits on **both** interacting species.\n" +
        "- **Lichens**: an intimate association between a **fungus** and photosynthesising **algae or cyanobacteria**.\n" +
        "- **Mycorrhizae**: associations between **fungi and the roots of higher plants**. The fungi help the plant absorb essential nutrients from the soil; the plant gives the fungi energy-yielding carbohydrates.\n" +
        "- **Plant and animal**: plants pay pollinators with pollen and nectar and seed dispersers with juicy, nutritious fruits. The system must be guarded against **cheaters**, such as animals that steal nectar without pollinating, so the flower and its pollinator **co-evolve**.\n" +
        "- **Fig and wasp**: many fig species have a one-to-one relationship with one wasp species. The female wasp pollinates the fig inflorescence while searching for egg-laying sites, and the fig gives some developing seeds as food for the wasp larvae.\n" +
        "- **Orchids**: many floral patterns evolved to attract the right pollinator insect (bees and bumblebees). Not all orchids offer rewards: the Mediterranean orchid **Ophrys** uses **sexual deceit**. One petal resembles the female bee, the male bee pseudocopulates with it and carries pollen to the next flower. If the female bee's colour pattern changes, the orchid must co-evolve to keep the resemblance.",
      table: {
        columns: ["Mutualism", "Partners", "What each gains"],
        rows: [
          { cells: ["Lichen", "Fungus and alga or cyanobacterium", "The alga makes food by photosynthesis; the fungus shelters it"] },
          {
            cells: ["Mycorrhiza", "Fungus and roots of a higher plant", "Plant gets nutrients from the soil; fungus gets carbohydrates"],
            noteAmber: "Board 2026 (Exam 2) asked the name of this association as a fill in the blank.",
            pyqExampleId: "f83ca078-35c5-4506-84aa-865e1cbb9f28",
          },
          { cells: ["Fig and wasp", "A fig species and its partner wasp", "Fig is pollinated; wasp gets an egg-laying site and seeds for its larvae"] },
          { cells: ["Flower and pollinator", "A plant and an insect, bird or bat", "Plant is pollinated; animal gets pollen or nectar"] },
          { cells: ["Fruit and disperser", "A plant and a fruit-eating animal", "Seeds are dispersed; animal gets the fruit"] },
        ],
      },
      selfCheckExample: {
        prompt: "An insect bites a hole at the base of a flower and drinks the nectar without touching the anthers. Why is it called a cheater, and how does such cheating shape the flower over time?",
        steps: [
          "In pollination mutualism the nectar is the fee for carrying pollen.",
          "This insect takes the fee but gives no pollination, so it cheats the plant.",
          "Plants guard against cheaters, so flower and pollinator evolve in step: co-evolution.",
        ],
        answer: "It takes the reward without pollinating; guarding against cheaters drives co-evolution of flower and pollinator",
      },
      practiceSet: [
        { prompt: "Which two partners make up a lichen?", answer: "A fungus and a photosynthesising alga or cyanobacterium" },
        { prompt: "How does the orchid Ophrys get pollinated without offering a reward?", answer: "By sexual deceit: a petal looks like a female bee, and the male bee carries pollen while pseudocopulating" },
        { prompt: "What does the fig give its partner wasp in return for pollination?", answer: "Some of its developing seeds, as food for the wasp larvae, and a site to lay eggs" },
      ],
      pyqExampleId: "b8e4ade9-c257-4d4a-8d2d-942dee0d450e",
      traps: [
        {
          title: "Say what each partner gains",
          body: "A 5-mark mutualism answer needs the definition and four examples, each with the benefit to both sides. A name alone, such as lichen, earns less.",
        },
        {
          title: "Lichen and mycorrhiza are different pairs",
          body: "A lichen is a fungus with an alga or cyanobacterium; a mycorrhiza is a fungus with the roots of a higher plant. Do not swap them in a blank.",
        },
        {
          title: "Ophrys offers no reward",
          body: "The book shows Ophrys as co-evolution by sexual deceit, not as a fair trade. For a list of mutualisms, give lichens, mycorrhizae, fig and wasp, and pollinators that get nectar first.",
        },
      ],
    },
  ],
};

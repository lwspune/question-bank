import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SR_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds, Agents and Artificial Hybridisation",
  oneLineDefinition:
    "Autogamy, geitonogamy and xenogamy, chasmogamous and cleistogamous flowers, wind, water and animals as agents, pollen-pistil interaction, and emasculation and bagging in artificial hybridisation.",
  whyItMatters:
    "4 questions, three of them 2-mark short answers, the most written work on any page here. In 2025 the board asked two benefits of self-pollination and an MCQ on what pollinates water hyacinth; in 2026 it asked what emasculation is, and what autogamy is with the flower's adaptations for it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsr-selfpollen",
      name: "Autogamy, geitonogamy and xenogamy; cleistogamy",
      intuition:
        "Ask one question: where did the pollen come from? From the same flower, it is autogamy. From another flower of the same plant, it is geitonogamy, which needs an agent like cross-pollination but brings no new genes. From a different plant, it is xenogamy, the only kind that brings genetically different pollen. Some plants make sure of autogamy by keeping a few flowers shut for life.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma of a pistil.\n" +
        "- **Autogamy**: pollen goes from the anther to the stigma of the **same flower**.\n" +
        "- In a flower that opens, complete autogamy is rare. It needs **synchrony** between pollen release and stigma receptivity, and the **anthers and stigma must lie close** to each other.\n" +
        "- *Viola* (common pansy), *Oxalis* and *Commelina* bear two kinds of flowers: **chasmogamous** flowers, which open and expose anthers and stigma, and **cleistogamous** flowers, which **never open**. In a cleistogamous flower the anthers dehisce inside the bud and pollen reaches the stigma, so it is always autogamous and gives **assured seed-set** even without pollinators.\n" +
        "- **Geitonogamy**: pollen goes to the stigma of **another flower of the same plant**. Functionally it is cross-pollination (an agent is needed), but **genetically** it is like autogamy.\n" +
        "- **Xenogamy**: pollen goes to the stigma of a **different plant**. It is the only kind that brings **genetically different pollen**.\n" +
        "- Two benefits of self-pollination worth writing: it keeps the parent's characters **pure** over generations, and it **does not depend on an outside agent**, so seed-set is more certain and less pollen is wasted.",
      table: {
        columns: ["Kind", "Pollen comes from", "Agent needed?", "Brings new genes?"],
        rows: [
          { cells: ["Autogamy", "The same flower", "No", "No"] },
          { cells: ["Geitonogamy", "Another flower on the same plant", "Yes", "No, genetically like autogamy"] },
          { cells: ["Xenogamy", "A flower on a different plant", "Yes", "Yes, the only kind that does"] },
          { cells: ["Cleistogamy (a case of autogamy)", "The same closed flower", "No", "No; seed-set is assured"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen from one flower of a pumpkin vine is carried by a bee to another flower on the same vine. Name the kind of pollination, and say whether the seeds will carry any new genes.",
        steps: [
          "The pollen came from another flower of the same plant, so the kind is geitonogamy.",
          "All the pollen comes from the same plant, so genetically it is like autogamy and brings no new genes.",
        ],
        answer: "Geitonogamy; it brings no new genes",
      },
      practiceSet: [
        { prompt: "Name three plants that bear both chasmogamous and cleistogamous flowers.", answer: "Viola (common pansy), Oxalis and Commelina" },
        { prompt: "Which is the only kind of pollination that brings genetically different pollen to the stigma?", answer: "Xenogamy" },
        { prompt: "Pollen from a flower of one mango tree reaches a flower of a different mango tree. Name the kind of pollination.", answer: "Xenogamy" },
      ],
      pyqExampleId: "a1eabc0e-2873-45d9-a100-534e18e8fbe5",
      traps: [
        {
          title: "\"Geitonogamy gives variation because it needs an agent\"",
          body: "Needing an agent makes geitonogamy look like cross-pollination, but the pollen is from the same plant, so it gives no new genes.",
        },
        {
          title: "Cleistogamous flowers \"open later\"",
          body: "Cleistogamous flowers do not open at all. The flowers of the same plant that do open are the chasmogamous ones.",
        },
        {
          title: "Two benefits that are really one",
          body: "For a 2-mark \"two benefits\" or \"adaptations\" answer, give two separate points. \"Pure line\" and \"keeps characters the same\" are one point said twice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-agents",
      name: "Agents of pollination: wind, water and animals",
      intuition:
        "Wind and water cannot aim. A plant that trusts them makes huge amounts of light pollen and spreads wide, sticky or feathery stigmas to catch whatever drifts past. Animals can be bribed, so animal-pollinated flowers advertise with colour, smell and nectar. Living in water does not decide the agent: most water plants hold their flowers above the surface and use insects or wind like land plants.",
      definition:
        "- Plants use two **abiotic** agents (wind, water) and one **biotic** agent (animals). Most plants use animals.\n" +
        "- **Wind** is the commoner abiotic agent. Wind flowers have **light, non-sticky pollen**, **well-exposed stamens**, **large, often feathery stigmas**, often a **single ovule** per ovary and many flowers packed in an inflorescence. Common in **grasses**; the silky threads of a corn cob are the stigmas and styles.\n" +
        "- **Water** pollination is **rare**, limited to about **30 genera**, mostly monocots: *Vallisneria* and *Hydrilla* (fresh water) and sea-grasses such as *Zostera*. In *Vallisneria* the female flower reaches the surface on a long stalk; in sea-grasses the female flowers stay **submerged** and the pollen is long and ribbon-like. A **mucilaginous covering** keeps such pollen from wetting.\n" +
        "- **Not all aquatic plants use water**: in **water hyacinth** and **water lily** the flowers rise above the water and are pollinated by **insects or wind**.\n" +
        "- Wind and water flowers are **not colourful and give no nectar**.\n" +
        "- **Animals**: bees (the dominant pollinators), butterflies, flies, beetles, wasps, ants, moths, birds (sunbirds, humming birds), bats, and even lemurs, tree rodents and lizards. Insect flowers are mostly **large, colourful, fragrant and rich in nectar**; fly and beetle flowers give **foul odours**. In *Yucca* a moth lays eggs in the ovary and pollinates the flower, and neither can complete its life cycle without the other.",
      table: {
        columns: ["Agent", "Flower and pollen features", "Examples from the book"],
        rows: [
          { cells: ["Wind", "Light, non-sticky pollen; exposed stamens; feathery stigma; no colour or nectar", "Grasses, maize (corn cob)"] },
          { cells: ["Water", "Pollen with a mucilage cover; ribbon-like in sea-grasses; no colour or nectar", "Vallisneria, Hydrilla, Zostera"] },
          { cells: ["Insects", "Large, colourful, fragrant flowers rich in nectar; sticky pollen", "Most flowering plants; bees dominate"] },
          { cells: ["Insects or wind, though aquatic", "Flowers held above the water surface", "Water hyacinth, water lily"] },
        ],
      },
      selfCheckExample: {
        prompt: "A flower is small and dull, has no nectar, and sheds a very large amount of light, dry pollen. Name its likely agent, and say why it makes so much pollen.",
        steps: [
          "Light, non-sticky pollen and a dull flower without nectar point to wind.",
          "Pollen reaching a stigma by wind is a matter of chance, so the plant makes far more pollen than it has ovules, to make up for the loss.",
        ],
        answer: "Wind; the huge amount of pollen makes up for the chance and loss of wind pollination",
      },
      practiceSet: [
        { prompt: "Name a marine sea-grass that is pollinated by water.", answer: "Zostera" },
        { prompt: "What protects the pollen of most water-pollinated plants from wetting?", answer: "A mucilaginous covering" },
        { prompt: "In which plant does a moth lay its eggs in the ovary while pollinating the flower?", answer: "Yucca" },
        { prompt: "Which insects are the dominant biotic pollinators?", answer: "Bees" },
      ],
      pyqExampleId: "4061a07c-be85-4bd6-88d4-6eccee3e26c8",
      traps: [
        {
          title: "\"It grows in water, so water pollinates it\"",
          body: "Most aquatic plants raise their flowers above the water and use insects or wind. Only about 30 genera, such as Vallisneria, Hydrilla and Zostera, use water.",
        },
        {
          title: "Vallisneria's female flower stays under water",
          body: "In Vallisneria the female flower comes up to the surface on a long stalk. It is the sea-grasses whose female flowers stay submerged.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsr-emasculate",
      name: "Pollen-pistil interaction, emasculation and bagging",
      intuition:
        "A stigma does not accept every grain that lands on it. It reads chemical signals from the pollen and lets only the right kind grow a tube. A plant breeder goes one step further and decides which pollen may land at all: she cuts out the anthers of the female parent before they open, covers the flower in a bag, and later dusts on only the pollen she chose.",
      definition:
        "- **Pollen-pistil interaction**: the pistil recognises whether pollen is **compatible** (right type) or **incompatible**. Right pollen is accepted and germinates; wrong pollen is rejected by stopping its **germination on the stigma** or its **tube growth in the style**. This is a chemical **dialogue** between pollen and pistil.\n" +
        "- **Artificial hybridisation** crosses chosen parents to combine good characters. Only the desired pollen must reach the stigma.\n" +
        "- **Emasculation**: if the female parent has **bisexual** flowers, its **anthers are removed from the flower bud before they dehisce**, using a pair of **forceps**.\n" +
        "- **Bagging**: the emasculated flower is covered with a bag, usually of **butter paper**, so no unwanted pollen reaches the stigma.\n" +
        "- When the stigma becomes receptive, pollen from the chosen male parent is dusted on it and the flower is **rebagged**; the fruit is then allowed to develop.\n" +
        "- If the female parent has **unisexual** flowers, **no emasculation** is needed; the female buds are simply bagged before they open.",
      table: {
        columns: ["Step", "Female parent with bisexual flowers", "Female parent with unisexual flowers"],
        rows: [
          { cells: ["Emasculation", "Needed: anthers removed from the bud before they dehisce", "Not needed: there are no anthers"] },
          { cells: ["Bagging", "The emasculated bud is bagged", "The female bud is bagged before it opens"] },
          { cells: ["Pollination", "Chosen pollen dusted on the receptive stigma", "Chosen pollen dusted on the receptive stigma"] },
          { cells: ["Rebagging", "Yes, then the fruit is allowed to develop", "Yes, then the fruit is allowed to develop"] },
        ],
      },
      selfCheckExample: {
        prompt: "A breeder crosses two maize varieties. Maize bears unisexual flowers. Which step can she skip, and which steps must she still carry out on the female flowers?",
        steps: [
          "A female maize flower has no anthers, so emasculation is not needed.",
          "She must still bag the female buds before they open, dust the chosen pollen when the stigma is receptive, and rebag.",
        ],
        answer: "She skips emasculation; she still bags, pollinates with the chosen pollen and rebags",
      },
      practiceSet: [
        { prompt: "What material is the bag in bagging usually made of?", answer: "Butter paper" },
        { prompt: "Why is a flower rebagged after the chosen pollen is dusted on it?", answer: "To keep any unwanted pollen off the stigma while the fruit develops" },
        { prompt: "Name two ways in which a pistil rejects incompatible pollen.", answer: "It stops the pollen germinating on the stigma, or stops the pollen tube growing in the style" },
      ],
      pyqExampleId: "0d4f2579-b758-4640-8acc-f2198fb49c34",
      traps: [
        {
          title: "Emasculating an open flower",
          body: "The anthers are removed from the bud before they dehisce. Once they have opened, the flower's own pollen may already be on the stigma.",
        },
        {
          title: "Stopping at emasculation",
          body: "A definition of emasculation earns its second mark when you add why it is done (to stop self-pollination in a bisexual flower) and that bagging follows.",
        },
        {
          title: "Emasculating unisexual flowers",
          body: "A female flower that is unisexual has no anthers to remove. Only bagging is needed.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds and Agents",
  oneLineDefinition:
    "Autogamy, geitonogamy and xenogamy, chasmogamous and cleistogamous flowers, and the adaptations of flowers pollinated by wind, water, insects, birds and bats.",
  whyItMatters:
    "3 questions. One was set in the board paper of March 2024: which kind of pollination needs a pollinator but is genetically like autogamy. The textbook adds the features of insect-pollinated flowers and the meaning of hydrophily, so learn each agent with its flower adaptations and examples.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-pollination-kinds",
      name: "Autogamy, geitonogamy and xenogamy",
      intuition:
        "Pollen and egg cannot move, so pollen has to be carried to the stigma. Ask two questions about any pollination: where did the pollen come from (same flower, same plant, another plant), and was an agent needed? The first decides the genetics, the second the mechanics, and geitonogamy is the case where the two answers disagree.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma. It is a **prerequisite for fertilization**, because both gametes are non-motile and are made at two different sites.\n" +
        "- **Self pollination** occurs within one flower or between two flowers of one plant; it leads to inbreeding. **Cross pollination** is between flowers of different plants of the same species.\n" +
        "- **Autogamy:** a bisexual flower is pollinated by its own pollen, with no external agent; offspring are genetically identical to the parents (pea, *Clitoria*).\n" +
        "- **Geitonogamy:** pollen reaches the stigma of **another flower on the same plant** (*Cucurbita maxima*). It needs a pollinating agent, so it is **functionally like cross pollination**, but it is **genetically like autogamy** and brings no variation.\n" +
        "- **Xenogamy (outbreeding):** pollen reaches a flower of a **different plant of the same species** through an agent; it gives genetically varied offspring.\n" +
        "- A flower that opens to expose its sex organs is **chasmogamous**. One self-pollinated before it opens is **cleistogamous**; the underground flowers of *Commelina benghalensis* never open. *Viola* and *Commelina* bear both kinds on one plant.\n" +
        "- Contrivances that favour self pollination: **bisexuality, homogamy** (anther and stigma mature together) and **cleistogamy**.",
      table: {
        columns: ["Kind", "Pollen moves to", "Agent needed", "Genetic result"],
        rows: [
          { cells: ["Autogamy", "Stigma of the same flower", "No", "Offspring identical to the parents"] },
          {
            cells: ["Geitonogamy", "Stigma of another flower on the same plant", "Yes", "No new variation; like autogamy"],
            noteAmber: "Board March 2024: needs a pollinator, yet genetically similar to autogamy.",
          },
          { cells: ["Xenogamy", "Stigma of a flower on a different plant of the same species", "Yes", "Genetically varied offspring"] },
        ],
      },
      pyqExampleId: "6295ae3f-d389-4f3b-ae71-11dd21fade75",
      selfCheckExample: {
        prompt: "Why can a cleistogamous flower never be cross pollinated?",
        steps: [
          "A cleistogamous flower is self pollinated before it opens, and some never open at all.",
          "Its anthers and stigma are never exposed, so pollen from another plant cannot reach its stigma.",
        ],
        answer: "Its sex organs are never exposed, so only its own pollen reaches its stigma.",
      },
      practiceSet: [
        { prompt: "Name a plant whose underground cleistogamous flowers never open.", answer: "*Commelina benghalensis*" },
        { prompt: "What is homogamy?", answer: "Anther and stigma of a flower mature at the same time" },
        { prompt: "Name two plants that bear both chasmogamous and cleistogamous flowers on the same plant.", answer: "*Viola* and *Commelina*" },
        { prompt: "List the three contrivances that favour self pollination.", answer: "Bisexuality, homogamy and cleistogamy" },
      ],
      traps: [
        {
          title: "Geitonogamy is genetically self",
          body: "Geitonogamy uses an agent, like cross pollination, but the pollen comes from the **same plant**, so genetically it is **like autogamy**. Calling it a source of variation is wrong.",
        },
        {
          title: "Xenogamy needs the same species",
          body: "Xenogamy is between flowers of **different plants of the same species**. Pollen of another species is not cross pollination in this sense.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-pollination-agents",
      name: "Agents of pollination and flower adaptations",
      intuition:
        "A flower is shaped by the courier it relies on. Wind cannot see or smell, so wind flowers are dull and make mountains of light pollen. Insects and birds are drawn by colour, scent and nectar. Bats fly at night, so their flowers are dull but strongly scented. Learn each agent as a set: its name, its flower's features and two examples.",
      definition:
        "- **Abiotic agents:** wind and water. **Biotic agents:** insects, birds, bats, snails; about **80% of plants** need a living agent.\n" +
        "- **Wind (anemophily):** most important crops (wheat, rice, corn, rye, barley, oats) and palms. Wind-borne pollen causes **hay fever** in sensitive people.\n" +
        "- **Water (hydrophily):** only about **30 genera of aquatic monocots** (*Vallisneria*, *Zostera*, *Ceratophyllum*). **Hypohydrophily**: below the water surface; pollen heavier than water sinks to the stigma (*Zostera*, whose pollen is long, ribbon-like and without exine). **Epihydrophily**: on the surface; in *Vallisneria* (submerged, dioecious) the female flowers reach the surface and the male flowers float, and the pollen has the same specific gravity as water.\n" +
        "- Not every water plant is water pollinated: *Potamogeton* is wind pollinated; lotus, water hyacinth and waterlily are insect pollinated.\n" +
        "- Birds that pollinate are small with long beaks: **sunbirds and humming birds**.",
      table: {
        columns: ["Agent and name", "Flower adaptations", "Examples"],
        rows: [
          {
            cells: [
              "Wind (anemophily)",
              "Small, inconspicuous, colourless, no nectar or fragrance; light, dry pollen in large numbers; feathery stigma; exserted stamens with long filaments and versatile anthers",
              "Wheat, rice, maize, palms",
            ],
          },
          {
            cells: [
              "Water (hydrophily)",
              "Small, inconspicuous flowers; unwettable perianth; long pollen, unwettable due to mucilage; no nectar or fragrance",
              "*Vallisneria*, *Zostera*, *Ceratophyllum*",
            ],
          },
          {
            cells: [
              "Insects (entomophily)",
              "Large, showy, brightly coloured; sweet odour and nectar glands; rough or sticky stigma; spiny pollen with a yellow sticky pollenkit",
              "Rose, jasmine, *Cestrum*; lever mechanism in *Salvia*",
            ],
          },
          {
            cells: [
              "Birds (ornithophily)",
              "Brightly coloured, large, showy; profuse dilute nectar; sticky, spiny pollen; usually no fragrance, as birds have a poor sense of smell",
              "*Bombax*, *Callistemon* (bottle brush), *Butea*",
            ],
          },
          {
            cells: [
              "Bats (chiropterophily)",
              "Dull coloured with a strong fragrance; abundant nectar; large amounts of edible pollen",
              "*Anthocephalus* (kadamb), *Adansonia* (baobab), *Kigelia* (sausage tree)",
            ],
          },
        ],
      },
      pyqExampleId: "64dedd08-83ba-46a5-95ef-22cca7cc4a5d",
      selfCheckExample: {
        prompt: "A tree has dull coloured flowers with a strong fragrance, plenty of nectar and large amounts of edible pollen. Name its likely pollinator and give one example of such a tree.",
        steps: [
          "Dull colour with a strong scent suits an animal that finds flowers by smell, not sight.",
          "Abundant nectar and edible pollen are the food offered.",
          "These are the features of chiropterophilous flowers.",
        ],
        answer: "Bats; for example *Kigelia* (sausage tree).",
      },
      practiceSet: [
        { prompt: "Why do wind-pollinated flowers produce pollen in very large numbers?", answer: "Much of the pollen is wasted in the air, so large numbers raise the chance of pollination" },
        { prompt: "Which type of hydrophily occurs in *Vallisneria*?", answer: "Epihydrophily (on the water surface)" },
        { prompt: "Why do bird-pollinated flowers usually lack fragrance?", answer: "Birds have a poor sense of smell" },
        { prompt: "Name an aquatic plant that is wind pollinated.", answer: "*Potamogeton*" },
      ],
      traps: [
        {
          title: "Vallisneria above, Zostera below",
          body: "*Vallisneria* shows **epihydrophily** (on the surface); *Zostera* shows **hypohydrophily** (below the surface). The two are often swapped.",
        },
        {
          title: "Bird flowers and bat flowers differ in scent",
          body: "Bird flowers are **bright with no fragrance**; bat flowers are **dull with a strong fragrance**. Mixing these up loses an adaptation mark.",
        },
        {
          title: "Write scientific names correctly",
          body: "Genus with a capital letter, the species name small: *Vallisneria*, *Commelina benghalensis*. A wrongly written name can cost the example mark.",
        },
      ],
    },
  ],
};

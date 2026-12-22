import type { SubtopicNote } from "@/app/notes/_types";

export const KA_BI_SR_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds, Agents, Outbreeding and Pollen-Pistil Interaction",
  oneLineDefinition:
    "Autogamy, geitonogamy and xenogamy, cleistogamous flowers, how wind, water and animal flowers are built, the devices that stop self-pollination, how the pistil accepts or rejects pollen, and the steps of artificial hybridisation.",
  whyItMatters:
    "6 questions, the most in this chapter, from every year: 2024 asked an MCQ on xenogamy and a 5-mark answer on pollen-pistil interaction, 2025 the features of wind-pollinated flowers for 3 marks, and 2026 two MCQs (emasculation, Commelina) and a 5-mark answer on outbreeding devices.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kabsr-kinds",
      name: "Autogamy, geitonogamy, xenogamy and cleistogamous flowers",
      intuition:
        "Ask two questions about any pollination: where did the pollen come from, and is it genetically new? Pollen from the same flower or from another flower of the same plant carries the same genes. Only pollen from a different plant brings new genes. Cleistogamous flowers never open at all, so they can only pollinate themselves.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma of a pistil.\n" +
        "- **Autogamy**: pollen goes to the stigma of the **same flower**. In an open flower this needs the release of pollen and the receptivity of the stigma to happen together, and the anthers and stigma to lie close to each other.\n" +
        "- **Geitonogamy**: pollen goes to the stigma of **another flower of the same plant**. It needs a pollinating agent, so it is functionally cross-pollination, but **genetically it is like autogamy**, since the pollen comes from the same plant.\n" +
        "- **Xenogamy**: pollen goes to the stigma of a **different plant**. It is the only type that brings **genetically different pollen** to the stigma.\n" +
        "- Plants such as **Viola** (common pansy), **Oxalis** and **Commelina** bear two kinds of flowers: **chasmogamous** flowers, with exposed anthers and stigma like other flowers, and **cleistogamous** flowers, which **do not open at all**.\n" +
        "- In a cleistogamous flower the anthers and stigma lie close together, and pollen falls on the stigma when the anthers dehisce in the bud. Such flowers are **invariably autogamous** and give **assured seed-set even without pollinators**.",
      table: {
        columns: ["Kind", "Where the pollen comes from", "Needs an agent?", "Genetically new pollen?"],
        rows: [
          { cells: ["Autogamy", "The same flower", "No", "No"] },
          { cells: ["Geitonogamy", "Another flower of the same plant", "Yes", "No"] },
          {
            cells: ["Xenogamy", "A flower of a different plant", "Yes", "Yes"],
            noteAmber: "Board 2024 asked which pollination brings genetically different pollen to the stigma.",
          },
          {
            cells: ["Cleistogamy", "The same closed flower (a form of autogamy)", "No", "No"],
            noteAmber: "Board 2026 (Exam 2) asked in which plant seed-set is assured without pollinators.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A bee carries pollen from one flower of a sunflower plant to another flower on the same plant. Name the kind of pollination and say whether the seed formed will carry new genes.",
        steps: [
          "The pollen comes from another flower of the same plant, so this is geitonogamy.",
          "The pollen comes from the same plant, so it is genetically the same as the plant's own: no new genes.",
        ],
        answer: "Geitonogamy; the pollen is genetically the same, so no new genes enter",
      },
      practiceSet: [
        { prompt: "Why is geitonogamy called functionally cross-pollination but genetically similar to autogamy?", answer: "It needs an agent to move pollen between flowers, but the pollen comes from the same plant" },
        { prompt: "What are chasmogamous flowers?", answer: "Flowers that open, with exposed anthers and stigma, like the flowers of other species" },
        { prompt: "Name two plants that bear both chasmogamous and cleistogamous flowers.", answer: "Any two of Viola (common pansy), Oxalis and Commelina" },
      ],
      pyqExampleId: "abe47fed-48eb-4898-bb59-b0a33753213c",
      traps: [
        {
          title: "Choosing \"geitonogamy and xenogamy\" for new genes",
          body: "Geitonogamy uses pollen of the same plant, so it brings no new genes. Only xenogamy brings genetically different pollen.",
        },
        {
          title: "Picking maize or papaya for assured seed-set",
          body: "Maize and Cucurbita have unisexual flowers and papaya has male and female plants, so each needs an agent. Commelina, Viola and Oxalis carry cleistogamous flowers that set seed on their own.",
        },
        {
          title: "\"Cleistogamous flowers open briefly\"",
          body: "They never open. Pollination happens inside the closed bud, which is why no foreign pollen can land on the stigma.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-agents",
      name: "Agents of pollination: how wind, water and animal flowers are built",
      intuition:
        "A flower is designed for its courier. Wind does not care about colour or nectar, so wind flowers skip them and spend on huge amounts of light pollen and big stigmas to catch it. Animals must be called and paid, so animal flowers are bright, scented and offer nectar.",
      definition:
        "- **Abiotic agents** are wind and water; **biotic agents** are animals. Most plants use animals.\n" +
        "- **Wind** (common in **grasses**): pollen grains are **light and non-sticky**, so wind can carry them. Stamens are **well exposed** so pollen disperses easily, and stigmas are **large and often feathery** to trap air-borne pollen. There is often a **single ovule** in each ovary and **many flowers packed into an inflorescence**, as in the corn cob, whose tassels are the stigmas and styles waving in the wind.\n" +
        "- **Water** is rare, in about **30 genera, mostly monocots**: **Vallisneria** and **Hydrilla** in fresh water and the sea-grass **Zostera**. In Vallisneria the female flower reaches the water surface on a long stalk and the male flowers are released on the surface. Water-borne pollen is protected from wetting by a **mucilaginous covering**.\n" +
        "- Not every water plant is water-pollinated: in **water hyacinth** and **water lily** the flowers rise above the water and are pollinated by **insects or wind**.\n" +
        "- Wind- and water-pollinated flowers are **not very colourful** and **do not produce nectar**.\n" +
        "- **Animals** (bees chiefly, also butterflies, flies, beetles, wasps, ants, moths, birds and bats): flowers are usually **large, colourful, fragrant and rich in nectar**; small flowers are grouped into an inflorescence to be seen. Pollen is often **sticky**. Flowers visited by flies and beetles give out **foul odours**. The rewards are **nectar and pollen**.",
      table: {
        columns: ["Feature", "Wind-pollinated", "Water-pollinated", "Insect-pollinated"],
        rows: [
          {
            cells: ["Pollen", "Light, non-sticky, in large numbers", "Covered by mucilage against wetting", "Often sticky"],
            noteAmber: "Board 2025 asked the features of wind-pollinated flowers, for 3 marks.",
          },
          { cells: ["Flower build", "Exposed stamens, large feathery stigmas", "Female flower reaches the surface (Vallisneria) or stays under water (sea-grasses)", "Large flowers, or small ones grouped in an inflorescence"] },
          { cells: ["Colour", "Not very colourful", "Not very colourful", "Large, colourful and fragrant"] },
          { cells: ["Nectar", "None", "None", "Usually rich in nectar"] },
          { cells: ["Example", "Grasses, maize", "Vallisneria, Hydrilla, Zostera", "Most flowering plants, visited by bees"] },
        ],
      },
      selfCheckExample: {
        prompt: "A flower grows on a stalk above a pond, has bright petals, a strong scent and nectar. Is it water-pollinated? Give a reason.",
        steps: [
          "Water-pollinated flowers are not colourful and make no nectar.",
          "Bright petals, scent and nectar call animals, so this flower is insect-pollinated, as in the water lily.",
        ],
        answer: "No; its colour, scent and nectar show it is pollinated by insects, like the water lily",
      },
      practiceSet: [
        { prompt: "Name a marine sea-grass that is pollinated by water.", answer: "Zostera" },
        { prompt: "How do the pollen grains of water-pollinated plants avoid getting wet?", answer: "They have a mucilaginous covering" },
        { prompt: "Which smell is typical of flowers pollinated by flies and beetles?", answer: "A foul odour" },
        { prompt: "Name two rewards a flower offers to its animal pollinators.", answer: "Nectar and pollen grains" },
      ],
      pyqExampleId: "a2735e4b-7b5b-4a0f-9094-8a990e539b49",
      traps: [
        {
          title: "\"All plants that live in water are water-pollinated\"",
          body: "Water hyacinth and water lily live in water, but their flowers rise above it and are pollinated by insects or wind. Only about 30 genera use water.",
        },
        {
          title: "Sticky pollen for wind",
          body: "Wind pollen is light and non-sticky so it stays in the air. Sticky pollen suits animals, which carry it on their bodies.",
        },
        {
          title: "Listing only two features for 3 marks",
          body: "Give at least four: light non-sticky pollen in large numbers, exposed stamens, large feathery stigmas, and flowers that are not colourful and have no nectar.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-outbreeding",
      name: "Outbreeding devices: how plants discourage self-pollination",
      intuition:
        "Most flowers are bisexual, so the easiest pollen for a stigma to catch is its own. But selfing over and over weakens the line, so plants have locks against it: wrong timing, wrong place, a genetic refusal, or simply keeping the sexes in separate flowers or plants.",
      definition:
        "- Continued self-pollination leads to **inbreeding depression**. Flowering plants have developed devices that **discourage self-pollination and encourage cross-pollination**.\n" +
        "- **Timing**: pollen release and stigma receptivity are **not synchronised**. Either the pollen is released before the stigma is receptive, or the stigma is receptive well before pollen is released.\n" +
        "- **Position**: the **anther and stigma are placed at different positions**, so pollen cannot reach the stigma of the same flower.\n" +
        "- **Self-incompatibility**: a **genetic mechanism** that stops pollen from fertilising ovules of the same flower or of other flowers of the same plant, by **inhibiting pollen germination or pollen tube growth** in the pistil.\n" +
        "- **Unisexual flowers**: if male and female flowers are on the **same plant** (monoecious, as in **castor and maize**), autogamy is prevented but **geitonogamy is not**.\n" +
        "- If male and female flowers are on **different plants** (**dioecy**, as in **papaya**), **both autogamy and geitonogamy are prevented**.\n" +
        "- A 5-mark answer names each device with one line of how it works and an example where the book gives one.",
      table: {
        columns: ["Device", "How it stops selfing", "Stops autogamy?", "Stops geitonogamy?"],
        rows: [
          { cells: ["Pollen release and stigma receptivity not at the same time", "Own pollen arrives when the stigma cannot take it", "Yes", "Not always"] },
          { cells: ["Anther and stigma at different positions", "Own pollen cannot reach the stigma", "Yes", "Not always"] },
          { cells: ["Self-incompatibility", "Own pollen fails to germinate or its tube stops", "Yes", "Yes"] },
          { cells: ["Monoecy (castor, maize)", "No flower has both anther and stigma", "Yes", "No"] },
          {
            cells: ["Dioecy (papaya)", "Male and female flowers on different plants", "Yes", "Yes"],
            noteAmber: "Board 2026 (Exam 2) asked the outbreeding devices for 5 marks.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In a flower, the anthers shed all their pollen two days before the stigma of the same flower becomes receptive. Name the device and say what it prevents.",
        steps: [
          "Pollen release and stigma receptivity are not synchronised.",
          "The flower's own pollen is gone by the time its stigma can accept pollen, so self-pollination of that flower is prevented and cross-pollination is favoured.",
        ],
        answer: "Non-synchronised pollen release and stigma receptivity; it prevents autogamy",
      },
      practiceSet: [
        { prompt: "What does continued self-pollination lead to?", answer: "Inbreeding depression" },
        { prompt: "Castor bears male and female flowers on the same plant. Which kind of self-pollination can still occur?", answer: "Geitonogamy" },
        { prompt: "Which outbreeding device works by stopping pollen germination or pollen tube growth?", answer: "Self-incompatibility" },
      ],
      pyqExampleId: "b1381781-49ab-48b1-8efb-6d2adfe1af68",
      traps: [
        {
          title: "Monoecy stops all selfing",
          body: "A monoecious plant like maize still allows geitonogamy, because its male flowers can pollinate its own female flowers. Only dioecy prevents both kinds.",
        },
        {
          title: "Self-incompatibility as a timing device",
          body: "It is a genetic mechanism inside the pistil that blocks own pollen, not a matter of when the pollen is released.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kabsr-interaction",
      name: "Pollen-pistil interaction and artificial hybridisation",
      intuition:
        "The stigma is a gatekeeper. Many kinds of pollen land on it, so it reads each one chemically: the right kind is let in and helped along, the wrong kind is stopped. Plant breeders work with this gatekeeper on purpose: they block unwanted pollen with bags and dust only the pollen they want.",
      definition:
        "- Pollination does not guarantee the right pollen. The **pistil can recognise** whether pollen is **compatible** (right type) or **incompatible**.\n" +
        "- **Recognition** comes from a continuous dialogue between **chemical components of the pollen and those of the pistil**.\n" +
        "- If the pollen is incompatible, the pistil **rejects** it, by preventing **germination on the stigma** or **pollen tube growth in the style**.\n" +
        "- If the pollen is compatible, the pistil **accepts** it and **promotes** post-pollination events. The pollen grain germinates and puts out a **pollen tube through a germ pore**, and its contents move into the tube.\n" +
        "- The tube grows through the stigma and style to the ovary. In pollen shed at the 2-celled stage, the **generative cell divides into two male gametes** during this growth.\n" +
        "- The tube enters the ovule through the **micropyle** and then **one synergid** through the **filiform apparatus**.\n" +
        "- All events from pollen landing on the stigma until the tube enters the ovule are the **pollen-pistil interaction**, a dynamic process of **recognition followed by promotion or inhibition**.\n" +
        "- **Artificial hybridisation** uses this to get desired pollen on the stigma. For a **bisexual** flower: remove the anthers from the bud **before they dehisce** (**emasculation**); cover the flower with a bag, usually of **butter paper** (**bagging**); when the stigma is receptive, dust it with pollen from the chosen male parent and **rebag** it.\n" +
        "- For a **unisexual** female flower there are no anthers, so **emasculation is not needed**: the bud is bagged, dusted with the chosen pollen when receptive, and rebagged.",
      table: {
        columns: ["Step of hybridisation", "What is done", "Why"],
        rows: [
          {
            cells: ["Emasculation (bisexual flowers only)", "Anthers removed from the bud with forceps before they dehisce", "Stops the flower pollinating itself"],
            noteAmber: "Board 2026 (Exam 1) asked which step is not needed when the female parent has unisexual flowers.",
          },
          { cells: ["Bagging", "Flower covered with a bag, usually of butter paper", "Keeps unwanted pollen off the stigma"] },
          { cells: ["Pollinating", "Chosen pollen dusted on the receptive stigma", "Only the desired male parent's pollen is used"] },
          { cells: ["Rebagging", "The bag is put back and the fruit allowed to develop", "Keeps the stigma safe from other pollen"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen of a different species lands on the stigma of a tomato flower and never forms a tube. What has the pistil done?",
        steps: [
          "The pistil recognised the pollen through chemical signals as incompatible.",
          "It rejected the pollen by preventing its germination on the stigma.",
        ],
        answer: "It recognised the pollen as incompatible and inhibited its germination",
      },
      practiceSet: [
        { prompt: "Through which structure does the pollen tube enter the ovule?", answer: "The micropyle" },
        { prompt: "What guides the pollen tube into a synergid?", answer: "The filiform apparatus of the synergid" },
        { prompt: "Why must anthers be removed before they dehisce during emasculation?", answer: "After dehiscence the flower's own pollen may already have reached its stigma" },
        { prompt: "Which material is generally used for the bags in artificial hybridisation?", answer: "Butter paper" },
      ],
      pyqExampleId: "815dd95d-c707-4ce2-a9e3-3b6e6336f6b5",
      traps: [
        {
          title: "Emasculating a female flower",
          body: "A unisexual female flower has no anthers, so there is nothing to remove. Bagging, pollinating and rebagging are still done.",
        },
        {
          title: "Stopping after the pollen is dusted",
          body: "After the chosen pollen is dusted, the flower is bagged again. Without it, stray pollen can still land and spoil the cross.",
        },
        {
          title: "Writing only \"pollen germinates\" for 5 marks",
          body: "Name both outcomes: inhibition of incompatible pollen and promotion of compatible pollen, then trace the tube through the style, micropyle and synergid.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_SR_POLLINATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination",
  title: "Pollination: Kinds, Agents, Outbreeding Devices and Hybridisation",
  oneLineDefinition:
    "Autogamy, geitonogamy and xenogamy, chasmogamous and cleistogamous flowers, pollination by wind, water and animals, the devices that discourage self-pollination, pollen-pistil interaction and the steps of artificial hybridisation.",
  whyItMatters:
    "44 questions, the biggest page of the chapter, and thirty-nine of them come from board papers, in every year from 2023 to 2026 (twenty-one in 2025 alone). The board asks the three kinds of pollination from a diagram, the two kinds of flowers of Viola, Oxalis and Commelina, how wind-pollinated and insect-pollinated flowers differ, Vallisneria and Zostera, four outbreeding devices, why emasculation and bagging are done, and the order of the steps of artificial hybridisation. Learn each device with what it prevents and each agent with its flower features.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbsr-kinds",
      name: "Autogamy, geitonogamy, xenogamy; chasmogamous and cleistogamous flowers",
      intuition:
        "Ask where the pollen came from. From the same flower is autogamy. From another flower of the same plant is geitonogamy: it needs an agent like cross-pollination, but the genes are the plant's own. From another plant is xenogamy, the only kind that brings new genes. Then ask whether the flower opens: a flower that never opens can only pollinate itself.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma of a pistil.\n" +
        "- **Autogamy**: pollen goes to the stigma of the **same flower**. Complete autogamy needs **synchrony** in pollen release and stigma receptivity, and the anthers and stigma must lie **close to each other**. It is rare in flowers with exposed parts.\n" +
        "- **Chasmogamous** flowers are open, with exposed anthers and stigma, like the flowers of other species. **Cleistogamous** flowers **do not open at all**; their anthers and stigma lie close together and the anthers dehisce inside the closed flower.\n" +
        "- Cleistogamous flowers are **invariably autogamous** and produce **assured seed set even without pollinators**. Viola (common pansy), Oxalis and Commelina bear **both** kinds of flowers.\n" +
        "- **Geitonogamy**: pollen goes to the stigma of **another flower of the same plant**. It is functionally cross-pollination (it involves an agent) but genetically similar to autogamy, since the pollen comes from the same plant. In maize, which bears separate male and female flowers on one plant, pollen moving between its own flowers is geitonogamy.\n" +
        "- **Xenogamy**: pollen goes to the stigma of a **different plant**. It is the only type that brings genetically different pollen to the stigma.",
      table: {
        columns: ["Kind", "Pollen comes from", "Agent needed", "Genetic result"],
        rows: [
          {
            cells: ["Autogamy", "The same flower", "No", "Same genes as the plant"],
            pyqExampleId: "b2cd9ecd-a97a-4825-b16c-43bc0fcddbea",
            noteAmber: "Board 2025 asked the technical terms for the processes in two figures, then the conditions, advantage and disadvantage of autogamy.",
          },
          {
            cells: ["Geitonogamy", "Another flower of the same plant", "Yes", "Genetically like autogamy"],
            pyqExampleId: "c4a5c87b-690c-4f87-9016-be52a8970549",
            noteAmber: "Board 2023 asked the technical terms for three methods of pollen transfer shown in a diagram.",
          },
          { cells: ["Xenogamy", "A flower of a different plant", "Yes", "Brings genetically different pollen"] },
          {
            cells: ["Cleistogamy (closed flowers)", "The same flower, inside the closed bud", "No", "Assured seed set; always autogamous"],
            pyqExampleId: "1991c451-dbc5-4749-a533-8d35eefbdeea",
            noteAmber: "Board 2026 assertion-reason on why cleistogamous flowers have assured seed set.",
          },
          {
            cells: ["Viola, Oxalis, Commelina", "Both chasmogamous and cleistogamous flowers", "Only for the open flowers", "Can self or cross"],
            pyqExampleId: "37dca50d-7cc2-4452-854a-98501e217039",
            noteAmber: "Board 2024 showed Commelina with its two kinds of flowers and asked you to compare them.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen from one flower of a mango tree lands on another flower of the same tree. Name the kind of pollination, and say whether the seed will carry new genes.",
        steps: [
          "The pollen moves between two flowers of one plant, so it is geitonogamy.",
          "The pollen comes from the same plant, so genetically it is like self-pollination: no new genes come in.",
        ],
        answer: "Geitonogamy; no new genes, since it is genetically similar to autogamy",
      },
      practiceSet: [
        { prompt: "Name two conditions needed for complete autogamy.", answer: "Synchrony in pollen release and stigma receptivity; anthers and stigma lying close to each other" },
        { prompt: "Can cross-pollination occur in a cleistogamous flower? Give a reason.", answer: "No; the flower never opens, so no pollen from outside can reach its stigma" },
        { prompt: "Name the one kind of pollination that brings genetically different pollen to the stigma.", answer: "Xenogamy" },
      ],
      pyqExampleId: "8f64132f-5dbc-4500-853f-95906c76a3d9",
      traps: [
        {
          title: "\"Geitonogamy is cross-pollination, so it gives variation\"",
          body: "Geitonogamy needs an agent, which makes it look like cross-pollination, but the pollen is the same plant's. Genetically it is like autogamy.",
        },
        {
          title: "Cleistogamous flowers do not open",
          body: "Chasmogamous flowers open; cleistogamous flowers stay closed. A cleistogamous flower can only be autogamous.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-agents",
      name: "Agents of pollination: wind, water and animals",
      intuition:
        "Each flower is built for its courier. A wind flower is a sieve held up in the air: light pollen, exposed stamens, a feathery stigma, no colour, no nectar. An insect flower is an advertisement: big, bright, scented, with nectar as payment. Water flowers are rare and protect their pollen from getting wet.",
      definition:
        "- **Abiotic** agents are wind and water; **biotic** agents are animals. A majority of plants use biotic agents. Among the abiotic ones, wind is the more common.\n" +
        "- **Wind**: pollen grains are **light and non-sticky**; stamens are **well exposed**; stigma is **large and often feathery** to trap pollen; flowers often have a **single ovule in each ovary** and **numerous flowers packed into an inflorescence** (the corn cob, whose silky threads are the stigma and style, waving in the wind to trap pollen). Common in grasses.\n" +
        "- **Water**: quite rare, in about 30 genera, mostly monocots: **Vallisneria** and **Hydrilla** in fresh water, **Zostera** (sea grasses) in the sea. Not every aquatic plant uses water: in **water hyacinth and water lily** the flowers emerge above the water and are pollinated by insects or wind.\n" +
        "- In **Vallisneria** the female flower reaches the water surface on a long stalk; the male flowers or pollen are released onto the surface and carried passively by currents. In **sea grasses** the female flowers stay submerged and the long, ribbon-like pollen is carried inside the water.\n" +
        "- In most water-pollinated species the pollen has a **mucilaginous covering** that **protects it from wetting**. Wind and water flowers are not very colourful and do not produce nectar.\n" +
        "- **Animals**: bees are the dominant biotic agents; also butterflies, flies, beetles, wasps, ants, moths, birds (sunbirds, hummingbirds), bats, and some primates, rodents and reptiles. Insect-pollinated flowers are generally **large, colourful, fragrant and rich in nectar**; small ones cluster into an inflorescence. The usual **floral rewards are nectar and pollen**. Amorphophallus (about 6 feet tall) and the Yucca and its moth give the insect a safe place to lay eggs.",
      table: {
        columns: ["Feature", "Wind-pollinated flower", "Insect-pollinated flower"],
        rows: [
          {
            cells: ["Size and colour", "Small, not colourful", "Large, colourful, or small ones clustered"],
            pyqExampleId: "6828748b-94ff-42ec-ade8-2e607a1ba90e",
            noteAmber: "Board 2026 asked you to differentiate wind-pollinated and insect-pollinated flowers with one example each.",
          },
          { cells: ["Nectar and scent", "No nectar", "Fragrant and rich in nectar"] },
          { cells: ["Pollen", "Light and non-sticky", "Generally sticky"] },
          {
            cells: ["Stamens and stigma", "Well-exposed stamens; large, often feathery stigma", "Touched by the visiting animal's body"],
            pyqExampleId: "cbdae0da-14cb-4616-b9d3-af3581fcfd66",
            noteAmber: "Board 2023 asked how the pollen, anther and stigma of maize suit wind pollination.",
          },
          { cells: ["Example", "Maize and other grasses", "Most flowers visited by bees"] },
        ],
      },
      selfCheckExample: {
        prompt: "A pond plant's flowers stand above the water on long stalks and are visited by insects. Is it water-pollinated? Give a textbook example.",
        steps: [
          "Flowers that emerge above the water and are visited by insects are insect-pollinated, not water-pollinated.",
          "NCERT's examples are water hyacinth and water lily, which live in water but are pollinated by insects or wind.",
        ],
        answer: "No; like water hyacinth and water lily, it is pollinated by insects (or wind)",
      },
      practiceSet: [
        { prompt: "Name two freshwater plants and one marine plant pollinated by water.", answer: "Vallisneria and Hydrilla (fresh water); Zostera (marine)" },
        { prompt: "What protects the pollen of water-pollinated plants from getting wet?", answer: "A mucilaginous covering" },
        { prompt: "How does the female flower of Vallisneria receive pollen?", answer: "It reaches the water surface on a long stalk, where pollen released by male flowers is carried to it by water currents" },
        { prompt: "Name the two usual floral rewards for insect pollinators.", answer: "Nectar and pollen grains" },
      ],
      pyqExampleId: "29606d53-e78e-44f0-9e93-348b0d2bffc5",
      traps: [
        {
          title: "\"All aquatic plants are water-pollinated\"",
          body: "Water hyacinth and water lily grow in water but are pollinated by insects or wind. Water pollination is limited to about 30 genera.",
        },
        {
          title: "Mixing up Vallisneria and Zostera",
          body: "Vallisneria pollinates on the water surface. Zostera's female flowers stay submerged and its ribbon-like pollen travels inside the water.",
        },
        {
          title: "What the mucilage does",
          body: "The mucilaginous covering protects the pollen from wetting. It is not there to sink the pollen.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-outbreeding",
      name: "Outbreeding devices: how plants discourage self-pollination",
      intuition:
        "Most flowers are bisexual, so pollen keeps landing on its own stigma. Continued selfing causes inbreeding depression, so plants have evolved ways to stop it. Four tricks: bad timing, bad placement, a genetic lock, and separate sexes. For each one, know what it prevents.",
      definition:
        "- Continued self-pollination results in **inbreeding depression**. Flowering plants have developed devices that **discourage self-pollination and encourage cross-pollination**.\n" +
        "- **Timing**: pollen release and stigma receptivity are **not synchronised**. Either the pollen is released before the stigma is receptive, or the stigma becomes receptive much before the pollen is released.\n" +
        "- **Position**: the anther and stigma are placed at **different positions**, so the pollen cannot reach the stigma of the same flower.\n" +
        "- **Self-incompatibility**: a **genetic mechanism** that prevents self-pollen (from the same flower or other flowers of the same plant) from fertilising the ovules, by stopping pollen germination or pollen tube growth in the pistil.\n" +
        "- **Unisexual flowers**: in a **monoecious** plant (castor, maize), male and female flowers are on the same plant: this prevents **autogamy but not geitonogamy**. In a **dioecious** plant (papaya), male and female flowers are on different plants: this prevents **both autogamy and geitonogamy**.",
      table: {
        columns: ["Device", "Example", "Prevents"],
        rows: [
          {
            cells: ["Pollen release and stigma receptivity not synchronised", "Pollen shed before the stigma is receptive, or the reverse", "Autogamy"],
            pyqExampleId: "321ad465-8740-448e-b443-0e29b393b08c",
            noteAmber: "Board 2025 showed two flowers in which stigma and anthers mature at different times and asked you to name the device.",
          },
          { cells: ["Anther and stigma at different positions", "Stigma held above or away from the anthers", "Autogamy"] },
          {
            cells: ["Self-incompatibility", "Self-pollen fails to germinate or grow a tube", "Autogamy and geitonogamy"],
            pyqExampleId: "463a5e29-4064-4a02-afaf-7b3f70723769",
            noteAmber: "Board 2025 gave a table of pollen that germinates only on other plants' stigmas and asked you to name the device.",
          },
          {
            cells: ["Monoecy (unisexual flowers on one plant)", "Castor, maize", "Autogamy, but not geitonogamy"],
            pyqExampleId: "13b18f28-c649-4a85-be69-e165c222345d",
            noteAmber: "Board 2025 MCQ asked which kind of pollination unisexual flowers prevent.",
          },
          { cells: ["Dioecy (male and female plants)", "Papaya", "Both autogamy and geitonogamy"] },
        ],
      },
      selfCheckExample: {
        prompt: "In castor, male and female flowers grow on the same plant. Which kind of pollination does this rule out, and which does it still allow?",
        steps: [
          "No flower has both anthers and a stigma, so pollen cannot reach the stigma of its own flower: autogamy is ruled out.",
          "Pollen can still move to a female flower of the same plant: geitonogamy is still possible.",
        ],
        answer: "It rules out autogamy but still allows geitonogamy (and xenogamy)",
      },
      practiceSet: [
        { prompt: "Why do flowering plants discourage self-pollination?", answer: "Continued self-pollination results in inbreeding depression" },
        { prompt: "Which condition of unisexual flowers prevents both autogamy and geitonogamy? Give an example.", answer: "Dioecy, as in papaya" },
        { prompt: "Name two outbreeding devices that work by timing or position.", answer: "Pollen release and stigma receptivity not synchronised; anther and stigma placed at different positions" },
      ],
      pyqExampleId: "1005434c-b999-48e1-8956-dc128760b7b9",
      traps: [
        {
          title: "Monoecy does not stop geitonogamy",
          body: "Castor and maize carry both sexes on one plant, so pollen can reach another flower of the same plant. Only dioecy stops geitonogamy.",
        },
        {
          title: "Self-incompatibility is genetic",
          body: "It is a genetic mechanism, not a morphological or physiological one. Write \"genetic\" in the definition.",
        },
        {
          title: "\"Outbreeding devices encourage self-pollination\"",
          body: "They discourage self-pollination and encourage cross-pollination. Their benefit is avoiding inbreeding depression, not causing it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbsr-interaction",
      name: "Pollen-pistil interaction and artificial hybridisation",
      intuition:
        "The stigma checks every pollen grain like a gate. Compatible pollen is let in: it grows a tube down the style to an ovule. Incompatible pollen is stopped. A plant breeder borrows this gate: the breeder removes the flower's own anthers, covers the flower, and then brings in only the chosen pollen.",
      definition:
        "- The pistil can **recognise** the pollen. Compatible (right) pollen is accepted and promoted; incompatible (wrong) pollen, of another species or of the same plant in a self-incompatible species, is rejected by preventing germination on the stigma or tube growth in the style. Recognition and the response that follows are a **dynamic** process involving chemical components of the pollen and the pistil.\n" +
        "- After compatible pollination the pollen grain germinates and produces a **pollen tube** through one of the **germ pores**; the contents of the pollen grain move into the tube. The tube grows through the stigma and style and reaches the ovary.\n" +
        "- In pollen shed at the 2-celled stage, the generative cell divides and forms the **two male gametes** during the growth of the tube. In 3-celled pollen, the tube carries the two male gametes from the start.\n" +
        "- The tube enters the ovule through the **micropyle** and then one of the **synergids**, guided by the **filiform apparatus**.\n" +
        "- **Artificial hybridisation** is a major approach of crop improvement. The breeder makes sure that only the desired pollen reaches the stigma and that the stigma is protected from contamination by unwanted pollen.\n" +
        "- **Emasculation**: removing the anthers from the flower bud **before the anther dehisces**, using a pair of forceps. It is needed only when the female parent bears **bisexual** flowers.\n" +
        "- **Bagging**: covering the emasculated flower with a bag of suitable size, generally of **butter paper**, to prevent contamination by unwanted pollen.\n" +
        "- When the stigma becomes receptive, mature pollen collected from the anthers of the male parent is **dusted** on it, and the flower is **rebagged** and the fruits allowed to develop.\n" +
        "- If the female parent bears **unisexual** flowers, there is **no need for emasculation**: the female flower buds (as in papaya) are bagged before the flowers open.",
      table: {
        columns: ["Step of artificial hybridisation", "What the breeder does", "Why"],
        rows: [
          {
            cells: ["Selection of parents", "Picks the two parents with the desired characters", "To combine those characters in one plant"],
            pyqExampleId: "8d22e2f9-8c4d-4372-828a-291dd88e3520",
            noteAmber: "Board 2025 MCQ: arrange the events of artificial hybridisation in order.",
          },
          {
            cells: ["Emasculation", "Removes the anthers from the bud before they dehisce, with forceps", "To stop self-pollination in a bisexual flower"],
            pyqExampleId: "a7abb308-c78c-4cfa-8182-2fb00c5acbf7",
            noteAmber: "The NCERT exercise asks what emasculation is, and when and why a breeder uses it.",
          },
          {
            cells: ["Bagging", "Covers the flower with a butter-paper bag", "To keep out unwanted pollen"],
            pyqExampleId: "35232a82-2669-4b83-9d30-af2ccb7184e3",
            noteAmber: "The NCERT exercise asks what bagging is and how it helps plant breeding.",
          },
          { cells: ["Dusting", "Dusts pollen from the chosen male parent on the receptive stigma", "To bring only the desired pollen"] },
          { cells: ["Rebagging", "Covers the flower again and lets the fruit develop", "To keep out unwanted pollen until the fruit sets"] },
        ],
      },
      selfCheckExample: {
        prompt: "A breeder crosses two varieties of a plant whose female flowers have no anthers. Which step of hybridisation can be skipped, and what must still be done before the flowers open?",
        steps: [
          "Emasculation removes anthers; a flower with no anthers needs none.",
          "The female flower buds must still be bagged before the flowers open, to keep out unwanted pollen.",
        ],
        answer: "Emasculation can be skipped; the female flower buds must be bagged before they open",
      },
      practiceSet: [
        { prompt: "Through which structure does the pollen tube enter the ovule, and which cell of the embryo sac does it enter?", answer: "The micropyle; one of the synergids, guided by the filiform apparatus" },
        { prompt: "When must emasculation be done, and with what tool?", answer: "Before the anther dehisces, with a pair of forceps" },
        { prompt: "Of what material is the bag in bagging generally made?", answer: "Butter paper" },
        { prompt: "What is the pistil's response to incompatible pollen?", answer: "It rejects it, by preventing pollen germination on the stigma or pollen tube growth in the style" },
      ],
      pyqExampleId: "63ce7b44-a4ab-450e-9a72-49bd38b6f2f7",
      traps: [
        {
          title: "Emasculation after the anther opens",
          body: "Emasculation must be done in the bud, before the anther dehisces. Once pollen is shed the flower may already be self-pollinated.",
        },
        {
          title: "Forgetting rebagging",
          body: "After dusting, the flower is bagged again. An answer that stops at dusting loses the last step.",
        },
        {
          title: "Emasculating a unisexual female flower",
          body: "A unisexual female flower has no anthers to remove. Only bagging is needed for it.",
        },
      ],
    },
  ],
};

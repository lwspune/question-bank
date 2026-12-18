import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_OP_ABIOTIC_NOTE: SubtopicNote = {
  subtopicName: "Responses to Abiotic Factors and Adaptations",
  title: "Responses to Abiotic Factors, and Hydrophytes",
  oneLineDefinition:
    "Temperature, water, light and soil shape where organisms live; organisms regulate, conform, migrate or suspend activity to cope, and water plants show their own adaptations.",
  whyItMatters:
    "6 UP Board questions, in 2023, 2025 and 2026. The adaptations of hydrophytes with diagrams are asked twice, and adaptations in general once. Two MCQs ask what ecology is and which feature does not belong to a xerophyte, and a 2026 question asks hibernation with an example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbop-responses",
      name: "Ecology, abiotic factors and the four ways to respond",
      intuition:
        "Every organism lives with heat or cold, wet or dry, light or shade. Some keep their insides steady whatever happens outside, most simply go along with the outside, some move away for the bad season, and some shut down until it passes.",
      definition:
        "- **Ecology** is the study of the interactions among organisms and between organisms and their **physical (abiotic) environment**.\n" +
        "- The key **abiotic factors** are **temperature, water, light and soil**. Organisms that tolerate a wide range of temperature are **eurythermal**, a narrow range **stenothermal**; for salinity, **euryhaline** and **stenohaline**.\n" +
        "- **Regulate**: maintain **homeostasis** by physiological means, as birds and mammals keep a constant body temperature.\n" +
        "- **Conform**: most animals and nearly all plants cannot keep their internal environment constant; their body temperature changes with the surroundings.\n" +
        "- **Migrate**: move temporarily to a more hospitable area, as birds from Siberia migrate in winter to **Keoladeo National Park (Bharatpur)**.\n" +
        "- **Suspend**: bacteria, fungi and lower plants form thick-walled **spores**; seeds stay **dormant**; animals **hibernate** in winter (bears) or **aestivate** in summer (snails, fish); zooplankton enter **diapause**.",
      table: {
        columns: ["Response", "What happens", "Example"],
        rows: [
          { cells: ["Regulate", "Internal conditions kept constant", "Birds, mammals, humans"] },
          { cells: ["Conform", "Body follows the surroundings", "Most animals, nearly all plants"] },
          { cells: ["Migrate", "Move away for the bad season", "Siberian birds at Keoladeo, Bharatpur"] },
          { cells: ["Suspend", "Activity stopped for a while", "Spores, seed dormancy, hibernation, aestivation"] },
        ],
      },
      selfCheckExample: {
        prompt: "A lizard's body temperature rises and falls with the temperature of the rocks it sits on. Which of the four responses does it show?",
        steps: [
          "It does not keep its body temperature constant, so it does not regulate.",
          "Its body temperature follows the surroundings: it conforms.",
        ],
        answer: "It conforms",
      },
      practiceSet: [
        { prompt: "Name the four major abiotic factors.", answer: "Temperature, water, light and soil" },
        { prompt: "What is a stenothermal organism?", answer: "One that tolerates only a narrow range of temperature" },
        { prompt: "Where do birds from Siberia spend the winter in India?", answer: "Keoladeo National Park, Bharatpur" },
      ],
      pyqExampleId: "ae8ebee8-adea-49a8-8608-3b96f04d72e8",
      traps: [
        {
          title: "Conformers are the majority",
          body: "Only birds and mammals (and a few others) regulate. Most animals and nearly all plants are conformers.",
        },
        {
          title: "Suspend is not die",
          body: "Spores, dormant seeds and hibernating animals stay alive with activity reduced, and resume when conditions improve.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-hydrophytes",
      name: "Hydrophytes and how they differ from xerophytes",
      intuition:
        "A water plant has the opposite problem to a desert plant. Water is everywhere, so it needs no thick cuticle or deep roots; what it lacks is air and support, so it fills its body with air spaces that keep it afloat.",
      definition:
        "- **Hydrophytes** are plants that grow in or on water. They may be **submerged** (Hydrilla, Vallisneria), **free-floating** (water hyacinth, Pistia, Lemna) or **rooted with floating leaves** (lotus, water lily).\n" +
        "- **Roots** are reduced or absent, since water is absorbed over the whole surface.\n" +
        "- The **cuticle** is thin or absent, and **mechanical tissue and xylem** are poorly developed, because water supports the plant.\n" +
        "- Large air spaces, **aerenchyma**, in stems, leaves and petioles give **buoyancy** and store gases. The swollen petiole of water hyacinth is full of air.\n" +
        "- Submerged plants have **no stomata**; floating leaves have stomata on the **upper surface** only. Submerged leaves are often thin or finely divided.\n" +
        "- **Xerophytes** are the opposite: thick cuticle, sunken stomata, well developed roots, xylem and mechanical tissue, and reduced leaves.",
      table: {
        columns: ["Feature", "Hydrophyte", "Xerophyte"],
        rows: [
          { cells: ["Cuticle", "Thin or absent", "Thick"] },
          { cells: ["Roots", "Reduced or absent", "Deep or widespread"] },
          { cells: ["Air spaces", "Aerenchyma, large", "Few"] },
          { cells: ["Stomata", "Absent (submerged) or on upper surface", "Sunken, in pits"] },
          { cells: ["Xylem and mechanical tissue", "Poorly developed", "Well developed"] },
        ],
      },
      selfCheckExample: {
        prompt: "A plant has a thin cuticle, very little xylem and a stem full of large air spaces. Is it a hydrophyte or a xerophyte, and what do the air spaces do?",
        steps: [
          "A thin cuticle, little xylem and large air spaces are features of a water plant.",
          "The air spaces (aerenchyma) keep the plant buoyant and store gases.",
        ],
        answer: "A hydrophyte; the aerenchyma gives buoyancy and stores gases",
      },
      practiceSet: [
        { prompt: "Give one example each of a submerged and a free-floating hydrophyte.", answer: "Submerged: Hydrilla or Vallisneria; free-floating: water hyacinth, Pistia or Lemna" },
        { prompt: "Why do hydrophytes have poorly developed mechanical tissue?", answer: "Water supports the plant body" },
        { prompt: "On which surface are the stomata of a floating leaf?", answer: "The upper surface" },
      ],
      pyqExampleId: "6963a757-7bc3-4565-baff-c994b05d5483",
      traps: [
        {
          title: "Aerenchyma belongs to water plants",
          body: "Large air spaces are a hydrophyte feature. A feature list for a xerophyte that includes aerenchyma is wrong.",
        },
        {
          title: "Floating leaves keep stomata on top",
          body: "The lower surface of a floating leaf touches water, so its stomata are on the upper surface. Submerged leaves have none.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const UP_BI_OP_LIFEHISTORY_NOTE: SubtopicNote = {
  subtopicName: "Life History Variation",
  title: "Life History Variation: Adaptations of Plants and Animals",
  oneLineDefinition:
    "How desert plants and animals save water, how cold-climate mammals keep heat, how light shapes where organisms live, and how hibernation and aestivation carry animals through bad seasons.",
  whyItMatters:
    "8 UP Board questions, all from 2023. Adaptations of desert plants and animals are asked three times and adaptations in general twice. The board also asks Allen's rule as an MCQ, how light affects the distribution of plants and animals, and the difference between hibernation and aestivation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "upbop-desert",
      name: "Adaptations of desert plants and animals, and Allen's rule",
      intuition:
        "An adaptation is any feature that helps an organism survive and reproduce in its habitat. In a desert the problem is water: plants cut their water loss and store what they get, and animals make and keep water inside the body. In the cold the problem is heat, and mammals keep their exposed parts short.",
      definition:
        "- An **adaptation** is any attribute of an organism (morphological, physiological or behavioural) that enables it to **survive and reproduce** in its habitat. Many adaptations have evolved over a long time and are genetically fixed.\n" +
        "- **Desert plants (xerophytes)** have a **thick cuticle** on their leaf surfaces and their **stomata arranged in deep pits** to minimise water loss through transpiration.\n" +
        "- They have a special photosynthetic pathway (**CAM**) that lets their stomata stay **closed during the day**.\n" +
        "- Some desert plants, such as **Opuntia**, have **no leaves**: they are reduced to **spines**, and photosynthesis is done by **flattened stems**. Deep or widespread roots and water-storing tissues help too.\n" +
        "- **Desert animals**: the **kangaroo rat** of the Arizona desert meets all its water needs through the **internal oxidation of fat** (water is a by-product) and can **concentrate its urine** so that very little water is lost.\n" +
        "- **Allen's rule**: mammals from **colder climates** generally have **shorter ears and limbs**, which minimises heat loss. Seals of polar seas have a thick layer of fat, **blubber**, below the skin as insulation.",
      table: {
        columns: ["Organism", "Adaptation", "What it does"],
        rows: [
          { cells: ["Desert plants", "Thick cuticle, stomata in deep pits", "Cut water loss by transpiration"] },
          { cells: ["Desert plants", "CAM pathway", "Stomata closed in the day"] },
          { cells: ["Opuntia", "Leaves as spines, flat green stems", "Photosynthesis with little water loss"] },
          { cells: ["Kangaroo rat", "Water from fat oxidation, concentrated urine", "Survives without drinking"] },
          { cells: ["Cold-climate mammals", "Shorter ears and limbs (Allen's rule)", "Less heat loss"] },
          { cells: ["Seals", "Blubber", "Insulation in polar seas"] },
        ],
      },
      selfCheckExample: {
        prompt: "Two related foxes are compared: one from a hot desert has long ears, one from the Arctic has short ears. Which rule explains this, and why?",
        steps: [
          "Allen's rule says mammals of colder climates have shorter ears and limbs.",
          "Shorter appendages expose less surface, so less body heat is lost in the cold; long ears in the desert help lose heat.",
        ],
        answer: "Allen's rule: short ears reduce heat loss in the cold",
      },
      practiceSet: [
        { prompt: "How does the kangaroo rat get water without drinking?", answer: "By the internal oxidation of fat, which gives water as a by-product; it also concentrates its urine" },
        { prompt: "In Opuntia, which part carries out photosynthesis?", answer: "The flattened stem; the leaves are reduced to spines" },
        { prompt: "Why are the stomata of desert plants placed in deep pits?", answer: "To reduce water loss by transpiration" },
      ],
      pyqExampleId: "4a5641bd-d14c-4f89-8854-b4cbc7339dc4",
      traps: [
        {
          title: "CAM plants close their stomata by day",
          body: "In CAM plants the stomata open at night and stay closed during the hot day. Saying they open in the day reverses the adaptation.",
        },
        {
          title: "Allen's rule is about appendages",
          body: "Allen's rule concerns ears and limbs, which are shorter in colder climates. It is not about the thickness of fur or fat.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "upbop-lightsleep",
      name: "Light and distribution, hibernation and aestivation",
      intuition:
        "Light decides who can live where: shade plants under a forest canopy, red algae deep in the sea. And when a season is too harsh to bear, some animals simply switch off for a while, sleeping through the cold winter or the hot dry summer.",
      definition:
        "- Plants need **sunlight** for photosynthesis. Many small plants (herbs and shrubs) of forests are adapted to photosynthesise optimally under **very low light**, because tall trees overshadow them.\n" +
        "- Many plants depend on sunlight for **photoperiodism** (flowering in response to day length). Animals use the daily and seasonal changes in light for **foraging, reproduction and migration**.\n" +
        "- The **quality** of light changes with depth in the sea, so the **green, brown and red algae** live at different depths; **red algae** live deepest.\n" +
        "- **Hibernation** (winter sleep): animals such as **bears** escape the cold winter by a long period of inactivity.\n" +
        "- **Aestivation** (summer sleep): some **snails and fish** go into inactivity to avoid summer problems of **heat and desiccation**.\n" +
        "- Under unfavourable conditions many **zooplankton** in lakes and ponds enter **diapause**, a stage of suspended development.",
      table: {
        columns: ["Feature", "Hibernation", "Aestivation"],
        rows: [
          { cells: ["Season", "Winter", "Summer"] },
          { cells: ["Escapes", "Cold", "Heat and desiccation"] },
          { cells: ["Examples", "Bears, some frogs", "Snails, lungfish"] },
        ],
      },
      selfCheckExample: {
        prompt: "In a pond that dries up each summer, a snail seals itself in its shell and stays inactive until the rains. What is this, and how does it differ from what a bear does in winter?",
        steps: [
          "Inactivity to avoid summer heat and desiccation is aestivation.",
          "A bear's long winter inactivity, to escape the cold, is hibernation.",
        ],
        answer: "Aestivation (summer sleep); the bear hibernates (winter sleep)",
      },
      practiceSet: [
        { prompt: "Which algae live deepest in the sea, and why?", answer: "Red algae; their pigments can use the light that reaches great depths" },
        { prompt: "What is diapause?", answer: "A stage of suspended development, as in zooplankton under unfavourable conditions" },
        { prompt: "Why are forest herbs adapted to low light?", answer: "Tall canopy trees overshadow them" },
      ],
      pyqExampleId: "d2f9dcb4-792a-4567-98e8-a377a37c644b",
      traps: [
        {
          title: "Winter is hibernation, summer is aestivation",
          body: "The two are easily swapped. Hibernation escapes winter cold; aestivation escapes summer heat and drying.",
        },
        {
          title: "Light quality, not only quantity",
          body: "Algae are sorted by depth because the kind of light changes with depth, not only its amount.",
        },
      ],
    },
  ],
};

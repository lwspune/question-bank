import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_OP_ADAPTATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptation",
  title: "Adaptation: Desert Plants, Cold Climates and Behaviour",
  oneLineDefinition:
    "Physiological, structural and behavioural features that let an organism survive and reproduce in its habitat: desert plants, mammals of cold climates, and desert lizards.",
  whyItMatters:
    "The 2026 board paper asked hibernation against aestivation with two behavioural adaptations of desert animals, and the exercise asks short notes on desert animals, plants facing water scarcity and behavioural adaptations. Three examples per heading answer all of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbop-adaptations",
      name: "Adaptations to water scarcity, cold and heat",
      intuition:
        "Every adaptation solves one problem. In a desert the problem is losing water, so plants waxproof their leaves, hide their stomata and open them only at night. In the cold the problem is losing heat, so mammals shrink the parts that stick out and wrap themselves in fat.",
      definition:
        "An **adaptation** is any attribute of an organism (morphological, physiological or behavioural) that lets it survive and reproduce in its habitat. Some organisms respond by physiological adjustments, others behaviourally (like migration).\n\n" +
        "Plants facing water scarcity (desert plants):\n" +
        "- A **thick cuticle** on the leaf surface and **stomata in deep pits** (sunken stomata) to cut water loss by transpiration.\n" +
        "- The **CAM** pathway (Crassulacean acid metabolism), which lets the stomata stay **closed during the day**.\n" +
        "- In *Opuntia*, leaves are reduced to **spines**, and flattened stems take over photosynthesis.\n\n" +
        "Animals of cold climates:\n" +
        "- **Allen's rule:** mammals of colder climates have a **shorter snout, ears, tail and limbs**, which cuts the loss of body heat.\n" +
        "- In polar seas, **seals** have a thick layer of fat (**blubber**) under the skin as an insulator.\n\n" +
        "Behavioural adaptations (desert animals):\n" +
        "- **Desert lizards** keep their body temperature fairly constant by behaviour: they **bask in the sun** when their temperature drops and **move into shade** when the air heats up.\n" +
        "- Some species **burrow into the sand** to escape the heat.\n" +
        "- Many birds **migrate** in winter, and some animals **aestivate** through the summer.",
      table: {
        columns: ["Problem", "Organism", "Adaptation"],
        rows: [
          {
            cells: ["Water loss", "Desert plants", "Thick cuticle, sunken stomata, CAM, leaves as spines (Opuntia)"],
            pyqExampleId: "671623ba-03d5-4810-b541-c5402669c9d7",
          },
          { cells: ["Heat loss", "Mammals of cold climates", "Short snout, ears, tail and limbs (Allen's rule)"] },
          { cells: ["Heat loss in water", "Seals", "Blubber under the skin"] },
          { cells: ["Daily heat and cold", "Desert lizards", "Bask in sun, move to shade, burrow into sand"] },
        ],
      },
      pyqExampleId: "b1f96c14-ec99-4c54-920b-44b1d564f90b",
      selfCheckExample: {
        prompt: "Why do the stomata of a CAM plant stay closed during the day?",
        steps: [
          "Desert days are hot and dry, so open stomata would lose a lot of water.",
          "CAM lets the plant take in carbon dioxide at night and close the stomata by day.",
        ],
        answer: "To cut water loss by transpiration in the heat of the day; CAM lets the plant fix carbon dioxide taken in at night.",
      },
      practiceSet: [
        { prompt: "State Allen's rule.", answer: "Mammals from colder climates have shorter snout, ears, tail and limbs, to minimise the loss of body heat" },
        { prompt: "What is blubber?", answer: "A thick layer of fat below the skin of seals in polar seas, which insulates against heat loss" },
        { prompt: "In Opuntia, which organ carries out photosynthesis?", answer: "The flattened stem; the leaves are reduced to spines" },
        { prompt: "Give two behavioural adaptations of desert lizards.", answer: "They bask in the sun when cold and move into shade when hot; some burrow into the sand" },
      ],
      traps: [
        {
          title: "Behavioural means what the animal does",
          body: "For behavioural adaptations write actions (basking, moving into shade, burrowing, migrating). A thick cuticle or blubber is a structural feature, not behaviour.",
        },
        {
          title: "Allen's rule is about body parts sticking out",
          body: "Allen's rule names **shorter** snout, ears, tail and limbs in **cold** climates. It does not say the animals are bigger overall.",
        },
      ],
    },
  ],
};

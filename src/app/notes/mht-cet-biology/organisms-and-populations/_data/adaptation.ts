import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_OP_ADAPTATION_NOTE: SubtopicNote = {
  subtopicName: "Adaptation",
  title: "Adaptation: Responses to Stress, Salt Glands and Desert Life",
  oneLineDefinition:
    "The four ways an organism meets a stressful environment (regulate, conform, migrate, suspend), how sea animals deal with salt, and the structural and behavioural adaptations of desert plants and animals.",
  whyItMatters:
    "13 questions, two from the 2025 shifts and eleven from 2026, all EASY but one. Five are on desert life: Opuntia's spines and green stem (twice), the thick cuticle and sunken stomata, the basking lizard as a behavioural adaptation (twice) and what the word adaptation means. Four are on the responses to stress: conformers, hibernation, which one is not a way to suspend activity, and poikilotherms as conformers. Four are on salt in the sea: osmoconformers, which animals carry salt glands, and a statement check on osmoregulation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbopad-responses",
      name: "Regulate, conform, migrate or suspend",
      intuition:
        "When the weather turns harsh, an organism has four choices. It can spend energy to keep its insides steady, let its insides drift with the outside, travel somewhere kinder for a while, or slow its body almost to a stop until the bad season passes. Every question here names one of the four.",
      definition:
        "- Many species have evolved a fairly constant **internal environment** (**homeostasis**) so that their body reactions run at the best rate.\n" +
        "- **Regulate:** keep the body temperature and osmotic concentration constant by physiological and behavioural means. **All birds and mammals** regulate (thermoregulation and osmoregulation).\n" +
        "- **Conform:** most animals and plants cannot hold their internal environment constant. Their body temperature changes with the surroundings, and in water animals the osmotic concentration of the body fluids follows that of the water. These are **conformers**. Most **poikilothermic** (cold-blooded) animals are thermoconformers, so they **cannot** keep a constant body temperature.\n" +
        "- Some species regulate only within a limited range and **conform** beyond it.\n" +
        "- **Migrate:** move away for a time to a more hospitable place and **return** when the stress is over. Many birds make long migrations in winter.\n" +
        "- **Suspend:** lower the metabolic activity and wait. Seeds go into **dormancy** and germinate when moisture and temperature suit them. An animal that **cannot migrate** may **hibernate** in winter (polar bear). Some snails and fish **aestivate** to avoid the summer heat.",
      table: {
        columns: ["Response", "What the organism does", "Example"],
        rows: [
          { cells: ["Regulate", "Keeps body temperature and osmotic concentration constant", "All birds and mammals"] },
          {
            cells: ["Conform", "Lets body temperature and osmotic concentration change with the surroundings", "Most animals and plants"],
            pyqExampleId: "ec9f2793-6d6e-4f7e-8b89-61e936b8fe69",
          },
          {
            cells: ["Migrate", "Moves to a kinder place and returns later", "Birds flying away for the winter"],
            pyqExampleId: "e7920029-6664-4e4e-93c1-f923a5358eb3",
          },
          {
            cells: ["Suspend", "Lowers metabolism and rests through the stress", "Seed dormancy; polar bear hibernation; snail aestivation"],
            pyqExampleId: "4138db5c-f86f-49e2-a581-42866bd6cbab",
          },
        ],
        caption: "Hibernation is the winter rest and aestivation the summer rest.",
      },
      pyqExampleId: "118d6fb4-1687-4ec4-aa56-a5f0b1f5b065",
      selfCheckExample: {
        prompt: "A land snail seals its shell and stays inactive under a stone through the hottest weeks of May. Which of the four responses is this, and what is it called?",
        steps: [
          "The snail neither leaves nor keeps working normally; it slows down and waits.",
          "A rest through the summer heat has its own name.",
        ],
        answer: "Suspend; this summer rest is aestivation.",
      },
      practiceSet: [
        { prompt: "Which animals are able to regulate their body temperature and osmotic concentration?", answer: "All birds and mammals" },
        { prompt: "How do seeds tide over a period of stress?", answer: "By lowering their metabolic activity and going into dormancy, then germinating when moisture and temperature are favourable" },
        { prompt: "What is the difference between migrating and suspending activity?", answer: "A migrating organism moves away to a better place and returns; a suspending organism stays and lowers its metabolism" },
        { prompt: "Do most cold-blooded (poikilothermic) animals regulate or conform?", answer: "They conform: their body temperature changes with the surroundings" },
      ],
      traps: [
        {
          title: "Migration is not suspension",
          body: "Dormancy, hibernation and aestivation all **suspend** activity. Moving to a better place is **migration**, the odd one out in a \"which is not suspend\" question.",
        },
        {
          title: "Conformers change, regulators stay constant",
          body: "The option \"body temperature and osmotic concentration remain constant\" describes a **regulator**. A **conformer** lets both change with the surroundings.",
        },
        {
          title: "A true assertion can carry a false reason",
          body: "Most poikilotherms are conformers, which is true. The reason that they \"maintain a constant body temperature\" is false: that is exactly what a conformer cannot do.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopad-salt",
      name: "Osmoconformers and salt glands in the sea",
      intuition:
        "If your blood were already as salty as the sea, living in the sea would cost you nothing: that is an osmoconformer. A seabird or a sea turtle swallows sea water with its food, so it collects extra salt and needs a pump to throw it out. That pump is a salt gland.",
      definition:
        "- **Osmoconformers** keep their body fluids **iso-osmotic** (of the same osmotic concentration) with the water around them.\n" +
        "- **Most marine organisms are osmoconformers**, because their body fluids and sea water are already iso-osmotic.\n" +
        "- **Freshwater and land organisms are osmoregulators**: they must hold their body fluids different from the surroundings.\n" +
        "- Marine birds and reptiles take in extra salt and remove it through **salt-secreting glands**. **Marine birds** such as the **albatross** have special salt glands near the **nostrils**. **Sea turtles** and **marine iguanas** also have salt glands.\n" +
        "- **Sea clams** have **no** salt glands; mammals such as **whales** have none either.",
      table: {
        columns: ["Animal", "Salt glands", "Kind of animal"],
        rows: [
          { cells: ["Albatross", "Yes, near the nostrils", "Marine bird"] },
          {
            cells: ["Sea turtle", "Yes", "Marine reptile"],
            pyqExampleId: "bea1379e-9ace-478e-bda0-c9cf08d7f945",
          },
          { cells: ["Marine iguana", "Yes", "Marine reptile"] },
          { cells: ["Sea clam", "No", "Marine mollusc"] },
          { cells: ["Whale", "No", "Marine mammal"] },
        ],
      },
      pyqExampleId: "30d1c273-9341-4988-8050-9aca62baccd7",
      selfCheckExample: {
        prompt: "A river fish keeps its blood much saltier than the water around it. Is it an osmoconformer or an osmoregulator?",
        steps: [
          "River water is under 5 ppt salt, so the fish's blood is not iso-osmotic with it.",
          "Holding the body fluids different from the surroundings is regulation.",
        ],
        answer: "An osmoregulator.",
      },
      practiceSet: [
        { prompt: "What does iso-osmotic mean?", answer: "Having the same osmotic concentration as the surroundings" },
        { prompt: "Why are most marine organisms osmoconformers?", answer: "Their body fluids and sea water are iso-osmotic" },
        { prompt: "Where are the salt glands of marine birds such as the albatross?", answer: "Near the nostrils" },
        { prompt: "Are land animals osmoconformers or osmoregulators?", answer: "Osmoregulators" },
      ],
      traps: [
        {
          title: "Clams have no salt glands",
          body: "Birds and reptiles of the sea have salt glands; a **sea clam** does not, so it is the answer to \"absent in\". Do not pick the albatross because birds seem out of place in a sea list.",
        },
        {
          title: "Both reptiles, not one",
          body: "**Sea turtles and marine iguanas both** have salt glands. An option naming only one of them is incomplete, and one pairing a **whale** with a turtle is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbopad-desert",
      name: "Adaptations of desert plants and animals",
      intuition:
        "In the desert the enemy is water loss by day and heat. A plant cannot move, so it changes its build: waxy skin, hidden pores, no broad leaves. A lizard can move, so it solves the same problem by what it does: sun in the cold morning, shade at noon.",
      definition:
        "- An **adaptation** is any **morphological, physiological or behavioural** attribute of an organism that lets it **survive and reproduce** in its habitat.\n" +
        "- Desert plants have a **thick cuticle** on the leaf surface and **stomata in deep pits** (sunken stomata), cutting water loss by transpiration.\n" +
        "- Many follow the **CAM** pathway (Crassulacean acid metabolism), which lets the stomata stay **closed in the daytime**.\n" +
        "- In **Opuntia** the leaves are **reduced to spines**, and the **flattened green stem** (phylloclade) takes over **photosynthesis**. The spines do not photosynthesise.\n" +
        "- **Desert lizards** keep their body temperature fairly steady by **behaviour**: they **bask in the sun** when their temperature falls below the comfort zone and **move into shade** as the air heats up. Some species **burrow into the sand**.\n" +
        "- In the cold, mammals have a **shorter snout, ears, tail and limbs** (**Allen's rule**), and **seals** carry a thick layer of fat (**blubber**) as an insulator.",
      table: {
        columns: ["Organism", "Adaptation", "Kind"],
        rows: [
          {
            cells: ["Desert plants", "Thick cuticle and sunken stomata", "Morphological"],
            pyqExampleId: "39e6a45d-c798-46c2-8684-a3f2ba228f62",
          },
          { cells: ["CAM plants", "Stomata closed by day, opened at night", "Physiological"] },
          { cells: ["Opuntia", "Leaves as spines; flat green stem makes food", "Morphological"] },
          {
            cells: ["Desert lizards", "Bask in the sun, move into shade, burrow", "Behavioural"],
            pyqExampleId: "b4947be4-3310-4fea-b73e-8f804f778048",
          },
          { cells: ["Seals", "Blubber under the skin", "Morphological"] },
        ],
        caption: "Behavioural means something the animal does; morphological means something in its build.",
      },
      pyqExampleId: "34fc19a9-6169-4bed-8c5f-04773ad4132f",
      selfCheckExample: {
        prompt: "A desert fox has long ears that lose heat, while an arctic fox has short ears. Which rule explains the arctic fox's short ears?",
        steps: [
          "Body parts that stick out lose heat.",
          "Mammals of cold places have shorter parts to keep heat in.",
        ],
        answer: "Allen's rule.",
      },
      practiceSet: [
        { prompt: "Why are the stomata of many desert plants sunk in deep pits?", answer: "To cut the loss of water by transpiration" },
        { prompt: "Which pathway lets a desert plant keep its stomata closed in the daytime?", answer: "CAM (Crassulacean acid metabolism)" },
        { prompt: "What keeps a seal warm in the polar seas?", answer: "A thick layer of fat (blubber) under the skin" },
        { prompt: "A desert lizard hides in a burrow at noon. What kind of adaptation is this?", answer: "Behavioural" },
      ],
      traps: [
        {
          title: "Opuntia's stem photosynthesises, not its spines",
          body: "The leaves of Opuntia are **reduced to spines** to save water. Photosynthesis is done by the **flattened green stem**. A statement giving the spines or the leaves the job of photosynthesis is the false one.",
        },
        {
          title: "Basking is behaviour",
          body: "Moving into the sun or the shade is something the lizard **does**, so it is a **behavioural** adaptation. Physiological and biochemical are tempting because body temperature is involved, but nothing inside the body changes its working.",
        },
        {
          title: "Adaptation is the general word",
          body: "The features that let an organism survive and reproduce in its habitat are **adaptations**. Hibernation, aestivation and emigration are single responses, not the general name.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_LP_HETEROTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Heterotrophic Nutrition: Amoeba, Paramecium and Human Digestion",
  oneLineDefinition:
    "Animals cannot make their own food, so they take it in and digest it: Amoeba in a food vacuole, humans along a long alimentary canal with a juice at each stage.",
  whyItMatters:
    "7 questions, the busiest page of the chapter. The long answer came from here in 2023, 2025 and 2026: define digestion with the role of pancreatic juice, the nutrition of Amoeba or Paramecium with one enzyme and the villi or the tiger's short intestine, and the labelled digestive system. A short answer in 2026 asked the role of saliva, and two blanks (2023, 2026) wanted salivary amylase and the food vacuole.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtslp-one-cell-feeders",
      name: "How Amoeba and Paramecium feed",
      intuition:
        "A one-celled animal has no mouth or stomach, so the single cell does every job itself. Amoeba wraps itself round a food particle like a hand closing over a ball. Paramecium has a fixed shape, so it waits at one spot and its hair-like cilia sweep the food in.",
      definition:
        "- **Heterotrophs** cannot make food; they take in food made by others. Animals and fungi are heterotrophs.\n" +
        "- Some break food down outside the body and absorb it (bread mould, yeast, mushrooms). Some take whole food in and digest it inside. Some feed on a living host without killing it, which is **parasitic** nutrition (cuscuta, ticks, lice, leeches, tapeworms).\n" +
        "- **Amoeba:** puts out temporary finger-like extensions of its cell surface (pseudopodia). They fuse over the food particle and form a **food vacuole**. Food is broken down inside the vacuole and diffuses into the cytoplasm; the undigested matter moves to the cell surface and is thrown out.\n" +
        "- **Paramecium:** the cell has a definite shape, and food is taken in at **one specific spot**. Cilia covering the whole cell move the food to that spot.",
      table: {
        columns: ["Point", "Amoeba", "Paramecium"],
        rows: [
          { cells: ["Shape of the cell", "No fixed shape", "A definite shape"] },
          { cells: ["Where food enters", "Anywhere on the surface", "At one specific spot"] },
          { cells: ["What brings the food in", "Finger-like pseudopodia", "Beating cilia"] },
          { cells: ["Where food is digested", "Inside a food vacuole", "Inside a food vacuole"] },
        ],
      },
      practiceSet: [
        { prompt: "What do the pseudopodia of Amoeba form when they fuse over a food particle?", answer: "A food vacuole" },
        { prompt: "What moves food towards the feeding spot of Paramecium?", answer: "The cilia on its surface" },
        { prompt: "Give one example of a plant that is a parasite.", answer: "Cuscuta (amar-bel)" },
      ],
      pyqExampleId: "c0c92b01-ae7b-4352-98f8-bc5349a9dc4f",
      traps: [
        {
          title: "Paramecium given pseudopodia",
          body: "Pseudopodia belong to Amoeba. Paramecium keeps its shape and uses cilia. Swapping the two in a written answer costs the whole part.",
        },
        {
          title: "Undigested food left inside",
          body: "Finish the Amoeba answer: the matter that cannot be digested is moved to the surface and thrown out. Stopping at the food vacuole leaves the answer half done.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtslp-juices-of-the-canal",
      name: "The juice at each part of the alimentary canal",
      intuition:
        "The alimentary canal is a long tube with a work station at each stop. Food is chewed and wetted in the mouth, churned in acid in the stomach, finished off in the small intestine, and dried out in the large intestine before it leaves.",
      definition:
        "- **Digestion:** breaking large, complex food into small, soluble molecules that the body can absorb.\n" +
        "- **Mouth:** teeth crush the food. Saliva wets it so it slides down easily, and its enzyme **salivary amylase** breaks starch into simple sugar.\n" +
        "- **Oesophagus:** muscles of the wall push food down by rhythmic **peristaltic movements**, which go on all along the gut.\n" +
        "- **Stomach:** gastric glands release **hydrochloric acid** (makes the medium acidic so pepsin can act), **pepsin** (digests proteins) and **mucus** (protects the stomach lining from the acid).\n" +
        "- **Liver:** its **bile juice** makes the acidic food alkaline and breaks large fat globules into small ones.\n" +
        "- **Pancreas:** pancreatic juice carries **trypsin** for proteins and **lipase** for the emulsified fats.\n" +
        "- **Small intestine:** intestinal juice finishes the job: proteins to amino acids, complex carbohydrates to glucose, fats to fatty acids and glycerol.",
      table: {
        columns: ["Juice", "Made by", "What it acts on"],
        rows: [
          { cells: ["Saliva (salivary amylase)", "Salivary glands", "Starch, into simple sugar"] },
          { cells: ["Gastric juice (pepsin, HCl, mucus)", "Gastric glands in the stomach wall", "Proteins"] },
          { cells: ["Bile", "Liver", "Large fat globules, broken into small ones"] },
          { cells: ["Pancreatic juice (trypsin, lipase)", "Pancreas", "Proteins and emulsified fats"] },
          { cells: ["Intestinal juice", "Glands in the wall of the small intestine", "Finishes proteins, carbohydrates and fats"] },
        ],
      },
      practiceSet: [
        { prompt: "Which enzyme of the stomach digests proteins?", answer: "Pepsin" },
        { prompt: "What protects the inner lining of the stomach from its own acid?", answer: "Mucus" },
        { prompt: "Into what does intestinal juice finally break fats?", answer: "Fatty acids and glycerol" },
        { prompt: "Which juice makes the acidic food from the stomach alkaline?", answer: "Bile juice from the liver" },
      ],
      pyqExampleId: "17cf5a21-5ec4-4869-b9a0-94a3a457318e",
      traps: [
        {
          title: "Bile called an enzyme",
          body: "Bile contains no digestive enzyme. It makes the food alkaline and breaks fat into small globules so that lipase can work faster.",
        },
        {
          title: "Pepsin and trypsin mixed up",
          body: "Both digest proteins, but pepsin comes from the gastric glands of the STOMACH and trypsin from the PANCREAS. The board has asked for each one by name.",
        },
        {
          title: "Digestive system drawn with missing glands",
          body: "A labelled digestive system needs the liver, gall bladder and pancreas as well as the tube itself: mouth, oesophagus, stomach, small intestine, large intestine, rectum and anus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtslp-villi-and-gut-length",
      name: "Absorption in the small intestine",
      intuition:
        "A bath towel soaks up more water than a smooth plastic sheet of the same size, because its loops give it far more surface. The inner wall of the small intestine is folded into millions of tiny loops, the villi, for the same reason.",
      definition:
        "- The **small intestine** is the longest part of the alimentary canal. It fits inside the belly because it is coiled a great deal.\n" +
        "- It is the site of the **complete digestion** of carbohydrates, proteins and fats.\n" +
        "- Its inner lining has many finger-like **villi**. They increase the surface area for absorption.\n" +
        "- The villi are richly supplied with **blood vessels**, which carry the absorbed food to every cell, for energy, new tissue and repair.\n" +
        "- Its length suits the diet: grass-eaters need a **longer** small intestine to digest cellulose; meat is easier to digest, so a tiger has a **shorter** one.\n" +
        "- The large intestine absorbs extra water; the rest leaves through the anus, controlled by the anal sphincter.",
      authoredExample: {
        prompt: "A goat eats only leaves and grass, and a lion eats only meat. Which of them would you expect to have the longer small intestine? Give the reason.",
        steps: [
          "Leaves and grass contain cellulose, which is hard to digest.",
          "Cellulose needs a long time and a long tube to be digested.",
          "Meat is easier to digest, so a meat-eater manages with a shorter tube.",
        ],
        answer: "The goat, because a grass-eater needs a longer small intestine to digest cellulose",
      },
      selfCheckExample: {
        prompt: "The small intestine is much longer than the belly is tall. How does it fit, and why is its great length useful?",
        steps: [
          "The small intestine is coiled many times, so it packs into a small space.",
          "A long tube with villi gives a huge surface over which digested food is absorbed.",
        ],
        answer: "It is tightly coiled; its length and villi give a large surface for absorption",
      },
      practiceSet: [
        { prompt: "What are villi?", answer: "Finger-like projections of the inner lining of the small intestine" },
        { prompt: "How do the villi pass absorbed food to the rest of the body?", answer: "Through the many blood vessels inside them" },
        { prompt: "Where is the digestion of carbohydrates, proteins and fats completed?", answer: "In the small intestine" },
        { prompt: "Which part of the alimentary canal absorbs extra water from undigested food?", answer: "The large intestine" },
      ],
      pyqExampleId: "ae2b3c66-deff-40b1-9e66-a19219b24290",
      traps: [
        {
          title: "Villi said to digest food",
          body: "Villi ABSORB food that is already digested. Their job is a large surface and a rich blood supply, not making enzymes.",
        },
        {
          title: "Tiger given a long intestine",
          body: "It is the other way round: the plant-eater has the long small intestine for cellulose, the meat-eating tiger a short one.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_LP_DIGESTION_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Heterotrophic Nutrition and Human Digestion",
  oneLineDefinition:
    "Heterotrophs take food made by others; in humans the alimentary canal, helped by the salivary glands, liver and pancreas, breaks food down with enzymes into small molecules that are absorbed in the small intestine.",
  whyItMatters:
    "12 questions. The long answer is the human digestive system or alimentary canal with a diagram, asked three times in 2025. The 2026 paper went to MCQs instead: where the canal begins, its largest part (twice), the enzyme for protein, the acid in the stomach and the organ that makes bile, plus a note on saliva. Two MCQs on heterotrophs come down to fungi (2025, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "utslp-heterotrophic",
      name: "Kinds of heterotrophic nutrition",
      intuition:
        "Heterotrophs all eat food made by others, but in different ways: some swallow it whole, some soak it up from rotting matter, and some live on another living thing.",
      definition:
        "- **Heterotrophs** cannot make their own food; they have no chlorophyll.\n" +
        "- **Amoeba** takes in food by pushing out finger-like **pseudopodia** that surround it, forming a food vacuole where it is digested.",
      table: {
        columns: ["Kind", "How food is obtained", "Examples"],
        rows: [
          { cells: ["Saprophytic", "Breaks down dead and decaying matter outside the body and absorbs it", "Fungi (bread mould, mushroom), many bacteria"] },
          { cells: ["Parasitic", "Takes food from a living host, harming it", "Cuscuta (amarbel), tapeworm, lice"] },
          { cells: ["Holozoic", "Takes in whole food and digests it inside the body", "Amoeba, humans, cow"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of nutrition does a mushroom have?", answer: "Saprophytic (heterotrophic)" },
        { prompt: "Name a plant that is a parasite.", answer: "Cuscuta (amarbel)" },
        { prompt: "How does Amoeba capture its food?", answer: "With pseudopodia, which surround the food and form a food vacuole" },
      ],
      pyqExampleId: "8121b744-0554-4e83-9707-92d21d269958",
      traps: [
        {
          title: "Fungi taken as plants",
          body: "Fungi have no chlorophyll, so they cannot photosynthesise. They are heterotrophs, unlike grass or a mango tree.",
        },
        {
          title: "Chemosynthetic as a choice",
          body: "Chemosynthesis is a kind of autotrophic nutrition in some bacteria. Fungi are heterotrophic (saprophytic).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-digestion",
      name: "The human alimentary canal",
      intuition:
        "Food is too big to pass into blood. The alimentary canal is a long disassembly line: each station cuts the food into smaller pieces, until only molecules small enough to cross the gut wall are left.",
      definition:
        "- **Digestion:** the breaking down of complex, insoluble food into simple, soluble substances that can be absorbed into the blood.\n" +
        "- The **alimentary canal** runs from the **mouth** to the **anus**. Its muscles push the food along by rhythmic contraction (**peristalsis**).\n" +
        "- The **small intestine** is its longest part (about 6 to 7 m, coiled). Its inner wall has finger-like **villi** that give a large surface for absorption. Digestion is completed here.\n" +
        "- The diagram labels the mouth, salivary glands, oesophagus, liver, gall bladder, stomach, pancreas, small intestine, large intestine and anus.",
      table: {
        columns: ["Part", "What happens"],
        rows: [
          { cells: ["Mouth", "Teeth chew; saliva starts starch digestion"] },
          { cells: ["Oesophagus", "Carries food to the stomach by peristalsis"] },
          { cells: ["Stomach", "Churns food with gastric juice; protein digestion begins"] },
          { cells: ["Small intestine", "Bile and pancreatic juice act; digestion completed; absorption through villi"] },
          { cells: ["Large intestine", "Absorbs water from undigested food"] },
          { cells: ["Anus", "Removes the waste (egestion)"] },
        ],
      },
      practiceSet: [
        { prompt: "What is peristalsis?", answer: "Rhythmic contraction of the gut muscles that pushes food along" },
        { prompt: "Where is digested food absorbed?", answer: "Through the villi of the small intestine" },
        { prompt: "What does the large intestine absorb?", answer: "Water" },
      ],
      pyqExampleId: "89da40af-99d1-49c8-83f6-8d8e27184e1e",
      traps: [
        {
          title: "The liver as part of the canal",
          body: "The liver and pancreas are digestive GLANDS that pour juices in; they are not part of the alimentary canal itself.",
        },
        {
          title: "Stomach as the largest part",
          body: "The stomach is the widest bag, but the small intestine is the longest and largest part of the canal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utslp-enzymes",
      name: "Digestive juices and enzymes",
      intuition:
        "Each enzyme is a specialist with one job: amylase cuts starch, pepsin cuts protein, lipase cuts fat. The juices also set the right conditions, acid in the stomach and alkaline in the intestine.",
      definition:
        "- **Saliva:** moistens food so it is easy to swallow, and its **salivary amylase** breaks starch into sugar (maltose). Starch digestion begins in the mouth.\n" +
        "- **Gastric juice:** **hydrochloric acid** makes the medium acidic and kills germs; **pepsin** digests proteins; **mucus** protects the stomach wall from the acid.\n" +
        "- **Bile** is made by the **liver** and stored in the gall bladder. It makes the food alkaline and breaks fat into small droplets (emulsification). It has no enzyme.\n" +
        "- **Pancreatic juice:** trypsin (proteins), lipase (emulsified fats), amylase (starch).\n" +
        "- **Final products:** proteins to amino acids, carbohydrates to glucose, fats to fatty acids and glycerol.",
      table: {
        columns: ["Juice", "Made by", "Main enzyme or part", "Acts on"],
        rows: [
          { cells: ["Saliva", "Salivary glands", "Salivary amylase", "Starch"] },
          { cells: ["Gastric juice", "Gastric glands (stomach)", "Pepsin, HCl", "Proteins"] },
          { cells: ["Bile", "Liver", "Bile salts (no enzyme)", "Fats (emulsified)"] },
          { cells: ["Pancreatic juice", "Pancreas", "Trypsin, lipase, amylase", "Proteins, fats, starch"] },
        ],
      },
      practiceSet: [
        { prompt: "Which enzyme in saliva digests starch?", answer: "Salivary amylase" },
        { prompt: "Name the acid made in the stomach.", answer: "Hydrochloric acid" },
        { prompt: "What does bile do to fats?", answer: "Breaks them into small droplets (emulsifies them)" },
      ],
      pyqExampleId: "b0ed89ff-032a-478a-a286-a2aa572e5fc2",
      traps: [
        {
          title: "Bile made in the gall bladder",
          body: "The LIVER makes bile; the gall bladder only stores it. The MCQ offers gall bladder first.",
        },
        {
          title: "Amylase for protein",
          body: "Amylase is for starch, lipase for fat, PEPSIN and trypsin for protein. Match the enzyme to its food.",
        },
      ],
    },
  ],
};

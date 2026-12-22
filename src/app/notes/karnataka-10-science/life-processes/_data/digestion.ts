import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_LP_DIGESTION_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Digestion in Human Beings",
  oneLineDefinition:
    "Food is broken down step by step along the alimentary canal: starch in the mouth, proteins in the stomach, and the complete digestion of carbohydrates, proteins and fats in the small intestine, where the digested food is absorbed.",
  whyItMatters:
    "3 questions. In 2023 a long answer asked digestion in the stomach and the small intestine. In 2025 the paper asked the roles of trypsin, amylase and lipase, and a 2026 MCQ asked the order in which three enzymes act as food moves along.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktslp-gut",
      name: "Along the alimentary canal",
      intuition:
        "Think of the gut as a factory line. Each station adds its own juice and does one job, and the food moves on by waves of muscle squeezing, called peristalsis.",
      definition:
        "- **Heterotrophs** cannot make their own food; they take it in and break it down. Fungi such as bread mould break food down outside the body and then absorb it.\n" +
        "- **Mouth:** teeth crush the food; saliva from the salivary glands wets it and its **salivary amylase** breaks starch into simple sugar.\n" +
        "- **Stomach:** gastric glands release **hydrochloric acid**, **pepsin** and **mucus**. The acid makes the medium acidic so pepsin can act on proteins; mucus protects the stomach lining from the acid. A sphincter muscle lets food into the small intestine in small amounts.\n" +
        "- **Small intestine:** the longest part of the canal, the site of **complete digestion**. Bile from the liver makes the food alkaline and breaks fat into small globules. Pancreatic juice brings trypsin and lipase. Intestinal juice finishes the job: proteins to **amino acids**, complex carbohydrates to **glucose**, fats to **fatty acids and glycerol**.\n" +
        "- **Villi**, finger-like projections of the small intestine lining, increase the surface for absorption; their blood vessels carry the food to every cell.\n" +
        "- **Large intestine:** absorbs more water; the rest leaves through the anus, controlled by the anal sphincter.",
      table: {
        columns: ["Part", "Juice or secretion", "What it does"],
        rows: [
          { cells: ["Mouth", "Saliva (salivary amylase)", "Starch to simple sugar"] },
          { cells: ["Stomach", "Gastric juice: HCl, pepsin, mucus", "Acid medium; pepsin digests proteins; mucus protects the lining"] },
          { cells: ["Small intestine", "Bile, pancreatic juice, intestinal juice", "Complete digestion of carbohydrates, proteins and fats; absorption by villi"] },
          { cells: ["Large intestine", "None", "Absorbs water from the undigested food"] },
        ],
      },
      practiceSet: [
        { prompt: "What protects the inner lining of the stomach from its own acid?", answer: "Mucus" },
        { prompt: "Why do herbivores have a longer small intestine than carnivores?", answer: "They eat grass, and its cellulose needs a long time to be digested" },
        { prompt: "What is the function of villi?", answer: "They increase the surface area for absorbing digested food" },
      ],
      pyqExampleId: "85cda2e1-bc99-4001-8dd7-271855238b6f",
      traps: [
        {
          title: "Bile called an enzyme",
          body: "Bile has no enzyme. It makes the food alkaline and breaks large fat globules into small ones (emulsification), so that lipase can work faster.",
        },
        {
          title: "Digestion said to finish in the stomach",
          body: "The stomach only begins protein digestion. The complete digestion of carbohydrates, proteins and fats happens in the small intestine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktslp-enzymes",
      name: "Digestive enzymes and their order",
      intuition:
        "Each enzyme is a key for one kind of food: amylase for starch, pepsin and trypsin for proteins, lipase for fats. Learn where each key is used and the order falls out.",
      definition:
        "- Food meets the enzymes in the order **mouth, stomach, small intestine**.\n" +
        "- **Salivary amylase** (mouth): starch to sugar.\n" +
        "- **Pepsin** (stomach, needs an acid medium): begins protein digestion.\n" +
        "- **Trypsin** (from the pancreas, acts in the small intestine): digests proteins.\n" +
        "- **Lipase** (from the pancreas, acts in the small intestine): breaks emulsified fats down.\n" +
        "- Enzymes of the intestinal juice complete the work: amino acids, glucose, fatty acids and glycerol.",
      table: {
        columns: ["Enzyme", "Made by", "Acts in", "Acts on"],
        rows: [
          { cells: ["Salivary amylase", "Salivary glands", "Mouth", "Starch"] },
          { cells: ["Pepsin", "Gastric glands", "Stomach", "Proteins"] },
          { cells: ["Trypsin", "Pancreas", "Small intestine", "Proteins"] },
          { cells: ["Lipase", "Pancreas", "Small intestine", "Emulsified fats"] },
        ],
      },
      practiceSet: [
        { prompt: "Which enzyme starts the digestion of proteins?", answer: "Pepsin, in the stomach" },
        { prompt: "Which organ makes both trypsin and lipase?", answer: "The pancreas" },
        { prompt: "What does the hydrochloric acid in the stomach do for pepsin?", answer: "It makes the medium acidic so that pepsin can act" },
      ],
      pyqExampleId: "5a6c6935-c86e-46dd-a35d-749b992be1ad",
      traps: [
        {
          title: "Pepsin and trypsin placed in the same organ",
          body: "Both digest proteins, but pepsin works in the stomach (acid) and trypsin in the small intestine (alkaline). Name the place with each.",
        },
        {
          title: "An order that skips the mouth",
          body: "When a question asks the order of enzymes as food moves forward, start where food starts: salivary amylase in the mouth, then pepsin in the stomach, then the intestinal enzymes.",
        },
      ],
    },
  ],
};

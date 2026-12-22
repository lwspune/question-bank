import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_HN_HISTOLOGY_NOTE: SubtopicNote = {
  subtopicName: "Histology of Alimentary Canal",
  title: "The four layers of the gut wall",
  oneLineDefinition:
    "The wall of the alimentary canal from the outside in: serosa, muscularis, submucosa and mucosa, the tissue of each, and the folds, villi and crypts the mucosa forms.",
  whyItMatters:
    "2 questions, one from 2025 and one from 2026. The 2025 paper showed a section of the gut wall and asked for two labelled layers with their tissue; the 2026 paper asked the name of the pits between the villi, the crypts of Lieberkuhn. The same four layers also turn up as wrong options on the canal page.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbhnhi-wall-layers",
      name: "Serosa, muscularis, submucosa and mucosa",
      intuition:
        "From the oesophagus to the rectum, the gut wall is built on one plan of four layers. Learn them from outside to inside, each with its tissue, and you can label any diagram. The innermost layer, the mucosa, changes shape along the way: folds in the stomach, finger-like villi in the small intestine.",
      definition:
        "From outside to inside:\n" +
        "- **Serosa:** the outermost layer, a thin mesothelium (flat squamous epithelium) with a little connective tissue.\n" +
        "- **Muscularis:** **smooth muscle**, usually an outer longitudinal layer and an inner circular layer; the stomach has an extra oblique layer. Its contractions mix the food and push it along (peristalsis).\n" +
        "- **Submucosa:** **loose connective tissue** with blood vessels, lymph vessels and nerves. In the duodenum it holds **Brunner's glands**.\n" +
        "- **Mucosa:** the innermost layer, lining the lumen. Its epithelium has **goblet cells** that secrete mucus.\n\n" +
        "Shapes of the mucosa:\n" +
        "- In the stomach it forms irregular folds, the **rugae**, and holds the gastric glands.\n" +
        "- In the small intestine it forms small finger-like **villi**; the cells on a villus carry **microvilli**, a brush border that adds to the absorbing surface.\n" +
        "- Each villus has a network of blood capillaries and a large lymph vessel, the **lacteal**.\n" +
        "- Between the bases of the villi the mucosa dips into pits, the **crypts of Lieberkuhn**, where the intestinal glands sit.",
      table: {
        columns: ["Layer (outside to inside)", "Main tissue", "Worth remembering"],
        rows: [
          { cells: ["Serosa", "Mesothelium (squamous epithelium)", "The outermost layer, never the innermost"] },
          { cells: ["Muscularis", "Smooth muscle, outer longitudinal and inner circular", "Not striated; an extra oblique layer in the stomach"] },
          {
            cells: ["Submucosa", "Loose connective tissue", "Blood vessels, lymph vessels, nerves; Brunner's glands in the duodenum"],
            pyqExampleId: "9e277278-1d39-42f4-a854-e23163b340c5",
          },
          {
            cells: ["Mucosa", "Epithelium with goblet cells", "Rugae in the stomach; villi and crypts of Lieberkuhn in the small intestine"],
            pyqExampleId: "77bd7dbe-7dab-4448-813a-12382a6dab48",
            noteAmber: "22 April 2026, Shift II: the pits between the bases of the villi, which hold the intestinal glands, are the crypts of Lieberkuhn.",
          },
        ],
      },
      pyqExampleId: "77bd7dbe-7dab-4448-813a-12382a6dab48",
      selfCheckExample: {
        prompt: "A needle is pushed from the lumen of the small intestine out through its wall. Which layers does it pass, and in which layer are Brunner's glands found if this is the duodenum?",
        steps: [
          "From the lumen side the first layer is the mucosa.",
          "Next comes the submucosa, then the muscularis, and last the serosa.",
          "Brunner's glands lie in the submucosa of the duodenum.",
        ],
        answer: "Mucosa, submucosa, muscularis, serosa; Brunner's glands are in the submucosa.",
      },
      practiceSet: [
        { prompt: "What kind of muscle forms the muscularis of the gut wall?", answer: "Smooth muscle" },
        { prompt: "Which layer of the gut wall is made of loose connective tissue?", answer: "The submucosa" },
        { prompt: "What is the large lymph vessel inside a villus called?", answer: "The lacteal" },
        { prompt: "What are the folds of the mucosa in the stomach called?", answer: "Rugae" },
      ],
      traps: [
        {
          title: "Serosa is outside, mucosa inside",
          body: "The **serosa** is the outermost layer and the **mucosa** the innermost. A statement that the serosa is the innermost layer is false.",
        },
        {
          title: "Rugae belong to the stomach, villi to the intestine",
          body: "The irregular folds called **rugae** are in the stomach. The small intestine's mucosa forms **villi**. An option giving the small intestine rugae is the swap.",
        },
        {
          title: "Gut muscle is smooth, never striated",
          body: "The muscularis is **smooth (involuntary) muscle**. An option pairing the muscle layer with striated muscle is wrong even if the layer's name is right.",
        },
        {
          title: "Crypts are between the villi, not on top",
          body: "The **crypts of Lieberkuhn** are pits at the bases of the villi. Microvilli are on the surface cells of each villus; the two are different structures.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_LP_HETEROTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Heterotrophic Nutrition and the Human Digestive System",
  oneLineDefinition:
    "Animals and fungi cannot make their own food and take it from other organisms; in humans the food is broken down step by step along the alimentary canal, from mouth to anus.",
  whyItMatters:
    "3 questions. 2023 asked what heterotrophic nutrition is, with an example, and the labelled diagram of the human digestive system as its long answer. 2025 asked two differences between autotrophic and heterotrophic nutrition.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtslp-food-makers-takers",
      name: "Autotrophs and heterotrophs",
      intuition:
        "Every living thing needs food. Some make it at home from air, water and sunlight; the rest have to get it from someone else, by eating them, by digesting them from outside, or by living on them.",
      definition:
        "- **Autotrophic nutrition:** the organism makes its own food from simple inorganic substances (carbon dioxide and water), using sunlight and chlorophyll. Example: green plants.\n" +
        "- **Heterotrophic nutrition:** the organism cannot make its own food and depends, directly or indirectly, on other organisms for it. Examples: animals, fungi.\n" +
        "- Heterotrophs get food in different ways:\n" +
        "- Fungi such as bread mould, yeast and mushrooms break the food down **outside** the body and then absorb it.\n" +
        "- Animals such as humans take in whole food and break it down **inside** the body.\n" +
        "- **Parasites** take food from a living plant or animal without killing it: cuscuta (amar-bel), ticks, lice, leeches and tapeworms.",
      table: {
        columns: ["Point", "Autotrophic nutrition", "Heterotrophic nutrition"],
        rows: [
          { cells: ["Who makes the food", "The organism itself", "Another organism"] },
          { cells: ["Raw materials", "Carbon dioxide and water", "Food already made by other organisms"] },
          { cells: ["Chlorophyll and sunlight", "Needed", "Not needed"] },
          { cells: ["Examples", "Green plants", "Humans, cow, lion, fungi, cuscuta"] },
        ],
      },
      practiceSet: [
        { prompt: "Name one plant that is a heterotroph.", answer: "Cuscuta (amar-bel), a parasite" },
        { prompt: "How does a mushroom get its food?", answer: "It breaks the food down outside its body and then absorbs it" },
        { prompt: "What kind of nutrition does a tapeworm living in the intestine show?", answer: "Parasitic nutrition: it takes food from its living host without killing it" },
      ],
      pyqExampleId: "c6406101-5a66-4412-ae69-3e9ab91130ca",
      traps: [
        {
          title: "Every plant is autotrophic",
          body: "Cuscuta is a plant but a parasite: it takes its food from the host plant, so it is heterotrophic.",
        },
        {
          title: "A difference given from one side only",
          body: "Each difference must name BOTH sides: \"autotrophs need chlorophyll, heterotrophs do not\". Writing only \"autotrophs need chlorophyll\" is half a point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtslp-alimentary-canal",
      name: "The human digestive system",
      intuition:
        "The alimentary canal is one long tube with workstations along it. Each station adds its own juice and does one job, so by the end the food is in pieces small enough to pass into the blood, and only waste is left.",
      definition:
        "- **Mouth:** teeth chew the food, the tongue mixes it, and saliva's **salivary amylase** turns starch into sugar.\n" +
        "- **Oesophagus** (food pipe): pushes food down by waves of muscle movement called **peristalsis**.\n" +
        "- **Stomach:** gastric glands release **hydrochloric acid** (makes the medium acidic for pepsin), **pepsin** (digests protein) and **mucus** (protects the stomach lining from the acid).\n" +
        "- **Small intestine:** the longest part and the site of complete digestion. **Bile** from the liver makes the food alkaline and breaks fat into small globules; **pancreatic juice** has trypsin (proteins) and lipase (fats); intestinal juice finishes the job. Finger-like **villi** absorb the digested food into the blood.\n" +
        "- **Large intestine:** absorbs more water. What is left leaves through the **anus**.\n" +
        "- The diagram labels mouth, oesophagus, stomach, liver, gall bladder, pancreas, small intestine, large intestine, appendix and anus.",
      table: {
        columns: ["Part", "Juice or gland", "What it does"],
        rows: [
          { cells: ["Mouth", "Salivary glands (salivary amylase)", "Starch into sugar"] },
          { cells: ["Stomach", "Gastric glands (HCl, pepsin, mucus)", "Begins protein digestion"] },
          { cells: ["Small intestine", "Liver (bile), pancreas (trypsin, lipase), intestinal glands", "Completes digestion; villi absorb food"] },
          { cells: ["Large intestine", "No digestive juice", "Absorbs water"] },
        ],
      },
      practiceSet: [
        { prompt: "Which enzyme in saliva acts on starch?", answer: "Salivary amylase" },
        { prompt: "What is the job of mucus in the stomach?", answer: "It protects the stomach lining from the acid" },
        { prompt: "Which juice breaks fat into small globules?", answer: "Bile, from the liver" },
        { prompt: "What are the finger-like projections of the small intestine called?", answer: "Villi" },
      ],
      pyqExampleId: "196b22bb-0bfa-4ad8-b5fc-af88e06c2d6b",
      traps: [
        {
          title: "Bile as an enzyme",
          body: "Bile has no enzyme. It makes the food alkaline and its bile salts break fat into small globules so that lipase can act.",
        },
        {
          title: "Digestion finished in the stomach",
          body: "The stomach only begins protein digestion. Carbohydrates, proteins and fats are all digested completely in the SMALL intestine.",
        },
        {
          title: "An unlabelled outline",
          body: "In \"draw the digestive system\" the labels carry the marks. Name the liver, gall bladder and pancreas as well as the parts of the tube itself.",
        },
      ],
    },
  ],
};

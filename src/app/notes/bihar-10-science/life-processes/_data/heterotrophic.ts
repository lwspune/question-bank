import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_LP_HETEROTROPHIC_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Heterotrophic Nutrition and the Human Gut",
  oneLineDefinition:
    "Heterotrophs get food from other organisms, as saprophytes, parasites or by swallowing it whole, and in humans food is digested in stages along the alimentary canal with the help of juices from glands.",
  whyItMatters:
    "14 questions, the most of any page here, and all but one are MCQs. They ask which organism is a saprophyte or a parasite (2024, 2026), how Amoeba takes in food (2026), where digestion starts and ends, what the villi do, and which gland makes bile (asked in both 2025 and 2026). The written one, in 2026, asked the role of the digestive juice of the stomach.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btslp-food-from-others",
      name: "Saprophytes, parasites and holozoic feeders",
      intuition:
        "Ask two questions about any heterotroph. Is its food alive or dead? Is the food digested inside the body or outside it? A mushroom on a rotting log digests dead food outside itself; a tapeworm lives on a living host; an Amoeba wraps a living particle and digests it inside.",
      definition:
        "- **Saprophytic:** feeds on dead and decaying matter. It pours enzymes out, breaks the food down OUTSIDE its body and absorbs it. Examples: **mushroom**, bread mould and other fungi.\n" +
        "- **Parasitic:** takes food from a **living host** without killing it. Examples: **Cuscuta (amarbel)**, a plant growing on other plants, and ticks, lice, leeches and tapeworms.\n" +
        "- **Holozoic:** takes in whole food and digests it inside. Examples: Amoeba, human beings.\n" +
        "- **Amoeba** pushes out temporary finger-like extensions called **pseudopodia**, which close round a food particle to form a **food vacuole**. The food is digested inside the vacuole and the undigested part is thrown out at the cell surface.",
      table: {
        columns: ["Organism", "Mode of nutrition", "How it gets food"],
        rows: [
          { cells: ["Mushroom, bread mould", "Saprophytic", "Digests dead matter outside the body, then absorbs it"] },
          { cells: ["Cuscuta (amarbel)", "Parasitic", "Draws food from the plant it grows on"] },
          { cells: ["Tapeworm, lice, leech", "Parasitic", "Feed on a living animal host"] },
          { cells: ["Amoeba", "Holozoic", "Pseudopodia trap food in a food vacuole"] },
          { cells: ["Bryophyllum, hibiscus, Pinus", "Autotrophic", "Green plants: make their own food"] },
        ],
      },
      practiceSet: [
        { prompt: "Name the structures that form round a food particle in Amoeba.", answer: "Pseudopodia, which form a food vacuole" },
        { prompt: "Is a tapeworm a saprophyte or a parasite?", answer: "A parasite" },
        { prompt: "What kind of matter does a saprophyte feed on?", answer: "Dead and decaying matter" },
      ],
      pyqExampleId: "b4320858-58bc-4f2c-b5e9-578ef447bd1c",
      traps: [
        {
          title: "Cuscuta and mushroom swapped",
          body: "Both are common options. Cuscuta (amarbel) is a PARASITE on living plants; mushroom is a SAPROPHYTE on dead matter. A mushroom is a fungus, not a green plant.",
        },
        {
          title: "Bryophyllum or Pinus as a parasite",
          body: "Bryophyllum, hibiscus and Pinus are green plants that make their own food. They are autotrophs, so they are never the answer to a parasite or saprophyte question.",
        },
        {
          title: "Amoeba eating with a food vacuole",
          body: "The food vacuole is where food is digested. Food is first CAPTURED by the pseudopodia, which then close round it to make the vacuole.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-gut-route",
      name: "The alimentary canal, part by part",
      intuition:
        "The alimentary canal is one long tube from mouth to anus. Picture a train line with stations: at each station a different worker treats the food, and by the last long station everything useful has been taken off the train into the blood.",
      definition:
        "- **Order of the parts:** mouth (buccal or oral cavity) → pharynx (throat, the back of the mouth) → oesophagus (food pipe) → stomach → small intestine → large intestine → anus.\n" +
        "- **Mouth:** teeth chew the food and saliva wets it. Saliva has **salivary amylase**, which starts breaking **starch** (a carbohydrate) into sugar. So carbohydrate digestion begins in the mouth.\n" +
        "- **Oesophagus:** muscles of its wall push food down by rhythmic contraction (peristalsis).\n" +
        "- **Small intestine:** the longest part. Its first part, the **duodenum**, receives bile from the liver and pancreatic juice. Digestion of carbohydrates, proteins and fats is **completed** here.\n" +
        "- The inner wall of the small intestine has finger-like **villi**, which **increase the surface area** for absorbing digested food into the blood.\n" +
        "- **Large intestine:** absorbs extra water; the rest leaves through the anus.",
      table: {
        columns: ["Part", "What happens there"],
        rows: [
          { cells: ["Mouth (buccal cavity)", "Chewing; salivary amylase starts starch digestion"] },
          { cells: ["Pharynx and oesophagus", "Food swallowed and pushed down to the stomach"] },
          { cells: ["Stomach", "Gastric juice starts protein digestion"] },
          { cells: ["Small intestine (duodenum first)", "Digestion completed; villi absorb the food"] },
          { cells: ["Large intestine", "Water absorbed; waste removed"] },
        ],
      },
      selfCheckExample: {
        prompt: "A piece of chapati is chewed for a long time and begins to taste sweet. Which part of the canal is this, which food is being digested and by what?",
        steps: [
          "Chewing happens in the mouth.",
          "Chapati is mostly starch, a carbohydrate.",
          "Salivary amylase in saliva breaks starch into sugar, so it starts to taste sweet.",
        ],
        answer: "In the mouth, starch (carbohydrate) is digested by salivary amylase",
      },
      practiceSet: [
        { prompt: "Which part of the alimentary canal is the longest?", answer: "The small intestine" },
        { prompt: "Which part comes just after the stomach?", answer: "The duodenum, the first part of the small intestine" },
        { prompt: "What does the large intestine absorb?", answer: "Extra water" },
        { prompt: "Name the enzyme in saliva.", answer: "Salivary amylase" },
      ],
      pyqExampleId: "ea27151c-c357-4846-aec2-2742618fe8ab",
      traps: [
        {
          title: "Digestion finished in the stomach",
          body: "The stomach only begins protein digestion. All three kinds of food are fully digested in the SMALL intestine.",
        },
        {
          title: "Villi reduce absorption",
          body: "Villi are folds that make the surface bigger, so they INCREASE the surface area for absorption. An option that says \"reducing\" or \"blocking\" is wrong.",
        },
        {
          title: "Duodenum placed in the stomach",
          body: "The duodenum is the first part of the SMALL INTESTINE, not of the stomach or the large intestine.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btslp-glands-juices",
      name: "Digestive glands and their juices",
      intuition:
        "The canal is the tube; the glands are the shops that supply the chemicals. Each juice is made for one kind of food, or for one condition: acid for the stomach, an alkaline wash for the intestine.",
      definition:
        "- **Gastric glands** (in the stomach wall) make gastric juice with three parts:\n" +
        "- **Hydrochloric acid:** makes the medium **acidic** so that pepsin can act, and kills germs in the food.\n" +
        "- **Pepsin:** an enzyme that begins the digestion of **proteins**.\n" +
        "- **Mucus:** protects the inner lining of the stomach from the acid.\n" +
        "- **Liver:** the **largest gland** in the body. It makes **bile**, which is stored in the gall bladder. Bile makes the acidic food from the stomach **alkaline** and breaks fat into small globules (emulsification). Bile has no enzyme.\n" +
        "- **Pancreas:** pancreatic juice with **trypsin** (proteins) and **lipase** (emulsified fats).\n" +
        "- **Intestinal glands:** intestinal juice, which finishes the job: proteins to amino acids, carbohydrates to glucose, fats to fatty acids and glycerol.\n" +
        "- A stomach left empty for a long time still has acid, which can harm its own lining and lead to a **peptic ulcer**.",
      table: {
        columns: ["Gland", "Juice", "Acts on"],
        rows: [
          { cells: ["Salivary glands", "Saliva (salivary amylase)", "Starch"] },
          { cells: ["Gastric glands", "Gastric juice (HCl, pepsin, mucus)", "Proteins"] },
          { cells: ["Liver", "Bile, stored in the gall bladder", "Fats (breaks them into small globules)"] },
          { cells: ["Pancreas", "Pancreatic juice (trypsin, lipase)", "Proteins and fats"] },
          { cells: ["Intestinal glands", "Intestinal juice", "Completes digestion of all three"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write a short answer: why must food leaving the stomach be made alkaline, and which juice does it?",
        steps: [
          "Food leaving the stomach is acidic because of hydrochloric acid.",
          "The pancreatic enzymes in the small intestine work only in an alkaline medium.",
          "Bile from the liver makes the food alkaline, and also breaks fat into small globules.",
        ],
        answer: "So that pancreatic enzymes can act; bile from the liver makes it alkaline",
      },
      practiceSet: [
        { prompt: "Where is bile stored before it enters the intestine?", answer: "In the gall bladder" },
        { prompt: "Which enzyme of pancreatic juice digests proteins?", answer: "Trypsin" },
        { prompt: "What protects the stomach lining from its own acid?", answer: "Mucus" },
      ],
      pyqExampleId: "02f81efe-f056-49ce-8a9b-2089659adbcb",
      traps: [
        {
          title: "Bile made by the gall bladder",
          body: "The gall bladder only STORES bile. Bile is made by the LIVER, and that is the answer an MCQ wants.",
        },
        {
          title: "Pancreas as the largest gland",
          body: "The liver is the largest gland of the human body. The pancreas is a different gland that makes pancreatic juice.",
        },
        {
          title: "Only the acid named",
          body: "\"Role of the digestive juice in the stomach\" wants all three parts: hydrochloric acid, pepsin and mucus, each with its job. Naming the acid alone wins only part of the marks.",
        },
      ],
    },
  ],
};

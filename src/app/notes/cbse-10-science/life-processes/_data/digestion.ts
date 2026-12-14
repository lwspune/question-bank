import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_LP_DIGESTION_NOTE: SubtopicNote = {
  subtopicName: "Heterotrophic Nutrition and Human Digestion",
  title: "Heterotrophic Nutrition and Human Digestion",
  oneLineDefinition:
    "Organisms that cannot make their own food take it in and break it down: Amoeba engulfs it into a food vacuole, fungi digest it outside the body, and in humans enzymes from the mouth, stomach, pancreas and small intestine break it into glucose, amino acids, fatty acids and glycerol.",
  whyItMatters:
    "43 questions, thirty-eight of them from the board papers. The enzymes and glands of the alimentary canal were asked every year from 2023 to 2026: salivary amylase, what the gastric glands release, pepsin and trypsin, and the role of bile though it has no enzyme. The board also asks the steps of nutrition in Amoeba in order and why herbivores have a longer small intestine.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctslp-heterotrophic",
      name: "Heterotrophic nutrition and Amoeba",
      intuition:
        "Animals and fungi cannot make food, so they must get it ready-made. How they do it depends on the food and the body: a cow grazes, a fungus releases enzymes onto bread and soaks up the result, and an Amoeba simply wraps itself around a food particle.",
      definition:
        "- **Heterotrophs** take in food made by other organisms. Some break it down **outside the body** and absorb it (**fungi** such as bread moulds, yeast and mushrooms); some take it in whole and digest it **inside** (animals); some live on or in another organism and take nutrition from it without killing it (**parasites**: **Cuscuta**, ticks, lice, leeches, tapeworms).\n" +
        "- Specific **enzymes** are needed to break down particular foods. We cannot digest coal, though it is carbon, because we have no enzyme for it.\n" +
        "- **Amoeba** takes in food with **temporary finger-like extensions** of the cell surface (pseudopodia), which fuse around the particle to form a **food vacuole**. Inside, complex substances are broken into simpler ones, which **diffuse into the cytoplasm**; the undigested material moves to the surface and is thrown out.\n" +
        "- **Paramecium** has a definite shape and takes in food at a **specific spot**, where cilia sweep it in.",
      table: {
        columns: ["Organism", "How it gets food"],
        rows: [
          {
            cells: ["Fungi (bread mould, Rhizopus)", "Break down food outside the body, then absorb it"],
            pyqExampleId: "fcfdf20c-475c-4c21-9a05-fafcb0071712",
          },
          { cells: ["Cuscuta, tapeworm, ticks", "Parasites: take nutrition from a host without killing it"] },
          { cells: ["Amoeba", "Pseudopodia surround food, forming a food vacuole"] },
          {
            cells: ["Paramecium", "Takes food in at a specific spot, using cilia"],
            noteAmber: "Board 2023: not every unicellular organism takes food over its whole surface; Paramecium uses one spot.",
            pyqExampleId: "ec4487ca-7ca6-446d-8b3a-015ced81ee04",
          },
        ],
      },
      practiceSet: [
        { prompt: "Put the steps of nutrition in Amoeba in order.", answer: "Finger-like extensions form, food vacuole forms, digestion, simple nutrients diffuse into the cytoplasm, undigested matter thrown out" },
        { prompt: "Name a plant that shows parasitic nutrition.", answer: "Cuscuta (amar-bel)" },
        { prompt: "Why do animals get no energy from eating coal?", answer: "They have no specific enzyme to break it down" },
      ],
      pyqExampleId: "6edefa1a-fed2-48c2-86b5-9d232f730cd6",
      traps: [
        {
          title: "Saying fungi eat the bread",
          body: "Fungi break down the bread outside their body with enzymes and then absorb the simple nutrients (board 2026).",
        },
        {
          title: "Mixing up Amoeba and Paramecium",
          body: "Amoeba uses temporary finger-like extensions; Paramecium has a fixed shape and a specific spot with cilia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-digestion",
      name: "The alimentary canal and its enzymes",
      intuition:
        "Food is a mix of big molecules that blood cannot carry. Along a long tube from mouth to anus, a series of juices, each with its own enzymes, cut them into pieces small enough to be absorbed.",
      definition:
        "- **Mouth:** teeth chew the food; **salivary glands** release saliva containing **salivary amylase**, which breaks **starch into sugar**.\n" +
        "- **Oesophagus:** food is pushed down by **peristaltic movements**, rhythmic contractions of the muscles lining the gut that occur all along it.\n" +
        "- **Stomach:** **gastric glands** release **hydrochloric acid**, **pepsin** and **mucus**. HCl makes the medium **acidic** so pepsin can act, and kills germs; pepsin digests **proteins**; mucus protects the stomach lining from the acid.\n" +
        "- A **sphincter muscle** at the **exit of the stomach** lets food into the small intestine a little at a time; another, the **anal sphincter**, controls the exit of waste.\n" +
        "- End products: proteins to **amino acids**, carbohydrates to **glucose**, fats to **fatty acids and glycerol**.",
      table: {
        columns: ["Gland", "Secretion", "Acts on"],
        rows: [
          {
            cells: ["Salivary glands", "Salivary amylase", "Starch → sugar"],
          },
          {
            cells: ["Gastric glands (stomach)", "HCl, pepsin, mucus", "Proteins (pepsin, in acid)"],
            pyqExampleId: "4a2f0b1a-17de-4c5a-a44d-fa98092d713d",
          },
          { cells: ["Liver", "Bile (no enzyme)", "Fats: emulsifies them; makes the medium alkaline"] },
          { cells: ["Pancreas", "Trypsin, lipase", "Proteins (trypsin); emulsified fats (lipase)"] },
          { cells: ["Walls of small intestine", "Intestinal juice", "Final conversion to glucose, amino acids, fatty acids and glycerol"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the role of saliva in digestion?", answer: "Salivary amylase breaks down starch into sugar" },
        { prompt: "What is the role of the acid in our stomach?", answer: "It makes the medium acidic for pepsin to act, and kills germs" },
        { prompt: "What would happen if mucus were not secreted by the gastric glands?", answer: "The acid would damage the inner lining of the stomach" },
      ],
      pyqExampleId: "3185553f-28f1-46c3-9623-f266ffd2629b",
      traps: [
        {
          title: "Putting trypsin in the stomach",
          body: "The gastric glands release HCl, pepsin and mucus. Trypsin comes from the pancreas.",
        },
        {
          title: "Missing a sphincter",
          body: "The two exits with sphincter muscles are the stomach and the anus (board 2023, 2024).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctslp-small-intestine",
      name: "The small intestine, bile and villi",
      intuition:
        "The small intestine is where digestion is finished and the food finally gets into the blood. It is long and coiled, and its inner wall is covered with millions of tiny fingers that give it a huge surface for absorption.",
      definition:
        "- The small intestine is the site of **complete digestion** of carbohydrates, proteins and fats. It receives secretions from the **liver** and the **pancreas**.\n" +
        "- **Bile** (from the liver, stored in the **gall bladder**) has **no enzyme**, but it **makes the acidic food alkaline** so pancreatic enzymes can act, and its **bile salts emulsify fats** into small globules.\n" +
        "- **Pancreatic juice:** **trypsin** digests proteins; **lipase** breaks down **emulsified fats**.\n" +
        "- **Villi:** finger-like projections of the inner lining that **increase the surface area for absorption**; they are richly supplied with **blood vessels**, which carry the absorbed food to every cell.\n" +
        "- **Herbivores** eating grass need a **longer** small intestine to digest cellulose; **carnivores** have a shorter one.\n" +
        "- The **large intestine** absorbs **water** from the unabsorbed food; the rest leaves through the anus.",
      table: {
        columns: ["Feature", "Purpose"],
        rows: [
          { cells: ["Great length, coiled", "Time and room for complete digestion (longer in herbivores)"] },
          {
            cells: ["Villi", "Increase the surface area for absorption"],
            noteAmber: "Board 2023: villi are for absorption, not for completing digestion, so that Reason is false.",
            pyqExampleId: "40bc4e81-671e-48cd-b4d2-bf57af4fb508",
          },
          { cells: ["Rich blood supply in villi", "Carries absorbed food to every cell"] },
          { cells: ["Bile salts", "Emulsify fats for lipase"] },
        ],
      },
      practiceSet: [
        { prompt: "Bile has no enzyme. Why is it still important in digestion?", answer: "It makes the food alkaline for pancreatic enzymes and emulsifies fats" },
        { prompt: "Why do herbivores have a longer small intestine than carnivores?", answer: "Cellulose in grass takes longer to digest" },
        { prompt: "How is the small intestine designed to absorb digested food?", answer: "Villi increase its surface area, and they are rich in blood vessels" },
      ],
      pyqExampleId: "48813ab3-acef-45e3-a1e6-2711b1128aaf",
      traps: [
        {
          title: "Saying the villi absorb water from the waste",
          body: "Water is absorbed in the large intestine. The villi of the small intestine absorb digested food (board 2023).",
        },
        {
          title: "Saying bile digests fat",
          body: "Bile only emulsifies fats; lipase digests them.",
        },
      ],
    },
  ],
};

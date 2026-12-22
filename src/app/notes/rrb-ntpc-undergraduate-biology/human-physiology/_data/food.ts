import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_BHP_FOOD_NOTE: SubtopicNote = {
  subtopicName: "Nutrition and Digestion",
  title: "Nutrition and Digestion",
  oneLineDefinition:
    "The job of each food component, the vitamins sorted into fat-soluble and water-soluble with their chemical names and deficiency diseases, and the path food takes through the gut with the enzyme that works at each stop.",
  whyItMatters:
    "Seven questions in the bank, four from the shifts of May 2026 and three from June, and all seven EASY. Three ask about a vitamin (a deficiency, a chemical name, or which group it belongs to), three ask where a digestive juice works or what a nutrient ends up as, and one asks which food builds and repairs the body. Each one is a single pairing, so learning the three tables wins the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrubhpfo-groups",
      name: "Food components and their jobs",
      intuition:
        "Food does three kinds of work. Some of it is fuel, some of it is building material, and some of it keeps the body's chemistry running smoothly. Ask which of the three jobs the stem describes and the component follows.",
      definition:
        "The three jobs:\n" +
        "- **Energy-giving**: **carbohydrates** and **fats**. Gram for gram, fat gives more than twice the energy (about 9 kcal against about 4).\n" +
        "- **Body-building**: **proteins**. They supply the amino acids for growth, for repairing worn or damaged tissue, and for healing wounds.\n" +
        "- **Protective**: **vitamins** and **minerals**. They give no energy but keep body processes working.\n\n" +
        "Three minerals worth knowing:\n" +
        "- **Iron** is needed for haemoglobin; its lack causes **anaemia**.\n" +
        "- **Iodine** is needed for the thyroid hormone thyroxine; its lack causes **goitre**.\n" +
        "- **Calcium** builds bones and teeth.\n\n" +
        "Two more parts of a balanced diet are **roughage** (dietary fibre, which carries no nutrients but helps waste move through the gut) and **water**. A long lack of protein in a child's diet causes **kwashiorkor**; a lack of both protein and energy causes **marasmus**.\n\n" +
        "Speed move: words like growth, repair, healing or body-building point to protein; energy or fuel points to carbohydrate or fat.",
      table: {
        columns: ["Food component", "Main job", "Rich sources"],
        rows: [
          { cells: ["Carbohydrates", "Energy", "Rice, wheat, potato, sugar"] },
          { cells: ["Fats", "Energy, stored for later", "Ghee, butter, oil, nuts"] },
          { cells: ["Proteins", "Growth, repair and healing of tissue", "Pulses, milk, eggs, fish, meat"], pyqExampleId: "444fba14-3af8-410c-bef0-d86d5ad6276b" },
          { cells: ["Vitamins and minerals", "Protection; keep body processes working", "Fruits, green vegetables, milk"] },
          { cells: ["Roughage", "Helps waste move through the gut", "Whole grains, vegetables, fruit skins"] },
          { cells: ["Water", "Carries nutrients, removes waste, cools the body", "Drinking water, fruits"] },
        ],
      },
      pyqExampleId: "444fba14-3af8-410c-bef0-d86d5ad6276b",
      selfCheckExample: {
        prompt: "A lunch plate holds rice, dal, a spoon of ghee and a cucumber salad. Which food component does each item mainly supply?",
        steps: [
          "Rice is a cereal, so it is mainly carbohydrate.",
          "Dal is a pulse, so it is mainly protein.",
          "Ghee is a fat.",
          "The salad gives vitamins, minerals and roughage.",
        ],
        answer: "Rice: carbohydrate; dal: protein; ghee: fat; salad: vitamins, minerals and roughage.",
      },
      practiceSet: [
        { prompt: "Lack of which mineral in the diet causes anaemia?", answer: "Iron" },
        { prompt: "Which part of the diet carries no nutrients but helps waste move out of the gut?", answer: "Roughage (dietary fibre)" },
        { prompt: "Gram for gram, which gives more energy: fat or carbohydrate?", answer: "Fat, more than twice as much" },
        { prompt: "Which disease follows a long lack of protein in a child's diet?", answer: "Kwashiorkor" },
      ],
      traps: [
        {
          title: "Vitamins give no energy",
          body: "Calling **vitamins** an energy-giving food is wrong. Energy comes from **carbohydrates** and **fats**; vitamins and minerals are **protective** foods.",
        },
        {
          title: "Healing needs protein",
          body: "Vitamins and minerals help the body heal, but the material that builds new tissue is **protein**. A question on growth, repair or healing of tissue is answered with proteins.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubhpfo-vitamins",
      name: "Vitamins: fat-soluble or water-soluble",
      intuition:
        "Every vitamin has a letter, a chemical name and a disease its lack causes. The questions give one of these and ask for another, or ask which group a vitamin belongs to. Learn the four fat-soluble ones by heart and every other vitamin is water-soluble.",
      definition:
        "Two groups:\n" +
        "- **Fat-soluble: A, D, E and K.** The body stores them in the liver and fat. Their chemical names: **retinol** (A), **calciferol** (D), **tocopherol** (E), **phylloquinone** (K).\n" +
        "- **Water-soluble: the B complex and C.** The body does not store them; the extra leaves in urine, so the diet must supply them often. The B complex includes **thiamine** (B1), **riboflavin** (B2), **niacin** (B3) and **cobalamin** (B12); C is **ascorbic acid**.\n\n" +
        "Facts asked with them:\n" +
        "- Vitamin A makes rhodopsin, the light-sensing pigment of the rod cells, so its lack causes **night blindness**.\n" +
        "- Vitamin D helps the gut **absorb calcium**; the skin makes it in **sunlight**. Its lack causes **rickets** in children and **osteomalacia** (soft bones) in adults.\n" +
        "- Vitamin K is needed for **blood clotting**.\n" +
        "- Vitamin C keeps gums healthy and helps wounds heal; its lack causes **scurvy**.\n\n" +
        "Speed move: when the options are chemical names, strike out retinol, calciferol, tocopherol and phylloquinone first if the stem asks for a water-soluble or B-complex vitamin.",
      table: {
        columns: ["Vitamin", "Chemical name", "Dissolves in", "Main job", "Lack causes"],
        rows: [
          { cells: ["A", "Retinol", "Fat", "Vision in dim light, healthy skin", "Night blindness"], pyqExampleId: "81214b1b-5545-4304-92ee-1f37a2f72f9e" },
          { cells: ["B1", "Thiamine", "Water", "Releases energy from carbohydrates", "Beriberi"], pyqExampleId: "fc44b42b-3e70-491d-b266-1256229bbd06" },
          { cells: ["B3", "Niacin", "Water", "Releases energy from food", "Pellagra"] },
          { cells: ["B12", "Cobalamin", "Water", "Making red blood cells", "Pernicious anaemia"] },
          { cells: ["C", "Ascorbic acid", "Water", "Healthy gums, wound healing", "Scurvy"] },
          { cells: ["D", "Calciferol", "Fat", "Calcium absorption for bones", "Rickets, osteomalacia"], pyqExampleId: "95b71147-b579-4d51-baae-d17df727ada6" },
          { cells: ["E", "Tocopherol", "Fat", "Antioxidant, protects cells", "Nerve and muscle damage (rare)"] },
          { cells: ["K", "Phylloquinone", "Fat", "Blood clotting", "Bleeding that is slow to stop"] },
        ],
      },
      pyqExampleId: "95b71147-b579-4d51-baae-d17df727ada6",
      selfCheckExample: {
        prompt: "After a small cut, a person's bleeding takes far longer than usual to stop. A lack of which fat-soluble vitamin could explain it?",
        steps: [
          "Slow clotting points to the vitamin needed for blood clotting.",
          "That is vitamin K (phylloquinone), one of the four fat-soluble vitamins.",
        ],
        answer: "Vitamin K.",
      },
      practiceSet: [
        { prompt: "Lack of which vitamin causes scurvy, with bleeding gums?", answer: "Vitamin C (ascorbic acid)" },
        { prompt: "What is the chemical name of vitamin E?", answer: "Tocopherol" },
        { prompt: "Is vitamin B12 fat-soluble or water-soluble?", answer: "Water-soluble" },
        { prompt: "Lack of which vitamin causes beriberi?", answer: "Vitamin B1 (thiamine)" },
      ],
      traps: [
        {
          title: "Retinol and calciferol are not B vitamins",
          body: "Retinol is vitamin **A** and calciferol is vitamin **D**, both **fat-soluble**. The B complex is water-soluble, with members such as thiamine, riboflavin, niacin and cobalamin.",
        },
        {
          title: "Night blindness is vitamin A, not B12",
          body: "A lack of **vitamin A** causes night blindness. A lack of **vitamin B12** causes **anaemia**, because B12 is needed to make red blood cells.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrubhpfo-digestion",
      name: "Digestion: where each juice works",
      intuition:
        "Food moves along one tube, and at each stop a juice breaks one kind of nutrient into smaller pieces. Follow the tube and you know which enzyme works where. At the end, each nutrient is broken into its own small units, and only those can pass into the blood.",
      definition:
        "The path: mouth, oesophagus, stomach, **small intestine** (duodenum, then jejunum, then ileum), **large intestine** (caecum, colon, rectum).\n\n" +
        "What happens on the way:\n" +
        "- **Mouth**: salivary amylase starts breaking **starch**.\n" +
        "- **Stomach**: hydrochloric acid kills germs and makes the stomach acidic, and **pepsin** works in that acid to break **proteins** into smaller peptides.\n" +
        "- **Duodenum**, the first part of the small intestine: **bile** from the gall bladder and **pancreatic juice** from the pancreas arrive through the **common bile duct**. Bile is made in the **liver**, stored in the gall bladder, and has **no enzyme**: it breaks fat into tiny droplets. Pancreatic juice carries trypsin (proteins), lipase (fats) and amylase (starch).\n" +
        "- **Ileum**: digestion finishes, and the **villi** absorb the end products.\n" +
        "- **Large intestine**: absorbs **water** and forms faeces.\n\n" +
        "End products: carbohydrates give **glucose**, proteins give **amino acids**, fats give **fatty acids and glycerol**.\n\n" +
        "Speed move: an end-product question is answered by matching the parent nutrient; any option from another nutrient's list is a decoy.",
      table: {
        columns: ["Where", "Juice or enzyme", "Acts on", "Gives"],
        rows: [
          { cells: ["Mouth", "Salivary amylase", "Starch", "Maltose, a simple sugar"] },
          { cells: ["Stomach", "Pepsin, in hydrochloric acid", "Proteins", "Peptides"], pyqExampleId: "b91a69e3-51ae-4a64-89f0-842bac3e12c1" },
          { cells: ["Duodenum", "Bile (from the liver, via the gall bladder)", "Fats", "Tiny fat droplets"], pyqExampleId: "ab5f7825-085f-4727-9ff4-21434fafc1a1" },
          { cells: ["Duodenum", "Pancreatic juice: trypsin, lipase, amylase", "Proteins, fats, starch", "Peptides, fatty acids, sugars"] },
          { cells: ["Ileum", "Intestinal juice", "What is left of all three", "Glucose, amino acids, fatty acids and glycerol"], pyqExampleId: "ebf94bee-5ecf-42c9-a1c9-bea65a31ab8d" },
          { cells: ["Large intestine", "No digestive enzyme", "Undigested remains", "Water taken back; faeces formed"] },
        ],
      },
      pyqExampleId: "b91a69e3-51ae-4a64-89f0-842bac3e12c1",
      selfCheckExample: {
        prompt: "Which organ makes bile, and where is bile kept until a meal arrives?",
        steps: [
          "Bile is made in the liver.",
          "It is stored in the gall bladder and released into the duodenum when food arrives.",
        ],
        answer: "The liver makes it; the gall bladder stores it.",
      },
      practiceSet: [
        { prompt: "Which enzyme in saliva starts the digestion of starch?", answer: "Salivary amylase" },
        { prompt: "Fats are finally broken down into which substances?", answer: "Fatty acids and glycerol" },
        { prompt: "Which part of the gut mainly takes water back from undigested food?", answer: "The large intestine" },
        { prompt: "Which acid is present in the human stomach?", answer: "Hydrochloric acid" },
      ],
      traps: [
        {
          title: "Bile carries no enzyme",
          body: "Bile helps fat digestion by breaking fat into tiny droplets, but it digests nothing itself. The fat-digesting **enzyme** is **lipase**, from the pancreas.",
        },
        {
          title: "The colon is not part of the small intestine",
          body: "The small intestine has three parts: **duodenum**, jejunum and ileum. The **colon** belongs to the **large intestine**. Bile and pancreatic juice enter at the duodenum.",
        },
        {
          title: "Protein ends as amino acids",
          body: "Complete digestion of protein gives **amino acids**. Glucose comes from carbohydrates, and fatty acids and glycerol come from fats.",
        },
      ],
    },
  ],
};

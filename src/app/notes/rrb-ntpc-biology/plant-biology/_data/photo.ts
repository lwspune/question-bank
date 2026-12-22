import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_BPB_PHOTO_NOTE: SubtopicNote = {
  subtopicName: "Photosynthesis",
  title: "Photosynthesis: Food from Light",
  oneLineDefinition:
    "What a green plant takes in and gives out when it makes food, where and when it does it, the pigment that traps the light, and the two stages that turn light into sugar.",
  whyItMatters:
    "Eight questions in the bank: three on what photosynthesis is and what it makes, three on chlorophyll and the magnesium inside it, and two on the two stages. Every one is a single fact, so a clean table of inputs, outputs and places wins them quickly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbbpbph-process",
      name: "What photosynthesis takes in and gives out",
      intuition:
        "A leaf is a small food factory. It takes in carbon dioxide from the air and water from the soil, uses sunlight as the power, and makes sugar, giving out oxygen as waste. The light energy is not lost: it is locked inside the sugar as chemical energy.",
      definition:
        "- **Inputs**: **carbon dioxide** (through the stomata) and **water** (from the roots), with **sunlight** as the energy and **chlorophyll** to catch it.\n" +
        "- **Outputs**: **glucose**, a **carbohydrate**, and **oxygen**. Extra glucose is stored as **starch**. The oxygen given out comes from the water.\n" +
        "- **Where**: in the **chloroplasts**, mostly in the leaf. **When**: only in **light**, so by day.\n" +
        "- **Energy change**: **light energy to chemical energy**.\n" +
        "- **The equation**: \\(6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2\\), in light and with chlorophyll.\n" +
        "- **Speed move**: in a statement question, test three things. Does it happen in light? Does it happen in the chloroplast? Does it build sugar? An option that says night, mitochondria or breaking glucose describes respiration instead.",
      table: {
        columns: ["Process", "What happens", "Where", "Energy"],
        rows: [
          { cells: ["Photosynthesis", "Carbon dioxide and water made into glucose; oxygen given out", "Chloroplast", "Light stored as chemical energy"], pyqExampleId: "6580fc18-507f-4a50-835b-9623a05c59fe" },
          { cells: ["Respiration", "Glucose broken down with oxygen into carbon dioxide and water", "Mitochondria", "Chemical energy released"] },
          { cells: ["Fermentation", "Sugar broken down without oxygen, as yeast does", "Cytoplasm", "A little energy released"] },
          { cells: ["Transpiration", "Water lost as vapour, mostly through stomata", "Leaf surface", "No food made"] },
          { cells: ["Food made", "Glucose, a carbohydrate, stored as starch", "Leaf, then the whole plant", "Holds the trapped energy"], pyqExampleId: "59fd8fde-86cc-4edd-a713-f974438704ab" },
        ],
      },
      pyqExampleId: "09dc3cb1-cacd-42e8-9a4a-f4555b75fe14",
      selfCheckExample: {
        prompt: "A potted plant is kept in a dark cupboard for two days. Will it make starch there, and will it give out oxygen? Give the reason.",
        steps: [
          "Photosynthesis needs light as its source of energy.",
          "With no light there is no photosynthesis, so no new glucose (and so no new starch) is made and no oxygen is given out. The plant still respires, using up the food it already has.",
        ],
        answer: "No to both: without light the plant cannot photosynthesise, though it keeps respiring.",
      },
      practiceSet: [
        { prompt: "Which gas does a green plant take in from the air for photosynthesis?", answer: "Carbon dioxide" },
        { prompt: "In which part of a plant cell does photosynthesis take place?", answer: "The chloroplast" },
        { prompt: "In what form does a plant store the extra glucose it makes in photosynthesis?", answer: "Starch" },
        { prompt: "Which process breaks down glucose in the mitochondria to release energy?", answer: "Respiration" },
        { prompt: "What is the loss of water vapour from the leaves of a plant called?", answer: "Transpiration" },
      ],
      traps: [
        {
          title: "Respiration is the reverse, not a part, of photosynthesis",
          body: "Photosynthesis **builds** glucose in the **chloroplast** and stores energy. Breaking glucose down in the **mitochondria** to release energy is **respiration**.",
        },
        {
          title: "The food is a carbohydrate, not a protein",
          body: "The direct product of photosynthesis is **glucose**, a **carbohydrate**. Proteins and vitamins are made later from it, and minerals come in from the soil.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbpbph-pigments",
      name: "Chlorophyll and the other leaf pigments",
      intuition:
        "Chlorophyll is the plant's solar panel. It soaks up blue and red light and throws back green, which is why leaves look green. At its centre sits one magnesium ion, the way an iron ion sits at the centre of haemoglobin in blood.",
      definition:
        "- **Chlorophyll** is the **green** pigment and the **primary** pigment of photosynthesis (chlorophyll a above all). It sits in the **chloroplasts**.\n" +
        "- At the centre of each chlorophyll molecule is a **magnesium ion** (\\(\\text{Mg}^{2+}\\)) held in a ring. A plant short of magnesium turns yellow.\n" +
        "- It absorbs mainly **blue and red** light and reflects **green**.\n" +
        "- **Accessory pigments** catch extra light and pass it on: **chlorophyll b**, and the **carotenoids** (orange **carotene** and yellow **xanthophyll**), which also shield the leaf from too much light.\n" +
        "- **Anthocyanin** is not a photosynthetic pigment: it is dissolved in the vacuole and gives red, purple and blue colours to flowers, fruits and some leaves.",
      table: {
        columns: ["Pigment", "Colour", "Role"],
        rows: [
          { cells: ["Chlorophyll a", "Blue-green", "Primary pigment; holds a magnesium ion at its centre"], pyqExampleId: "05d81710-1214-47d4-989d-e6ea4c850108" },
          { cells: ["Chlorophyll b", "Yellow-green", "Accessory pigment"] },
          { cells: ["Carotene", "Orange", "Accessory pigment, a carotenoid"] },
          { cells: ["Xanthophyll", "Yellow", "Accessory pigment, a carotenoid"] },
          { cells: ["Anthocyanin", "Red, purple or blue", "Colours flowers and fruits; no part in photosynthesis"] },
          { cells: ["Haemoglobin (for contrast)", "Red", "Carries oxygen in blood; holds iron, not magnesium"], pyqExampleId: "8e9018cd-43b9-4343-ae34-b47e34752efa" },
        ],
      },
      pyqExampleId: "1da99dce-be2e-4d23-91d5-eae716089465",
      selfCheckExample: {
        prompt: "In autumn the leaves of some trees turn yellow and orange before they fall. Which pigments show then, and why were they hidden in summer?",
        steps: [
          "The yellow and orange colours come from the carotenoids: xanthophyll and carotene.",
          "In summer the leaf holds far more chlorophyll, whose green hides them. When the chlorophyll breaks down in autumn, the carotenoids show through.",
        ],
        answer: "Carotenoids (xanthophyll and carotene), hidden in summer by the much larger amount of green chlorophyll.",
      },
      practiceSet: [
        { prompt: "Which metal ion sits at the centre of a chlorophyll molecule?", answer: "Magnesium" },
        { prompt: "Which metal sits at the centre of the haemoglobin of blood?", answer: "Iron" },
        { prompt: "What colour is the pigment xanthophyll?", answer: "Yellow" },
        { prompt: "Which pigment gives red and purple colours to flowers but takes no part in photosynthesis?", answer: "Anthocyanin" },
        { prompt: "Which colour of light does chlorophyll reflect rather than absorb?", answer: "Green" },
      ],
      traps: [
        {
          title: "Magnesium, not iron, is in chlorophyll",
          body: "Chlorophyll holds a **magnesium** ion. **Iron** is the metal at the centre of **haemoglobin**. Options often swap the two, or offer calcium.",
        },
        {
          title: "Carotenoids help but are not the primary pigment",
          body: "Carotene and xanthophyll are **accessory** pigments that pass light on. The **primary** pigment is **chlorophyll**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbbpbph-stages",
      name: "The light reactions and the Calvin cycle",
      intuition:
        "Photosynthesis runs in two linked stages, like a power station feeding a workshop. The first stage uses light to make two energy carriers, ATP and NADPH. The second stage spends them to fix carbon dioxide into sugar, and it needs no light of its own.",
      definition:
        "- **Light reactions** (light-dependent): in the **thylakoid membranes** (the grana) of the chloroplast. Light splits **water**, which gives out the **oxygen**, and the energy makes **ATP** and **NADPH**.\n" +
        "- **Calvin cycle** (Calvin-Benson cycle, the light-independent or dark reactions): in the **stroma**. The enzyme **RuBisCO** fixes **carbon dioxide**, and **ATP and NADPH** from the first stage reduce it to **sugar**.\n" +
        "- So the Calvin cycle needs three things: carbon dioxide, ATP and NADPH. It does not need light directly, but it stops soon after the light does, because the ATP and NADPH run out.\n" +
        "- **Speed move**: oxygen, water splitting or ATP being made point to the light reactions; carbon dioxide being fixed or sugar being made point to the Calvin cycle. Glycolysis and the Krebs cycle belong to respiration and are always wrong here.",
      table: {
        columns: ["Stage", "Where", "Takes in", "Gives out"],
        rows: [
          { cells: ["Light reactions", "Thylakoid membranes (grana)", "Light and water", "Oxygen, ATP and NADPH"] },
          { cells: ["Calvin cycle", "Stroma", "Carbon dioxide, ATP and NADPH", "Sugar"], pyqExampleId: "7dd7efe0-2748-44a3-914e-1abedfc61ebd" },
        ],
      },
      pyqExampleId: "906d3238-518a-4ce8-84a7-fd5cd558699c",
      selfCheckExample: {
        prompt: "In a laboratory, the oxygen a plant gives out is traced back to its source. Does it come from the carbon dioxide or the water, and in which stage is it set free?",
        steps: [
          "Oxygen is released when light splits water molecules.",
          "Water splitting happens in the light reactions, on the thylakoid membranes. The carbon dioxide ends up in the sugar made in the Calvin cycle.",
        ],
        answer: "From the water, set free in the light reactions.",
      },
      practiceSet: [
        { prompt: "In which part of the chloroplast does the Calvin cycle take place?", answer: "The stroma" },
        { prompt: "Which enzyme fixes carbon dioxide in the Calvin cycle?", answer: "RuBisCO" },
        { prompt: "Which two energy carriers do the light reactions of photosynthesis make?", answer: "ATP and NADPH" },
        { prompt: "In which stage of photosynthesis is water split and oxygen given out?", answer: "The light reactions" },
      ],
      traps: [
        {
          title: "Dark reactions do not mean night reactions",
          body: "The Calvin cycle is called light-independent because it uses no light **directly**. It runs by day, on the **ATP and NADPH** made in the light reactions.",
        },
        {
          title: "Glycolysis and the Krebs cycle are respiration",
          body: "Carbon dioxide is fixed into sugar in the **Calvin cycle**. **Glycolysis** and the **Krebs cycle** break sugar down in respiration.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_MI_PROBIOTICS_NOTE: SubtopicNote = {
  subtopicName: "Useful Microorganisms",
  title: "Useful Microorganisms: Probiotics, Bread, Vinegar and Beverages",
  oneLineDefinition:
    "Useful microbes give us probiotic foods that keep the gut healthy, yeast that makes bread spongy, bacteria that turn alcohol into vinegar, and the fermentation behind coffee, cocoa, wine and cider.",
  whyItMatters:
    "13 questions, seven of them from board papers. Vinegar as acetic acid came as an MCQ in 2024 and 2025, the beverage from Lactobacillus brevis in 2024, and probiotics twice in 2026 (Clostridium as the harmful bacterium they reduce, and why they are popular). Board 2019 and 2024 also put an oil layer on a river and biopesticides in organic farming here, so the last card lists the microbes that clean and protect.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2mi-probiotics",
      name: "Probiotics",
      intuition:
        "Your intestine holds crowds of microbes, some helpful and some harmful. Probiotic foods add more of the helpful ones, so the helpful side wins.",
      definition:
        "- All milk products start the same way: lactobacilli turn lactose into **lactic acid**, which **coagulates** the milk proteins.\n" +
        "- **Probiotics** are also milk products, but they contain **active bacteria**: Lactobacillus, Acidophilus, Lactobacillus casei, Bifidobacterium bifidum, etc.\n" +
        "- They **maintain the balance** of intestinal microorganisms: they **increase** the microbes that help digestion and **decrease** harmful microbes such as **Clostridium**.\n" +
        "- **Forms:** yoghurt, kefir, sauerkraut (pickle of cabbage), dark chocolate, miso soup, pickles, oils, corn syrup, artificial sweeteners, microalgae (Spirulina, Chlorella, blue green algae).\n" +
        "- **Why they matter more today:** they form **colonies of useful microbes** in the alimentary canal and control other microbes and their metabolic activities; they **improve resistance**; they **lower the ill effects** of harmful substances formed in metabolism; useful microbes made **inactive by antibiotics** become active again.\n" +
        "- They are used to treat **diarrhoea**, and in **poultry** too.",
      table: {
        columns: ["Reason probiotics are popular", "What happens in the body"],
        rows: [
          { cells: ["Colonies of useful microbes", "Useful microbes settle in the alimentary canal and control other microbes"] },
          { cells: ["Balance of gut microbes", "Helpful microbes increase, harmful ones such as Clostridium decrease"] },
          { cells: ["Better resistance", "The body resists disease better"] },
          { cells: ["After antibiotics", "Useful microbes made inactive by antibiotics become active again"] },
          { cells: ["Medical use", "Treatment of diarrhoea, and of poultry"] },
        ],
      },
      selfCheckExample: {
        prompt: "A patient has finished a course of antibiotics. Why may a doctor suggest a probiotic food?",
        steps: [
          "Antibiotics make the useful microbes of the intestine inactive.",
          "Probiotics contain active useful bacteria such as Lactobacillus.",
          "They make the useful microbes active again and restore the balance of intestinal microbes.",
        ],
        answer: "To make the useful gut microbes, inactivated by antibiotics, active again",
      },
      practiceSet: [
        { prompt: "Name two bacteria present in probiotic products.", answer: "Any two of Lactobacillus, Acidophilus, Lactobacillus casei, Bifidobacterium bifidum" },
        { prompt: "What is sauerkraut?", answer: "A pickle of cabbage, a probiotic product" },
        { prompt: "Which substance coagulates the proteins of milk?", answer: "Lactic acid" },
      ],
      pyqExampleId: "febb3a89-3399-4ac9-8fab-bec163a958b7",
      traps: [
        {
          title: "Lactobacillus as the harmful bacterium",
          body: "Lactobacillus is a useful, probiotic bacterium. The harmful one the book names is Clostridium (board 2026 MCQ).",
        },
        {
          title: "A reason without the principle",
          body: "\"Probiotics are good for health\" states a fact only. Add the principle: they increase helpful gut microbes, decrease harmful ones and reactivate microbes killed by antibiotics.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-bread",
      name: "Bread and baker's yeast",
      intuition:
        "Yeast eats the sugar in dough and breathes out a gas. The gas cannot escape the sticky dough, so it puffs up into tiny pockets, and the bread turns soft and spongy.",
      definition:
        "- **Dough** is made by mixing **baker's yeast (Saccharomyces cerevisiae)**, water, salt and other materials with flour.\n" +
        "- Yeast ferments the carbohydrates: **sugar becomes carbon dioxide and ethanol**.\n" +
        "- The dough **rises because of \\(\\text{CO}_2\\)**, and the bread becomes **spongy**.\n" +
        "- **Compressed yeast** is used in commercial bakeries; a **dry, granular** form is sold for home use.\n" +
        "- Yeast made for commercial use contains **carbohydrates, fats, proteins, vitamins and minerals**, so bread and other yeast products become **nutritive**.\n" +
        "- Vinegar, soya sauce and monosodium glutamate (ajinomoto), used in Chinese food, are also made by microbial fermentation.",
      table: {
        columns: ["Question", "Answer from the book"],
        rows: [
          { cells: ["Which yeast is used for bread?", "Baker's yeast, Saccharomyces cerevisiae"] },
          { cells: ["What does yeast make from sugar?", "Carbon dioxide and ethanol"] },
          { cells: ["Why does the dough rise?", "Because of the carbon dioxide formed"] },
          { cells: ["Which yeast form do bakeries use?", "Compressed yeast; dry granular yeast at home"] },
          { cells: ["Why is yeast bread nutritive?", "Yeast contains carbohydrates, fats, proteins, vitamins and minerals"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which two products form when yeast ferments the sugar in bread dough, and which of them makes the dough rise?",
        steps: [
          "Yeast ferments the carbohydrates of the flour.",
          "Sugar is converted into carbon dioxide and ethanol.",
          "The gas, carbon dioxide, makes the dough rise.",
        ],
        answer: "Carbon dioxide and ethanol; carbon dioxide makes it rise",
      },
      practiceSet: [
        { prompt: "Give the scientific name of baker's yeast.", answer: "Saccharomyces cerevisiae" },
        { prompt: "Why are bread and other yeast products nutritive?", answer: "Commercial yeast contains carbohydrates, fats, proteins, vitamins and minerals" },
        { prompt: "Name two ingredients of Chinese food made by microbial fermentation.", answer: "Any two of vinegar, soya sauce, monosodium glutamate (ajinomoto)" },
      ],
      pyqExampleId: "f7292c95-3f92-4f81-91ab-126599517ef2",
      traps: [
        {
          title: "Ethanol makes the bread rise",
          body: "Both carbon dioxide and ethanol form, but only the gas, carbon dioxide, raises the dough.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-vinegar",
      name: "Vinegar, soya sauce and beverages",
      intuition:
        "Vinegar is made in two steps by two kinds of microbe: yeast first turns sugar into alcohol, then bacteria turn the alcohol into acid. Fruits and seeds for drinks go through microbes too.",
      definition:
        "- **Vinegar** gives a sour taste to food and preserves pickles, sauce, ketch-up and chutneys. **Chemically, vinegar is 4% acetic acid** \\(\\left(\\text{CH}_3\\text{COOH}\\right)\\).\n" +
        "- **Step 1:** ethanol is made by fermenting fruit juices, maple syrup, sugar molasses or starch of roots with the yeast **Saccharomyces cerevisiae**.\n" +
        "- **Step 2:** bacteria **Acetobacter and Glucanobacter** are mixed with the ethanol; acetic acid and by-products form. The acid is separated by rarefaction, bleached with potassium ferrocyanide and pasteurised; a very small quantity of \\(\\text{SO}_2\\) gas is added to give vinegar.\n" +
        "- **Soya sauce:** flour of wheat or rice and soyabean, fermented by the fungus **Aspergillus oryzae**.\n" +
        "- **Beverages:** the table gives the fruit, the microbe and its role for each drink.",
      table: {
        columns: ["Beverage", "Fruit", "Microbe used", "Role of microbe"],
        rows: [
          { cells: ["Coffee", "Caffea arabica", "Lactobacillus brevis", "Separating seeds from fruit"] },
          { cells: ["Cocoa", "Theobroma cacao", "Candida, Hansenula, Pichia, Saccharomyces", "Separating seeds from fruit"] },
          { cells: ["Wine", "Grapes", "Saccharomyces cerevisiae", "Fermentation of juice"] },
          { cells: ["Cider", "Apple", "Saccharomyces cerevisiae", "Fermentation of juice"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which yeast is used for wine and for cider, and what does it do in both?",
        steps: [
          "Wine comes from grapes and cider from apples.",
          "Both use the same yeast, Saccharomyces cerevisiae.",
          "Its role in both is fermentation of the fruit juice.",
        ],
        answer: "Saccharomyces cerevisiae; it ferments the juice",
      },
      practiceSet: [
        { prompt: "Which fungus is used to make soya sauce?", answer: "Aspergillus oryzae" },
        { prompt: "Name the two bacteria mixed with ethanol to make acetic acid.", answer: "Acetobacter and Glucanobacter" },
        { prompt: "Which gas is added in a very small quantity in the last step of vinegar making?", answer: "Sulphur dioxide, \\(\\text{SO}_2\\)" },
        { prompt: "What is the role of microbes in making cocoa?", answer: "Separating the seeds from the fruit" },
      ],
      pyqExampleId: "44ce4598-6daa-41cf-a2cb-e50d1e3644f6",
      traps: [
        {
          title: "Lactobacillus brevis and cocoa",
          body: "In the book's table Lactobacillus brevis works on Caffea arabica and gives coffee. Cocoa uses Candida, Hansenula, Pichia and Saccharomyces.",
        },
        {
          title: "Vinegar from yeast alone",
          body: "Yeast only makes the ethanol. Acetobacter and Glucanobacter turn the ethanol into acetic acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-helpers",
      name: "Useful microbes and their jobs",
      intuition:
        "Microbes do more than make food. Some fight disease, some eat oil and plastic, and some protect crops. A board question often names a problem and asks which microbe solves it.",
      definition:
        "- **Antibiotics** from bacteria and fungi have controlled many diseases: penicillin, cephalosporins, erythromycin, streptomycin, tetracyclins and others act against gram positive and gram negative bacteria; **rifamycin** is effective against tuberculosis.\n" +
        "- **Oil spills:** Pseudomonas spp. and Alcanovorax borkumensis, the **hydrocarbonoclastic bacteria (HCB)**, break down the oil.\n" +
        "- **Farming:** bacterial and fungal toxins act as **bioinsecticides**; Azotobacter is used in organic farming.\n" +
        "- The table pairs each job with the microbe the book names. The later pages of this chapter teach each one in full.",
      table: {
        columns: ["Job", "Microbe named in the book"],
        rows: [
          { cells: ["Antibiotic against tuberculosis", "Rifamycin"] },
          {
            cells: ["Clearing oil spills", "Pseudomonas spp., Alcanovorax borkumensis"],
            noteAmber: "Board 2019 asked what you would do about an oil layer on a river.",
          },
          { cells: ["Decomposing PET plastic", "Vibrio, Ideonella sakaiensis"] },
          { cells: ["Decomposing rubber", "Actinomycetes, Streptomyces, Nocardia, Actinoplanes"] },
          { cells: ["Using up sulphuric acid of acid rain", "Acidophillium spp., Acidobacillus ferroxidens"] },
          { cells: ["Locking up uranium salts", "Geobacter"] },
          { cells: ["Organic farming inoculant", "Azotobacter"] },
          {
            cells: ["Killing pests", "Bacterial and fungal toxins; Spinosad"],
            noteAmber: "Board 2024 asked the importance of biopesticides in organic farming.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Plastic bottles pile up in city garbage. Which microbes named in the book can decompose their material?",
        steps: [
          "Plastic bottles are made of PET (polyethylene terephthalate polyester).",
          "The book names Vibrio and Ideonella sakaiensis as species that decompose PET.",
        ],
        answer: "Vibrio and Ideonella sakaiensis",
      },
      practiceSet: [
        { prompt: "Which antibiotic is effective against tuberculosis?", answer: "Rifamycin" },
        { prompt: "Which microbe turns soluble uranium salts into insoluble ones?", answer: "Geobacter" },
        { prompt: "Name two antibiotics obtained from bacteria or fungi.", answer: "Any two of penicillin, cephalosporins, erythromycin, streptomycin, tetracyclins" },
      ],
      pyqExampleId: "f5e655c9-9e04-4fb1-a9d9-343bdf60ca87",
      traps: [
        {
          title: "Oil removed by skimming alone",
          body: "The book says the oil layer is not easy to remove by a mechanical method. Name the bacteria: Pseudomonas and Alcanovorax borkumensis.",
        },
        {
          title: "A job without a microbe",
          body: "When the question asks which microbe, a general answer such as \"bacteria\" loses the mark. Give the name the book prints.",
        },
      ],
    },
  ],
};

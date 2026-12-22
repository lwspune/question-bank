import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_SF_PLANT_NOTE: SubtopicNote = {
  subtopicName: "Plant Breeding",
  title: "Plant Breeding",
  oneLineDefinition:
    "Plant breeding is the purposeful change of a crop's genes to give plant types that yield more, resist disease and pests, and carry more nutrients, by hybridisation, selection and induced mutation.",
  whyItMatters:
    "5 Bihar Board questions on this page, the most in this chapter. The 2024 paper set an MCQ on how virus-resistant mung bean was obtained. The 2025 paper set MCQs on the Yellow Revolution and on the radiation used to cause mutations, a 2-mark definition of germplasm and a 5-mark long answer on biofortification.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhbsf-revolutions",
      name: "The Green Revolution and the other revolutions",
      intuition:
        "Each colour names one push to grow more of one food. Green was grain, the first and the biggest; the rest followed for milk, fish and oil.",
      definition:
        "- The **Green Revolution** of the 1960s raised India's food grain output through **high-yielding, disease-resistant varieties** of wheat and rice, bred by plant breeding.\n" +
        "- Between 1960 and 2000, **wheat** output rose from **11 to 75 million tonnes** and **rice** from **35 to 89.5 million tonnes**.\n" +
        "- **Wheat**: semi-dwarf wheat was developed by **Norman E. Borlaug** in Mexico. In 1963 India brought in high-yielding, disease-resistant varieties such as **Sonalika** and **Kalyan Sona**.\n" +
        "- **Rice**: semi-dwarf varieties came from **IR-8** (bred at IRRI, the Philippines) and **Taichung Native-1** (Taiwan); India later bred **Jaya** and **Ratna**.\n" +
        "- **Sugarcane**: Saccharum barberi of north India (low sugar and yield) was crossed with **Saccharum officinarum** of south India (thick stems, more sugar), giving canes with high yield, thick stems and high sugar that grow in north India.\n" +
        "- Other drives took the same idea to other foods: the **White Revolution** for milk, the **Blue Revolution** for fish and the **Yellow Revolution** for **oilseeds** such as mustard, groundnut and sunflower.",
      table: {
        columns: ["Revolution", "Product"],
        rows: [
          { cells: ["Green Revolution", "Food grains, mainly wheat and rice"] },
          { cells: ["White Revolution", "Milk"] },
          { cells: ["Blue Revolution", "Fish"] },
          { cells: ["Yellow Revolution", "Oilseeds"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Between 1960 and 2000, by how many million tonnes did India's wheat output rise during the Green Revolution, and roughly how many times larger did it become?",
        steps: [
          "Wheat output rose from 11 million tonnes to 75 million tonnes.",
          "Rise = 75 minus 11 = 64 million tonnes.",
          "75 divided by 11 is about 6.8, so output became nearly 7 times larger.",
        ],
        answer: "A rise of 64 million tonnes, nearly 7 times the 1960 output",
      },
      practiceSet: [
        {
          prompt: "Name two semi-dwarf rice varieties bred in India.",
          answer: "Jaya and Ratna",
        },
        {
          prompt: "Which revolution is linked with a rise in fish production?",
          answer: "The Blue Revolution",
        },
      ],
      pyqExampleId: "3b77ed5e-a301-4981-acbb-122896d72ae5",
      traps: [
        {
          title: "Yellow is not eggs",
          body: "The Yellow Revolution is about oilseeds. Eggs and poultry belong to a different drive; the colour of the yolk is a tempting wrong option.",
        },
        {
          title: "The two rice parents",
          body: "Semi-dwarf rice came from IR-8 and Taichung Native-1. Sonalika and Kalyan Sona are wheat varieties, not rice.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-steps",
      name: "Germplasm and the steps of plant breeding",
      intuition:
        "A breeder cannot select a trait that is not there. So the work starts by gathering every variety of the crop, wild and cultivated, and only then picks and crosses the best.",
      definition:
        "- **Plant breeding** is the purposeful manipulation of plant species to create plant types better suited for cultivation: higher yield and resistance to disease.\n" +
        "- **Germplasm** is the entire collection of plants or seeds that has **all the diverse alleles for all the genes** of a crop. Collecting and keeping it (**germplasm collection**) is the first step, because selection needs variability.\n" +
        "- The main steps of breeding a new variety, in order:\n" +
        "- Step 1, **Collection of variability**: gather wild varieties, species and relatives of the crop (germplasm).\n" +
        "- Step 2, **Evaluation and selection of parents**: the germplasm is evaluated to find plants with the wanted mix of characters.\n" +
        "- Step 3, **Cross hybridisation among the selected parents**: the wanted characters of two parents are joined in one plant, for example high protein from one and disease resistance from another.\n" +
        "- Step 4, **Selection and testing of superior recombinants**: only the progeny with the wanted mix of characters are chosen, and they are made homozygous so the characters do not segregate.\n" +
        "- Step 5, **Testing, release and commercialisation of new cultivars**: the new lines are grown in research fields, then in farmers' fields for **at least three growing seasons** at several places, and compared with the best local cultivar (the **check** or reference cultivar).",
      table: {
        columns: ["Step", "Why it is done"],
        rows: [
          { cells: ["Collection of variability", "Gives the alleles to choose from"] },
          { cells: ["Evaluation and selection of parents", "Finds plants with the wanted characters"] },
          { cells: ["Cross hybridisation", "Joins good characters of two parents"] },
          { cells: ["Selection of superior recombinants", "Keeps only the best progeny, made homozygous"] },
          { cells: ["Testing and release", "Proves yield and quality in farmers' fields before sale"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A new wheat line beats every other line in the research field. Why can it not be sold to farmers straight away?",
        steps: [
          "A line must first be grown in farmers' fields for at least three growing seasons at several places.",
          "Its yield and quality are compared with the best local cultivar, the check cultivar, before it is released.",
        ],
        answer: "It must first be tested in farmers' fields for at least three seasons against the check cultivar",
      },
      practiceSet: [
        {
          prompt: "Why are the selected recombinants made homozygous?",
          answer: "So that the wanted characters do not segregate in the next generations",
        },
        {
          prompt: "What is a check cultivar?",
          answer: "The best available local variety, used as a reference to compare a new line",
        },
      ],
      pyqExampleId: "4c7779e3-8600-4ee4-85ec-a0119ccccc2e",
      traps: [
        {
          title: "Germplasm is the whole collection",
          body: "Germplasm means all the diverse alleles of all the genes of a crop, from many varieties. One good seed or one variety is not germplasm.",
        },
        {
          title: "Keep the five steps in order",
          body: "Collection comes first and release comes last. A 5-mark answer that puts hybridisation before the evaluation of parents loses the order mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-mutation",
      name: "Breeding for disease and pest resistance: mutation breeding",
      intuition:
        "If no variety carries the gene you want, make the change yourself: radiation or chemicals alter genes at random, and you keep the rare plant that happens to resist the disease.",
      definition:
        "- Fungi, bacteria and viruses attack crops: **rusts** such as brown rust of wheat, red rot of sugarcane and late blight of potato (fungi); black rot of crucifers (bacteria); tobacco mosaic and turnip mosaic (viruses). Resistant varieties raise yield and cut the use of fungicides and bactericides.\n" +
        "- **Conventional breeding** uses hybridisation and selection: screen the germplasm for resistance, cross the chosen parents, select and evaluate the hybrids, then test and release the new variety.\n" +
        "- **Mutation** is a change in the base sequence of a gene that gives a character not found in the parent.\n" +
        "- **Mutation breeding**: mutations are induced with **chemicals** or **radiation such as gamma rays**, and plants with the wanted character are selected and used as a source in breeding.\n" +
        "- In **mung bean**, resistance to **yellow mosaic virus** and **powdery mildew** was induced by mutations.\n" +
        "- Resistance genes can also come from **wild species**: the bhindi variety **Parbhani Kranti** got resistance to yellow mosaic virus from a wild relative.\n" +
        "- Pest resistance comes from plant features too: **hairy leaves** keep jassids off cotton and the cereal leaf beetle off wheat; **solid stems** in wheat resist the stem sawfly; **smooth-leaved, nectar-less** cotton does not attract bollworms.",
      table: {
        columns: ["Crop and variety", "Resistant to"],
        rows: [
          { cells: ["Wheat, Himgiri", "Leaf and stripe rust, hill bunt"] },
          { cells: ["Cowpea, Pusa Komal", "Bacterial blight"] },
          { cells: ["Chilli, Pusa Sadabahar", "Chilli mosaic virus, tobacco mosaic virus and leaf curl"] },
          { cells: ["Mung bean (by mutation)", "Yellow mosaic virus and powdery mildew"] },
          { cells: ["Bhindi, Parbhani Kranti (gene from a wild species)", "Yellow mosaic virus"] },
          { cells: ["Okra, Pusa Sawani and Pusa A-4", "Shoot and fruit borers"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A breeder searches the whole germplasm of a crop and finds no plant that resists a new fungal disease. Which method can still give a resistant variety, and how?",
        steps: [
          "Hybridisation needs a resistant parent, and none exists here.",
          "Mutation breeding can create the trait: seeds are treated with chemicals or gamma rays, and the rare plants that resist the fungus are selected and used in breeding.",
        ],
        answer: "Mutation breeding: induce mutations with chemicals or gamma rays and select the resistant plants",
      },
      practiceSet: [
        {
          prompt: "Name the bhindi variety that got resistance to yellow mosaic virus from a wild species.",
          answer: "Parbhani Kranti",
        },
        {
          prompt: "Which plant feature makes wheat resistant to the stem sawfly?",
          answer: "Solid stems",
        },
      ],
      pyqExampleId: "8c27fe6b-2ad5-43f8-a627-f6a3a137159b",
      traps: [
        {
          title: "Mung bean and bhindi used different methods",
          body: "Mung bean got its yellow mosaic virus resistance by induced mutation; bhindi (Parbhani Kranti) got it from a wild species. Do not give the same method for both.",
        },
        {
          title: "Gamma rays are the textbook mutagen",
          body: "When an MCQ asks what is used to induce mutation in crops, gamma rays (or chemicals) is the answer the book gives. Alpha rays barely pass into a seed.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbsf-biofort",
      name: "Biofortification",
      intuition:
        "A child can eat enough rice and still lack iron or vitamin A. Biofortification puts more of these nutrients into the crop itself, so the ordinary meal does the work.",
      definition:
        "- **Biofortification** is breeding crops with **higher levels of vitamins and minerals**, or **more protein and healthier fats**. It is the most practical way to improve public health, because millions suffer from micronutrient, protein and vitamin deficiencies (**hidden hunger**).\n" +
        "- Breeding for better nutritional quality aims to improve:\n" +
        "- **Protein** content and quality.\n" +
        "- **Oil** content and quality.\n" +
        "- **Vitamin** content.\n" +
        "- **Micronutrient and mineral** content.\n" +
        "- **Maize**: hybrids released in 2000 had **twice** the **lysine and tryptophan** of the hybrids then grown.\n" +
        "- **Wheat**: the variety **Atlas 66**, rich in protein, has been used as a donor to improve cultivated wheat.\n" +
        "- **Rice**: an **iron-fortified** variety carries over **five times** the iron of common varieties.\n" +
        "- **IARI, New Delhi** has released vegetables rich in vitamins and minerals: vitamin A rich carrots, spinach and pumpkin; vitamin C rich bitter gourd, bathua, mustard and tomato; iron and calcium rich spinach and bathua; protein rich beans (broad, lablab, French and garden peas).",
      table: {
        columns: ["Crop", "What was improved"],
        rows: [
          { cells: ["Maize hybrids (2000)", "Twice the lysine and tryptophan"] },
          { cells: ["Wheat, Atlas 66", "High protein; a donor parent"] },
          { cells: ["Rice", "Over five times the iron"] },
          { cells: ["Carrot, spinach, pumpkin", "Vitamin A"] },
          { cells: ["Bitter gourd, bathua, mustard, tomato", "Vitamin C"] },
          { cells: ["Broad bean, lablab, French bean, garden pea", "Protein"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Suppose common rice has 1 mg of iron per 100 g. How much iron would 100 g of the iron-fortified variety carry, and what is this kind of breeding called?",
        steps: [
          "The iron-fortified rice carries over five times the iron of common varieties.",
          "5 times 1 mg = 5 mg, so more than 5 mg per 100 g.",
          "Breeding a crop for more vitamins or minerals is biofortification.",
        ],
        answer: "More than 5 mg per 100 g; this is biofortification",
      },
      practiceSet: [
        {
          prompt: "Which two amino acids were doubled in the maize hybrids of 2000?",
          answer: "Lysine and tryptophan",
        },
        {
          prompt: "Name two vegetables released by IARI that are rich in vitamin C.",
          answer: "Any two of bitter gourd, bathua, mustard and tomato",
        },
      ],
      pyqExampleId: "bb44e479-1125-4d24-bc74-7a725c5d081d",
      traps: [
        {
          title: "Biofortification is breeding, not adding",
          body: "Mixing iron into flour at a mill is food fortification. Biofortification breeds the nutrient into the crop itself.",
        },
        {
          title: "A 5-mark answer needs three parts",
          body: "Give the definition, the four aims (protein, oil, vitamins, minerals) and at least three named crops with what was raised. A definition alone earns about one mark.",
        },
      ],
    },
  ],
};

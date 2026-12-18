import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_MI_INDUSTRIAL_NOTE: SubtopicNote = {
  subtopicName: "Industrial and Applied Microbiology",
  title: "Industrial and Applied Microbiology",
  oneLineDefinition:
    "Industrial microbiology puts microbes to commercial use: milk products, enzymes, organic acids and food additives, fuels and biofuel, the clean-up of waste, sewage, oil spills and plastic, and help for crops in organic farming.",
  whyItMatters:
    "45 questions, 27 of them from board papers. The board set the cheese paragraph (2025) and the cheese set (2022), why microbial enzymes replace chemical catalysts (2019, 2026), the biofuel cycle as a picture (2022, 2026), the oil spill paragraph with blanks (2020, 2024), the concept picture of sewage after processing (2025), the constituents and effects of acid rain (2025) and why farmers opt for organic farming (2026). The concepts follow the book's headings in order: dairy, enzymes and additives, fuels, waste and sewage, clean technology, farming.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss2mi-industrial",
      name: "Applied and industrial microbiology",
      intuition:
        "Microbes are tiny factories. Once we learnt which microbe makes which substance, we could grow them in huge tanks and make food, medicines and chemicals for millions of people.",
      definition:
        "- **Applied microbiology:** the branch of biology that studies the enzymes of some prokaryotes and eukaryotic microbes, proteins, applied genetics, molecular biology, etc. It is used for society: food, medicines and other products are made on a **large scale** with the help of microorganisms.\n" +
        "- **Industrial microbiology:** the science of the **commercial use of microbes**, covering economic, social and environment related processes and products.\n" +
        "- **Main feature A:** various products made by the **fermentation process**: bread, cheese, wine, raw material for chemicals, enzymes, nutrients, medicines, etc.\n" +
        "- **Main feature B:** use of microbes for **garbage management and pollution control**.\n" +
        "- **Why mutant strains are used more and more:** in the industrial production of milk products, bacteria can be **attacked by viruses**, so strict cleanliness and sterilisation are essential and **virus-resistant varieties** of bacteria are developed. Recently the use of **mutant varieties** has increased: artificially made strains help to **avoid unnecessary steps and materials**.",
      table: {
        columns: ["Term", "What it means", "Example from the book"],
        rows: [
          { cells: ["Applied microbiology", "Study of microbial enzymes, proteins and genetics, used to make products on a large scale", "Food and medicines produced with microorganisms"] },
          {
            cells: ["Industrial microbiology", "Commercial use of microbes in economic, social and environment related processes", "Bread, cheese, wine, enzymes, medicines"],
            noteAmber: "Board 2024 asked for any two of its features.",
          },
          { cells: ["Feature A", "Products made by fermentation", "Bread, cheese, wine, raw material for chemicals, nutrients"] },
          { cells: ["Feature B", "Garbage management and pollution control", "Microbes used to dispose of waste and clean pollution"] },
          { cells: ["Mutant strain", "An artificially made strain of a useful bacterium", "Strains that avoid unnecessary steps in making milk products"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give scientific reason: virus-resistant varieties of bacteria are developed for the milk products industry.",
        steps: [
          "Statement: milk products are made in industry with the help of bacteria.",
          "Principle: these bacteria can be attacked by viruses, which would spoil the whole batch.",
          "Conclusion: so, along with strict cleanliness and sterilisation, varieties of bacteria that resist viruses are developed.",
        ],
        answer: "Because the useful bacteria can be attacked by viruses during production",
      },
      practiceSet: [
        { prompt: "Which process is used to make bread, cheese and wine in industrial microbiology?", answer: "Fermentation" },
        { prompt: "Name the science of the commercial use of microbes.", answer: "Industrial microbiology" },
        { prompt: "Why has the use of mutant varieties of bacteria increased?", answer: "Artificially made strains help to avoid unnecessary steps and materials" },
      ],
      pyqExampleId: "33257e27-3163-4a7e-acf6-4b0ffae26a20",
      traps: [
        {
          title: "Only half of the features",
          body: "Industrial microbiology has two main features in the book. Fermentation products are one; garbage management and pollution control is the other. A two-mark answer that gives two fermentation products names only one feature.",
        },
        {
          title: "Mutant strains without the reason",
          body: "Saying \"mutant strains are better\" earns little. State both reasons: bacteria can be attacked by viruses, and artificial strains avoid unnecessary steps and materials.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-milk",
      name: "Milk products: yoghurt, butter and cheese",
      intuition:
        "Milk spoils fast. People learnt long ago that letting the right bacteria sour it turns it into curd, butter or cheese, which keep longer and taste better. Industry does the same thing, only with more skill and on a huge scale.",
      definition:
        "- Since ancient days milk is turned into products such as cheese, butter, cream, kefir and yoghurt **for its preservation**. Their water content and acidity change, and texture, taste and flavour improve.\n" +
        "- Most milk products are made with the **bacteria in milk itself**; only **cheese** is made with the help of **fungi**.\n" +
        "- **The basic process** (yoghurt, cheese, cream): milk is **pasteurised** to destroy unwanted microbes, then fermented with **lactobacilli**. Lactose sugar becomes **lactic acid**, and lactic acid **coagulates** the milk proteins. Flavour compounds form too: **diacetyl** has the flavour of butter.\n" +
        "- **Yoghurt:** condensed milk powder is added to keep up the protein. Milk is boiled and cooled to warm, then **Streptococcus thermophilus** and **Lactobacillus delbrueckii** are added in **1:1** proportion. Lactic acid from Streptococcus makes the proteins gel (dense consistency); **acetaldehyde** from lactobacilli gives the typical taste. Pasteurisation improves shelf life and probiotic properties.\n" +
        "- **Butter:** two types, sweet cream and **cultured**; microbes are used for the cultured variety.\n" +
        "- **Cheese:** made on a large scale from the plentiful **cow milk**. Chemical and **microbiological tests** of the milk come first. Colours and microbes (**Lactobacillus lactis, Lactobacillus cremoris, Streptococcus thermophilus**) make the milk sour. **Whey** is removed for a dense texture. Then the solid yoghurt is cut, washed, rubbed, salted and mixed with microbes, pigments and flavours, pressed, cut and stored for **ripening**.",
      table: {
        columns: ["Product", "Microbes the book names", "What they do"],
        rows: [
          { cells: ["Yoghurt", "Streptococcus thermophilus and Lactobacillus delbrueckii, 1:1", "Lactic acid gels the proteins; acetaldehyde gives the taste"] },
          { cells: ["Cultured butter", "Microbes (the book names none)", "Make the cultured variety"] },
          {
            cells: ["Cheese", "Lactobacillus lactis, Lactobacillus cremoris, Streptococcus thermophilus", "Make the milk sour before the whey is removed"],
            noteAmber: "Board 2025 asked this cheese paragraph with blanks.",
          },
          { cells: ["All milk products", "Lactobacilli", "Turn lactose into lactic acid, which coagulates milk proteins"] },
        ],
      },
      selfCheckExample: {
        prompt: "In what proportion are the two bacterial strains added to warm milk to make yoghurt, and what does each give?",
        steps: [
          "The strains are Streptococcus thermophilus and Lactobacillus delbrueckii.",
          "They are added in 1:1 proportion.",
          "Streptococcus forms lactic acid, which gels the proteins: dense consistency.",
          "Lactobacilli form acetaldehyde: the characteristic taste.",
        ],
        answer: "1:1; Streptococcus gives the dense consistency, lactobacilli give the taste",
      },
      practiceSet: [
        { prompt: "Which compound gives butter its flavour?", answer: "Diacetyl" },
        { prompt: "Why is milk pasteurised at the start of making yoghurt, cheese or cream?", answer: "To destroy unwanted microbes" },
        { prompt: "Which milk product is made with the help of fungi?", answer: "Cheese" },
        { prompt: "What is removed from soured milk to give cheese a dense texture?", answer: "Whey" },
      ],
      pyqExampleId: "07ef048b-a6cc-4e30-a4ba-82583fe0f8e6",
      traps: [
        {
          title: "Lactic acid and lactose mixed up",
          body: "Lactose is the sugar of milk. Lactobacilli turn it into lactic acid, and it is the lactic acid that coagulates the milk proteins.",
        },
        {
          title: "Every milk product made with fungi",
          body: "Most milk products use the bacteria in milk itself. Only cheese is made with the help of fungi.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-rennet",
      name: "Rennet, protease and the types of cheese",
      intuition:
        "Cheese needs an enzyme to set it. The old enzyme came from cattle, so vegetarians could not eat that cheese. A fungus now makes an enzyme that does the same job.",
      definition:
        "- **Earlier:** the enzyme **rennet**, obtained from the **alimentary canal of cattle**, was traditionally used.\n" +
        "- **At present:** the enzyme **protease**, obtained from **fungi**, is used to produce **vegetarian cheese**.\n" +
        "- The whey separated from the yoghurt has some other uses.\n" +
        "- **Freshly made cheese is always soft:** cottage cheese, cream cheese, mozzarella.\n" +
        "- Stored for **3 to 12 months**, it becomes semi-hard **cheddar** cheese; ripened for **12 to 18 months**, it becomes very hard **parmesan** cheese.",
      table: {
        columns: ["Item", "Source or time", "Result"],
        rows: [
          { cells: ["Rennet", "Alimentary canal of cattle", "Used traditionally, earlier"] },
          { cells: ["Protease", "Fungi", "Vegetarian cheese, used at present"] },
          { cells: ["Fresh cheese", "Just made", "Soft: cottage, cream, mozzarella"] },
          { cells: ["Cheddar", "Stored 3 to 12 months", "Semi-hard cheese"] },
          { cells: ["Parmesan", "Ripened 12 to 18 months", "Very hard cheese"] },
        ],
      },
      selfCheckExample: {
        prompt: "A cheese has been ripened for 15 months. Which type is it likely to be, and is it soft or hard?",
        steps: [
          "15 months lies in the range 12 to 18 months.",
          "Cheese ripened that long is parmesan.",
          "Parmesan is very hard.",
        ],
        answer: "Parmesan, a very hard cheese",
      },
      practiceSet: [
        { prompt: "Name two soft cheeses.", answer: "Any two of cottage cheese, cream cheese, mozzarella" },
        { prompt: "After how long in store does cheddar cheese form?", answer: "3 to 12 months" },
        { prompt: "From where was the enzyme rennet obtained?", answer: "The alimentary canal of cattle" },
      ],
      pyqExampleId: "4c8f7bb6-389b-4ca4-a280-bf12788d6743",
      traps: [
        {
          title: "Rennet for vegetarian cheese",
          body: "Rennet comes from cattle, so it is the old enzyme. Vegetarian cheese is made with protease from fungi.",
        },
        {
          title: "Protease from bacteria",
          body: "In the book's paragraph the protease for vegetarian cheese comes from fungi. Write fungi.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-enzymes",
      name: "Microbial enzymes instead of chemical catalysts",
      intuition:
        "A chemical catalyst often needs great heat and pressure and makes unwanted side products. An enzyme from a microbe works gently, does only its one job, and can be used again.",
      definition:
        "- Nowadays **microbial enzymes** are used in chemical industry **instead of chemical catalysts**. The book's reasons:\n" +
        "- They are **active at low temperature, pH and pressure**, so **energy is saved** and **erosion-proof instruments** are not needed.\n" +
        "- They carry out **specific processes**, so **unnecessary by-products are not formed** and the expense on **purification** is minimised.\n" +
        "- Elimination and decomposition of **waste material is avoided**, and enzymes **can be reused**. So they are **eco-friendly**.\n" +
        "- **Examples:** oxido-reductases, transferases, hydrolases, lyases, isomerases, ligases.\n" +
        "- **Detergents:** with enzymes mixed in, dirt is removed **at low temperature** too.\n" +
        "- **Glucose and fructose syrup** are obtained from corn flour by enzymes from **bacilli and streptomyces**.\n" +
        "- Microbial enzymes are used in the cheese, plant extract, textile, leather and paper industries.",
      table: {
        columns: ["Property of microbial enzymes", "Benefit to industry"],
        rows: [
          {
            cells: ["Active at low temperature, pH and pressure", "Energy saved; no erosion-proof instruments needed"],
            noteAmber: "Board 2019 and 2026 asked this as a give-reasons item.",
          },
          { cells: ["Carry out specific processes", "No unnecessary by-products; less spent on purification"] },
          { cells: ["No waste to eliminate and decompose", "Eco-friendly"] },
          { cells: ["Can be reused", "Eco-friendly and cheaper"] },
          { cells: ["Work at low temperature in detergents", "Dirt removed without hot water"] },
        ],
      },
      selfCheckExample: {
        prompt: "Give scientific reason: enzymes obtained by microbial processes are mixed with detergents.",
        steps: [
          "Statement: detergents now carry microbial enzymes.",
          "Principle: microbial enzymes are active at low temperature.",
          "Conclusion: so dirt and muck are removed at low temperature too, and energy is saved.",
        ],
        answer: "Because the enzymes remove dirt even at low temperature",
      },
      practiceSet: [
        { prompt: "Name any three classes of microbial enzymes.", answer: "Any three of oxido-reductases, transferases, hydrolases, lyases, isomerases, ligases" },
        { prompt: "Which microbes supply the enzymes that make glucose and fructose syrup from corn flour?", answer: "Bacilli and streptomyces" },
        { prompt: "Why is less money spent on purification when enzymes are used?", answer: "Enzymes carry out specific processes, so unnecessary by-products are not formed" },
      ],
      pyqExampleId: "162f70b0-984a-4d08-84a0-2bc48e66f1d1",
      traps: [
        {
          title: "One reason for a two-mark item",
          body: "Give at least two reasons: low temperature, pH and pressure (energy saved) and specific action (no by-products, less purification). Add reuse and eco-friendliness if space allows.",
        },
        {
          title: "Enzymes work at high temperature",
          body: "It is the chemical catalyst that needs harsh conditions. Microbial enzymes are active at low temperature, pH and pressure.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-acids",
      name: "Organic acids and amino acids made by microbes",
      intuition:
        "Feed a microbe cheap sugar such as molasses and it hands back a useful acid. Each acid has its own microbe and its own use, so learn them as rows of one table.",
      definition:
        "- The book's table gives, for each product, the **source** (raw material), the **microbe** and the **use**.\n" +
        "- **Aspergillus niger** makes two of them: **citric acid** (from sugar molasses) and **gluconic acid** (from glucose).\n" +
        "- **L-glutamic acid** is an **amino acid**; it is used to make **monosodium glutamate (Ajinomoto)**.\n" +
        "- **Acetic acid** is the acid of vinegar: \\(\\text{CH}_3\\text{COOH}\\), made from ethanol by Acetobacter and Glucanobacter.",
      table: {
        columns: ["Product", "Source", "Microbe", "Use"],
        rows: [
          { cells: ["L-glutamic acid (amino acid)", "Sugar and beet molasses, ammonia salt", "Brevibacterium, Corynobacterium", "Monosodium glutamate (Ajinomoto)"] },
          { cells: ["Citric acid", "Sugar molasses, salt", "Aspergillus niger", "Drinks, toffees, chocolate"] },
          {
            cells: ["Gluconic acid", "Glucose, corn steep liquor", "Aspergillus niger", "Minerals used as supplements of calcium and iron"],
            noteAmber: "Board 2020 asked this as an MCQ.",
          },
          { cells: ["Lactic acid", "Molasses, corn steep liquor", "Lactobacillus delbrueckii", "Source of nitrogen, production of vitamins"] },
          { cells: ["Itaconic acid", "Molasses, corn steep liquor", "Aspergillus itaconius", "Paper, textile, plastic industry, gum"] },
          { cells: ["Acetic acid", "Ethanol", "Acetobacter, Glucanobacter", "Vinegar"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which microbe makes itaconic acid, and in which industries is the acid used?",
        steps: [
          "Find the itaconic acid row of the table.",
          "Microbe: Aspergillus itaconius, working on molasses and corn steep liquor.",
          "Use: paper, textile and plastic industry, and gum production.",
        ],
        answer: "Aspergillus itaconius; paper, textile, plastic and gum",
      },
      practiceSet: [
        { prompt: "Which product of microbes is used to make Ajinomoto?", answer: "L-glutamic acid" },
        { prompt: "Name the fungus that makes citric acid.", answer: "Aspergillus niger" },
        { prompt: "Which acid made by Lactobacillus delbrueckii is a source of nitrogen?", answer: "Lactic acid" },
      ],
      pyqExampleId: "7ebddf45-a540-467e-9d1f-c42ed6a9b0df",
      traps: [
        {
          title: "Citric acid for the supplement",
          body: "Citric and gluconic acid both come from Aspergillus niger. Only gluconic acid gives the calcium and iron supplements; citric acid goes into drinks, toffees and chocolate.",
        },
        {
          title: "Acetic acid written loosely",
          body: "The formula of acetic acid is \\(\\text{CH}_3\\text{COOH}\\). Write the \\(\\text{COOH}\\) group in full: dropping an oxygen or a hydrogen loses the mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-additives",
      name: "Substances from microbes and their roles in food",
      intuition:
        "Read the label on a cold drink or an ice cream: colour, flavour, sweetener, preservative. Many of these are made by microbes, not squeezed from fruit.",
      definition:
        "- Microbial processing gives many **food additives**. The book's table pairs each substance with its **role**.\n" +
        "- Flour of wheat or rice inoculated with **Aspergillus** is one such process.\n" +
        "- Match questions take a substance from the left column and a role from the right; one role in the options is often left over.",
      table: {
        columns: ["Substance obtained by microbial processing", "Role"],
        rows: [
          { cells: ["Citric, malic and lactic acid", "To impart acidity"] },
          { cells: ["Glutamic acid, lysine, tryptophan", "Protein binding"] },
          { cells: ["Nycin and natamycin", "Microbial restrictor"] },
          { cells: ["Ascorbic acid (vitamin C), B12, B2", "Antioxidants, vitamins"] },
          { cells: ["Beta carotene, lycopenes, xanthenes, lutein", "Edible colours"] },
          { cells: ["Polysaccharides, glycolipids", "Emulsifiers"] },
          { cells: ["Vanillin, ethyl butyrate, peppermint flavour", "Essence"] },
          {
            cells: ["Xylitol, aspartame", "Artificial sweetener (low calorie)"],
            noteAmber: "Board 2025 asked xylitol in a match the pair.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Match: (a) Lutein, (b) Natamycin, (c) Malic acid with (1) to impart acidity, (2) edible colour, (3) microbial restrictor.",
        steps: [
          "Lutein is in the row of beta carotene and lycopenes: edible colour.",
          "Natamycin is with nycin: microbial restrictor.",
          "Malic acid is with citric and lactic acid: to impart acidity.",
        ],
        answer: "a-2, b-3, c-1",
      },
      practiceSet: [
        { prompt: "What is the role of ethyl butyrate in food?", answer: "Essence (fruit flavour)" },
        { prompt: "Name two substances from microbes used as emulsifiers.", answer: "Polysaccharides and glycolipids" },
        { prompt: "What is the role of aspartame?", answer: "Low calorie artificial sweetener" },
      ],
      pyqExampleId: "79eab3d7-f8cf-4d5a-a375-c2978d40cc85",
      traps: [
        {
          title: "Lycopene as a sweetener",
          body: "Lycopene is an edible colour (pigment). The sweeteners are xylitol and aspartame.",
        },
        {
          title: "Nycin as a colour",
          body: "Nycin and natamycin restrict microbes: they keep food from spoiling. They are not colours or flavours.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-xanthan",
      name: "Xanthan gum",
      intuition:
        "The smooth, thick feel of an ice cream or an instant soup often comes from a gum made by bacteria. The same gum is useful far beyond food.",
      definition:
        "- **Xanthan gum** gives thickness to ice creams, puddings, chocolates, milk shakes, chocolate drinks and instant soups.\n" +
        "- It is obtained by **fermentation of starch and molasses** with the help of **Xanthomonas** species.\n" +
        "- It is useful because it **dissolves in hot and cold water** and has **high density**.\n" +
        "- The book lists **six uses**, one for each box of the exercise's concept picture: production of **pigments, fertilizers, weedicides, textile pigments, tooth pastes and high quality paper**.",
      table: {
        columns: ["Use of xanthan gum (book's list)", "Field"],
        rows: [
          { cells: ["Production of pigments", "Colours"] },
          { cells: ["Production of fertilizers", "Farming"] },
          { cells: ["Production of weedicides", "Farming"] },
          { cells: ["Production of textile pigments", "Textiles"] },
          { cells: ["Production of tooth pastes", "Personal care"] },
          {
            cells: ["Production of high quality paper", "Paper"],
            noteAmber: "Board 2026 asked these uses as a six-box concept picture.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which microbe makes xanthan gum, and from which raw materials?",
        steps: [
          "The gum is made by fermentation.",
          "The raw materials are starch and molasses.",
          "The microbe is a Xanthomonas species.",
        ],
        answer: "Xanthomonas species, by fermenting starch and molasses",
      },
      practiceSet: [
        { prompt: "Name two food items to which xanthan gum gives thickness.", answer: "Any two of ice creams, puddings, chocolates, milk shakes, chocolate drinks, instant soups" },
        { prompt: "Which two properties make xanthan gum useful?", answer: "Solubility in hot and cold water, and high density" },
      ],
      pyqExampleId: "41a3d708-5846-4933-bcd6-ecbec7d6d645",
      traps: [
        {
          title: "Boxes filled from outside the book",
          body: "For the six-box concept picture, use the book's six uses: pigments, fertilizers, weedicides, textile pigments, tooth pastes, high quality paper.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-microfuels",
      name: "Fuels made by microbes",
      intuition:
        "Rotting waste, sugary molasses and even water can become fuel if the right microbes do the work. These fuels come back every season, unlike coal and petroleum.",
      definition:
        "- **Methane (gaseous fuel):** obtained by **microbial anaerobic decomposition** of urban, agricultural and industrial waste.\n" +
        "- **Ethanol:** an alcohol and a **clean (smokeless) fuel**, obtained during **fermentation of molasses** by the yeast **Saccharomyces**.\n" +
        "- **Hydrogen gas:** considered the **fuel of the future**; it is released during **bio-photolysis of water**, in which bacteria perform the photoreduction.\n" +
        "- **Why their use must grow:** biofuel is a **renewable** source of good energy; these fuels are **easily available in plenty** and are **reliable fuels of the future**. Ethanol is clean and smokeless, and methane comes from waste that would otherwise pile up.\n" +
        "- Microbial processes also make **industrial chemicals**: various alcohols, acetone, organic acids, fatty acids and polysaccharides, raw materials for the chemical industry, some of them for plastic and food products.",
      table: {
        columns: ["Fuel", "Form", "How microbes make it"],
        rows: [
          { cells: ["Methane", "Gas", "Anaerobic decomposition of urban, agricultural and industrial waste"] },
          {
            cells: ["Ethanol", "Liquid", "Fermentation of molasses by the yeast Saccharomyces"],
            noteAmber: "Board 2024 asked for two such fuels and why their use must increase.",
          },
          { cells: ["Hydrogen", "Gas", "Bio-photolysis of water; bacteria perform the photoreduction"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which fuel is called the fuel of the future, and how do microbes release it?",
        steps: [
          "The book calls hydrogen gas the fuel of the future.",
          "It is released during bio-photolysis of water.",
          "In this process bacteria perform the photoreduction.",
        ],
        answer: "Hydrogen gas, released in bio-photolysis of water by bacteria",
      },
      practiceSet: [
        { prompt: "Which yeast ferments molasses to give ethanol?", answer: "Saccharomyces" },
        { prompt: "What kind of decomposition gives methane from waste?", answer: "Microbial anaerobic decomposition" },
        { prompt: "Name two industrial chemicals made by microbial processes.", answer: "Any two of alcohols, acetone, organic acids, fatty acids, polysaccharides" },
      ],
      pyqExampleId: "2e4de478-c70c-43ca-a26d-634f6adc104b",
      traps: [
        {
          title: "Half the question answered",
          body: "\"Name two fuels and say why their use must increase\" has two parts. After naming methane and ethanol, give the reasons: renewable, plentiful, clean.",
        },
        {
          title: "Aerobic decomposition",
          body: "Methane forms when microbes decompose waste without oxygen: the book says anaerobic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-biofuel",
      name: "Biofuel and the biofuel production cycle",
      intuition:
        "Plants catch sunlight and carbon dioxide and store them as biomass. Turn that biomass into fuel, burn it, and the carbon dioxide goes back to the next crop. The circle closes.",
      definition:
        "- **Biofuel** is important among the **renewable** sources of good energy. It is easily available, in plenty, and a reliable fuel of the future.\n" +
        "- **Forms the book lists:** solid (coal, dung, crop residue), liquid (vegetable oils, alcohol), gaseous (gobar gas, coal gas). Coal and coal gas are fossil fuels, so for biomass examples write **dung and crop residue**, **vegetable oils and alcohol**, and **gobar gas**.\n" +
        "- **The cycle in the book's figure (biofuel production):** solar energy and \\(\\text{CO}_2\\) build **biomass** in plants; the crop is **harvested** and **threshed**; its **cellulose** is **converted to glucose** (sugar); **liquid fuel is produced through fermentation**; the **biofuel** runs vehicles, and the \\(\\text{CO}_2\\) they give out returns to the plants.",
      table: {
        columns: ["Form of biofuel", "Examples to write"],
        rows: [
          {
            cells: ["Solid", "Dung, crop residue"],
            noteAmber: "Board 2022 and 2026 asked two solid and two liquid fuels from the cycle picture.",
          },
          { cells: ["Liquid", "Vegetable oils, alcohol"] },
          { cells: ["Gaseous", "Gobar gas"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the biofuel production cycle, what happens to the cellulose of the harvested crop before fermentation?",
        steps: [
          "The crop is harvested and threshed to give cellulose.",
          "The cellulose is converted to glucose, a sugar.",
          "The sugar is then fermented to produce liquid fuel.",
        ],
        answer: "It is converted to glucose, which is then fermented",
      },
      practiceSet: [
        { prompt: "Name a gaseous biofuel.", answer: "Gobar gas" },
        { prompt: "Where does the carbon dioxide given out by vehicles using biofuel go in the cycle?", answer: "It is taken up again by plants, with solar energy, to make biomass" },
        { prompt: "Is biofuel a renewable or a non-renewable source of energy?", answer: "Renewable" },
      ],
      pyqExampleId: "ca07759d-312e-40f5-ba80-5f7a4e04dcf4",
      traps: [
        {
          title: "Coal as a biomass fuel",
          body: "The book's list prints coal and coal gas, but they are fossil fuels. Dung and crop residue are the safe solid examples.",
        },
        {
          title: "Steps of the cycle out of order",
          body: "The order is biomass, harvesting, threshing, cellulose, glucose, fermentation, biofuel. Fermentation acts on the sugar, not on raw cellulose.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-ethanol",
      name: "Ethanol as a fuel and the crops grown for it",
      intuition:
        "Petrol comes from deep under the ground and will run out. Ethanol comes from sugarcane fields and can be made again every year. Mixing the two stretches our petrol and burns cleaner.",
      definition:
        "- **Ethanol** is an alcohol and a **clean (smokeless) fuel**, made by fermenting **molasses** with the yeast **Saccharomyces**.\n" +
        "- **Benefits of mixing it with petrol and diesel:** the blend burns **cleaner** (ethanol is smokeless); part of the fuel becomes **renewable** biofuel, so less fossil fuel is used; the \\(\\text{CO}_2\\) from burning ethanol is taken up again by the next crop.\n" +
        "- **Plants cultivated for fuel:** **sugarcane** and **beet**, whose molasses is fermented to ethanol; crops whose **starch** and **cellulose** can be turned into sugar and fermented; plants that give **vegetable oils**. Their **crop residue** is a solid biofuel.\n" +
        "- Ethanol can also be made from fruit juices, maple syrup and the starch of roots with Saccharomyces cerevisiae.",
      table: {
        columns: ["Source", "Fuel obtained", "Microbe or step"],
        rows: [
          { cells: ["Sugarcane or beet molasses", "Ethanol", "Fermentation by Saccharomyces"] },
          { cells: ["Starch of roots, fruit juices", "Ethanol", "Fermentation by Saccharomyces cerevisiae"] },
          { cells: ["Cellulose of biomass", "Liquid biofuel", "Converted to glucose, then fermented"] },
          { cells: ["Oil-giving plants", "Vegetable oils", "Liquid biofuel"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is ethanol called a clean fuel?",
        steps: [
          "Ethanol is an alcohol obtained by fermenting molasses.",
          "The book describes it as a clean, smokeless fuel.",
          "So burning it adds little smoke to the air.",
        ],
        answer: "Because it burns without smoke",
      },
      practiceSet: [
        { prompt: "Name two crops whose molasses is fermented to give ethanol.", answer: "Sugarcane and beet" },
        { prompt: "What is obtained when yeast ferments molasses?", answer: "Ethanol, an alcohol" },
      ],
      pyqExampleId: "522f0a91-d1d5-42e7-87a4-915968ceabe9",
      traps: [
        {
          title: "Ethanol from bacteria",
          body: "The book's fuel ethanol comes from yeast (Saccharomyces) fermenting molasses. Acetobacter later turns ethanol into acetic acid, which is not a fuel.",
        },
        {
          title: "Benefits stated as a single word",
          body: "\"Eco-friendly\" alone is thin. Name the reasons: smokeless burning, renewable source, less use of petrol and diesel.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-landfill",
      name: "Land-filling sites and compost",
      intuition:
        "A city throws away tonnes of waste every day. If the wet, rotting part is buried the right way, soil microbes turn it into compost in a few days, and the pit can be used again.",
      definition:
        "- **Segregate wet and dry waste** in every home: only **degradable waste** goes to a land-filling site.\n" +
        "- **Large pits** are dug in open spaces **far away from homes** and **lined with plastic sheets**, so toxic materials do not leach into the soil.\n" +
        "- **Compressed waste** is dumped in the pit and covered with layers of **soil, saw dust, leafy waste and specific biochemicals**; bioreactors are mixed at some places.\n" +
        "- **Microbes present in the soil and other top layers decompose the waste.**\n" +
        "- The full pit is **sealed with soil slurry**; **best quality compost** forms after a few days, and the site is **reused** after the compost is removed.\n" +
        "- Garbage vans now **compact** the waste to reduce its volume.\n" +
        "- **Plastic** forms most urban garbage and only a few species decompose it, so it must be kept out of the waste meant for microbes. Garbage bags should be of biodegradable **polylactic acid**.",
      table: {
        columns: ["Precaution", "Why it helps decomposition"],
        rows: [
          {
            cells: ["Segregate wet and dry waste", "Only degradable waste can be decomposed by microbes"],
            noteAmber: "Board 2020 asked the precautions for proper decomposition of domestic waste.",
          },
          { cells: ["Keep plastic and rubber out", "Ordinary soil microbes do not readily decompose them"] },
          { cells: ["Line the pit with plastic sheets", "Toxic materials do not leach into the soil"] },
          { cells: ["Cover with soil, saw dust and leafy waste", "Microbes in these layers decompose the waste"] },
          { cells: ["Seal the full pit with soil slurry", "Decomposition goes on and compost forms"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why are the pits of a land-filling site lined with plastic sheets?",
        steps: [
          "Waste in the pit can release toxic and harmful materials.",
          "These could leach into the soil around the pit.",
          "The plastic lining prevents this soil pollution.",
        ],
        answer: "To stop toxic materials from leaching into the soil",
      },
      practiceSet: [
        { prompt: "Which waste is used in a land-filling site?", answer: "Degradable waste accumulated in urban areas" },
        { prompt: "With what is a completely filled land-filling pit sealed?", answer: "Soil slurry" },
        { prompt: "Which microbes decompose the waste in a land-filling pit?", answer: "The microbes present in the soil and other top layers" },
      ],
      pyqExampleId: "f5bd1949-df24-469a-9267-aae59f8f2aea",
      traps: [
        {
          title: "All garbage into the pit",
          body: "Only degradable (wet) waste goes to a land-filling site. Dry waste and plastic must be separated first.",
        },
        {
          title: "Compost without microbes",
          body: "When asked the role of microbes in compost, say plainly that the microbes decompose the waste; the soil and saw dust only carry them.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-sewage",
      name: "Sewage management",
      intuition:
        "Sewage is waste water full of germs and carbon compounds. Microbes eat the carbon compounds, kill the germs, and leave behind gas, a settled sludge and clean water.",
      definition:
        "- **In villages**, domestic sewage goes into nearby soil or into a **biogas plant**. **In cities** it is carried to a **processing unit** and acted on by microbes.\n" +
        "- Microbes that can **decompose any compound** and **destroy the pathogens of cholera, typhoid, etc.** are mixed with the sewage.\n" +
        "- They decompose the carbon compounds and release **methane and \\(\\text{CO}_2\\)**.\n" +
        "- **Phenol oxidizing bacteria** decompose the **xenobiotic chemicals** in sewage.\n" +
        "- The **sludge** that settles is used as **fertilizer**, and the water released after microbial treatment is **environmentally safe**.\n" +
        "- Microbes are used for **bioremediation** of an environment polluted by sewage.",
      table: {
        columns: ["What processing gives", "Use or result"],
        rows: [
          { cells: ["Cleaning", "Pathogens of cholera and typhoid destroyed; compounds decomposed"] },
          { cells: ["Methane and carbon dioxide", "Gas released from carbon compounds; methane is a fuel"] },
          { cells: ["Sludge", "Used as fertilizer"] },
          {
            cells: ["Treated water", "Environmentally safe water"],
            noteAmber: "Board 2025 asked this concept picture of sewage after processing.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Which bacteria decompose the xenobiotic chemicals present in sewage?",
        steps: [
          "Xenobiotic chemicals are the manmade chemicals in sewage.",
          "The book names phenol oxidizing bacteria for this job.",
        ],
        answer: "Phenol oxidizing bacteria",
      },
      practiceSet: [
        { prompt: "How is domestic sewage disposed of in villages?", answer: "In nearby soil or in a biogas plant" },
        { prompt: "Name two diseases whose pathogens are destroyed by microbes mixed with sewage.", answer: "Cholera and typhoid" },
        { prompt: "What is the settled sludge of sewage processing used as?", answer: "Fertilizer" },
      ],
      pyqExampleId: "0d2d41a6-79d9-4184-bbc2-78c52e2226a8",
      traps: [
        {
          title: "Boxes filled with uses from outside the chapter",
          body: "For the sewage concept picture, write what the book says processing gives: cleaning, methane and carbon dioxide, sludge as fertilizer, environmentally safe water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-oilspill",
      name: "Oil spills and hydrocarbonoclastic bacteria",
      intuition:
        "Oil floating on the sea kills fish and is hard to scoop up. Some bacteria treat that oil as food: they break it into carbon dioxide and water.",
      definition:
        "- Microbes have a **natural ability to decompose manmade chemicals**; hydrocarbons and other chemicals are transformed with it.\n" +
        "- **Spilling of petroleum oil** occurs in the ocean for various reasons. The oil may prove **fatal and toxic to aquatic organisms**.\n" +
        "- It is **not easy to remove** the oil layer from the surface of water by a **mechanical method**.\n" +
        "- Bacteria like **Pseudomonas spp.** and **Alcanovorax borkumensis** can destroy the **pyridines** and other chemicals, so they are used to clear oil spills. They are called **hydrocarbonoclastic bacteria (HCB)**.\n" +
        "- HCB **decompose the hydrocarbons** and bring about the reaction of carbon with **oxygen**; **\\(\\text{CO}_2\\) and water** form.",
      table: {
        columns: ["Blank in the book's paragraph", "Word to write"],
        rows: [
          { cells: ["Spilling of ____ oil", "Petroleum"] },
          { cells: ["Fatal and toxic to ____ organisms", "Aquatic"] },
          { cells: ["Not easy to remove by ____ method", "Mechanical"] },
          { cells: ["Bacteria like ____ spp.", "Pseudomonas"] },
          { cells: ["Destroy the ____ and other chemicals", "Pyridines"] },
          { cells: ["HCB decompose the ____", "Hydrocarbons"] },
          {
            cells: ["Reaction of carbon with ____; ____ and water form", "Oxygen; carbon dioxide"],
            noteAmber: "Board 2020 and 2024 set this paragraph with blanks.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "What does the short form HCB stand for, and what are the two end products of its action on oil?",
        steps: [
          "HCB stands for hydrocarbonoclastic bacteria.",
          "They decompose the hydrocarbons of the oil.",
          "Carbon reacts with oxygen, so carbon dioxide and water form.",
        ],
        answer: "Hydrocarbonoclastic bacteria; carbon dioxide and water",
      },
      practiceSet: [
        { prompt: "Name two bacteria used to clear oil spills.", answer: "Pseudomonas spp. and Alcanovorax borkumensis" },
        { prompt: "Why are bacteria used instead of a mechanical method for an oil spill?", answer: "The oil layer is not easy to remove from the water surface mechanically" },
      ],
      pyqExampleId: "f32352af-8e1b-4df6-8d18-37187d2a491d",
      traps: [
        {
          title: "Spare words in the bracket",
          body: "The board's bracket lists more words than blanks. Each word goes in only once, and some (such as Rhizobium or Amoeba) are never used.",
        },
        {
          title: "Oil turned into oxygen",
          body: "HCB use oxygen; they do not make it. The products are carbon dioxide and water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-plastic",
      name: "Plastic, rubber, sulphur and metals",
      intuition:
        "Plastic and rubber last for years because few microbes can eat them. The book names the rare ones that can, and others that pull sulphur and metals out of harm's way.",
      definition:
        "- **Plastic bottles** are made of **PET (polyethylene terephthalate polyester)**. Nowadays **most of the urban garbage is plastic**.\n" +
        "- Only species like **Vibrio** and **Ideonella sakaiensis** have been seen to decompose PET; bacteria like **Actinomycetes, Streptomyces, Nocardia, Actinoplanes** decompose **rubber**.\n" +
        "- So plastic piles up: its use must be cut down. Garbage bags should be of biodegradable **polylactic acid**, used only as needed.\n" +
        "- Some microbes **remove sulphur from fuels**.\n" +
        "- Metals like **copper, iron, uranium, zinc** leach into the environment from low quality metalloids; **thiobacilli and sulphobacilli** convert them into compounds before leaching.\n" +
        "- **Water soluble salts of uranium** come from electroplating waste and atomic energy plant effluent; **Geobacter** turns them into **insoluble** salts, so they do not mix with groundwater.",
      table: {
        columns: ["Problem", "Microbe the book names"],
        rows: [
          { cells: ["PET plastic in garbage", "Vibrio, Ideonella sakaiensis"] },
          { cells: ["Rubber in garbage", "Actinomycetes, Streptomyces, Nocardia, Actinoplanes"] },
          { cells: ["Metals leaching from low quality metalloids", "Thiobacilli and sulphobacilli"] },
          { cells: ["Soluble uranium salts reaching groundwater", "Geobacter"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does Geobacter protect groundwater near an atomic energy plant?",
        steps: [
          "The plant's effluent carries water soluble salts of uranium.",
          "Geobacter converts them into insoluble salts.",
          "Insoluble salts do not mix with the groundwater sources.",
        ],
        answer: "It makes the uranium salts insoluble, so they cannot reach the groundwater",
      },
      practiceSet: [
        { prompt: "What is the full form of PET?", answer: "Polyethylene terephthalate polyester" },
        { prompt: "Name two bacteria that decompose rubber.", answer: "Any two of Actinomycetes, Streptomyces, Nocardia, Actinoplanes" },
        { prompt: "Of what biodegradable material should garbage bags be made?", answer: "Polylactic acid" },
      ],
      pyqExampleId: "f019862d-fe92-4183-9f33-3cc88c508c45",
      traps: [
        {
          title: "Any microbe decomposes plastic",
          body: "Only a few species, Vibrio and Ideonella sakaiensis, decompose PET. That is why plastic bags must be banned or cut down.",
        },
        {
          title: "PET and rubber microbes swapped",
          body: "Vibrio and Ideonella act on PET; Actinomycetes, Streptomyces, Nocardia and Actinoplanes act on rubber.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-acidrain",
      name: "Acid rain and the bacteria that use its acid",
      intuition:
        "Acid rain eats into metal and stone and spoils the soil. Some bacteria live on that very acid, so letting them work cleans the soil.",
      definition:
        "- **Sulphuric acid** is present in **acid rain** and in materials coming out of **mines**.\n" +
        "- It causes **erosion of metals** in **statues, bridges and buildings**, and it pollutes the soil.\n" +
        "- Sulphuric acid is a **source of energy** for bacteria like **Acidophillium spp.** and **Acidobacillus ferroxidens**.\n" +
        "- So these bacteria **control the soil pollution** caused by acid rain, and the soil can be made fertile again.",
      table: {
        columns: ["Question", "Answer from the book"],
        rows: [
          { cells: ["Which acid is in acid rain?", "Sulphuric acid"] },
          {
            cells: ["What does it damage?", "Metals of statues, bridges and buildings; the soil"],
            noteAmber: "Board 2025 asked the constituents of acid rain and two of its effects.",
          },
          { cells: ["Which bacteria use it?", "Acidophillium spp., Acidobacillus ferroxidens"] },
          { cells: ["For what do they use it?", "As their source of energy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Apart from acid rain, where else does the book say sulphuric acid in the environment comes from?",
        steps: [
          "The book names two sources of sulphuric acid.",
          "One is acid rain; the other is materials coming out of mines.",
        ],
        answer: "Materials coming out of mines",
      },
      practiceSet: [
        { prompt: "Name a bacterium that uses sulphuric acid as its source of energy.", answer: "Acidophillium spp. or Acidobacillus ferroxidens" },
        { prompt: "How can soil polluted by acid rain be made fertile again?", answer: "By using bacteria such as Acidophillium that use its sulphuric acid as an energy source" },
      ],
      pyqExampleId: "6ca36ee4-4bed-4525-9d13-c26f4ee4bd51",
      traps: [
        {
          title: "Effects without the places",
          body: "Name what is damaged: the metals of statues, bridges and buildings, and the soil. \"It is harmful\" earns nothing.",
        },
        {
          title: "Bacteria that make the acid",
          body: "Acidophillium and Acidobacillus do not produce sulphuric acid. They use it up as their source of energy.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-cleanmap",
      name: "Concept picture: microbes in environmental management",
      intuition:
        "Every clean-up job in this chapter can sit in one picture with microbes at the centre. The board prints a box or two and you fill the rest.",
      definition:
        "- The book's exercise puts **Microbes** at the centre with **Oil spill** in one box and five boxes blank.\n" +
        "- Fill them from the jobs taught in this chapter: **sewage management**, **land-filling and compost**, **decomposition of plastic and rubber**, **soil polluted by acid rain**, **removal of sulphur from fuels and leaching of metals**, **uranium salts locked up by Geobacter**, **destroying chemical pesticides in soil**.\n" +
        "- Write each box as a short phrase; a microbe's name beside it adds strength.",
      table: {
        columns: ["Box", "Microbe to name beside it"],
        rows: [
          { cells: ["Oil spill", "Pseudomonas, Alcanovorax borkumensis"] },
          { cells: ["Sewage management", "Microbes that destroy cholera and typhoid pathogens; phenol oxidizing bacteria"] },
          { cells: ["Land-filling and compost", "Microbes of the soil and top layers"] },
          { cells: ["Plastic and rubber", "Vibrio, Ideonella sakaiensis; Actinomycetes, Streptomyces"] },
          { cells: ["Acid rain soil", "Acidophillium, Acidobacillus ferroxidens"] },
          { cells: ["Metals and uranium", "Thiobacilli, sulphobacilli; Geobacter"] },
          {
            cells: ["Biogas and composting", "Microbes that decompose waste"],
            noteAmber: "Board 2020 printed this box and Oil spill, and asked for four more uses.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A concept picture has Microbes at the centre and the box Sewage management filled. Give two more environmental uses for the blank boxes.",
        steps: [
          "Pick jobs from the clean technology and pollution control sections.",
          "For example: clearing oil spills (HCB) and making soil polluted by acid rain fertile (Acidophillium).",
        ],
        answer: "Any two such as oil spill clearing, acid-rain soil, plastic and rubber decomposition, compost",
      },
      practiceSet: [
        { prompt: "Name two environmental jobs of microbes other than oil spill cleaning.", answer: "Any two of sewage management, compost production, plastic and rubber decomposition, acid-rain soil treatment, removal of sulphur from fuels" },
      ],
      pyqExampleId: "c79d5e1c-279f-4484-af7f-aa6c5e6d957f",
      traps: [
        {
          title: "Food products in an environment picture",
          body: "When the picture is about environmental management, cheese, bread or vinegar do not belong. Fill it with clean-up jobs.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-inoculants",
      name: "Microbial inoculants and organic farming",
      intuition:
        "Chemical fertilizers and pesticides feed and guard crops but poison the soil over time. Microbes can do the same jobs and leave the soil clean.",
      definition:
        "- **Microbial inoculants** are made by **fermentation**. They are **sprayed on seeds before sowing**, and some are released into plants.\n" +
        "- Their microbes help **plant growth by supplying nutrients** and improve the quality of vegetarian food.\n" +
        "- A solution of **Azotobacter and artificial nitrogenase** is used in **organic farming**; it prevents the **soil pollution caused by chemical fertilizers**.\n" +
        "- **Chemical pesticides** leave **fluoroacetamide-like chemicals** in the soil. These harm other plants and animals and cause **skin diseases** in humans. **Microbes can destroy these pesticides in the soil.**",
      table: {
        columns: ["Farming input", "Problem or benefit"],
        rows: [
          { cells: ["Chemical fertilizers", "Cause soil pollution"] },
          { cells: ["Chemical pesticides", "Fluoroacetamide-like chemicals harm plants, animals and human skin"] },
          {
            cells: ["Azotobacter with artificial nitrogenase", "Used in organic farming; prevents soil pollution"],
            noteAmber: "Board 2026 asked why farmers are opting for organic farming.",
          },
          { cells: ["Microbial inoculants on seeds", "Supply nutrients for plant growth"] },
        ],
      },
      selfCheckExample: {
        prompt: "When are microbial inoculants sprayed on seeds, and how do they help the crop?",
        steps: [
          "They are sprayed on the seeds before sowing.",
          "Their microbes supply nutrients to the plant.",
          "So the plant grows well without chemical fertilizers.",
        ],
        answer: "Before sowing; they supply nutrients for plant growth",
      },
      practiceSet: [
        { prompt: "Which bacterium is used with artificial nitrogenase in organic farming?", answer: "Azotobacter" },
        { prompt: "Which chemicals from pesticides cause skin diseases in humans?", answer: "Fluoroacetamide-like chemicals" },
      ],
      pyqExampleId: "83419656-3885-41e7-b9ce-7a878dd0f4e2",
      traps: [
        {
          title: "Organic farming as no farming inputs",
          body: "Organic farming still feeds and protects crops. It replaces chemical fertilizers and pesticides with microbial inoculants and biopesticides.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2mi-bioinsecticides",
      name: "Bioinsecticides",
      intuition:
        "Instead of spraying poison on a field, put a toxin that only insects mind into the plant itself. Insects stop eating it, and the soil stays clean.",
      definition:
        "- **Bacterial and fungal toxins** that destroy pests and pathogens can be **integrated directly into plants** with the help of **biotechnology**.\n" +
        "- Being toxic to insects, these plants are **not eaten by insects**.\n" +
        "- Like bacteria, **some species of fungi and viruses** are useful as pesticides.\n" +
        "- **Spinosad**, a **by-product of fermentation**, is a biopesticide.\n" +
        "- In organic farming they take the place of chemical pesticides, whose residues pollute the soil.",
      table: {
        columns: ["Bioinsecticide", "How it works"],
        rows: [
          { cells: ["Bacterial and fungal toxins in the plant", "Toxic to insects, so they do not eat the plant"] },
          { cells: ["Fungi and viruses", "Useful as pesticides"] },
          { cells: ["Spinosad", "A fermentation by-product used as a biopesticide"] },
        ],
      },
      selfCheckExample: {
        prompt: "How does biotechnology protect a crop from insects without spraying chemical pesticides?",
        steps: [
          "Bacterial and fungal toxins that kill pests are integrated directly into the plant.",
          "The plant becomes toxic to insects.",
          "So insects do not eat it, and no chemical pesticide is needed.",
        ],
        answer: "By putting bacterial or fungal toxins into the plant so insects do not eat it",
      },
      practiceSet: [
        { prompt: "Name a biopesticide that is a by-product of fermentation.", answer: "Spinosad" },
        { prompt: "Besides bacteria, which two kinds of organisms are useful as pesticides?", answer: "Some species of fungi and viruses" },
      ],
      pyqExampleId: "2ec76a7c-891b-4d99-9d04-c446fc0e3ee3",
      traps: [
        {
          title: "Bioinsecticides harm the soil too",
          body: "Their point is the opposite: they control pests without leaving chemical residues in the soil.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties and Polymers",
  title: "Reactions of Carbon Compounds, Ethanol, Ethanoic Acid and Polymers",
  oneLineDefinition:
    "Carbon compounds burn, get oxidised, add hydrogen across double bonds and react through their functional groups; ethanol and ethanoic acid are the book's two key examples, and polymers are giant molecules built by repeating a monomer.",
  whyItMatters:
    "18 questions, seven of them from board papers: a carbon compound used in daily life (2019), why oil is stored in an airtight container (2022), the reaction of acetic acid with sodium carbonate and the lime-water test (2024), the combustible component of L.P.G. (2024), why ethanol is added to petrol (2025), the formula of acetic acid and a use of vinegar (2026), and a table of natural polymers (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1-cc-reactions",
      name: "Combustion, oxidation and hydrogenation",
      intuition:
        "Burning tears the whole molecule apart into carbon dioxide and water. A milder oxidant changes only the functional group. Hydrogen with a catalyst opens a double bond. Three ways of reacting, three different results.",
      definition:
        "- **Combustion:** hydrocarbons and most carbon compounds burn in oxygen to give **carbon dioxide and water**, with heat and light. Examples: \\(\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O}\\) and \\(\\text{CH}_3-\\text{CH}_2-\\text{OH} + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 3\\text{H}_2\\text{O}\\).\n" +
        "- **Flame:** saturated compounds (ethanol) burn with a clean **blue** flame; unsaturated compounds (naphthalene) burn with a **yellow** flame and black smoke, because they have a larger proportion of carbon and some carbon stays unburnt. With limited oxygen even saturated compounds give a yellow flame.\n" +
        "- **Oxidation:** substances that give oxygen to other substances are **oxidants** (oxidising agents), such as potassium permanganate and potassium dichromate. Alkaline \\(\\text{KMnO}_4\\) oxidises ethanol to ethanoic acid: \\(\\text{CH}_3-\\text{CH}_2-\\text{OH} \\xrightarrow{\\text{alkaline KMnO}_4} \\text{CH}_3-\\text{COOH}\\). Only bonds near the functional group take part. The pink colour of permanganate disappears while ethanol is left, and stays once all of it is oxidised.\n" +
        "- **Addition of hydrogen (hydrogenation):** an unsaturated compound adds hydrogen to become saturated, with a **catalyst** such as platinum or nickel. A catalyst changes the rate of a reaction without itself being disturbed.\n" +
        "- **Reduction** (from the chemical reactions chapter): a reaction in which a reactant gains hydrogen or loses oxygen. Hydrogenation is an example.",
      formula: {
        label: "Complete combustion of a hydrocarbon",
        latex: "\\text{hydrocarbon} + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O} + \\text{heat} + \\text{light}",
        symbols: [
          { symbol: "\\(\\text{CO}_2\\)", meaning: "one molecule for each carbon atom burnt" },
          { symbol: "\\(\\text{H}_2\\text{O}\\)", meaning: "one molecule for every two hydrogen atoms" },
        ],
      },
      authoredExample: {
        prompt: "Write the balanced equation for the complete combustion of butane, C₄H₁₀.",
        steps: [
          "Unbalanced: \\(\\text{C}_4\\text{H}_{10} + \\text{O}_2 \\rightarrow \\text{CO}_2 + \\text{H}_2\\text{O}\\).",
          "Carbon: 4 C give \\(4\\text{CO}_2\\). Hydrogen: 10 H give \\(5\\text{H}_2\\text{O}\\).",
          "Oxygen needed on the right: \\(8 + 5 = 13\\) atoms, an odd number, so double everything.",
          "\\(2\\text{C}_4\\text{H}_{10} + 13\\text{O}_2 \\rightarrow 8\\text{CO}_2 + 10\\text{H}_2\\text{O}\\) + heat + light.",
          "Check: C 8 = 8, H 20 = 20, O 26 = 16 + 10.",
        ],
        answer: "2C₄H₁₀ + 13O₂ → 8CO₂ + 10H₂O + heat + light",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for the complete combustion of ethene, C₂H₄.",
        steps: [
          "2 C give \\(2\\text{CO}_2\\); 4 H give \\(2\\text{H}_2\\text{O}\\).",
          "Oxygen atoms on the right: \\(4 + 2 = 6\\), that is \\(3\\text{O}_2\\).",
          "\\(\\text{C}_2\\text{H}_4 + 3\\text{O}_2 \\rightarrow 2\\text{CO}_2 + 2\\text{H}_2\\text{O}\\).",
        ],
        answer: "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O",
      },
      practiceSet: [
        { prompt: "Name two oxidising agents used for carbon compounds.", answer: "Potassium permanganate and potassium dichromate" },
        { prompt: "Why does naphthalene burn with a yellow, sooty flame?", answer: "It is unsaturated with a larger proportion of carbon, so some carbon particles stay unburnt and glow yellow" },
        { prompt: "What is a catalyst?", answer: "A substance in whose presence the rate of a reaction changes without the substance itself being disturbed" },
      ],
      pyqExampleId: "b915e7cb-4f14-45ce-9b7f-ab42a9aae981",
      traps: [
        {
          title: "An unbalanced combustion equation",
          body: "Count C, then H, then O. When the oxygen atoms come out odd, double the whole equation instead of writing half an O₂.",
        },
        {
          title: "Soot on the cooking vessel",
          body: "Black soot means the air inlets of the stove are choked and fuel is wasted. The fix is to clean the inlets so the gas mixes with enough oxygen and burns blue.",
        },
        {
          title: "Catalyst used up",
          body: "A catalyst only changes the rate. It is not used up and is not a reactant in the equation; write it over the arrow.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-ethanol",
      name: "Ethanol: properties, reactions and uses",
      intuition:
        "Ethanol is neutral to litmus, yet sodium fizzes in it, because sodium is reactive enough to attack its -OH group. Burnt in enough air it leaves only carbon dioxide and water, which is why it is a clean fuel.",
      definition:
        "- **Physical:** colourless liquid, boiling point 78 °C, soluble in water in all proportions, neutral to litmus. Also called alcohol or spirit.\n" +
        "- **Uses:** a good solvent, used in medicines such as tincture iodine, cough mixture and tonics.\n" +
        "- **Harm:** alcohol harms the physiological processes and the central nervous system; even a small quantity of pure ethanol (absolute alcohol) can be lethal.\n" +
        "- **With sodium:** \\(2\\text{Na} + 2\\text{CH}_3-\\text{CH}_2-\\text{OH} \\rightarrow 2\\text{CH}_3-\\text{CH}_2-\\text{ONa} + \\text{H}_2\\) (sodium ethoxide and hydrogen). All alcohols do this.\n" +
        "- **Dehydration:** \\(\\text{CH}_3-\\text{CH}_2-\\text{OH} \\xrightarrow[170\\,^{\\circ}\\text{C}]{\\text{conc. H}_2\\text{SO}_4} \\text{CH}_2=\\text{CH}_2 + \\text{H}_2\\text{O}\\); the acid is a dehydrating agent.\n" +
        "- **Give reason: ethanol is added to petrol.** Statement: molasses from sugar production is fermented to give ethanol. Principle: in sufficient air ethanol burns to carbon dioxide and water as the only products, so it is a clean fuel. Conclusion: some countries add it to petrol to increase its efficiency; this fuel is **gasohol**.",
      table: {
        columns: ["Point", "Fact from the book"],
        rows: [
          {
            cells: ["Carbon compounds in daily life", "Foodstuff, fibres, paper, medicines, wood and fuels such as edible oil are made of carbon compounds; salt, carbon dioxide and baking soda are not organic"],
            pyqExampleId: "a406a7bc-db69-405b-af25-c1e755e41e18",
            noteAmber: "Board 2019 asked which of four substances is a carbon compound used in daily life.",
          },
          {
            cells: ["Gasohol", "Petrol with ethanol added to increase its efficiency"],
            pyqExampleId: "7d3b992e-f69e-43a3-9b38-5718aeb8a80f",
            noteAmber: "Board 2025 asked why ethanol is added to petrol.",
          },
          { cells: ["Denatured spirit", "Ethanol mixed with poisonous methanol, with a blue dye added, to stop its misuse"] },
          { cells: ["Methanol", "The lower homologue of ethanol; poisonous, can affect vision and can be lethal"] },
          { cells: ["Dehydration product", "Ethene, an unsaturated compound"] },
        ],
      },
      selfCheckExample: {
        prompt: "Pieces of sodium are dropped into n-propyl alcohol, CH₃-CH₂-CH₂-OH. What happens? Write the reaction.",
        steps: [
          "All alcohols react with sodium to give hydrogen gas and a sodium alkoxide.",
          "\\(2\\text{Na} + 2\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{OH} \\rightarrow 2\\text{CH}_3-\\text{CH}_2-\\text{CH}_2-\\text{ONa} + \\text{H}_2\\).",
          "Hydrogen, a combustible gas, bubbles off.",
        ],
        answer: "Hydrogen gas is given off and the sodium alkoxide of propanol forms",
      },
      practiceSet: [
        { prompt: "What is denatured spirit?", answer: "Ethanol mixed with poisonous methanol and a blue dye so that it is not misused" },
        { prompt: "Name the product formed when ethanol is heated at 170 °C with excess concentrated sulphuric acid.", answer: "Ethene (and water)" },
        { prompt: "Is an aqueous solution of ethanol acidic, basic or neutral?", answer: "Neutral" },
      ],
      pyqExampleId: "a406a7bc-db69-405b-af25-c1e755e41e18",
      traps: [
        {
          title: "Ethanol is not an acid",
          body: "It liberates hydrogen with sodium, but it is neutral to litmus. Sodium reacts with its -OH group because sodium is a highly reactive metal.",
        },
        {
          title: "A gasohol reason with no principle",
          body: "'It saves petrol' is not the book's reason. Write that ethanol burns in sufficient air to carbon dioxide and water only, so it is a clean fuel that increases petrol's efficiency.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-ethanoic",
      name: "Ethanoic acid: properties, reactions and esters",
      intuition:
        "Ethanoic acid is the sour part of vinegar. As an acid it neutralises bases and fizzes with carbonates; with an alcohol it makes sweet-smelling esters.",
      definition:
        "- **Physical:** colourless liquid, boiling point 118 °C, commonly called **acetic acid**, \\(\\text{CH}_3-\\text{COOH}\\). It turns blue litmus red. Pure ethanoic acid melts at 17 °C, so in cold countries it freezes and looks like ice: **glacial acetic acid**. It is a weak acid.\n" +
        "- **Vinegar** is a 5 to 8 % aqueous solution of acetic acid, used as a **preservative in pickles**.\n" +
        "- **With a strong base:** \\(\\text{CH}_3-\\text{COOH} + \\text{NaOH} \\rightarrow \\text{CH}_3-\\text{COONa} + \\text{H}_2\\text{O}\\), a neutralisation; the salt is sodium ethanoate (sodium acetate).\n" +
        "- **With carbonate and bicarbonate:** \\(2\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\) and \\(\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\). The \\(\\text{CO}_2\\) comes off as effervescence and turns lime water milky, the test for carbon dioxide.\n" +
        "- **Esterification:** \\(\\text{CH}_3-\\text{COOH} + \\text{CH}_3-\\text{CH}_2-\\text{OH} \\xrightarrow{\\text{acid catalyst}} \\text{CH}_3-\\text{COO}-\\text{CH}_2-\\text{CH}_3 + \\text{H}_2\\text{O}\\) (ethyl ethanoate). Esters smell sweet; most fruits owe their odour to an ester, and esters are used in fragrances and flavouring agents.\n" +
        "- **Saponification:** ester + sodium hydroxide gives sodium carboxylate + alcohol. It is used to make soap from fats.",
      table: {
        columns: ["Reacts with", "Products", "Type of reaction"],
        rows: [
          {
            cells: ["Sodium hydroxide", "Sodium ethanoate and water", "Neutralisation"],
            pyqExampleId: "c47dc709-db46-412e-a9e1-a3ff3e67bc4f",
          },
          {
            cells: ["Sodium carbonate or sodium bicarbonate", "Sodium ethanoate, water and carbon dioxide", "Acid with a carbonate (effervescence)"],
            pyqExampleId: "739edbf7-7204-404b-85d4-366fc5617864",
            noteAmber: "Board 2024 asked the reactants, the gas, the change in lime water, a substitute for sodium carbonate and a use of acetic acid.",
          },
          {
            cells: ["Ethanol, with an acid catalyst", "Ethyl ethanoate (an ester) and water", "Esterification"],
            pyqExampleId: "e03e8308-594c-4e72-8b47-2cab13b6e426",
          },
          {
            cells: ["Water (dilution)", "Vinegar, a 5 to 8 % solution", "Used as a preservative in pickles"],
            pyqExampleId: "ad7a3ac1-91ec-461e-9c42-4cdbe134a09c",
            noteAmber: "Board 2026 asked the formula of acetic acid and one use of vinegar.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Two test tubes hold colourless ethanol and ethanoic acid. Which test tells them apart, and what do you see?",
        steps: [
          "Add a little sodium bicarbonate to each.",
          "Ethanoic acid gives brisk effervescence: \\(\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Ethanol, which is neutral, gives no gas.",
        ],
        answer: "Sodium bicarbonate fizzes (CO₂) with ethanoic acid and not with ethanol",
      },
      practiceSet: [
        { prompt: "Why is pure ethanoic acid called glacial acetic acid?", answer: "It melts at 17 °C, so in cold winters it freezes at room temperature and looks like ice" },
        { prompt: "What is the IUPAC name of sodium acetate?", answer: "Sodium ethanoate" },
        { prompt: "What is saponification used for?", answer: "Making soap from fats" },
      ],
      pyqExampleId: "ad7a3ac1-91ec-461e-9c42-4cdbe134a09c",
      traps: [
        {
          title: "Dropping the 2s in the carbonate equation",
          body: "Sodium carbonate has two sodium atoms, so two molecules of acetic acid and two of sodium acetate are needed. Count Na, C, H and O before you finish.",
        },
        {
          title: "Litmus cannot tell the two acids apart",
          body: "Ethanoic acid and hydrochloric acid both turn blue litmus red. pH paper shows ethanoic acid is the weaker acid.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-cc-polymers",
      name: "Macromolecules and polymers",
      intuition:
        "A polymer is a chain of beads where every bead is the same small molecule. Join thousands of ethylene molecules and you get polyethylene, the plastic of carry bags.",
      definition:
        "- **Macromolecules:** giant carbon molecules formed from hundreds of thousands of atoms. They are polymers.\n" +
        "- **Polymer:** a macromolecule formed by regular repetition of a small unit. **Monomer:** the small unit that repeats. **Polymerisation:** the reaction that turns monomers into a polymer.\n" +
        "- One important method is joining alkene-type monomers: \\(n\\,\\text{CH}_2=\\text{CH}_2 \\xrightarrow{\\text{polymerisation}}\\) polyethylene.\n" +
        "- **Homopolymer:** formed by repetition of a single monomer. **Copolymer:** formed from two or more monomers, such as PET (polyethylene terephthalate).\n" +
        "- **Man-made polymers and uses:** polyethylene (ethylene) carry bags, sports wear; polystyrene (styrene) thermocol articles; PVC (vinyl chloride) pipes, door mats, hospital kit bags; polyacrylonitrile (acrylonitrile) winter clothing, blankets; Teflon (tetrafluoroethylene) nonstick cookware; polypropylene (propylene) injection syringes, furniture.\n" +
        "- Natural polymers: polysaccharides (food, clothing, shelter), proteins (body, movement), nucleic acids (heredity) and rubber.",
      table: {
        columns: ["Natural polymer", "Monomer", "Occurrence"],
        rows: [
          {
            cells: ["Polysaccharide", "Glucose", "Starch"],
            pyqExampleId: "e32ccf53-1332-4004-abfa-f3a4cefa2916",
            noteAmber: "Board 2026 asked to complete this table.",
          },
          { cells: ["Cellulose", "Glucose", "Wood (cell walls of plant cells)"] },
          { cells: ["Proteins", "Alpha amino acids", "Muscles, hair, enzymes, skin, egg"] },
          { cells: ["D.N.A.", "Nucleotide (deoxyribose phosphate)", "Chromosomes of organisms"] },
          { cells: ["R.N.A.", "Nucleotide (ribose phosphate)", "Nucleus and cytoplasm of the cell"] },
          { cells: ["Rubber", "Isoprene", "Latex of the rubber tree"] },
        ],
      },
      selfCheckExample: {
        prompt: "Name the monomer of Teflon and give one use of the polymer.",
        steps: [
          "Teflon is made by repeating tetrafluoroethylene, CF₂=CF₂.",
          "It is used to make nonstick cookware.",
        ],
        answer: "Tetrafluoroethylene; nonstick cookware",
      },
      practiceSet: [
        { prompt: "What is a copolymer? Give one example.", answer: "A polymer formed from two or more monomers, such as PET" },
        { prompt: "Name the monomer of polystyrene and one use of it.", answer: "Styrene; thermocol articles" },
        { prompt: "Define polymerisation.", answer: "The reaction by which monomer molecules are converted into a polymer" },
      ],
      pyqExampleId: "e32ccf53-1332-4004-abfa-f3a4cefa2916",
      traps: [
        {
          title: "PET called a homopolymer",
          body: "PET is made from more than one monomer, so it is a copolymer. Polyethylene, PVC and Teflon are homopolymers.",
        },
        {
          title: "Different monomers for starch and cellulose",
          body: "Both starch and cellulose are made from the same monomer, glucose. D.N.A. and R.N.A. differ in their nucleotides: deoxyribose phosphate in D.N.A., ribose phosphate in R.N.A.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_ETHANOL_NOTE: SubtopicNote = {
  subtopicName: "Ethanol and Ethanoic Acid",
  title: "Ethanol, Ethanoic Acid and Esters",
  oneLineDefinition:
    "Ethanol gives hydrogen with sodium and ethene with hot concentrated sulphuric acid; ethanoic acid is a weak acid that gives carbon dioxide with carbonates; and the two together make a sweet-smelling ester, which an alkali turns back into alcohol and a salt.",
  whyItMatters:
    "33 questions, thirty-one of them from the board papers, so nearly every question here is a board question. Ethanol with sodium and with excess concentrated sulphuric acid at 443 K (and the role of the acid), and esterification with its reverse, saponification, were asked in every year from 2023 to 2026. The board likes riddles: a compound C₂H₆O, neutral to litmus, that gives a gas burning with a pop.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscc-ethanol",
      name: "Ethanol and its reactions",
      intuition:
        "Ethanol is the alcohol in drinks, tinctures and cough syrups: a colourless liquid, neutral to litmus, that mixes with water. Drop sodium in it and hydrogen bubbles off; heat it with a lot of concentrated sulphuric acid and the acid pulls a water molecule out, leaving ethene.",
      definition:
        "- **Ethanol** (ethyl alcohol, C₂H₅OH) is a liquid at room temperature, soluble in water, a good solvent, and **neutral** to litmus.\n" +
        "- **With sodium:** \\(2\\text{CH}_3\\text{CH}_2\\text{OH} + 2\\text{Na} \\rightarrow 2\\text{CH}_3\\text{CH}_2\\text{ONa} + \\text{H}_2\\). Products: **sodium ethoxide and hydrogen** (the gas burns with a pop).\n" +
        "- **Dehydration:** heated at **443 K with excess concentrated H₂SO₄**, ethanol loses water and gives **ethene**. Concentrated sulphuric acid is a **dehydrating agent**: it removes water.\n" +
        "- **Oxidation:** alkaline KMnO₄ or acidified K₂Cr₂O₇ turns ethanol into ethanoic acid.\n" +
        "- Even a small amount of methanol can be lethal; ethanol for industry is **denatured** with methanol and a blue dye.",
      formula: {
        label: "Dehydration of ethanol",
        latex: "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow[443\\ \\text{K}]{\\text{Hot conc. H}_2\\text{SO}_4} \\text{CH}_2{=}\\text{CH}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "A compound P (C₂H₆O) is neutral to litmus and gives a gas that burns with a pop when sodium is added. Identify P and the gas, and write the equation. What does P give with excess hot concentrated sulphuric acid?",
        steps: [
          "C₂H₆O, neutral, reacting with sodium: P is ethanol, C₂H₅OH.",
          "\\(2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{Na} \\rightarrow 2\\text{C}_2\\text{H}_5\\text{ONa} + \\text{H}_2\\). The gas is hydrogen.",
          "At 443 K with excess concentrated H₂SO₄, ethanol is dehydrated to ethene, C₂H₄.",
        ],
        answer: "Ethanol; hydrogen; ethene",
      },
      selfCheckExample: {
        prompt: "Carry out the conversions: ethanol to ethene, and ethene to ethane, with conditions.",
        steps: [
          "Ethanol to ethene: heat with excess concentrated H₂SO₄ at 443 K (dehydration).",
          "Ethene to ethane: add hydrogen with a nickel catalyst (hydrogenation).",
        ],
        answer: "Conc. H₂SO₄ at 443 K; then H₂ with Ni",
      },
      practiceSet: [
        { prompt: "What are the products when ethanol reacts with sodium?", answer: "Sodium ethoxide and hydrogen" },
        { prompt: "What is the role of concentrated sulphuric acid when ethanol is heated with it at 443 K?", answer: "Dehydrating agent: it removes water from ethanol" },
        { prompt: "Name a commercially important compound with the –OH group and give its formula.", answer: "Ethanol, C₂H₅OH" },
      ],
      pyqExampleId: "d692db2b-1129-4cc4-b8ea-ad525261fb61",
      traps: [
        {
          title: "Sodium ethanoate for sodium ethoxide",
          body: "Ethanol with sodium gives sodium ethoxide, C₂H₅ONa. Sodium ethanoate, CH₃COONa, comes from ethanoic acid (board 2023).",
        },
        {
          title: "Calling the sulphuric acid a catalyst here",
          body: "At 443 K concentrated sulphuric acid acts as a dehydrating agent. It is the catalyst in esterification.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-ethanoic",
      name: "Ethanoic acid",
      intuition:
        "Vinegar is a 5-8% solution of ethanoic acid in water, which is why it tastes sour and keeps pickles. It is a weak acid, but still an acid: it turns blue litmus red and fizzes with a carbonate.",
      definition:
        "- **Ethanoic acid** (acetic acid, CH₃COOH): a 5-8% solution in water is **vinegar**, used as a **preservative in pickles**.\n" +
        "- Its melting point is **290 K**, so in cold climates pure ethanoic acid often **freezes in winter**; hence the name **glacial acetic acid**.\n" +
        "- It is a **weak acid**: it ionises only partly, unlike hydrochloric acid, a strong acid. It turns blue litmus red.\n" +
        "- **With a base:** \\(\\text{NaOH} + \\text{CH}_3\\text{COOH} \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O}\\) (sodium acetate).\n" +
        "- **With a carbonate or hydrogencarbonate:** gives a salt, water and **carbon dioxide**, which turns lime water milky.\n" +
        "- To tell an alcohol from a carboxylic acid: add sodium hydrogencarbonate. The acid **fizzes** with CO₂; the alcohol does not.",
      formula: {
        label: "With sodium carbonate",
        latex: "2\\text{CH}_3\\text{COOH} + \\text{Na}_2\\text{CO}_3 \\rightarrow 2\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2",
      },
      authoredExample: {
        prompt: "How would you distinguish experimentally between ethanol and ethanoic acid?",
        steps: [
          "Add a little sodium hydrogencarbonate to each.",
          "Ethanoic acid gives brisk effervescence of carbon dioxide: \\(\\text{CH}_3\\text{COOH} + \\text{NaHCO}_3 \\rightarrow \\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2\\).",
          "Pass the gas through lime water: it turns milky.",
          "Ethanol gives no gas. (Litmus also works: ethanoic acid turns blue litmus red; ethanol does not.)",
        ],
        answer: "Ethanoic acid fizzes with NaHCO₃; ethanol does not",
      },
      practiceSet: [
        { prompt: "Why is pure ethanoic acid called glacial acetic acid?", answer: "Its melting point is 290 K, so it often freezes in winter in cold places" },
        { prompt: "A two-carbon compound turns blue litmus red and its 5-8% solution preserves pickles. Name it.", answer: "Ethanoic acid (vinegar)" },
        { prompt: "How would you test the gas given off when ethanoic acid is added to sodium carbonate?", answer: "Pass it through lime water: it turns milky (CO₂)" },
      ],
      pyqExampleId: "2ef578b5-c10a-4ad5-8f65-eb00cfed211c",
      traps: [
        {
          title: "Hydrogen from a carbonate",
          body: "Ethanoic acid with a carbonate or hydrogencarbonate gives carbon dioxide, not hydrogen.",
        },
        {
          title: "Calling ethanoic acid a strong acid",
          body: "It ionises only partly, so it is weak. Compare HCl, which ionises completely.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-esters",
      name: "Esterification and saponification",
      intuition:
        "Warm ethanol with ethanoic acid and a drop of concentrated sulphuric acid, then pour into water: the fruity smell is an ester. Boil that ester with sodium hydroxide and it splits back into the alcohol and the sodium salt of the acid. With fats, that sodium salt is soap.",
      definition:
        "- **Esterification:** a carboxylic acid and an alcohol react **in the presence of an acid catalyst** (concentrated H₂SO₄) to give a **sweet-smelling ester** and water.\n" +
        "- Esters are used in **perfumes** and as **flavouring agents**.\n" +
        "- **Saponification:** an ester with an **alkali (NaOH)** gives back the **alcohol** and the **sodium salt of the carboxylic acid**. This reaction is used to make **soap**.",
      formula: {
        label: "Esterification",
        latex: "\\text{CH}_3\\text{COOH} + \\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow{\\text{Acid}} \\text{CH}_3\\text{COOCH}_2\\text{CH}_3 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Compound A (C₂H₄O₂) preserves pickles and reacts with ethanol to give a sweet-smelling B. Identify A and B, write the equation, and say what happens when B is treated with sodium hydroxide.",
        steps: [
          "A is ethanoic acid, CH₃COOH.",
          "With ethanol and an acid catalyst it gives the ester ethyl ethanoate, B: \\(\\text{CH}_3\\text{COOH} + \\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{Acid}} \\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{H}_2\\text{O}\\).",
          "With NaOH, B is saponified: \\(\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\rightarrow \\text{C}_2\\text{H}_5\\text{OH} + \\text{CH}_3\\text{COONa}\\).",
        ],
        answer: "A ethanoic acid; B ethyl ethanoate; NaOH gives back ethanol and sodium ethanoate",
      },
      practiceSet: [
        { prompt: "What are esters? Give one use.", answer: "Sweet-smelling compounds formed from a carboxylic acid and an alcohol; perfumes or flavourings" },
        { prompt: "Name the reaction of an ester with sodium hydroxide.", answer: "Saponification" },
        { prompt: "Which of these is a saponification reaction: C₄H₉OH with KMnO₄, ethanol with Na, CH₃COOC₂H₅ with NaOH, CH₃COONa with NaOH?", answer: "CH₃COOC₂H₅ + NaOH → C₂H₅OH + CH₃COONa" },
      ],
      pyqExampleId: "267dfbfb-08ae-43e6-9007-aadae5c76d24",
      traps: [
        {
          title: "Leaving out the catalyst",
          body: "Esterification needs an acid catalyst (concentrated H₂SO₄). Write it over the arrow.",
        },
        {
          title: "Forgetting the water",
          body: "Esterification gives an ester and water. Without water the equation does not balance.",
        },
      ],
    },
  ],
};

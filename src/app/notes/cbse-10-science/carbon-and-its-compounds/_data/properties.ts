import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_CC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Carbon Compounds",
  title: "Combustion, Oxidation, Addition and Substitution",
  oneLineDefinition:
    "Carbon compounds burn to carbon dioxide and water with heat and light, are oxidised by alkaline potassium permanganate or acidified potassium dichromate, add hydrogen across double bonds with a nickel catalyst, and swap hydrogen for chlorine in sunlight.",
  whyItMatters:
    "21 questions, fifteen of them from the board papers. Addition reactions take the most: which compound in a list does or does not add hydrogen (three times in 2026), the hydrogenation of vegetable oils with a nickel catalyst, and why some vegetable oils are healthier. The board also asks why turning ethanol into ethanoic acid is an oxidation and how a flame tells saturated from unsaturated compounds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctscc-combustion",
      name: "Combustion",
      intuition:
        "Burn methane in a gas stove and it gives a clean blue flame and only carbon dioxide and water. Burn camphor or naphthalene and the flame is yellow and smoky: there is not enough oxygen to burn all the carbon, and the unburnt carbon is the soot.",
      definition:
        "- Carbon and its compounds **burn in oxygen** to give **carbon dioxide and water**, with the release of **heat and light**. That is why they are our main fuels.\n" +
        "- **Saturated** hydrocarbons generally burn with a **clean blue flame**.\n" +
        "- **Unsaturated** hydrocarbons burn with a **yellow flame and a lot of black smoke**, because the carbon does not burn completely.\n" +
        "- A gas or kerosene stove has air holes so that enough oxygen mixes in for a **clean blue flame**. Blackened vessels mean the **fuel is not burning completely**: the air holes are blocked.\n" +
        "- For welding, ethyne is burnt in **pure oxygen**: with air the burning is incomplete and the flame is not hot enough.",
      formula: {
        label: "Combustion of methane",
        latex: "\\text{CH}_4 + 2\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\text{H}_2\\text{O} + \\text{heat and light}",
      },
      authoredExample: {
        prompt: "How can a flame test distinguish a saturated from an unsaturated hydrocarbon? Name the products when a saturated hydrocarbon burns completely, and write the equation for ethane.",
        steps: [
          "A saturated hydrocarbon burns with a clean blue flame; an unsaturated one with a yellow, sooty flame.",
          "Complete burning gives carbon dioxide, water, heat and light.",
          "\\(2\\text{C}_2\\text{H}_6 + 7\\text{O}_2 \\rightarrow 4\\text{CO}_2 + 6\\text{H}_2\\text{O}\\) + heat and light.",
        ],
        answer: "Blue flame for saturated, sooty yellow for unsaturated; CO₂ and H₂O",
      },
      practiceSet: [
        { prompt: "The bottom of a cooking vessel is blackened. What does it mean?", answer: "The fuel is not burning completely" },
        { prompt: "Why is a mixture of ethyne and air not used for welding?", answer: "Burning in air is incomplete and does not give a flame hot enough; pure oxygen is used" },
        { prompt: "Why are carbon compounds used as fuels?", answer: "They burn to release a large amount of heat and light" },
      ],
      pyqExampleId: "a1bc8b7f-505d-495f-9bf0-cd551cc1c7b7",
      traps: [
        {
          title: "Swapping the flames",
          body: "Blue and clean is saturated; yellow and sooty is unsaturated.",
        },
        {
          title: "Leaving heat and light out",
          body: "Combustion releases heat and light. That is the reason carbon compounds are used as fuels (board 2025).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-oxidation",
      name: "Oxidation of alcohols",
      intuition:
        "Combustion is one kind of oxidation. A gentler one turns ethanol into ethanoic acid: an oxidising agent adds oxygen to the molecule, and the purple colour of potassium permanganate disappears as it is used up.",
      definition:
        "- **Oxidising agents** are substances that can add oxygen to others. **Alkaline potassium permanganate** and **acidified potassium dichromate** convert alcohols to carboxylic acids.\n" +
        "- The conversion of ethanol to ethanoic acid is an **oxidation** because **oxygen is added** to ethanol (and hydrogen removed).\n" +
        "- Add alkaline KMnO₄ drop by drop to warm ethanol: the **purple colour disappears** at first, because it is used up in oxidising the ethanol. Once all the ethanol has reacted, the colour stays.",
      formula: {
        label: "Ethanol to ethanoic acid",
        latex: "\\text{CH}_3\\text{CH}_2\\text{OH} \\xrightarrow[\\text{or acidified K}_2\\text{Cr}_2\\text{O}_7 + \\text{Heat}]{\\text{Alkaline KMnO}_4 + \\text{Heat}} \\text{CH}_3\\text{COOH}",
      },
      authoredExample: {
        prompt: "Why is the conversion of ethanol to ethanoic acid called an oxidation? Name the oxidising agent and write the equation.",
        steps: [
          "Ethanol, CH₃CH₂OH, gains an oxygen atom and loses two hydrogen atoms to become CH₃COOH.",
          "Gain of oxygen is oxidation.",
          "Oxidising agent: alkaline potassium permanganate (or acidified potassium dichromate), on heating.",
          "\\(\\text{CH}_3\\text{CH}_2\\text{OH} + 2[\\text{O}] \\rightarrow \\text{CH}_3\\text{COOH} + \\text{H}_2\\text{O}\\)",
        ],
        answer: "Oxygen is added to ethanol; alkaline KMnO₄",
      },
      practiceSet: [
        { prompt: "What are oxidising agents?", answer: "Substances that add oxygen to others" },
        { prompt: "What is observed when alkaline KMnO₄ is added drop by drop to warm ethanol?", answer: "Its purple colour disappears, as it is used up oxidising the ethanol" },
        { prompt: "Name the product when ethanol is heated with alkaline KMnO₄.", answer: "Ethanoic acid" },
      ],
      pyqExampleId: "aaff288d-c23a-484d-9b33-7fd3d997e0f7",
      traps: [
        {
          title: "Naming the product ethene",
          body: "Oxidation gives ethanoic acid. Ethene comes from heating ethanol with excess concentrated sulphuric acid at 443 K.",
        },
        {
          title: "Saying the purple colour stays from the start",
          body: "It first disappears while ethanol is still there to be oxidised; it persists only when excess permanganate is added.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctscc-addition",
      name: "Addition and substitution reactions",
      intuition:
        "A double bond is a spare link that can open and take on two more atoms; that is addition. A saturated compound has no spare link, so the only way to bring in a new atom is to push a hydrogen out; that is substitution.",
      definition:
        "- **Addition:** unsaturated hydrocarbons add hydrogen in the presence of a **catalyst such as nickel or palladium** to give saturated hydrocarbons.\n" +
        "- **Hydrogenation** of vegetable oils with a nickel catalyst turns them into solid **vanaspati ghee**.\n" +
        "- Only compounds with **double or triple bonds** undergo addition: C₂H₄, C₂H₂, C₄H₈, C₅H₁₀. Alkanes such as C₃H₈ and C₄H₁₀ do not.\n" +
        "- **Vegetable oils** generally have long **unsaturated** chains and are healthier; **animal fats** have **saturated** chains and are said to be harmful for health.\n" +
        "- **Substitution:** saturated hydrocarbons are fairly unreactive, but in **sunlight** chlorine replaces their hydrogen atoms one by one: \\(\\text{CH}_4 + \\text{Cl}_2 \\xrightarrow{\\text{sunlight}} \\text{CH}_3\\text{Cl} + \\text{HCl}\\).",
      formula: {
        label: "Hydrogenation",
        latex: "\\text{R}_2\\text{C}{=}\\text{CR}_2 + \\text{H}_2 \\xrightarrow{\\text{Nickel catalyst}} \\text{R}_2\\text{CH}{-}\\text{CHR}_2",
      },
      authoredExample: {
        prompt: "X is C₂H₄ and Y is C₃H₈. Which will show an addition reaction? Write its equation and name the industry that uses this reaction.",
        steps: [
          "C₂H₄ (ethene) fits CₙH₂ₙ and has a C=C double bond; C₃H₈ (propane) is saturated.",
          "So X shows addition: \\(\\text{CH}_2{=}\\text{CH}_2 + \\text{H}_2 \\xrightarrow{\\text{Ni}} \\text{CH}_3{-}\\text{CH}_3\\).",
          "Hydrogenation is used to make vanaspati ghee from vegetable oils.",
        ],
        answer: "X (ethene); C₂H₄ + H₂ → C₂H₆ with Ni; vanaspati ghee industry",
      },
      selfCheckExample: {
        prompt: "Which will not undergo an addition reaction: C₄H₈, C₂H₂, C₃H₈ or C₂H₄?",
        steps: [
          "C₄H₈ and C₂H₄ are alkenes; C₂H₂ is an alkyne.",
          "C₃H₈ fits CₙH₂ₙ₊₂: an alkane, with only single bonds.",
        ],
        answer: "C₃H₈",
      },
      practiceSet: [
        { prompt: "What is hydrogenation? Give its industrial use.", answer: "Addition of hydrogen to an unsaturated compound with a nickel catalyst; making vanaspati ghee from vegetable oils" },
        { prompt: "What happens when methane reacts with chlorine in sunlight?", answer: "Substitution: CH₄ + Cl₂ → CH₃Cl + HCl" },
        { prompt: "How is an addition reaction different from a substitution reaction?", answer: "Addition adds atoms across a double or triple bond; substitution replaces one atom (hydrogen) by another" },
      ],
      pyqExampleId: "33ca7487-d2c0-47c8-b0e4-f90291a13434",
      traps: [
        {
          title: "An acid catalyst for hydrogenation",
          body: "Hydrogenation needs nickel or palladium. The acid catalyst belongs to esterification (board 2025).",
        },
        {
          title: "Substitution without sunlight",
          body: "Methane and chlorine react only in the presence of sunlight. Write the condition over the arrow.",
        },
      ],
    },
  ],
};

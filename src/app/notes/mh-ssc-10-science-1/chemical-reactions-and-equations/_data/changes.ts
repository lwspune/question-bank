import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CR_CHANGES_NOTE: SubtopicNote = {
  subtopicName: "Chemical Changes and Balancing Equations",
  title: "Chemical Changes, Writing Equations and Balancing",
  oneLineDefinition:
    "A chemical change makes new substances with a permanent change in composition; it is written as a chemical equation, reactants on the left and products on the right, balanced so that each element has the same number of atoms on both sides.",
  whyItMatters:
    "13 questions, five of them from board papers: sorting physical and chemical changes in 2023 and twice in 2026, the formula of calcium carbonate in 2024, and an atom count for sodium hydroxide and sulphuric acid in 2026. The textbook items balance four equations stepwise, explain a balanced equation, reactants and products, and compare dissolving NaOH with adding CaO to water.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1cr-physchem",
      name: "Physical change and chemical change",
      intuition:
        "Ask one question: has a new substance formed? Melting ice is still water, so nothing new has formed. Curd is no longer milk, so something new has formed.",
      definition:
        "- In a **chemical change** the composition of matter changes and the change is **permanent**: new substances are formed.\n" +
        "- In a **physical change** only the **state** of matter changes, and the change is often **temporary**.\n" +
        "- Every chemical change involves one or more **chemical reactions**.\n" +
        "- Everyday chemical changes: cooking of food, ripening of fruit, milk turning into curd, digestion of food in the stomach, staining of a Shahabad tile by lemon juice.\n" +
        "- Everyday physical changes: ice turning into water, evaporation of water, naphthalene balls getting smaller in air, a glass object breaking on falling.",
      table: {
        columns: ["Phenomenon", "Type of change", "Why"],
        rows: [
          { cells: ["Ripening of fruit", "Chemical", "New substances form in the fruit"] },
          {
            cells: ["Evaporation of water", "Physical", "Only the state changes, liquid to vapour"],
            pyqExampleId: "8d086917-90ed-4d1e-8959-0369b6e127f0",
            noteAmber: "Board 2026 asked: cooking of food is to chemical change as evaporation of water is to what?",
          },
          {
            cells: ["Digestion of food in the stomach", "Chemical", "Food is broken into new substances"],
            pyqExampleId: "e66fb0a2-47ba-4765-9600-f2267f5beed7",
            noteAmber: "Board 2023 gave six phenomena to sort into physical and chemical changes.",
          },
          { cells: ["Breaking of a glass object", "Physical", "The pieces are still glass"] },
        ],
      },
      selfCheckExample: {
        prompt: "Sort these into physical and chemical changes: staining of a Shahabad tile by lemon juice, naphthalene balls getting smaller in air.",
        steps: [
          "Lemon juice reacts with the tile and leaves a stain that does not go away: a new substance has formed.",
          "A naphthalene ball only turns into vapour: no new substance forms.",
        ],
        answer: "Staining of the tile is chemical; naphthalene balls getting smaller is physical",
      },
      practiceSet: [
        { prompt: "Is the change of milk into curd physical or chemical?", answer: "Chemical: curd is a new substance and cannot turn back into milk" },
        { prompt: "Find the odd one out: digestion of food, ripening of fruit, breaking of a glass, cooking of food.", answer: "Breaking of a glass, the only physical change" },
        { prompt: "Which kind of change is usually temporary?", answer: "A physical change" },
      ],
      pyqExampleId: "1cb1aaf1-8825-4427-a454-21acff5658fb",
      traps: [
        {
          title: "Calling a change of state chemical",
          body: "Ice turning into water, or water evaporating, changes only the state. No new substance forms, so it is a physical change.",
        },
        {
          title: "Calling ripening or digestion physical",
          body: "Ripening of fruit and digestion of food look gradual, but new substances form in both. They are chemical changes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-equation",
      name: "Writing a chemical equation",
      intuition:
        "A chemical equation is a short sentence in formulae: what you start with, an arrow for which way the change goes, and what you get, with the states and conditions written in.",
      definition:
        "- **Reactants** are the substances that take part in a reaction; **products** are the substances formed by the reaction through new bonds.\n" +
        "- Reactants are written on the **left**, products on the **right**, with an **arrow** pointing towards the products. Two or more reactants or products are joined by a **plus sign**.\n" +
        "- The correct **molecular formula** of each substance is needed; it comes from the valencies of the elements, as in \\(\\text{CaCO}_3\\) for calcium carbonate.\n" +
        "- **States**: (s) solid, (l) liquid, (g) gas, (aq) a solution in water. A gaseous product may be shown by an upward arrow \\(\\uparrow\\), a precipitate by a downward arrow \\(\\downarrow\\).\n" +
        "- Heat supplied from outside is shown by \\(\\Delta\\) above the arrow; heat given out is written as + Heat on the product side.\n" +
        "- Conditions such as temperature, pressure or a catalyst go above or below the arrow: \\(\\text{Vegetable oil}(l) + \\text{H}_2(g) \\xrightarrow[\\text{Ni catalyst}]{60\\,^{\\circ}\\text{C}} \\text{Vanaspati ghee}(s)\\).\n" +
        "- Special information goes below a formula: copper with concentrated nitric acid gives the reddish, poisonous gas nitrogen dioxide, but with dilute nitric acid it gives nitric oxide.",
      table: {
        columns: ["Sign in an equation", "Meaning"],
        rows: [
          { cells: ["(s), (l), (g)", "Solid, liquid, gas"] },
          { cells: ["(aq)", "Present as a solution in water"] },
          { cells: ["Upward arrow after a product", "The product is a gas"] },
          { cells: ["Downward arrow after a product", "The product is an insoluble precipitate"] },
          { cells: ["Delta above the arrow", "Heat must be supplied from outside"] },
        ],
      },
      selfCheckExample: {
        prompt: "Zinc dust is added to blue copper sulphate solution. The solution turns colourless, copper forms and heat is given out. Write the equation with states.",
        steps: [
          "Reactants: copper sulphate solution and solid zinc. Products: zinc sulphate solution and solid copper.",
          "Heat is given out, so it is written on the product side.",
          "\\(\\text{CuSO}_4(aq) + \\text{Zn}(s) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s) + \\text{Heat}\\)",
        ],
        answer: "\\(\\text{CuSO}_4(aq) + \\text{Zn}(s) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Cu}(s) + \\text{Heat}\\)",
      },
      practiceSet: [
        { prompt: "In \\(\\text{Cu}(s) + 4\\text{HNO}_3(aq) \\rightarrow \\text{Cu(NO}_3)_2(aq) + 2\\text{NO}_2(g) + 2\\text{H}_2\\text{O}(l)\\), name the reactants.", answer: "Copper and concentrated nitric acid" },
        { prompt: "Which gas does copper give with dilute nitric acid?", answer: "Nitric oxide, NO" },
        { prompt: "Where is the catalyst nickel written in the equation for making vanaspati ghee?", answer: "Below the arrow, with 60 °C above it" },
      ],
      pyqExampleId: "86c5761d-b789-4049-b5aa-e40efc481601",
      traps: [
        {
          title: "Writing heat as Delta when heat is given out",
          body: "\\(\\Delta\\) above the arrow means heat is supplied from outside. Heat that a reaction gives out is written as + Heat among the products.",
        },
        {
          title: "Mixing up the two arrows",
          body: "An upward arrow after a product shows a gas; a downward arrow shows a precipitate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1cr-balance",
      name: "Balancing an equation stepwise",
      intuition:
        "Atoms are neither made nor lost in a reaction; they are only rearranged. So every kind of atom must be counted the same on both sides.",
      definition:
        "- An equation is **balanced** when the number of atoms of each element in the reactants equals the number in the products; otherwise it is **unbalanced**.\n" +
        "- The reason is the **law of conservation of mass**: in any reaction, the total mass of each element in the reactants is the same as in the products.\n" +
        "- **Step I**: write the equation from the word equation. **Step II**: count the atoms of each element on both sides.\n" +
        "- **Step III**: start with the compound that has the **largest number of atoms**, and an element in it that is unequal; put a number (a coefficient) in front of a formula to equalise it, then go on to the next unequal element.\n" +
        "- **Step IV**: count again; when every element matches, add the states.\n" +
        "- **Never change a formula** (its subscripts) to balance: only the coefficients in front may change.",
      formula: {
        label: "Condition for a balanced equation",
        latex: "\\text{Atoms of each element in reactants} = \\text{Atoms of that element in products}",
      },
      authoredExample: {
        prompt: "Balance stepwise: \\(\\text{KClO}_3 \\rightarrow \\text{KCl} + \\text{O}_2\\)",
        steps: [
          "Step II: left K 1, Cl 1, O 3; right K 1, Cl 1, O 2. Oxygen is unequal.",
          "Step III: the smallest number that both 3 and 2 go into is 6, so write \\(2\\text{KClO}_3\\) (6 O) and \\(3\\text{O}_2\\) (6 O).",
          "Now K and Cl are 2 on the left, so write \\(2\\text{KCl}\\).",
          "Step IV: K 2 = 2, Cl 2 = 2, O 6 = 6.",
        ],
        answer: "\\(2\\text{KClO}_3 \\rightarrow 2\\text{KCl} + 3\\text{O}_2\\)",
      },
      selfCheckExample: {
        prompt: "Balance: \\(\\text{H}_2\\text{O}_2 \\rightarrow \\text{H}_2\\text{O} + \\text{O}_2\\)",
        steps: [
          "Left H 2, O 2; right H 2, O 1 + 2 = 3. Oxygen is unequal.",
          "Write \\(2\\text{H}_2\\text{O}_2\\): H 4, O 4. Write \\(2\\text{H}_2\\text{O}\\): H 4, O 2 + 2 = 4.",
          "H 4 = 4 and O 4 = 4.",
        ],
        answer: "\\(2\\text{H}_2\\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O} + \\text{O}_2\\)",
      },
      practiceSet: [
        { prompt: "Balance: \\(\\text{H}_2 + \\text{O}_2 \\rightarrow \\text{H}_2\\text{O}\\)", answer: "\\(2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}\\)" },
        { prompt: "Balance: \\(\\text{MnO}_2 + \\text{HCl} \\rightarrow \\text{MnCl}_2 + \\text{H}_2\\text{O} + \\text{Cl}_2\\)", answer: "\\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2\\)" },
        { prompt: "How many atoms of each element are in \\(\\text{CaCO}_3\\)?", answer: "Ca 1, C 1, O 3" },
      ],
      pyqExampleId: "7fa2dcab-86d9-457e-a63f-c2d90e7f1bd8",
      traps: [
        {
          title: "Changing a subscript to balance",
          body: "Writing \\(\\text{H}_2\\text{O}_2\\) in place of \\(\\text{H}_2\\text{O}\\) to fix oxygen makes a different substance. Only the coefficient in front may change.",
        },
        {
          title: "Forgetting to count the coefficient",
          body: "In \\(2\\text{H}_2\\text{O}\\) there are 4 H atoms and 2 O atoms: the coefficient multiplies every atom of the formula.",
        },
        {
          title: "Stopping after one element",
          body: "Fixing one element often upsets another. Recount every element at the end before calling the equation balanced.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-dissolve",
      name: "Heat in dissolving and diluting",
      intuition:
        "Heat can flow even when nothing new is made. Dissolving a solid is a physical process, yet the water may get colder or hotter.",
      definition:
        "- A process in which heat is **absorbed** from outside is **endothermic**; one in which heat is **given out** is **exothermic**. This applies to physical changes too.\n" +
        "- **Endothermic processes**: melting of ice, dissolving potassium nitrate in water (the solution gets colder).\n" +
        "- **Exothermic processes**: formation of ice from water, dissolving sodium hydroxide in water (the solution gets warmer).\n" +
        "- Dissolving forms **no new substance**, so it is not a chemical reaction. Adding CaO to water does form a new substance, \\(\\text{Ca(OH)}_2\\), with heat given out: \\(\\text{CaO}(s) + \\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{Heat}\\).\n" +
        "- Diluting concentrated sulphuric acid gives out a **very large amount of heat**. Water poured into the acid evaporates at once and may cause an accident, so the acid is added to water a little at a time, with stirring.",
      table: {
        columns: ["Event", "New substance?", "Heat", "Temperature of water"],
        rows: [
          { cells: ["Dissolving KNO₃", "No", "Absorbed", "Falls"] },
          {
            cells: ["Dissolving NaOH", "No", "Given out", "Rises"],
            pyqExampleId: "501273c3-17fd-4f1e-b81e-d0c45805eac5",
            noteAmber: "The textbook asks for the similarity and the difference between adding NaOH and adding CaO to water.",
          },
          { cells: ["Adding CaO", "Yes, Ca(OH)₂", "Given out", "Rises"] },
          { cells: ["Melting of ice", "No", "Absorbed", "Ice takes heat from around it"] },
        ],
      },
      selfCheckExample: {
        prompt: "5 g of potassium nitrate is shaken in 100 ml of water in a plastic bottle. What happens to the temperature, and what kind of process is it?",
        steps: [
          "Dissolving KNO₃ absorbs heat from the surroundings.",
          "So the solution is colder than the water was.",
        ],
        answer: "The temperature falls; it is an endothermic process (a physical one)",
      },
      practiceSet: [
        { prompt: "Is the formation of ice from water endothermic or exothermic?", answer: "Exothermic: heat is given out" },
        { prompt: "Does a new substance form when sodium hydroxide dissolves in water?", answer: "No: dissolving is a physical process" },
        { prompt: "Why is a plastic bottle used to compare dissolving KNO₃ and NaOH?", answer: "Plastic does not conduct heat well, so heat does not escape and the temperature change can be seen" },
      ],
      pyqExampleId: "f792bbfd-825f-4f9d-bb99-86a355c47271",
      traps: [
        {
          title: "Pouring water into the acid",
          body: "Water poured into concentrated sulphuric acid boils off at once from the heat. Always add the acid slowly to water with stirring.",
        },
        {
          title: "Calling every exothermic event a reaction",
          body: "Dissolving NaOH gives out heat but forms nothing new, so it is a physical process. Heat alone does not show a chemical change.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_CR_REDOX_NOTE: SubtopicNote = {
  subtopicName: "Oxidation, Reduction and Corrosion",
  title: "Oxidation, Reduction, Redox, Corrosion and Rancidity",
  oneLineDefinition:
    "Oxidation is gain of oxygen, loss of hydrogen or loss of electrons; reduction is the reverse; the two always happen together as a redox reaction, and the slow oxidation of metals and of oils causes corrosion and rancidity.",
  whyItMatters:
    "16 questions, six of them from board papers: defining a redox reaction with an example in 2016 and 2018, marking the oxidation and reduction in a redox equation in 2024, oxidation in terms of charge and the redox reaction in cellular respiration in 2025, and distinguishing oxidation from reduction in 2026. The textbook items name what is oxidised and reduced in four reactions, explain rusting from a picture, give the reason for storing oil air tight, and complete a statement about a protective metal layer on iron sheets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1cr-oxred",
      name: "Oxidation and reduction by oxygen and hydrogen",
      intuition:
        "Follow the oxygen and the hydrogen. Whatever gains oxygen or loses hydrogen is oxidised; whatever loses oxygen or gains hydrogen is reduced.",
      definition:
        "- **Oxidation**: a reactant **combines with oxygen** or **loses hydrogen**. Examples: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\), \\(\\text{C} + \\text{O}_2 \\rightarrow \\text{CO}_2\\), \\(\\text{MgH}_2 \\rightarrow \\text{Mg} + \\text{H}_2\\).\n" +
        "- **Reduction**: a reactant **gains hydrogen** or **loses oxygen**. Vegetable oil gaining hydrogen to form vanaspati ghee is a reduction.\n" +
        "- An **oxidant** (oxidising agent) brings about oxidation by making oxygen available; a **reductant** (reducing agent) brings about reduction.\n" +
        "- Common oxidants: acidic potassium dichromate (K₂Cr₂O₇/H₂SO₄) and acidic potassium permanganate (KMnO₄/H₂SO₄); hydrogen peroxide is a mild oxidant, and ozone is an oxidant too.\n" +
        "- These oxidants give **nascent oxygen**, [O], the reactive form of oxygen before an O₂ molecule forms: \\(\\text{O}_3 \\rightarrow \\text{O}_2 + [\\text{O}]\\).\n" +
        "- Acidic potassium dichromate oxidises ethyl alcohol to acetic acid.",
      table: {
        columns: ["Reaction", "What happens to the reactant", "Oxidation or reduction"],
        rows: [
          { cells: ["C + O₂ → CO₂", "Carbon gains oxygen", "Carbon is oxidised"] },
          { cells: ["MgH₂ → Mg + H₂", "Loses hydrogen", "Oxidation"] },
          { cells: ["Vegetable oil + H₂ → vanaspati ghee", "Oil gains hydrogen", "Reduction"] },
          {
            cells: ["CuO + H₂ → Cu + H₂O", "CuO loses oxygen; H₂ gains it", "CuO reduced; H₂ oxidised"],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Ethane, \\(\\text{CH}_3\\text{-CH}_3\\), changes into ethene, \\(\\text{CH}_2\\text{=CH}_2\\), and hydrogen gas. Is ethane oxidised or reduced?",
        steps: [
          "Ethane loses hydrogen in this change.",
          "Loss of hydrogen is oxidation.",
        ],
        answer: "Ethane is oxidised",
      },
      practiceSet: [
        { prompt: "Name two commonly used chemical oxidants.", answer: "K₂Cr₂O₇/H₂SO₄ and KMnO₄/H₂SO₄" },
        { prompt: "What is nascent oxygen and how is it written?", answer: "The reactive form of oxygen before an O₂ molecule forms; written [O]" },
        { prompt: "Into what does acidic potassium dichromate convert ethyl alcohol?", answer: "Acetic acid" },
      ],
      pyqExampleId: "aa719d86-5d3d-4f82-9694-c44dc3a6373a",
      traps: [
        {
          title: "Calling gain of hydrogen oxidation",
          body: "Gaining hydrogen is reduction, the opposite of gaining oxygen. Making vanaspati ghee from oil and hydrogen is a reduction.",
        },
        {
          title: "Thinking the oxidant is oxidised",
          body: "The oxidant gives oxygen and is itself reduced. The reductant is the one that gets oxidised.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-electron",
      name: "Oxidation and reduction by electrons and charge",
      intuition:
        "When no oxygen or hydrogen is in sight, count charges. Losing an electron makes a particle more positive: that is oxidation.",
      definition:
        "- Acidic KMnO₄ oxidises ferrous sulphate to ferric sulphate. The net ionic change is \\(\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+}\\).\n" +
        "- In this change the positive charge rises by one unit because the ferrous ion **loses one electron**. So **oxidation means losing one or more electrons**, and reduction means gaining them.\n" +
        "- In terms of charge: when the **positive charge increases** or the **negative charge decreases**, it is **oxidation**.\n" +
        "- When the **positive charge decreases** or the **negative charge increases**, it is **reduction**.\n" +
        "- Iron forms iron oxides by oxidation, and the oxides give back iron by reduction.",
      table: {
        columns: ["Change", "Electrons", "Charge", "Type"],
        rows: [
          {
            cells: ["Fe²⁺ → Fe³⁺ + e⁻", "One lost", "Positive charge rises from 2 to 3", "Oxidation"],
            pyqExampleId: "4f6da7b3-72a5-476c-9e26-9a1c197d100d",
            noteAmber: "The textbook asks what kind of reaction the conversion of ferrous sulphate to ferric sulphate is.",
          },
          { cells: ["Fe → Fe²⁺ + 2e⁻", "Two lost", "Rises from 0 to 2", "Oxidation"] },
          { cells: ["O₂ + 4H⁺ + 4e⁻ → 2H₂O", "Four gained by O₂", "Negative charge gained", "Reduction of O₂"] },
        ],
      },
      selfCheckExample: {
        prompt: "Write the formation of Fe²⁺ from Fe³⁺ using the symbol e⁻, and say whether it is oxidation or reduction.",
        steps: [
          "Fe³⁺ must gain one electron to become Fe²⁺.",
          "\\(\\text{Fe}^{3+} + e^- \\rightarrow \\text{Fe}^{2+}\\): the positive charge decreases.",
        ],
        answer: "\\(\\text{Fe}^{3+} + e^- \\rightarrow \\text{Fe}^{2+}\\); a reduction",
      },
      practiceSet: [
        { prompt: "If oxidation means losing electrons, what does reduction mean?", answer: "Gaining one or more electrons" },
        { prompt: "An ion's negative charge decreases. Oxidation or reduction?", answer: "Oxidation" },
        { prompt: "In rusting, what happens to iron in the anode region?", answer: "It is oxidised: \\(\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2e^-\\)" },
      ],
      pyqExampleId: "00ce82ef-7342-40e4-8ce3-e355cad2e5fd",
      traps: [
        {
          title: "Saying oxidation needs oxygen",
          body: "In \\(\\text{Fe} + \\text{S} \\rightarrow \\text{FeS}\\) there is no oxygen, yet iron loses electrons and is oxidised. The electron rule covers such reactions.",
        },
        {
          title: "Reading a rise in positive charge as reduction",
          body: "Fe²⁺ to Fe³⁺ is a rise in positive charge, which means an electron is lost: oxidation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-redox",
      name: "Redox reaction",
      intuition:
        "Oxidation and reduction are two halves of one event: whatever one reactant loses, another gains. You never get one without the other.",
      definition:
        "- Oxidation and reduction occur **simultaneously**: the reductant is oxidised by the oxidant, and the oxidant is reduced by the reductant.\n" +
        "- So one term is used for both: **Redox reaction = Reduction + Oxidation**.\n" +
        "- Hydrogen passed over black copper oxide gives a reddish layer of copper: \\(\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}\\). Copper oxide loses oxygen (reduced); hydrogen takes the oxygen and forms water (oxidised).\n" +
        "- Other redox examples: \\(2\\text{H}_2\\text{S} + \\text{SO}_2 \\rightarrow 3\\text{S} + 2\\text{H}_2\\text{O}\\) and \\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2\\).\n" +
        "- A redox reaction takes place during **cellular respiration**; the enzyme cytochrome c oxidase helps transport electrons.",
      table: {
        columns: ["Redox reaction", "Oxidised (reductant)", "Reduced (oxidant)"],
        rows: [
          { cells: ["CuO + H₂ → Cu + H₂O", "H₂", "CuO"] },
          {
            cells: ["2H₂S + SO₂ → 3S + 2H₂O", "H₂S (loses hydrogen)", "SO₂ (loses oxygen)"],
            pyqExampleId: "01e19002-7f2c-4b5d-bcea-0661fa7a4940",
            noteAmber: "Board 2024 marked the two changes in this equation and asked which is oxidation and which is reduction.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In \\(\\text{MnO}_2 + 4\\text{HCl} \\rightarrow \\text{MnCl}_2 + 2\\text{H}_2\\text{O} + \\text{Cl}_2\\), name the oxidant and the reductant.",
        steps: [
          "MnO₂ loses its oxygen (it goes into water): MnO₂ is reduced, so it is the oxidant.",
          "HCl loses hydrogen and gives Cl₂: HCl is oxidised, so it is the reductant.",
        ],
        answer: "Oxidant MnO₂; reductant HCl",
      },
      practiceSet: [
        { prompt: "Complete: Redox reaction = ____ + ____.", answer: "Reduction + Oxidation" },
        { prompt: "Which enzyme helps transport electrons in the redox reaction of cellular respiration?", answer: "Cytochrome c oxidase" },
        { prompt: "In a redox reaction, by what is the oxidant reduced?", answer: "By the reductant" },
      ],
      pyqExampleId: "64b77790-d319-4ca3-8873-21e8b8538690",
      traps: [
        {
          title: "Naming only one half",
          body: "When asked to identify a redox reaction, name both the substance oxidised and the substance reduced.",
        },
        {
          title: "Swapping reductant and reduced",
          body: "The substance reduced is the oxidant. In CuO + H₂, copper oxide is reduced and is the oxidant; hydrogen is the reductant.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1cr-corrosion",
      name: "Corrosion of iron and rancidity",
      intuition:
        "Air slowly oxidises what we leave in it. On iron this shows as reddish rust; in old oil it shows as a bad smell and taste.",
      definition:
        "- **Corrosion**: the damage to metals by oxidation due to components of the atmosphere. Rusting of iron is corrosion of iron.\n" +
        "- **Rust** is a reddish hydrated oxide of iron, \\(\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}\\). **Both water and air** are needed for rusting, and **salt** makes it faster.\n" +
        "- Rust forms by an **electrochemical reaction**: regions of the iron surface become anode and cathode. At the anode \\(\\text{Fe} \\rightarrow \\text{Fe}^{2+} + 2e^-\\); at the cathode \\(\\text{O}_2 + 4\\text{H}^+ + 4e^- \\rightarrow 2\\text{H}_2\\text{O}\\).\n" +
        "- The Fe²⁺ ions react with water and are oxidised further to Fe³⁺, which forms the hydrated oxide, rust.\n" +
        "- **Rancidity**: oil, ghee or fried food left for a long time undergoes **air oxidation** and gets a foul smell and changed taste.\n" +
        "- Rancidity is prevented by **antioxidants**, and slowed by storing food in an **air tight container**.",
      table: {
        columns: ["Test tube (iron nail)", "Water", "Air", "Rusting"],
        rows: [
          { cells: ["Boiled water under a layer of oil", "Yes", "No", "No"] },
          { cells: ["Salt water", "Yes", "Yes", "Yes, and fast"] },
          { cells: ["Anhydrous calcium chloride, corked", "No", "Yes", "No"] },
        ],
      },
      selfCheckExample: {
        prompt: "New vehicles look shiny but old vehicles look dull. Explain why.",
        steps: [
          "A reddish solid layer, rust, collects on the metal surface of old vehicles.",
          "Rust forms when iron is oxidised in the presence of water and air, a redox effect seen in everyday life.",
        ],
        answer: "Rust (Fe₂O₃·xH₂O) forms on the iron by oxidation, making old vehicles dull",
      },
      practiceSet: [
        { prompt: "Write the chemical formula of rust.", answer: "\\(\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}\\)" },
        { prompt: "What effect does salt have on rusting?", answer: "It makes rusting faster" },
        { prompt: "What is added to food cooked in oil or ghee to prevent rancidity?", answer: "Antioxidants" },
      ],
      pyqExampleId: "fc9f8074-69c6-4a0b-9a99-ff51b6de0a4b",
      traps: [
        {
          title: "Thinking rust is oxygen simply added to iron",
          body: "Rust does not form by a simple reaction of oxygen with the iron surface. It forms by an electrochemical reaction with anode and cathode regions.",
        },
        {
          title: "Expecting rust without water",
          body: "Iron in dry air, or in water with no air, does not rust. Both water and air are needed.",
        },
      ],
    },
  ],
};

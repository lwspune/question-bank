import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_CAB_REACTIONS_NOTE: SubtopicNote = {
  subtopicName: "Acids, Bases and Their Reactions",
  title: "Acids, Bases and Their Reactions",
  oneLineDefinition:
    "What makes a solution an acid or a base, how pH and indicators show it, what acids give in their main reactions, how a base fixes too much acid, and which oxides make rain acidic.",
  whyItMatters:
    "10 questions in the RRB NTPC Undergraduate bank, all EASY, one from each of 10 different shifts. Three ask about acid rain or sulphur dioxide, three about what an acid is and how pH and litmus show it, two about neutralising extra acid, one about an acid with baking soda and one about the chlor-alkali process. Sulphur dioxide alone answers three of them.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrucabre-ph",
      name: "Acids, bases and the pH scale",
      intuition:
        "An acid gives hydrogen ions in water and a base gives hydroxide ions. The pH number tells you which side wins, and an indicator shows the answer as a colour.",
      definition:
        "In water:\n" +
        "- An **acid** gives hydrogen ions. A bare \\(\\text{H}^+\\) cannot stay alone, so it joins a water molecule and becomes the **hydronium ion**, \\(\\text{H}_3\\text{O}^+\\).\n" +
        "- A **base** gives **hydroxide ions**, \\(\\text{OH}^-\\). A base that dissolves in water is called an **alkali** (sodium hydroxide, potassium hydroxide).\n\n" +
        "The pH scale runs from 0 to 14:\n" +
        "- Below 7 is **acidic**, exactly 7 is **neutral**, above 7 is **basic**.\n" +
        "- The lower the pH, the stronger the acid. One step on the scale is a tenfold change in hydrogen ions.\n\n" +
        "Indicators show the answer as a colour:\n" +
        "- **Litmus**: an acid turns blue litmus **red**; a base turns red litmus **blue**.\n" +
        "- **Phenolphthalein** stays colourless in an acid and turns **pink** in a base.\n" +
        "- **Methyl orange** is red in an acid and yellow in a base.",
      table: {
        columns: ["Substance", "Approximate pH", "Nature"],
        rows: [
          { cells: ["Gastric juice (stomach acid)", "About 2", "Strongly acidic"] },
          { cells: ["Lemon juice", "About 2", "Acidic"], pyqExampleId: "522e7acc-5338-41a6-b02f-764e7dce524e" },
          { cells: ["Pure water", "7", "Neutral"], pyqExampleId: "ed434da6-99c6-460b-a8ef-933c31b2d67a" },
          { cells: ["Blood", "About 7.4", "Slightly basic"] },
          { cells: ["Sea water", "About 8", "Slightly basic"] },
          { cells: ["Milk of magnesia", "About 10", "Basic"] },
          { cells: ["Sodium hydroxide solution", "About 14", "Strongly basic"] },
        ],
      },
      pyqExampleId: "1738b587-757b-4d58-9102-f0ebedfc0e21",
      selfCheckExample: {
        prompt: "A solution turns red litmus paper blue. Is it acidic, basic or neutral, and is its pH above or below 7?",
        steps: ["Red litmus turns blue only in a base.", "A base has a pH above 7."],
        answer: "Basic, with a pH above 7.",
      },
      practiceSet: [
        { prompt: "What colour does phenolphthalein turn in a basic solution?", answer: "Pink" },
        { prompt: "Which ion does a base give when it dissolves in water?", answer: "The hydroxide ion" },
        { prompt: "Solution P has pH 3 and solution Q has pH 5. Which is the stronger acid?", answer: "P, because its pH is lower" },
        { prompt: "What colour is methyl orange in an acid?", answer: "Red" },
      ],
      tricks: [
        {
          title: "Blue to red in acid",
          body: "Remember **BRA**: **B**lue litmus turns **R**ed in **A**cid. The opposite change, red to blue, means a base.",
        },
      ],
      traps: [
        {
          title: "Hydronium, hydroxide and oxide sound alike",
          body: "Hydrogen ion joined to water is the **hydronium** ion, \\(\\text{H}_3\\text{O}^+\\). The **hydroxide** ion, \\(\\text{OH}^-\\), is what a base gives, and the **oxide** ion is \\(\\text{O}^{2-}\\). Match the formula, not the sound of the name.",
        },
        {
          title: "A lower pH is a stronger acid",
          body: "pH 2 is a **stronger** acid than pH 5. The smaller the number, the more hydrogen ions, so the scale runs opposite to what the size of the number suggests.",
        },
        {
          title: "Only pure water sits at 7",
          body: "Sea water is slightly basic (about 8) and lemon juice is acidic (about 2). When a question asks for the neutral substance, the answer is **pure water**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucabre-acids",
      name: "What acids react to give",
      intuition:
        "In every reaction of an acid, a salt is made. What comes off beside the salt tells you what the acid met: hydrogen from a metal, carbon dioxide from a carbonate, only water from a base.",
      definition:
        "The four reactions to know:\n" +
        "- Acid + **metal** gives salt + **hydrogen**. Hydrogen burns with a pop.\n" +
        "- Acid + **metal carbonate** or **metal hydrogen carbonate** gives salt + water + **carbon dioxide** (the fizz). Carbon dioxide turns lime water milky.\n" +
        "- Acid + **base** gives salt + water. This is **neutralisation**.\n" +
        "- Acid + **metal oxide** gives salt + water, because a metal oxide is basic.\n\n" +
        "Salts from brine, the **chlor-alkali process**:\n" +
        "- Passing electricity through **brine** (a strong solution of common salt) gives **sodium hydroxide**, **chlorine** at the anode and **hydrogen** at the cathode.\n" +
        "- The name joins its two main products: chlorine and an alkali.\n" +
        "- Uses: chlorine makes **bleaching powder** and PVC, sodium hydroxide makes **soap** and paper, and hydrogen makes **ammonia** and fuel.",
      table: {
        columns: ["Reactants", "Products"],
        rows: [
          { cells: ["\\(\\text{Mg} + 2\\text{HCl}\\)", "\\(\\text{MgCl}_2 + \\text{H}_2\\)"] },
          { cells: ["\\(\\text{CaCO}_3 + 2\\text{HCl}\\)", "\\(\\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2\\)"] },
          { cells: ["\\(\\text{NaOH} + \\text{HCl}\\)", "\\(\\text{NaCl} + \\text{H}_2\\text{O}\\)"] },
          { cells: ["\\(\\text{CuO} + 2\\text{HCl}\\)", "\\(\\text{CuCl}_2 + \\text{H}_2\\text{O}\\)"] },
          {
            cells: ["\\(2\\text{NaCl} + 2\\text{H}_2\\text{O}\\), with electricity", "\\(2\\text{NaOH} + \\text{Cl}_2 + \\text{H}_2\\)"],
            pyqExampleId: "17b229b5-6570-4108-ba5a-b60bad874bba",
          },
        ],
      },
      pyqExampleId: "207b67b4-3f32-4ef9-b752-f996c6b91d98",
      selfCheckExample: {
        prompt: "Washing soda (sodium carbonate) is added to dilute nitric acid. Which gas is given off, and what does it do to lime water?",
        steps: ["A carbonate with an acid gives a salt, water and carbon dioxide.", "Carbon dioxide turns lime water milky."],
        answer: "Carbon dioxide, which turns lime water milky.",
      },
      practiceSet: [
        { prompt: "Which gas burns with a pop when a lit splint is brought near it?", answer: "Hydrogen" },
        { prompt: "What do an acid and a base give when they neutralise each other?", answer: "A salt and water" },
        { prompt: "In the chlor-alkali process, which gas is given off at the anode?", answer: "Chlorine" },
        { prompt: "Is a metal oxide such as copper oxide acidic or basic?", answer: "Basic" },
      ],
      traps: [
        {
          title: "Carbonates give carbon dioxide, not hydrogen",
          body: "Hydrogen comes from an acid and a **metal**. An acid with a carbonate or a hydrogen carbonate (such as baking soda) gives **carbon dioxide**, so an option offering hydrogen there is the decoy.",
        },
        {
          title: "The chlor-alkali process is electrolysis",
          body: "It passes **electricity** through brine. It is not filtration, sublimation or evaporation, and it gives three products: sodium hydroxide, chlorine and hydrogen.",
        },
        {
          title: "Chlorine at the anode, hydrogen at the cathode",
          body: "In brine electrolysis **chlorine** forms at the anode (the positive electrode) and **hydrogen** at the cathode (the negative one). Sodium hydroxide stays in the solution.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucabre-neutral",
      name: "Neutralisation at home and on the farm",
      intuition:
        "Too much acid in the stomach, the mouth or the soil is fixed the same way: add a mild base and let it cancel the acid. The base must be gentle and must not add a new problem.",
      definition:
        "Where neutralisation is used:\n" +
        "- **Indigestion**: the stomach makes hydrochloric acid, and too much of it hurts. An **antacid**, a mild base such as **milk of magnesia** (magnesium hydroxide), neutralises the extra acid.\n" +
        "- **Acidic soil**: farmers add a base, usually **quicklime** (calcium oxide), **slaked lime** (calcium hydroxide) or **chalk** (calcium carbonate).\n" +
        "- **Ant sting**: the ant injects **methanoic acid** (formic acid); a mild base such as baking soda on the spot eases the pain.\n" +
        "- **Tooth decay** starts when the mouth's pH falls below about **5.5**. Toothpaste is basic and neutralises the acid.",
      table: {
        columns: ["Problem", "Acid behind it", "Base that fixes it"],
        rows: [
          {
            cells: ["Indigestion", "Excess hydrochloric acid in the stomach", "Milk of magnesia (magnesium hydroxide)"],
            pyqExampleId: "834d6618-ad89-422c-9991-ac868f5244b0",
          },
          { cells: ["Tooth decay", "Acid made by mouth bacteria from sugar", "Basic toothpaste"] },
          { cells: ["Nettle sting", "Methanoic acid from the leaf hairs", "A dock leaf rubbed on the sting"] },
        ],
      },
      pyqExampleId: "7b0b5561-27ef-43a7-9b65-c3962842c724",
      selfCheckExample: {
        prompt: "A child is stung by an ant. Should baking soda or vinegar be put on the sting, and why?",
        steps: [
          "An ant sting leaves methanoic acid in the skin.",
          "An acid is cancelled by a base. Baking soda is a mild base; vinegar is an acid.",
        ],
        answer: "Baking soda, because it is a mild base that neutralises the acid.",
      },
      practiceSet: [
        { prompt: "What is the chemical name of milk of magnesia?", answer: "Magnesium hydroxide" },
        { prompt: "Below about what pH of the mouth does tooth decay begin?", answer: "About 5.5" },
        { prompt: "What is the chemical name of slaked lime?", answer: "Calcium hydroxide" },
        { prompt: "Is toothpaste acidic or basic?", answer: "Basic" },
      ],
      traps: [
        {
          title: "Vinegar makes acidic soil worse",
          body: "Vinegar is an acid (acetic acid), so it lowers the pH further. Acidic soil needs a **base**: quicklime, slaked lime or chalk.",
        },
        {
          title: "Quicklime and slaked lime are different",
          body: "Quicklime is calcium oxide, \\(\\text{CaO}\\). Slaked lime is calcium hydroxide, \\(\\text{Ca(OH)}_2\\), made by adding water to quicklime. Both are bases that treat acidic soil.",
        },
        {
          title: "An antacid works by neutralising",
          body: "An antacid is a mild **base** that cancels the extra acid already in the stomach. Options about eating less, making more acid or thickening the stomach wall describe something else.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrucabre-oxides",
      name: "Acidic oxides and acid rain",
      intuition:
        "Burn a non-metal and its oxide dissolves in water to make an acid. The sulphur and nitrogen oxides from coal, oil and engines do exactly this in the clouds, and the rain comes down acidic.",
      definition:
        "Oxides follow the element:\n" +
        "- A **non-metal oxide** is **acidic**: in water it gives an acid.\n" +
        "- A **metal oxide** is **basic**: if it dissolves in water it gives a base.\n\n" +
        "Acid rain:\n" +
        "- Ordinary rain is slightly acidic (pH about 5.6) because a little carbon dioxide dissolves in it. Rain with a pH below this is called **acid rain**.\n" +
        "- The main causes are **sulphur dioxide**, from burning coal and oil, and **oxides of nitrogen**, from vehicle engines and power plants.\n" +
        "- Acid rain lowers the pH of lakes and harms fish and plants, and it eats into marble buildings such as the Taj Mahal.",
      table: {
        columns: ["Oxide", "Acid it forms in water", "Main source"],
        rows: [
          { cells: ["\\(\\text{CO}_2\\)", "Carbonic acid, \\(\\text{H}_2\\text{CO}_3\\)", "Burning any fuel, breathing"] },
          {
            cells: ["\\(\\text{SO}_2\\)", "Sulphurous acid, \\(\\text{H}_2\\text{SO}_3\\)", "Burning coal and oil"],
            pyqExampleId: "e5872279-5dae-42dd-a72f-cdc4cc80d020",
          },
          { cells: ["\\(\\text{SO}_3\\)", "Sulphuric acid, \\(\\text{H}_2\\text{SO}_4\\)", "Sulphur dioxide oxidised in air"] },
          { cells: ["\\(\\text{NO}_2\\)", "Nitric acid, \\(\\text{HNO}_3\\)", "Vehicle engines, power plants"] },
        ],
      },
      pyqExampleId: "33eebcf3-044d-429b-81a1-06b1e2a533cb",
      selfCheckExample: {
        prompt: "Phosphorus is burnt and the white smoke is dissolved in water. Will the solution turn blue litmus red or red litmus blue?",
        steps: ["Phosphorus is a non-metal, so its oxide is acidic.", "An acid turns blue litmus red."],
        answer: "It turns blue litmus red.",
      },
      practiceSet: [
        { prompt: "Which acid forms when sulphur trioxide dissolves in water?", answer: "Sulphuric acid" },
        { prompt: "Rain is called acid rain when its pH falls below about what value?", answer: "About 5.6" },
        { prompt: "Name the two main kinds of gas that cause acid rain.", answer: "Sulphur dioxide and oxides of nitrogen" },
        { prompt: "Is magnesium oxide acidic or basic?", answer: "Basic" },
      ],
      tricks: [
        {
          title: "Strike out what cannot make an acid",
          body: "An acid-rain gas must be a non-metal oxide that dissolves in water. Rule out a noble gas (neon), a plain element (hydrogen), a basic gas (ammonia) and carbon monoxide first; sulphur dioxide is usually what is left.",
        },
      ],
      traps: [
        {
          title: "Sulphurous from SO2, sulphuric from SO3",
          body: "Sulphur dioxide gives sulphurous acid, \\(\\text{H}_2\\text{SO}_3\\). One more oxygen, sulphur trioxide, gives sulphuric acid, \\(\\text{H}_2\\text{SO}_4\\). The acid ending in \"-ous\" has fewer oxygens.",
        },
        {
          title: "Carbon monoxide forms no acid",
          body: "Carbon monoxide is poisonous but is a neutral oxide: it forms no acid in water. The acid-rain answer is sulphur dioxide or an oxide of nitrogen.",
        },
        {
          title: "Methane is a greenhouse gas, not an acid-rain gas",
          body: "Methane traps heat and adds to global warming, but it forms no acid in rain. Keep the two lists apart: greenhouse gases warm the Earth, sulphur and nitrogen oxides make rain acidic.",
        },
        {
          title: "Ammonia is basic",
          body: "Ammonia dissolves to give a **basic** solution, so it cannot make rain acidic, even though it is a pollutant.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_CH_DF_COMPOUNDS_NOTE: SubtopicNote = {
  subtopicName: "Potassium Dichromate and Potassium Permanganate",
  title: "Potassium Dichromate and Potassium Permanganate",
  oneLineDefinition:
    "The two oxidising agents of the chapter: how each is made, how they change with pH, what they oxidise and to what, and how acidic or basic the oxides of a metal are.",
  whyItMatters:
    "This page has 6 of the chapter's 20 questions, half of them MODERATE. Three are on potassium dichromate (the chromyl chloride test, what it turns sulphide into, and four statements on its uses, pH and structure) and three on manganese: why HCl is not used with permanganate, what peroxodisulphate makes from Mn²⁺, and which manganese oxide is most basic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetcdf-dichromate",
      name: "Potassium dichromate",
      intuition:
        "Dichromate is orange chromium in its +6 state, hungry for electrons. In acid each dichromate ion takes six electrons to become two green Cr³⁺ ions, which is why it is a standard oxidant in titrations. Add base and it turns back into yellow chromate; add acid and it returns.",
      definition:
        "- Made from chromite ore: fused with sodium carbonate in air to sodium chromate, acidified to sodium dichromate, then treated with KCl.\n" +
        "- pH switch: \\(2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}\\). Acid (low pH) gives orange dichromate; base (high pH) gives yellow chromate.\n" +
        "- In acid: \\(\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}\\), so its equivalent weight is M/6.\n" +
        "- It oxidises iodide to iodine, Fe²⁺ to Fe³⁺, Sn²⁺ to Sn⁴⁺, and hydrogen sulphide only as far as sulphur.\n" +
        "- Structure: two tetrahedra sharing one oxygen; the Cr-O-Cr angle is 126°. Chromate is a single tetrahedron.\n" +
        "- Uses: in the leather industry and as an oxidant in making azo compounds.",
      formula: {
        label: "Dichromate in acid",
        latex: "\\text{Cr}_2\\text{O}_7^{2-} + 14\\text{H}^+ + 6e^- \\rightarrow 2\\text{Cr}^{3+} + 7\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "How many moles of Fe²⁺ does one mole of dichromate oxidise in acid?",
        steps: [
          "Each dichromate ion takes 6 electrons.",
          "Each Fe²⁺ gives 1 electron on becoming Fe³⁺, so 6 Fe²⁺ are needed.",
        ],
        answer: "6 mol",
      },
      selfCheckExample: {
        prompt: "A yellow chromate solution is acidified. What colour does it turn, and why?",
        steps: ["Acid pushes the equilibrium towards dichromate, which is orange."],
        answer: "Orange (dichromate forms)",
      },
      practiceSet: [
        { prompt: "What is the oxidation state of chromium in dichromate?", answer: "+6" },
        { prompt: "What is the colour of Cr³⁺, the product of dichromate in acid?", answer: "Green" },
        { prompt: "What does acidified dichromate oxidise iodide to?", answer: "Iodine" },
        { prompt: "From which ore is potassium dichromate made?", answer: "Chromite (FeCr₂O₄)" },
      ],
      pyqExampleId: "24cb55db-12ec-4c81-9a95-0e84578a56d6",
      traps: [
        {
          title: "Six electrons, not five",
          body: "Dichromate takes 6 electrons in acid, so its equivalent weight is M/6. M/5 belongs to permanganate.",
        },
        {
          title: "Acid makes dichromate",
          body: "Lowering the pH turns chromate into dichromate. Raising it goes the other way. The direction is reversed in many wrong statements.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetcdf-permanganate",
      name: "Potassium permanganate and the oxides of manganese",
      intuition:
        "Permanganate is manganese at +7, its highest state, and an even stronger oxidant than dichromate. In acid it takes five electrons and its deep purple fades to almost colourless Mn²⁺, so it acts as its own indicator in titrations.",
      definition:
        "- Made by fusing MnO₂ with KOH and an oxidant to green manganate (MnO₄²⁻), which is then oxidised (electrolytically) to purple permanganate.\n" +
        "- In acid: \\(\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}\\); equivalent weight M/5. In neutral or faintly basic solution it gives MnO₂ (3 electrons).\n" +
        "- Acidified with dilute sulphuric acid, never HCl: permanganate would oxidise chloride to chlorine, itself an oxidant, and spoil the titration.\n" +
        "- It oxidises iodide to iodine, Fe²⁺ to Fe³⁺, oxalate to carbon dioxide.\n" +
        "- **Oxides**: the higher the oxidation state, the more acidic the oxide. Of manganese's oxides, the +2 oxide is basic, MnO₂ amphoteric and Mn₂O₇ (+7) acidic.",
      formula: {
        label: "Permanganate in acid",
        latex: "\\text{MnO}_4^- + 8\\text{H}^+ + 5e^- \\rightarrow \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Find the equivalent weight of KMnO₄ (molar mass 158 g mol⁻¹) in acid.",
        steps: ["It takes 5 electrons in acid: \\(158/5 = 31.6\\ \\text{g}\\)."],
        answer: "31.6 g",
      },
      selfCheckExample: {
        prompt: "Which is more acidic, CrO₃ or Cr₂O₃?",
        steps: ["CrO₃ has chromium at +6, Cr₂O₃ at +3. The higher state gives the more acidic oxide."],
        answer: "CrO₃",
      },
      practiceSet: [
        { prompt: "What is the colour of the manganate ion?", answer: "Green" },
        { prompt: "How many electrons does permanganate take in acid?", answer: "5" },
        { prompt: "Why is no indicator needed in permanganate titrations?", answer: "Its own purple colour shows the end point" },
        { prompt: "Is Mn₂O₇ acidic or basic?", answer: "Acidic" },
      ],
      pyqExampleId: "529545ff-aed8-405b-8d02-4b8223ed754b",
      traps: [
        {
          title: "Manganate is not permanganate",
          body: "MnO₄²⁻ (manganate, +6, green) and MnO₄⁻ (permanganate, +7, purple) differ by one charge. Options swap them.",
        },
        {
          title: "Higher oxidation state, more ACIDIC oxide",
          body: "The trend runs basic at low states to acidic at high states. The +7 oxide is acidic, not basic.",
        },
        {
          title: "Medium decides the product",
          body: "Permanganate gives Mn²⁺ in acid but MnO₂ in neutral solution. Check the medium before counting electrons.",
        },
      ],
    },
  ],
};

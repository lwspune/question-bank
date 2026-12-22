import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "In a displacement reaction a more reactive metal pushes a less reactive one out of its salt; in a double displacement reaction two compounds swap ions, often giving an insoluble precipitate.",
  whyItMatters:
    "4 questions, the most of any page here. The paper asked why an iron nail in copper sulphate turns brown (2023), an MCQ on the pair of solutions that swap ions to form a precipitate (2023), three equations to write including zinc in copper sulphate and salt solution with silver nitrate (2025), and in 2026 which two of four solutions give a white precipitate, with the type of reaction and the ions.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktscr-metal-swap",
      name: "Displacement: a stronger metal takes the place",
      intuition:
        "Two metals compete for the same partner. The more reactive one always wins: drop it into a solution of the weaker metal's salt and it takes the salt for itself, leaving the weaker metal coating its surface.",
      definition:
        "- **Displacement reaction:** a more reactive element displaces a less reactive element from its compound.\n" +
        "- **Iron in copper sulphate:** the nail gets a **brown** coat of copper and the **blue** solution fades as iron sulphate forms.\n" +
        "- **Zinc and lead** are also more reactive than copper and displace it from its compounds.\n" +
        "- A **less reactive** metal cannot displace a more reactive one: copper in iron sulphate solution shows no change.",
      formula: {
        label: "Iron displaces copper",
        latex: "\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)",
      },
      authoredExample: {
        prompt: "A clean magnesium ribbon is dipped in zinc sulphate solution. What happens? Write the equation.",
        steps: [
          "Magnesium is above zinc in the reactivity series, so it displaces zinc.",
          "\\(\\text{Mg}(s) + \\text{ZnSO}_4(aq) \\rightarrow \\text{MgSO}_4(aq) + \\text{Zn}(s)\\). Check: Mg 1, Zn 1, S 1, O 4 on each side.",
          "A grey layer of zinc forms on the ribbon.",
        ],
        answer: "Mg + ZnSO₄ → MgSO₄ + Zn; zinc is deposited on the magnesium",
      },
      selfCheckExample: {
        prompt: "Zinc granules are dropped into lead nitrate solution. Does a reaction take place? Write the balanced equation.",
        steps: [
          "Zinc is more reactive than lead, so it displaces lead.",
          "\\(\\text{Zn}(s) + \\text{Pb(NO}_3)_2(aq) \\rightarrow \\text{Zn(NO}_3)_2(aq) + \\text{Pb}(s)\\). Check: Zn 1, Pb 1, N 2, O 6 on each side.",
          "Lead metal is set free on the zinc.",
        ],
        answer: "Yes: Zn + Pb(NO₃)₂ → Zn(NO₃)₂ + Pb",
      },
      practiceSet: [
        { prompt: "Will a copper strip displace iron from iron sulphate solution?", answer: "No. Copper is less reactive than iron" },
        { prompt: "What happens to the blue colour of copper sulphate solution when zinc is added?", answer: "It fades, because colourless zinc sulphate forms and copper is set free" },
        { prompt: "Name two metals that displace copper from its salt solutions.", answer: "Any two of iron, zinc and lead" },
      ],
      pyqExampleId: "56001a4b-30c6-4439-9ba9-29dc6f4e1cd1",
      traps: [
        {
          title: "Rust as the reason for the brown coat",
          body: "The brown coat on the nail in copper sulphate is COPPER metal, not rust. Say that iron is more reactive and displaces copper, and give the equation.",
        },
        {
          title: "Displacement run backwards",
          body: "Only the MORE reactive metal displaces. Copper put into a zinc or iron salt does nothing.",
        },
        {
          title: "Product named copper sulphide",
          body: "Iron takes the sulphate, so the products are iron sulphate and copper. No sulphide forms.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktscr-ion-exchange",
      name: "Double displacement and precipitates",
      intuition:
        "Two partners swap places at a dance: the positive ion of one compound pairs with the negative ion of the other. If one of the new pairs cannot stay dissolved in water, it shows up as a cloudy solid, a precipitate.",
      definition:
        "- **Double displacement reaction:** two compounds **exchange ions**.\n" +
        "- A **precipitate** is an insoluble solid formed in a solution; a reaction that gives one is a **precipitation reaction**.\n" +
        "- **Sodium sulphate and barium chloride** give a **white** precipitate of barium sulphate, formed from **Ba²⁺ and SO₄²⁻** ions; sodium chloride stays in solution.\n" +
        "- **Lead nitrate and potassium iodide** give a **yellow** precipitate of lead iodide.\n" +
        "- **Sodium chloride and silver nitrate** give a **white** precipitate of silver chloride.\n" +
        "- A downward arrow (↓) after a formula marks the precipitate.",
      formula: {
        label: "Ions swap between two compounds",
        latex: "\\text{AB} + \\text{CD} \\rightarrow \\text{AD} + \\text{CB}",
      },
      authoredExample: {
        prompt: "Sodium hydroxide solution is added to iron(III) chloride solution and a reddish brown solid forms. Write the equation and name the type of reaction.",
        steps: [
          "The ions swap: Fe³⁺ pairs with OH⁻, and Na⁺ pairs with Cl⁻. Iron(III) hydroxide is Fe(OH)₃, so three hydroxide ions are needed.",
          "\\(\\text{FeCl}_3(aq) + 3\\text{NaOH}(aq) \\rightarrow \\text{Fe(OH)}_3(s) + 3\\text{NaCl}(aq)\\). Check: Fe 1, Cl 3, Na 3, O 3, H 3 on each side.",
          "Iron(III) hydroxide is insoluble and settles as a reddish brown precipitate.",
        ],
        answer: "FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl; double displacement (precipitation)",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for lead nitrate solution with potassium iodide solution and give the colour of the precipitate.",
        steps: [
          "The ions swap: Pb²⁺ with I⁻, and K⁺ with NO₃⁻. Lead iodide is PbI₂, so two iodide ions are needed.",
          "\\(\\text{Pb(NO}_3)_2(aq) + 2\\text{KI}(aq) \\rightarrow \\text{PbI}_2(s) + 2\\text{KNO}_3(aq)\\). Check: Pb 1, N 2, O 6, K 2, I 2 on each side.",
          "Lead iodide is the yellow precipitate.",
        ],
        answer: "Pb(NO₃)₂ + 2KI → PbI₂↓ + 2KNO₃; yellow",
      },
      practiceSet: [
        { prompt: "What is a precipitate?", answer: "An insoluble solid formed when two solutions react" },
        { prompt: "Give the colour of the precipitate formed by silver nitrate and sodium chloride solutions.", answer: "White (silver chloride)" },
        { prompt: "Name the compound that stays dissolved when barium sulphate precipitates from barium chloride and sodium sulphate.", answer: "Sodium chloride" },
      ],
      pyqExampleId: "d1c85e65-5422-434d-aa98-39ded3c315c9",
      traps: [
        {
          title: "Yellow and white mixed",
          body: "Lead iodide is YELLOW. Barium sulphate and silver chloride are WHITE. A question asking for a white precipitate does not want the lead nitrate and potassium iodide pair.",
        },
        {
          title: "Every ion exchange called precipitation",
          body: "Sodium hydroxide with sulphuric acid also exchanges ions, but both products dissolve, so there is no precipitate. Pick the pair whose product is insoluble.",
        },
        {
          title: "Ions without charges",
          body: "When asked which ions form the precipitate, write them with their charges: Ba²⁺ and SO₄²⁻, not just \"barium and sulphate\".",
        },
      ],
    },
  ],
};

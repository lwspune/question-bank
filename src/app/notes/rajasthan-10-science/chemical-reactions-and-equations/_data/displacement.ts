import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_CR_DISPLACEMENT_NOTE: SubtopicNote = {
  subtopicName: "Displacement and Double Displacement Reactions",
  title: "Displacement and Double Displacement Reactions",
  oneLineDefinition:
    "In a displacement reaction a more reactive element pushes a less reactive one out of its compound; in a double displacement reaction two compounds exchange their ions.",
  whyItMatters:
    "2 questions. The OR of Question 20 in 2024 asked for the balanced equation of iron with copper sulphate and the set-up of iron nails dipped in copper sulphate solution. Question 16 of 2026 asked for the product of lead with copper chloride, with its formula and name.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtscr-displace",
      name: "Displacement reaction and reactivity",
      intuition:
        "A stronger metal takes the place of a weaker metal in its salt, the way a stronger player takes a seat from a weaker one. The weaker metal is left out and comes out as a solid. If the free metal is the weaker one, nothing happens at all.",
      definition:
        "- **Displacement reaction:** an element displaces (removes) another element from its compound.\n" +
        "- It happens only when the free element is **more reactive** than the one in the compound.\n" +
        "- Zinc and lead are more reactive than copper, so each displaces copper from its compounds: \\(\\text{Zn} + \\text{CuSO}_4 \\rightarrow \\text{ZnSO}_4 + \\text{Cu}\\).\n" +
        "- Order of some metals, most reactive first: K, Na, Ca, Mg, Al, Zn, Fe, Pb, Cu, Ag.\n" +
        "- The salt formed keeps the same acid part (sulphate, chloride, nitrate) that the old salt had.",
      formula: {
        label: "General form, when P is more reactive than Q",
        latex: "\\text{P} + \\text{QR} \\rightarrow \\text{PR} + \\text{Q}",
      },
      authoredExample: {
        prompt: "A strip of zinc is kept in iron(II) sulphate solution. Will a reaction occur? If so, write the equation and name the products.",
        steps: [
          "Zinc is above iron in the order of reactivity, so zinc can displace iron.",
          "\\(\\text{Zn}(s) + \\text{FeSO}_4(aq) \\rightarrow \\text{ZnSO}_4(aq) + \\text{Fe}(s)\\).",
          "Count: Zn 1 = 1; Fe 1 = 1; S 1 = 1; O 4 = 4.",
        ],
        answer: "Yes. Zn + FeSO₄ → ZnSO₄ + Fe; zinc sulphate and iron are formed",
      },
      selfCheckExample: {
        prompt: "A silver ring is dropped into copper sulphate solution. Will copper be displaced? Give a reason.",
        steps: [
          "Silver is below copper in the order of reactivity.",
          "A less reactive metal cannot push out a more reactive one.",
        ],
        answer: "No. Silver is less reactive than copper, so no reaction takes place",
      },
      practiceSet: [
        { prompt: "Magnesium ribbon is put into zinc sulphate solution. Write the equation.", answer: "Mg + ZnSO₄ → MgSO₄ + Zn" },
        { prompt: "Can copper displace zinc from zinc chloride solution? Give a reason.", answer: "No. Copper is less reactive than zinc" },
        { prompt: "Copper wire is dipped in silver nitrate solution. Name the metal that comes out.", answer: "Silver. Copper is more reactive and displaces it" },
      ],
      pyqExampleId: "a5866172-69b4-4997-9a74-1dabce27d78d",
      traps: [
        {
          title: "Reading the order of reactivity upside down",
          body: "The metal higher in the list does the displacing. Copper never displaces zinc, iron or lead.",
        },
        {
          title: "Changing the acid part of the salt",
          body: "A metal in a chloride solution gives a chloride, and in a sulphate solution a sulphate. Lead in copper chloride gives lead chloride, not lead sulphate.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtscr-iron-nails",
      name: "Iron nails in copper sulphate solution",
      intuition:
        "This is the activity every board likes to ask as a drawing. Two clean iron nails hang in blue copper sulphate solution. Slowly the nails go brown and the blue colour fades, because iron has taken copper's place in the salt.",
      definition:
        "- **Set-up:** clean three iron nails with sandpaper. Take about 10 mL of copper sulphate solution in each of two test tubes, A and B. Tie two nails with a thread and hang them in the solution of tube B for about 20 minutes. Keep one nail aside and tube A untouched for comparison.\n" +
        "- **Labels for the drawing:** test tube, thread, iron nails, copper sulphate solution.\n" +
        "- **What you see:** the nails become brownish (a coat of copper) and the blue colour of the solution fades as iron sulphate forms.\n" +
        "- **Equation:** \\(\\text{Fe}(s) + \\text{CuSO}_4(aq) \\rightarrow \\text{FeSO}_4(aq) + \\text{Cu}(s)\\). Iron is more reactive than copper.",
      table: {
        columns: ["Metal and solution", "What you see", "Equation"],
        rows: [
          {
            cells: ["Iron nails in copper sulphate", "Nails turn brownish; blue colour fades", "Fe + CuSO₄ → FeSO₄ + Cu"],
            noteAmber: "Board 2024 asked the balanced equation and the drawing of this set-up.",
          },
          { cells: ["Zinc granules in copper sulphate", "Reddish brown copper forms; blue colour fades", "Zn + CuSO₄ → ZnSO₄ + Cu"] },
          { cells: ["Copper strip in iron sulphate", "No change", "No reaction: copper is less reactive"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is one iron nail kept aside during the iron nails activity?", answer: "To compare its colour with the nails dipped in copper sulphate solution" },
        { prompt: "Why should the iron nails be rubbed with sandpaper first?", answer: "To remove rust and dirt, so that the clean iron surface reacts" },
        { prompt: "Zinc granules are dropped into copper sulphate solution. What happens to the blue colour?", answer: "It fades, because zinc displaces copper and colourless zinc sulphate forms" },
      ],
      pyqExampleId: "a486076e-746c-4bd2-bfb0-d4622fa70095",
      traps: [
        {
          title: "Saying the nails turn black",
          body: "The coat on the nails is copper, so they look brownish. Black is the colour of copper oxide, from a different activity.",
        },
        {
          title: "Saying the solution stays blue",
          body: "Copper sulphate is used up, so its blue colour fades. Write both changes: the nails and the solution.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtscr-ion-swap",
      name: "Double displacement and precipitation",
      intuition:
        "Two compounds trade partners. The positive part of one pairs with the negative part of the other, so two compounds go in and two new compounds come out. When one new compound does not dissolve in water, it appears as a solid in the clear liquid.",
      definition:
        "- **Double displacement reaction:** a reaction in which ions are exchanged between the reactants.\n" +
        "- **Precipitate:** an insoluble substance formed in a reaction. Any reaction that gives a precipitate is a **precipitation reaction**.\n" +
        "- Sodium sulphate and barium chloride solutions give a white precipitate of barium sulphate; sodium chloride stays in the solution.\n" +
        "- Lead nitrate and potassium iodide give a yellow precipitate of lead iodide.",
      formula: {
        label: "General form",
        latex: "\\text{PQ} + \\text{RS} \\rightarrow \\text{PS} + \\text{RQ}",
      },
      authoredExample: {
        prompt: "Silver nitrate solution is mixed with potassium bromide solution and a pale yellow solid of silver bromide forms. Write the equation and name the type of reaction.",
        steps: [
          "Ag⁺ pairs with Br⁻, and K⁺ pairs with NO₃⁻.",
          "\\(\\text{AgNO}_3(aq) + \\text{KBr}(aq) \\rightarrow \\text{AgBr}(s) + \\text{KNO}_3(aq)\\).",
          "Count: Ag 1 = 1; N 1 = 1; O 3 = 3; K 1 = 1; Br 1 = 1.",
          "Ions are exchanged and an insoluble solid forms.",
        ],
        answer: "AgNO₃ + KBr → AgBr + KNO₃; a double displacement reaction, which is also a precipitation reaction",
      },
      selfCheckExample: {
        prompt: "Is Mg + 2HCl → MgCl₂ + H₂ a double displacement reaction? Give a reason.",
        steps: [
          "Magnesium on the left is a free element, not a compound.",
          "Only one element takes another's place.",
        ],
        answer: "No. It is a displacement reaction: magnesium displaces hydrogen from the acid",
      },
      practiceSet: [
        { prompt: "What is a precipitate?", answer: "An insoluble substance formed in a reaction" },
        { prompt: "Name the precipitate and its colour when sodium sulphate and barium chloride solutions are mixed.", answer: "Barium sulphate, white" },
        { prompt: "How many compounds are there on each side of a double displacement reaction?", answer: "Two" },
      ],
      traps: [
        {
          title: "Calling the dissolved product a precipitate",
          body: "Only the insoluble product is the precipitate. In barium chloride with sodium sulphate, sodium chloride stays dissolved.",
        },
        {
          title: "Displacement or double displacement",
          body: "Look at the left side. A free element there means displacement; two compounds and no free element means double displacement.",
        },
      ],
    },
  ],
};

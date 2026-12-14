import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Metals with Oxygen, Water and Acids",
  oneLineDefinition:
    "Metals burn in oxygen to give basic oxides (aluminium and zinc give amphoteric ones), the most reactive metals react with cold water and others only with hot water or steam, and metals above hydrogen give hydrogen with dilute acids.",
  whyItMatters:
    "52 questions, thirty-nine of them from the board papers. Amphoteric oxides take thirteen board questions, with the aluminium oxide equations in both directions, and metals with water six times in 2026 alone: which metal floats, which reacts only with steam, and the iron and steam equation. The board also asks why hydrogen is not evolved with nitric acid and why sodium is kept under kerosene.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctsmn-oxygen",
      name: "Metals and non-metals with oxygen",
      intuition:
        "Burn a magnesium ribbon and it flares with a dazzling white light, leaving a white ash. Dissolve the ash in water and it turns red litmus blue: a metal oxide is basic. Burn sulphur instead and the gas it gives turns moist blue litmus red: a non-metal oxide is acidic.",
      definition:
        "- **Metal + Oxygen → Metal oxide.** Most metal oxides are **basic**; those that dissolve in water give **alkalis** (sodium oxide and potassium oxide).\n" +
        "- Reactivity with oxygen differs: **sodium and potassium** catch fire in open air, so they are kept under kerosene; **magnesium, aluminium, zinc and lead** get a protective oxide layer at ordinary temperature; **iron** burns only as filings in a flame; **copper** does not burn, but hot copper is coated with **black copper(II) oxide**; **silver and gold** do not react with oxygen even at high temperatures.\n" +
        "- **Non-metals** with oxygen give **acidic or neutral** oxides: sulphur burns to sulphur dioxide, which turns moist blue litmus red and has no effect on dry litmus.\n" +
        "- Magnesium burns in air: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\); aluminium gives \\(\\text{Al}_2\\text{O}_3\\).",
      formula: {
        label: "Copper heated in air",
        latex: "2\\text{Cu} + \\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{CuO}",
      },
      authoredExample: {
        prompt: "Magnesium ribbon burns to a white powder, which is dissolved in water. Name the powder and say what the solution does to litmus. What would you expect from burning sulphur instead?",
        steps: [
          "Magnesium burns in air to magnesium oxide: \\(2\\text{Mg} + \\text{O}_2 \\rightarrow 2\\text{MgO}\\).",
          "MgO dissolves a little in water to give magnesium hydroxide, a base: \\(\\text{MgO} + \\text{H}_2\\text{O} \\rightarrow \\text{Mg(OH)}_2\\). It turns red litmus blue.",
          "Sulphur burns to sulphur dioxide, \\(\\text{S} + \\text{O}_2 \\rightarrow \\text{SO}_2\\). Its solution in water is acidic and turns blue litmus red.",
        ],
        answer: "MgO, which turns red litmus blue; SO₂ gives an acidic solution",
      },
      practiceSet: [
        { prompt: "What happens when copper is heated in air? Write the equation.", answer: "It gets coated with black copper(II) oxide: 2Cu + O₂ → 2CuO" },
        { prompt: "What type of oxides are formed when non-metals combine with oxygen?", answer: "Acidic oxides (some, such as CO, are neutral)" },
        { prompt: "What are alkalis? Give an example.", answer: "Bases that dissolve in water, such as sodium hydroxide from sodium oxide" },
      ],
      pyqExampleId: "7874cd25-6dc3-4cf8-b2b1-beae0e4c27d8",
      traps: [
        {
          title: "Wrong formulas for the oxides",
          body: "Magnesium oxide is MgO and aluminium oxide Al₂O₃. MgO₂, Al₃O₄ and Mg₂O are distractors the board uses (2025, 2026).",
        },
        {
          title: "Testing sulphur dioxide on dry litmus",
          body: "Dry litmus does not change. The gas must dissolve in water to make an acid, so only moist blue litmus turns red.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-amphoteric",
      name: "Amphoteric oxides",
      intuition:
        "Most metal oxides behave as bases and react only with acids. A few, aluminium oxide and zinc oxide, are two-faced: they react with acids and with bases, and give a salt and water both times.",
      definition:
        "- **Amphoteric oxides** are metal oxides that react with **both acids and bases** to produce **salt and water**.\n" +
        "- Examples: **aluminium oxide (Al₂O₃)** and **zinc oxide (ZnO)**.\n" +
        "- With an acid it behaves as a base: \\(\\text{Al}_2\\text{O}_3 + 6\\text{HCl} \\rightarrow 2\\text{AlCl}_3 + 3\\text{H}_2\\text{O}\\).\n" +
        "- With a base it behaves as an acid: \\(\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}\\) (sodium aluminate).\n" +
        "- Sodium oxide, potassium oxide and magnesium oxide are **basic**; carbon dioxide is **acidic**.",
      formula: {
        label: "Aluminium oxide with sodium hydroxide",
        latex: "\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}",
      },
      authoredExample: {
        prompt: "Justify, with equations, that zinc oxide is an amphoteric oxide.",
        steps: [
          "An amphoteric oxide reacts with both an acid and a base to give a salt and water.",
          "With hydrochloric acid: \\(\\text{ZnO} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\text{O}\\).",
          "With sodium hydroxide: \\(\\text{ZnO} + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2\\text{O}\\) (sodium zincate).",
          "Both reactions give a salt and water, so ZnO is amphoteric.",
        ],
        answer: "ZnO reacts with both HCl and NaOH to give a salt and water",
      },
      selfCheckExample: {
        prompt: "Classify ZnO, Na₂O and CO₂ as acidic, basic or amphoteric.",
        steps: [
          "ZnO reacts with both acids and bases: amphoteric.",
          "Na₂O dissolves in water to give NaOH: basic.",
          "CO₂ dissolves in water to give carbonic acid: acidic.",
        ],
        answer: "ZnO amphoteric, Na₂O basic, CO₂ acidic",
      },
      practiceSet: [
        { prompt: "What are amphoteric oxides? Give two examples.", answer: "Metal oxides that react with both acids and bases to give salt and water: Al₂O₃, ZnO" },
        { prompt: "Which oxide reacts with both HCl and KOH: CuO, Al₂O₃, Na₂O or K₂O?", answer: "Al₂O₃" },
        { prompt: "Name the salt formed when aluminium oxide reacts with sodium hydroxide.", answer: "Sodium aluminate, NaAlO₂" },
      ],
      pyqExampleId: "0e1862d3-03da-4231-8478-125562ebacb2",
      traps: [
        {
          title: "Calling sodium oxide amphoteric",
          body: "Sodium oxide reacts only with acids; it is basic (board 2023 Assertion-Reason: the Assertion is false, the Reason is true).",
        },
        {
          title: "Leaving out the water",
          body: "Both reactions of an amphoteric oxide give a salt and water. Write H₂O in each equation and balance it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-water",
      name: "Metals with water",
      intuition:
        "Drop sodium in water and it darts about and catches fire; calcium reacts gently and floats; magnesium needs hot water; iron needs steam; copper, silver and gold do nothing at all. The order is the order of reactivity.",
      definition:
        "- **Metal + Water → Metal oxide + Hydrogen**; a soluble metal oxide then gives **metal hydroxide**.\n" +
        "- **Sodium and potassium** react violently with **cold water**; the reaction is so exothermic that the hydrogen catches fire. They are kept **under kerosene**.\n" +
        "- **Calcium** reacts with cold water less violently; the heat is **not enough for the hydrogen to catch fire**, and calcium **floats** because bubbles of hydrogen stick to its surface.\n" +
        "- **Magnesium** does not react with cold water but reacts with **hot water**, and also floats because of hydrogen bubbles.\n" +
        "- **Aluminium, iron and zinc** react only with **steam**, giving the oxide and hydrogen. **Lead, copper, silver and gold** do not react with water at all.\n" +
        "- Test for the gas: it burns with a **pop sound**.",
      formula: {
        label: "Iron with steam",
        latex: "3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Write balanced equations for the reactions of calcium and potassium with water. Why does calcium float?",
        steps: [
          "Calcium: \\(\\text{Ca}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow \\text{Ca(OH)}_2(aq) + \\text{H}_2(g)\\).",
          "Potassium: \\(2\\text{K}(s) + 2\\text{H}_2\\text{O}(l) \\rightarrow 2\\text{KOH}(aq) + \\text{H}_2(g) + \\text{heat energy}\\).",
          "Calcium floats because bubbles of hydrogen gas formed in the reaction stick to the surface of the metal.",
        ],
        answer: "Ca + 2H₂O → Ca(OH)₂ + H₂; 2K + 2H₂O → 2KOH + H₂; hydrogen bubbles stick to calcium",
      },
      selfCheckExample: {
        prompt: "Of sodium, potassium, calcium and magnesium, which does not react with cold water?",
        steps: [
          "Sodium and potassium react violently, and calcium less violently, with cold water.",
          "Magnesium reacts only with hot water.",
        ],
        answer: "Magnesium",
      },
      practiceSet: [
        { prompt: "Why is sodium kept immersed in kerosene oil?", answer: "It reacts vigorously with oxygen and with moisture, and catches fire in open air" },
        { prompt: "Which metal reacts with neither cold nor hot water but reacts with steam: Na, Ca, Fe or Mg?", answer: "Iron" },
        { prompt: "Why is copper used for hot water tanks and not steel?", answer: "Copper does not react with water, even hot water or steam; iron reacts with steam and rusts" },
      ],
      pyqExampleId: "261a4df9-d915-4c47-a87d-4b19a72b35da",
      traps: [
        {
          title: "Saying calcium or magnesium floats because it is light",
          body: "They float because bubbles of hydrogen stick to the metal surface (board 2024, 2026). Magnesium is denser than water.",
        },
        {
          title: "Writing Fe₂O₃ for iron and steam",
          body: "Iron with steam gives Fe₃O₄, and the equation balances as 3Fe + 4H₂O → Fe₃O₄ + 4H₂.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsmn-acids",
      name: "Metals with dilute acids and salt solutions",
      intuition:
        "A metal above hydrogen in the reactivity series pushes hydrogen out of a dilute acid; a metal below it, such as copper, cannot. Nitric acid is the odd one out, because it is an oxidising agent and eats up the hydrogen it would have released.",
      definition:
        "- **Metal + Dilute acid → Salt + Hydrogen.** Magnesium reacts fastest, then aluminium, zinc and iron; **copper does not react** with dilute hydrochloric acid.\n" +
        "- \\(\\text{Fe} + 2\\text{HCl} \\rightarrow \\text{FeCl}_2 + \\text{H}_2\\)\n" +
        "- With **nitric acid** hydrogen is not evolved: HNO₃ is a **strong oxidising agent**, so it oxidises the H₂ to water and is itself reduced to an oxide of nitrogen (N₂O, NO, NO₂).\n" +
        "- **Magnesium and manganese** do give hydrogen with **very dilute** nitric acid.\n" +
        "- A more reactive metal displaces a less reactive one from its salt solution: \\(\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}\\).\n" +
        "- **Aqua regia** (3 parts concentrated HCl to 1 part concentrated HNO₃) dissolves gold and platinum.",
      formula: {
        label: "Metal with a dilute acid",
        latex: "\\text{Metal} + \\text{Dilute acid} \\rightarrow \\text{Salt} + \\text{H}_2",
      },
      authoredExample: {
        prompt: "Magnesium, aluminium, zinc and copper are put in dilute hydrochloric acid. In which tube is hydrogen formed fastest, and in which is there no reaction? Write the equation for zinc.",
        steps: [
          "The rate follows the reactivity series: magnesium reacts most vigorously.",
          "Copper lies below hydrogen, so it cannot displace hydrogen from the acid: no reaction.",
          "Zinc: \\(\\text{Zn} + 2\\text{HCl} \\rightarrow \\text{ZnCl}_2 + \\text{H}_2\\).",
        ],
        answer: "Fastest with magnesium; none with copper; Zn + 2HCl → ZnCl₂ + H₂",
      },
      practiceSet: [
        { prompt: "Which pair evolves hydrogen with dilute HCl: Cu and Zn, Cu and Fe, Ag and Mg, or Mg and Al?", answer: "Magnesium and aluminium" },
        { prompt: "Which gas does magnesium give with very dilute nitric acid?", answer: "Hydrogen" },
        { prompt: "A fake goldsmith dipped gold bangles in a solution: they shone but lost weight. Name the solution.", answer: "Aqua regia, which dissolved some of the gold" },
      ],
      pyqExampleId: "6d8b7ce2-5dd1-4af0-90a5-d7a57d7dbe0b",
      traps: [
        {
          title: "Calling nitric acid a reducing agent",
          body: "Nitric acid is a strong oxidising agent; it oxidises the hydrogen to water. The board 2025 Reason called it a reducing agent, so that Reason is false.",
        },
        {
          title: "Forgetting the exception",
          body: "Magnesium and manganese do give hydrogen with very dilute nitric acid (board 2026).",
        },
      ],
    },
  ],
};

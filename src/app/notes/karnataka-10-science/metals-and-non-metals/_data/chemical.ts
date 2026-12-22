import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_MN_CHEMICAL_NOTE: SubtopicNote = {
  subtopicName: "Chemical Properties of Metals",
  title: "Chemical Properties of Metals: Oxygen, Water and Steam",
  oneLineDefinition:
    "Metals react with oxygen to give oxides, and with water or steam to give a hydroxide or an oxide and hydrogen; how fast they react shows how reactive they are.",
  whyItMatters:
    "3 questions. Two are the same labelled diagram, the apparatus that shows the action of steam on a metal (2023, and 2026 with the metal sample and delivery tube to be labelled). The third, in 2025, asked two reasons: why zinc oxide is amphoteric and why sodium is kept in kerosene.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsmn-steam-setup",
      name: "Metals with water and steam",
      intuition:
        "Sodium fizzes and may catch fire in cold water. Magnesium waits for hot water. Iron, zinc and aluminium do nothing in water at all, so to make them react we heat them in steam. The steam apparatus is the diagram the paper keeps asking for.",
      definition:
        "- **Very reactive metals** (sodium, potassium) react violently with cold water: metal hydroxide and hydrogen. Calcium reacts less violently.\n" +
        "- **Magnesium** reacts with hot water, and its bubbles of hydrogen make it float.\n" +
        "- **Aluminium, iron and zinc** do not react with cold or hot water, but react with **steam** to give the metal oxide and hydrogen.\n" +
        "- **Lead, copper, silver and gold** do not react with water at all.\n" +
        "- **The apparatus, in words:** a hard glass tube is clamped level. Glass wool soaked in water sits at its closed end and the metal sample lies in the middle. A burner heats the tube, the water turns to steam and passes over the hot metal. A delivery tube from the mouth of the tube dips into a trough of water, and the hydrogen is collected in an inverted test tube filled with water.",
      formula: {
        label: "Iron with steam",
        latex: "3\\text{Fe}(s) + 4\\text{H}_2\\text{O}(g) \\rightarrow \\text{Fe}_3\\text{O}_4(s) + 4\\text{H}_2(g)",
      },
      authoredExample: {
        prompt: "Aluminium powder is heated in the steam apparatus. Name the products and write the balanced equation.",
        steps: [
          "Aluminium does not react with water but does react with steam, giving its oxide and hydrogen.",
          "Unbalanced: \\(\\text{Al} + \\text{H}_2\\text{O} \\rightarrow \\text{Al}_2\\text{O}_3 + \\text{H}_2\\).",
          "Two Al on the right, so take 2 Al; three O on the right, so take 3 water; then 6 H on the left gives 3 H₂.",
          "\\(2\\text{Al}(s) + 3\\text{H}_2\\text{O}(g) \\rightarrow \\text{Al}_2\\text{O}_3(s) + 3\\text{H}_2(g)\\). Check: Al 2 = 2, H 6 = 6, O 3 = 3.",
        ],
        answer: "Aluminium oxide and hydrogen: 2Al + 3H₂O → Al₂O₃ + 3H₂",
      },
      selfCheckExample: {
        prompt: "Write the balanced equation for zinc heated in steam, and say how the gas formed is collected.",
        steps: [
          "Zinc with steam gives zinc oxide and hydrogen: \\(\\text{Zn}(s) + \\text{H}_2\\text{O}(g) \\rightarrow \\text{ZnO}(s) + \\text{H}_2(g)\\).",
          "Check: Zn 1 = 1, H 2 = 2, O 1 = 1. It is already balanced.",
          "Hydrogen does not dissolve much in water, so it is collected over water in an inverted test tube through the delivery tube.",
        ],
        answer: "Zn + H₂O → ZnO + H₂; the hydrogen is collected over water",
      },
      practiceSet: [
        { prompt: "Name two metals that do not react with water even as steam.", answer: "Any two of lead, copper, silver and gold" },
        { prompt: "Why is glass wool soaked in water placed at the closed end of the tube?", answer: "When heated it gives the steam that passes over the hot metal" },
        { prompt: "Write the balanced equation for sodium with cold water.", answer: "\\(2\\text{Na} + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{NaOH} + \\text{H}_2\\)" },
      ],
      pyqExampleId: "36e0acea-c0d9-4776-837c-a1080273a6fd",
      traps: [
        {
          title: "Hydroxide written for steam",
          body: "A metal with STEAM gives the metal OXIDE and hydrogen (Fe₃O₄, ZnO, Al₂O₃). A hydroxide forms only when a reactive metal meets cold or hot water.",
        },
        {
          title: "An unlabelled sketch",
          body: "The diagram earns its marks through labels. Show and name the glass wool soaked in water, the metal sample, the burner, the delivery tube and the inverted tube over water, and always the parts the question names.",
        },
        {
          title: "Iron oxide written as Fe₂O₃",
          body: "Iron with steam gives Fe₃O₄, and the balanced equation has 3 Fe and 4 H₂O. Fe₂O₃ is the oxide in rust, a different reaction.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsmn-oxygen-reasons",
      name: "Metals with oxygen: give-reason answers",
      intuition:
        "Most give-reason answers on this topic come from one fact: metals differ in how eagerly they grab oxygen. Sodium grabs it so fast it catches fire; aluminium grabs a little and is then sealed by its own oxide; gold does not grab it at all.",
      definition:
        "- **Metal + oxygen → metal oxide.** Most metal oxides are **basic**: they react with acids to give salt and water.\n" +
        "- **Amphoteric oxide:** a metal oxide that reacts with both acids and bases to give salt and water. The two examples to learn are **aluminium oxide** and **zinc oxide**.\n" +
        "- **Sodium and potassium** react so strongly with oxygen and moisture that they catch fire in the open, so they are stored under **kerosene**.\n" +
        "- **Magnesium, aluminium, zinc and lead** get a thin oxide layer in air that stops further oxidation.\n" +
        "- **Silver and gold** do not react with oxygen even at high temperatures.",
      formula: {
        label: "Aluminium oxide acting with a base",
        latex: "\\text{Al}_2\\text{O}_3 + 2\\text{NaOH} \\rightarrow 2\\text{NaAlO}_2 + \\text{H}_2\\text{O}",
        symbols: [{ symbol: "\\(\\text{NaAlO}_2\\)", meaning: "sodium aluminate, the salt formed" }],
      },
      authoredExample: {
        prompt: "Give reasons: (a) Potassium is kept under kerosene. (b) A sheet of aluminium left in air does not go on reacting with oxygen.",
        steps: [
          "(a) Potassium reacts very fast with the oxygen and moisture of air and can catch fire.",
          "Kerosene does not react with it and keeps air and water away, so it is stored under kerosene.",
          "(b) In air the aluminium surface quickly gets a thin layer of aluminium oxide.",
          "This layer is protective: it stops oxygen reaching the metal below, so no further oxidation takes place.",
        ],
        answer: "(a) It catches fire in air, and kerosene shuts out air and moisture. (b) A protective oxide layer forms on its surface",
      },
      selfCheckExample: {
        prompt: "Sodium oxide reacts with dilute hydrochloric acid but not with sodium hydroxide. Write the equation and classify the oxide.",
        steps: [
          "With the acid: \\(\\text{Na}_2\\text{O} + 2\\text{HCl} \\rightarrow 2\\text{NaCl} + \\text{H}_2\\text{O}\\). Check: Na 2 = 2, O 1 = 1, H 2 = 2, Cl 2 = 2.",
          "It gives salt and water with an acid only, not with a base.",
          "So it is a basic oxide, not an amphoteric one.",
        ],
        answer: "Na₂O + 2HCl → 2NaCl + H₂O; sodium oxide is a basic oxide",
      },
      practiceSet: [
        { prompt: "Name the salt formed when aluminium oxide reacts with sodium hydroxide.", answer: "Sodium aluminate, NaAlO₂" },
        { prompt: "Name two metals that do not react with oxygen even when strongly heated.", answer: "Silver and gold" },
        { prompt: "Name the two amphoteric oxides you must know for the board paper.", answer: "Aluminium oxide (Al₂O₃) and zinc oxide (ZnO)" },
      ],
      pyqExampleId: "89cde968-ca2a-46ce-90ad-c6ba166e2050",
      traps: [
        {
          title: "One equation for an amphoteric oxide",
          body: "\"Why is it amphoteric?\" needs the meaning AND two equations: one with an acid, one with a base. One equation proves only that the oxide is basic.",
        },
        {
          title: "Kerosene to stop rusting",
          body: "Sodium is kept in kerosene because it catches fire in air and reacts with moisture, not because it rusts. Say both: oxygen and moisture are kept away.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_MN_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties and Reactions",
  title: "Properties and Reactions",
  oneLineDefinition:
    "Metals are generally shiny, hard, malleable, ductile, sonorous and good conductors, and form basic oxides; non-metals are the opposite; and a more reactive element reacts faster and must be stored with care.",
  whyItMatters:
    "All eight questions of the chapter are on this page: 4 EASY and 4 MODERATE. Four ask about properties and uses (soft sodium, phosphorus in matches, untrue statements about metals, and metals matched to uses), and four about reactions (metal with water, which element reacts most with water, how sodium and phosphorus are stored, and why food cans are coated with tin).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9mnpr-properties",
      name: "Properties and uses",
      intuition:
        "Hit an iron rod and it rings; hit a lump of coal and it crumbles. Metals bend into sheets and draw into wires, while most non-metals just break. That simple difference decides what each one is used for.",
      definition:
        "- Metals are generally **lustrous** (shiny), **hard**, **malleable** (can be beaten into thin sheets), **ductile** (can be drawn into wires), **sonorous** (ring when struck) and **good conductors** of heat and electricity.\n" +
        "- Exceptions: **sodium** and **potassium** are so **soft** they can be cut with a knife. **Mercury** is a metal that is **liquid** at room temperature.\n" +
        "- Non-metals are generally **dull**, **brittle** and **poor conductors** (graphite, a form of carbon, is an exception: it conducts electricity).\n" +
        "- **Phosphorus** is a very reactive non-metal that catches fire in air. It is used in **matchsticks**.\n" +
        "- **Oxides:** metal oxides are **basic** (turn red litmus blue); non-metal oxides are **acidic** (turn blue litmus red).",
      table: {
        columns: ["Element", "Use"],
        rows: [
          { cells: ["Gold, silver", "jewellery"] },
          { cells: ["Copper, aluminium", "electric wires"] },
          { cells: ["Iron", "machinery, tools, bridges"] },
          { cells: ["Mercury", "thermometers"] },
          { cells: ["Aluminium", "foil for wrapping food"] },
          { cells: ["Phosphorus", "matchsticks"] },
        ],
      },
      selfCheckExample: {
        prompt: "Aluminium can be drawn into thin wires. What is this property called?",
        steps: ["Being drawn into wires is ductility; being beaten into sheets is malleability."],
        answer: "Ductility",
      },
      practiceSet: [
        { prompt: "What is the property of metals by which they can be beaten into thin sheets?", answer: "Malleability" },
        { prompt: "Name a metal soft enough to be cut with a knife.", answer: "Sodium (or potassium)" },
        { prompt: "Which metal is a liquid at room temperature?", answer: "Mercury" },
        { prompt: "Which non-metal is used in matchsticks?", answer: "Phosphorus" },
      ],
      pyqExampleId: "6009b508-ce9e-4741-9cee-00b9c2de9c1f",
      traps: [
        {
          title: "Malleable and ductile",
          body: "Malleable means beaten into sheets. Ductile means drawn into wires. Swapping the two words is a common slip.",
        },
        {
          title: "Metal oxides are basic",
          body: "Metal oxides are basic and turn red litmus blue. It is non-metal oxides that are acidic.",
        },
        {
          title: "Not every metal is hard",
          body: "Sodium and potassium are soft enough to cut with a knife, even though most metals, such as iron and magnesium, are hard.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9mnpr-reactions",
      name: "Reactions, reactivity and storage",
      intuition:
        "Drop a tiny piece of sodium into water and it rushes about and may catch fire. Put an iron nail in water and nothing seems to happen for days, until rust slowly appears. Metals differ a great deal in how readily they react.",
      definition:
        "- **Metal + water:** a reactive metal gives a **metal hydroxide** and **hydrogen** gas. Sodium reacts **vigorously**; iron reacts **slowly** (it rusts).\n" +
        "- **Metal + oxygen** gives a metal oxide; **metal + acid** gives **hydrogen** gas, which burns with a pop sound.\n" +
        "- **Sodium** reacts so strongly with air and water that it is **stored under kerosene**.\n" +
        "- **Phosphorus** catches fire in air, so it is **stored under water**. It does not react with water.\n" +
        "- A **more reactive** metal pushes a **less reactive** metal out of its salt solution (**displacement**): zinc or iron put into blue copper sulphate solution takes the place of copper.\n" +
        "- **Food cans** are iron coated with **tin**, because tin is **less reactive** than iron and does not react with the food.",
      table: {
        columns: ["Element", "How it reacts", "Stored or used"],
        rows: [
          { cells: ["Sodium", "very fast with air and water", "under kerosene"] },
          { cells: ["Phosphorus", "catches fire in air; not with water", "under water"] },
          { cells: ["Iron", "slowly with water and air (rusts)", "painted, or coated with zinc or tin"] },
          { cells: ["Tin", "less reactive than iron", "coating on iron food cans"] },
          { cells: ["Copper", "less reactive than zinc and iron", "pushed out of copper sulphate by zinc or iron"] },
        ],
      },
      selfCheckExample: {
        prompt: "An iron nail is left in copper sulphate solution. A brown coat forms on the nail. Which metal is more reactive, iron or copper?",
        steps: ["Iron has pushed copper out of its solution, so iron is more reactive."],
        answer: "Iron",
      },
      practiceSet: [
        { prompt: "What is formed when sodium reacts with water?", answer: "Sodium hydroxide and hydrogen gas" },
        { prompt: "Under which liquid is sodium stored?", answer: "Kerosene" },
        { prompt: "Under which liquid is phosphorus stored?", answer: "Water" },
        { prompt: "Which gas is given off when a metal reacts with a dilute acid?", answer: "Hydrogen" },
      ],
      pyqExampleId: "aadec81c-9758-4310-8788-2d582aec4bfd",
      traps: [
        {
          title: "Kerosene for sodium, water for phosphorus",
          body: "Sodium reacts with water, so it is kept under kerosene. Phosphorus catches fire in air but does not react with water, so it is kept under water.",
        },
        {
          title: "Metal and water give a hydroxide",
          body: "A reactive metal such as sodium reacts with water to give a metal hydroxide and hydrogen, not an acid or a salt.",
        },
        {
          title: "Tin is less reactive than iron",
          body: "Food cans are coated with tin because tin is less reactive than iron, so it does not react with the food.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_EM_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Current, Cells and Magnets",
  title: "Current, Cells and Magnets",
  oneLineDefinition:
    "A current through a conducting solution causes chemical changes, the same effect coats one metal on another in electroplating, a cell turns chemical energy into electrical energy, and every magnet has two poles.",
  whyItMatters:
    "All twelve questions of the chapter are on this page: 8 EASY, 3 MODERATE and 1 HARD. Four ask what a current does to a solution (the gas at the negative end, copper from copper sulphate, the signs of a chemical change, and the name electrolysis), five are on electroplating and coating iron, and three on the cell, the LED and magnets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9emcu-solutions",
      name: "What a current does to a solution",
      intuition:
        "Pure water hardly carries a current, but water with a little salt, acid or base in it does. When a current passes through such a liquid, it does not just flow: it breaks the dissolved substance apart. You can see this as bubbles, a coat of metal on a rod, or a change of colour.",
      definition:
        "- Liquids that conduct are solutions of **salts, acids or bases** (tap water, lemon juice, copper sulphate solution). **Distilled water** is a poor conductor.\n" +
        "- The rods dipped into the liquid are **electrodes**. One is joined to the **positive** terminal of the battery, the other to the **negative** terminal.\n" +
        "- A current through a conducting solution causes **chemical effects**: **bubbles of gas** at the electrodes, a **deposit of metal** on an electrode, or a **change in the colour** of the solution.\n" +
        "- Using electricity to bring about a chemical change in a solution is **electrolysis**.\n" +
        "- **Water:** bubbles of **hydrogen** form at the **negative** electrode and **oxygen** at the **positive** electrode.\n" +
        "- **Copper sulphate solution:** **copper** is deposited on the electrode joined to the **negative** terminal.",
      table: {
        columns: ["Solution", "What the current does"],
        rows: [
          { cells: ["Water with a little acid or salt", "hydrogen bubbles at the negative electrode, oxygen at the positive"] },
          { cells: ["Copper sulphate solution", "copper is deposited on the electrode at the negative terminal"] },
          { cells: ["Distilled water", "almost nothing, because it hardly conducts"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which gas forms at the positive electrode when a current is passed through water?",
        steps: ["Hydrogen goes to the negative electrode, so the other gas, oxygen, forms at the positive electrode."],
        answer: "Oxygen",
      },
      practiceSet: [
        { prompt: "What is the name for using electricity to bring about a chemical change in a solution?", answer: "Electrolysis" },
        { prompt: "Which gas forms at the negative electrode when a current is passed through water?", answer: "Hydrogen" },
        { prompt: "When a current passes through copper sulphate solution, on which electrode does copper collect?", answer: "The electrode joined to the negative terminal" },
        { prompt: "Is distilled water a good or a poor conductor of electricity?", answer: "A poor conductor" },
      ],
      pyqExampleId: "f8e20fa4-cfeb-4988-98e6-e2431853d386",
      traps: [
        {
          title: "Copper goes to the negative side",
          body: "In copper sulphate solution, copper collects on the electrode joined to the negative terminal of the battery, never on the positive one.",
        },
        {
          title: "Hydrogen and oxygen swapped",
          body: "When water is broken by a current, hydrogen bubbles form at the negative electrode and oxygen at the positive electrode.",
        },
        {
          title: "No change is not a sign",
          body: "A colour change of the solution is one possible effect of the current. Saying the colour never changes is wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9emcu-plating",
      name: "Electroplating and coating iron",
      intuition:
        "A cheap iron tap can look like shining chrome. A current passed through a solution of chromium salt lays a thin, even layer of chromium on the tap. The coat looks good and stops the iron below from rusting.",
      definition:
        "- **Electroplating:** depositing a layer of any desired metal on another material by means of electricity. It is an application of **electrolysis**.\n" +
        "- The object to be coated is joined to the **negative** terminal. A plate of the coating metal is joined to the **positive** terminal. The solution is a salt of the coating metal.\n" +
        "- **Chromium** is shiny, does not rust and resists scratches, so it is plated on car parts, taps and bicycle handlebars.\n" +
        "- **Food cans** are iron coated with **tin**. Tin is less reactive than iron, so it does not react with the food.\n" +
        "- **Galvanisation:** coating iron with **zinc** to stop it rusting. Iron for bridges and cars is galvanised.",
      table: {
        columns: ["Coating metal", "Put on", "Why"],
        rows: [
          { cells: ["Chromium", "car parts, taps, bicycle handlebars", "shiny, does not rust, resists scratches"] },
          { cells: ["Tin", "iron food cans", "less reactive than iron, safe with food"] },
          { cells: ["Zinc", "iron for bridges and cars (galvanisation)", "stops the iron rusting"] },
          { cells: ["Gold or silver", "cheap jewellery", "looks costly"] },
        ],
      },
      selfCheckExample: {
        prompt: "In electroplating, to which terminal of the battery is the object to be coated joined?",
        steps: ["The coating metal comes out of the solution at the negative electrode, so the object hangs there."],
        answer: "The negative terminal",
      },
      practiceSet: [
        { prompt: "Which metal is coated on iron to make cans for storing food?", answer: "Tin" },
        { prompt: "What is coating iron with a layer of zinc called?", answer: "Galvanisation" },
        { prompt: "Which metal is plated on car bumpers and bath taps to make them shine?", answer: "Chromium" },
        { prompt: "Electroplating is an application of which process?", answer: "Electrolysis" },
      ],
      pyqExampleId: "7e7fb32c-0bf4-4fc5-a030-9a9ddaa9cc0e",
      traps: [
        {
          title: "Tin for cans, not zinc",
          body: "Zinc is more reactive than tin and can react with food. Food cans are coated with tin; zinc is for iron that stands in the open, such as bridges.",
        },
        {
          title: "Electroplating and electrolysis",
          body: "Electrolysis is any chemical change brought about by a current in a solution. Electroplating is the use of it to lay a coat of metal, so the name of the coating process is electroplating.",
        },
        {
          title: "Galvanisation means zinc",
          body: "Galvanisation is the zinc coating on iron. A chromium or tin coat is not called galvanisation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9emcu-cells",
      name: "Cells, LEDs and magnets",
      intuition:
        "A torch cell has chemicals inside. When the torch is on, the chemicals slowly react and their energy comes out as electricity, which is why a cell runs down. Magnets are simpler: break one, and each piece is a whole magnet with its own two poles.",
      definition:
        "- An **electric cell** converts **chemical energy into electrical energy**.\n" +
        "- **LED** stands for **Light Emitting Diode**. It glows even with a very small current. Its **longer lead** goes to the **positive** terminal.\n" +
        "- Every magnet, whatever its shape (bar, cylinder, horseshoe, ring), has **two poles**: north and south. A single pole never exists alone.\n" +
        "- **Like poles repel, unlike poles attract.** A freely suspended magnet always comes to rest pointing **north and south**.\n" +
        "- **Iron, nickel and cobalt** are magnetic materials: magnets attract them.\n" +
        "- **Magnetite** (lodestone) is a **natural magnet** found in rocks.",
      table: {
        columns: ["Term", "Fact"],
        rows: [
          { cells: ["Electric cell", "chemical energy into electrical energy"] },
          { cells: ["LED", "Light Emitting Diode; longer lead is positive"] },
          { cells: ["Poles of a magnet", "always two, north and south"] },
          { cells: ["Magnetic materials", "iron, nickel, cobalt"] },
          { cells: ["Natural magnet", "magnetite"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bar magnet is broken into two pieces. How many poles does each piece have?",
        steps: ["A magnet never has just one pole, so each piece becomes a magnet with a north and a south pole."],
        answer: "Two",
      },
      practiceSet: [
        { prompt: "What energy change takes place in an electric cell?", answer: "Chemical energy into electrical energy" },
        { prompt: "What is the full form of LED?", answer: "Light Emitting Diode" },
        { prompt: "Which lead of an LED is joined to the positive terminal of a battery?", answer: "The longer lead" },
        { prompt: "Two north poles of magnets are brought close together. What happens?", answer: "They repel each other" },
      ],
      pyqExampleId: "3cb67641-4f8d-4a60-9ef8-f76cca82f532",
      traps: [
        {
          title: "A cell does not store electricity",
          body: "A cell stores chemical energy and turns it into electrical energy when used. It does not change electrical energy into chemical energy while it runs a torch.",
        },
        {
          title: "Shape does not change the poles",
          body: "A cylinder, ring or horseshoe magnet still has two poles. No magnet has only one.",
        },
        {
          title: "Emitting, not emission",
          body: "LED is Light Emitting Diode. Words like emission, layer or electron in the full form are wrong.",
        },
      ],
    },
  ],
};

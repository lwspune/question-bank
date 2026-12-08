import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_EM_CURRENT_NOTE: SubtopicNote = {
  subtopicName: "Electric Current and Magnets",
  title: "Electric Current and Magnets",
  oneLineDefinition:
    "Some liquids carry current and some barely do, a current through a solution can coat one metal on another, and a current in a wire acts like a magnet.",
  whyItMatters:
    "All six questions of the chapter are on this page: four on current through liquids and circuits (which liquids conduct, electroplating, the LED), and two on magnets (where a bar magnet is weakest, and who found that current deflects a compass).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9emcu-conductors",
      name: "Current through liquids and circuits",
      intuition:
        "A liquid carries current only if it has charged particles that can move, and those come from dissolved salts, acids or bases. Water from a tap has salts in it, so it conducts a little; rain or distilled water has almost none. A current through a salt solution also does chemistry: it can lay a thin coat of metal on whatever hangs from the negative end.",
      definition:
        "- **Good conductors** among liquids: solutions of **salts, acids and bases** (lemon juice, vinegar, copper sulphate solution).\n" +
        "- **Distilled water** has no dissolved salts, so it is a **poor (bad) conductor**. Tap water conducts because of the salts in it.\n" +
        "- A current through a conducting solution causes **chemical effects**: bubbles of gas at the electrodes, a metal deposit, or a change of colour.\n" +
        "- **Electroplating**: using electric current to deposit a layer of a desired metal on another material. The object to be plated is joined to the **negative** terminal; a plate of the coating metal to the **positive**.\n" +
        "- An **LED** (light emitting diode) glows even with a tiny current, so it is used to test weak conductors. Its **longer lead is positive** and goes to the positive terminal of the battery.",
      table: {
        columns: ["Use of electroplating", "Metal coated"],
        rows: [
          { cells: ["Bath taps, bicycle handlebars", "Chromium (shiny, does not scratch)"] },
          { cells: ["Cheap jewellery", "Gold or silver"] },
          { cells: ["Food tins (iron)", "Tin (less reactive, keeps food safe)"] },
          { cells: ["Iron for bridges and cars", "Zinc (stops rusting)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A tester's bulb does not glow when its ends are dipped in lemon juice. Does that prove lemon juice does not conduct?",
        steps: ["The current may be too weak to heat the bulb's filament. Try an LED or a compass instead."],
        answer: "No; the current may just be too small to light a bulb",
      },
      practiceSet: [
        { prompt: "Why is it unsafe to touch a switch with wet hands?", answer: "Tap water on the hands conducts electricity" },
        { prompt: "In copper plating, to which terminal is the copper plate joined?", answer: "The positive terminal" },
        { prompt: "Why are iron food tins coated with tin and not zinc?", answer: "Tin is less reactive, so it does not spoil the food" },
        { prompt: "Name one liquid that conducts electricity and one that does not.", answer: "Vinegar conducts; vegetable oil (or honey) does not" },
      ],
      pyqExampleId: "65281d92-96d9-4a2f-ac43-ae60735c0bc9",
      traps: [
        {
          title: "Plating terminal mixed up",
          body: "The object to be coated hangs from the negative end, because the metal comes out of the solution there. Joining it the other way dissolves the object instead.",
        },
        {
          title: "Galvanising is not done by current",
          body: "Coating iron with zinc by dipping it in molten zinc is galvanisation. A coat laid down by passing current through a solution has its own name; keep the two apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9emcu-magnets",
      name: "Magnets and the magnetic effect of current",
      intuition:
        "Dip a bar magnet in iron filings and lift it: the filings crowd at the two ends and hardly any stick to the middle. A wire with current through it also behaves like a magnet, which is why a compass needle beside it swings; that one finding is the start of every electric motor and bell.",
      definition:
        "- A magnet has two **poles**, north and south. Its attraction is **strongest at the poles** and **least at the middle**.\n" +
        "- **Like poles repel, unlike poles attract.** A freely hanging magnet points north and south.\n" +
        "- A current in a wire produces a **magnetic effect**: a compass needle near it is deflected. **Hans Christian Oersted** found this.\n" +
        "- An **electromagnet** is a coil of wire round an iron piece; it is a magnet only while current flows. Used in electric bells, cranes and motors.",
      table: {
        columns: ["Scientist", "Known for"],
        rows: [
          { cells: ["Michael Faraday", "Electromagnetic induction (a moving magnet makes current)"] },
          { cells: ["William Gilbert", "The Earth behaves like a giant magnet"] },
          { cells: ["Heinrich Hertz", "Radio waves (the unit of frequency is named after him)"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bar magnet is broken into two halves. How many poles does each half have?",
        steps: ["A magnet can never have just one pole."],
        answer: "Two each: every piece has a north and a south pole",
      },
      practiceSet: [
        { prompt: "Two north poles are brought close. What happens?", answer: "They push each other away" },
        { prompt: "Why does an electric bell stop when the switch is released?", answer: "The electromagnet loses its magnetism when current stops" },
        { prompt: "Which is the surest test of a magnet: attraction or repulsion?", answer: "Repulsion" },
        { prompt: "Name a device that uses an electromagnet.", answer: "Electric bell (or crane, motor)" },
      ],
      pyqExampleId: "498c94ef-23ed-462f-aece-e34536ed52a8",
      traps: [
        {
          title: "Attraction proves nothing",
          body: "A magnet attracts a plain iron bar as well as another magnet, so attraction cannot tell them apart. Only repulsion shows that both are magnets.",
        },
        {
          title: "Scientist swaps",
          body: "Several names sit close together in this chapter. Tie each to one discovery, not to electricity in general.",
        },
      ],
    },
  ],
};

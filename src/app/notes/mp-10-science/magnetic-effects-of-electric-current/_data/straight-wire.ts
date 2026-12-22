import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SC_ME_STRAIGHT_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "Field of a Current: the Right-Hand Thumb Rule",
  oneLineDefinition:
    "An electric current always makes a magnetic field; round a straight wire the field lines are circles centred on the wire, and the right-hand thumb rule gives their direction.",
  whyItMatters:
    "3 questions, one a year from 2024 to 2026. The 2024 paper asked for the right-hand thumb rule (Maxwell's corkscrew rule) with a diagram, 2025 asked for two ways of producing a magnetic field, and a 2026 blank wanted the word magnetic.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mtsme-wire-circles",
      name: "Field round a straight wire and the thumb rule",
      intuition:
        "Put a compass under a wire and switch on the current: the needle swings. Reverse the current and it swings the other way. The current has made a magnetic field, and its direction depends on which way the current flows.",
      definition:
        "- **Oersted (1820)** found that a compass needle near a wire is deflected when a current flows. So **an electric current always produces a magnetic field**.\n" +
        "- Round a straight wire the field lines are **concentric circles** with the wire at the centre, in a plane at right angles to the wire.\n" +
        "- The field is **stronger** when the **current is larger**, and **weaker** farther from the wire.\n" +
        "- **Right-hand thumb rule:** hold the wire in your **right hand** with the **thumb** pointing along the **current**. Your **curled fingers** show the direction of the **field lines**.\n" +
        "- **Maxwell's corkscrew rule** is the same rule: if a corkscrew is driven forward in the direction of the current, the way it turns is the direction of the field.\n" +
        "- **Diagram to draw:** a straight wire with an arrow for the current, a right hand gripping it with the thumb along the arrow, and circles round the wire with arrows in the direction the fingers curl.",
      formula: {
        label: "Right-hand thumb rule",
        latex: "\\text{thumb} \\rightarrow \\text{current}, \\qquad \\text{curled fingers} \\rightarrow \\text{field lines}",
      },
      authoredExample: {
        prompt: "A wire passes straight down through a hole in a table, and the current in it flows downwards. Looking down on the table from above, do the field lines go clockwise or anticlockwise?",
        steps: [
          "Hold the wire in the right hand with the thumb pointing down, along the current.",
          "Look at the curled fingers from above the table.",
          "From above, the fingers curl clockwise.",
          "So the field lines on the table are circles round the wire, going clockwise.",
        ],
        answer: "Clockwise, seen from above",
      },
      practiceSet: [
        { prompt: "What is the shape of the field lines round a long straight wire carrying a current?", answer: "Concentric circles with the wire at the centre" },
        { prompt: "What happens to the deflection of a compass near a wire if the current is reversed?", answer: "The needle is deflected the opposite way" },
        { prompt: "What happens to the field at a point if the current in the wire is increased?", answer: "The field becomes stronger" },
      ],
      pyqExampleId: "4da40960-9a24-4a08-9212-58000aef8652",
      traps: [
        {
          title: "Left hand for the thumb rule",
          body: "The thumb rule uses the right hand. The left hand is for Fleming's rule, which gives the force on a wire, not its field.",
        },
        {
          title: "Rule without the diagram",
          body: "When the paper says \"with diagram\", the drawing carries marks: show the current arrow, the hand and the circular field lines with their arrows.",
        },
        {
          title: "Field lines along the wire",
          body: "The lines are circles round the wire, never straight lines parallel to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtsme-making-a-field",
      name: "Ways of producing a magnetic field",
      intuition:
        "You can get a magnetic field from a magnet you buy, or you can make one with a current. Bend the same current-carrying wire into different shapes and you get different field patterns.",
      definition:
        "- A **permanent magnet** (a bar magnet) has its own field.\n" +
        "- A current in a **straight wire** gives circular field lines round it.\n" +
        "- A current in a **circular loop** gives circles round the wire that grow larger towards the middle, so at the centre the lines look straight. A coil of **n turns** gives **n times** the field of one turn.\n" +
        "- A current in a **solenoid** gives a field like that of a bar magnet, with a strong uniform field inside.",
      table: {
        columns: ["Source", "Field pattern"],
        rows: [
          { cells: ["Bar magnet", "Lines from N to S outside, closed curves"] },
          { cells: ["Straight wire with current", "Concentric circles round the wire"] },
          { cells: ["Circular loop with current", "Circles near the wire, nearly straight lines at the centre"] },
          { cells: ["Solenoid with current", "Like a bar magnet; parallel straight lines inside"] },
        ],
      },
      practiceSet: [
        { prompt: "A circular coil has 50 turns. How does its field compare with that of one turn carrying the same current?", answer: "It is 50 times as large" },
        { prompt: "Name a source of magnetic field that needs no current.", answer: "A permanent (bar) magnet" },
      ],
      pyqExampleId: "1a12f35f-6acf-4817-af0d-cdc1ad4066f2",
      traps: [
        {
          title: "Two names that are the same method",
          body: "\"Using a magnet\" and \"using a bar magnet\" count as one method. Give two different ones, such as a current in a straight wire and a current in a solenoid.",
        },
        {
          title: "Any field other than magnetic",
          body: "An electric current always produces a magnetic field. A blank asking what field a current produces wants the single word magnetic.",
        },
      ],
    },
  ],
};

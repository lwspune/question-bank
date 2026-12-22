import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_ME_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "Field of a Straight Wire and a Circular Coil: the Right-hand Thumb Rule",
  oneLineDefinition:
    "A current in a straight wire makes a field of concentric circles round it, whose direction the right-hand thumb rule gives, and a circular coil of many turns makes a field that grows with the number of turns.",
  whyItMatters:
    "3 questions, all one-mark parts. Two MCQs asked what the thumb shows in the right-hand thumb rule (2024 and 2025): the direction of the current. The 2025 paper also asked, as a blank, what happens to the field of a circular coil when its turns are increased.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rtsme-thumb-current",
      name: "Right-hand thumb rule for a straight wire",
      intuition:
        "Put a compass under a wire and switch on the current: the needle turns. The current has made a magnetic field. Iron filings show the field as rings around the wire, and your right hand tells you which way the rings go round.",
      definition:
        "- A current through a straight conductor produces a magnetic field around it. The field lines are **concentric circles** with the wire at their centre.\n" +
        "- **Right-hand thumb rule:** imagine gripping the conductor in your right hand, thumb stretched in the **direction of the current**. The way your **fingers wrap** round the wire is the **direction of the field lines**.\n" +
        "- Reverse the current and the field direction reverses: a compass needle below the wire deflects the other way.\n" +
        "- A **bigger current** gives a **stronger** field. Moving **away** from the wire, the field gets **weaker**.",
      formula: {
        label: "Right-hand thumb rule",
        latex: "\\text{Thumb} \\rightarrow \\text{Current}, \\quad \\text{Curled fingers} \\rightarrow \\text{Magnetic field}",
      },
      authoredExample: {
        prompt: "A long straight wire stands upright and carries a current downwards. Seen from above, do the field lines go clockwise or anticlockwise?",
        steps: [
          "Grip the wire with the right hand, thumb pointing down along the current.",
          "Look down from above: the curled fingers go round clockwise.",
        ],
        answer: "Clockwise, seen from above",
      },
      selfCheckExample: {
        prompt: "The current in a wire over a compass is reversed. What happens to the deflection of the needle, and why?",
        steps: [
          "Reversing the current reverses the field, by the right-hand thumb rule.",
          "So the needle deflects the opposite way.",
        ],
        answer: "It deflects the opposite way, because the field reverses",
      },
      practiceSet: [
        { prompt: "What shape are the field lines round a straight current-carrying wire?", answer: "Concentric circles centred on the wire" },
        { prompt: "In the right-hand thumb rule, what do the curled fingers show?", answer: "The direction of the magnetic field lines" },
        { prompt: "How does the field change as you move farther from the wire?", answer: "It becomes weaker" },
      ],
      pyqExampleId: "1d013fae-6ba1-4e21-981b-d3d54dec1efd",
      traps: [
        {
          title: "Thumb taken as the field",
          body: "In this rule the thumb is the current and the curled fingers are the field. The options set the field and the force as traps.",
        },
        {
          title: "Left hand for the field",
          body: "The field round a wire uses the RIGHT hand. Fleming's LEFT-hand rule is for the force on a wire in a field.",
        },
        {
          title: "Bringing in the earth's field",
          body: "The thumb rule is about the field made by the current. The earth's magnetic field has no place in it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsme-coil-turns",
      name: "Field of a circular coil and the number of turns",
      intuition:
        "Bend the wire into a loop and every part of it sends field lines through the centre in the same direction, so they add up. Wind many turns and each turn adds its own share.",
      definition:
        "- Near any part of a circular loop the field lines are almost circles. At the **centre** of the loop they are nearly **straight lines**, all in the same direction.\n" +
        "- The field at the centre is made by every part of the loop, and all parts add to it.\n" +
        "- A coil of **n turns** gives a field **n times** that of a single turn, because the current in each turn flows the same way.\n" +
        "- So the field of a circular coil **increases** when the **number of turns** increases, and also when the **current** increases.",
      formula: {
        label: "Coil of n turns",
        latex: "B_{\\text{coil}} = n \\times B_{\\text{one turn}}",
      },
      authoredExample: {
        prompt: "One turn of wire gives a field B at its centre. The wire is rewound as a coil of 40 turns of the same size, with the same current. What is the field at the centre now?",
        steps: [
          "A coil of n turns gives n times the field of one turn.",
          "Here n = 40.",
          "Field = 40 × B = 40B.",
        ],
        answer: "40 times the field of one turn, 40B",
      },
      selfCheckExample: {
        prompt: "A coil of 25 turns is replaced by a coil of 75 turns of the same size, with the same current. By what factor does the field at the centre change?",
        steps: [
          "The field is proportional to the number of turns.",
          "75 ÷ 25 = 3.",
        ],
        answer: "It becomes 3 times as strong",
      },
      practiceSet: [
        { prompt: "Name two ways to make the field of a circular coil stronger.", answer: "Increase the number of turns, or increase the current" },
        { prompt: "What do the field lines look like at the centre of a current-carrying circular loop?", answer: "Nearly straight lines" },
        { prompt: "Why do the fields of all the turns of a coil add up?", answer: "The current flows the same way in every turn" },
      ],
      pyqExampleId: "163fea21-9c94-4a3e-942e-3f0b14afdb19",
      traps: [
        {
          title: "More turns, weaker field",
          body: "More turns do not spread the field out. Each turn adds its own field, so the field becomes stronger.",
        },
        {
          title: "Curved lines at the centre",
          body: "Close to the wire the lines are circles, but at the centre of the loop they are nearly straight.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SC_ME_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "The Field of a Straight Wire, the Thumb Rule and a Coil",
  oneLineDefinition:
    "A current in a straight wire makes circular field lines round it, whose direction the right-hand thumb rule gives; a circular coil of n turns makes a field n times that of one turn.",
  whyItMatters:
    "4 questions, one every year. 2023 asked what the thumb shows in the right-hand thumb rule, 2024 asked the rule itself with two properties of field lines (and the solenoid), 2025 asked the direction of the field at two points of a loop shown in a circuit diagram, and 2026 asked how many times stronger a coil of several turns is than a single turn.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktsme-thumb-rule",
      name: "The field round a straight wire and the right-hand thumb rule",
      intuition:
        "Wrap your right hand round a pencil with the thumb pointing along it. If the pencil were a wire with current going the way of your thumb, your curled fingers would trace the field lines round it.",
      definition:
        "- A current in a straight conductor sets up a magnetic field round it. The field lines are **concentric circles** in a plane at right angles to the wire, with the wire at the centre.\n" +
        "- The field is **stronger** for a **larger current** and **weaker farther** from the wire.\n" +
        "- Reversing the current reverses the direction of the field.\n" +
        "- **Right-hand thumb rule:** imagine holding the current-carrying straight conductor in the right hand so that the **thumb points in the direction of the current**. Then the **curled fingers** wrap round the conductor in the **direction of the field lines**.\n" +
        "- When the current flows away from you, the field goes clockwise as you see it; when it comes towards you, anticlockwise.",
      authoredExample: {
        prompt: "A long straight wire lies on a table and carries current from south to north. In which direction is the magnetic field just above the wire?",
        steps: [
          "Point the right thumb along the current, from south to north.",
          "Curl the fingers round the wire. Over the top of the wire they point towards the east.",
          "So the field just above the wire points east (and just below it, west).",
        ],
        answer: "Towards the east",
      },
      selfCheckExample: {
        prompt: "A vertical wire passes through a horizontal card and carries current downwards. Seen from above, do the field lines on the card go clockwise or anticlockwise?",
        steps: [
          "The current goes down, away from someone looking from above.",
          "With the thumb pointing away from the viewer, the fingers curl clockwise as seen by the viewer.",
        ],
        answer: "Clockwise",
      },
      practiceSet: [
        { prompt: "In the right-hand thumb rule, what do the curled fingers show?", answer: "The direction of the magnetic field lines" },
        { prompt: "What shape are the field lines round a straight current-carrying wire?", answer: "Concentric circles with the wire at the centre" },
        { prompt: "What happens to the field round a wire when the current is reversed?", answer: "Its direction reverses" },
      ],
      pyqExampleId: "5a3002e5-86c3-4d2a-86cf-4be49df6306d",
      traps: [
        {
          title: "Thumb and fingers swapped",
          body: "In the right-hand thumb rule the thumb shows the current and the fingers show the field. Swapping them reverses every answer.",
        },
        {
          title: "Left hand used",
          body: "The thumb rule for the field of a wire uses the right hand. The left hand is for Fleming's rule, which gives the force.",
        },
        {
          title: "One side of a loop given the same direction as the other",
          body: "In a loop the current goes up one side and down the other, so the field turns opposite ways round the two sides. Apply the rule to each side.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktsme-circular-coil",
      name: "The field of a circular loop and a coil of many turns",
      intuition:
        "Bend the wire into a loop and every bit of it makes its field inside the loop the same way. Wind many loops on top of each other and their fields simply add up.",
      definition:
        "- Each part of a circular loop makes field circles round it. Near the wire they are small circles; at the **centre** of the loop the lines look like **straight lines**.\n" +
        "- The field at a point depends **directly on the current**.\n" +
        "- A coil of **n turns** gives a field **n times** as large as one turn, because the current in every turn goes the same way and the fields add.",
      formula: {
        label: "Field of a coil",
        latex: "B \\propto n\\,I",
        symbols: [
          { symbol: "\\(B\\)", meaning: "magnetic field at the centre of the coil" },
          { symbol: "\\(n\\)", meaning: "number of turns" },
          { symbol: "\\(I\\)", meaning: "current in the coil" },
        ],
      },
      authoredExample: {
        prompt: "One turn of wire carrying a current gives a field B at its centre. Find the field at the centre of a coil of 20 turns with the same current, and then with the current halved.",
        steps: [
          "Same current: \\(B \\propto n\\), so the field is \\(20B\\).",
          "Current halved: the field is halved too, \\(\\frac{20B}{2} = 10B\\).",
        ],
        answer: "20B, then 10B",
      },
      selfCheckExample: {
        prompt: "Coil P has 12 turns and coil Q has 3 turns. Both carry the same current. How many times stronger is the field at the centre of P?",
        steps: [
          "\\(\\frac{B_P}{B_Q} = \\frac{12}{3}\\).",
          "\\(= 4\\).",
        ],
        answer: "4 times",
      },
      practiceSet: [
        { prompt: "The current in a coil is made three times as large. How does the field at its centre change?", answer: "It becomes three times as large" },
        { prompt: "What do the field lines look like at the centre of a current-carrying loop?", answer: "Nearly straight lines" },
      ],
      pyqExampleId: "87a8b3cb-2243-42cb-93e7-2f78ef6de6e5",
      traps: [
        {
          title: "Turns multiplied twice",
          body: "The field grows in the same ratio as the number of turns, not as its square. Ten times the turns gives ten times the field.",
        },
        {
          title: "Reason for adding left out",
          body: "When asked why n turns give n times the field, say why: the current in every turn flows the same way, so the fields of the turns add up.",
        },
      ],
    },
  ],
};

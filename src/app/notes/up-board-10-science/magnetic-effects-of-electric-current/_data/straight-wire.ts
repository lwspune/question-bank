import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_STRAIGHT_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "Magnetic Field of a Straight Wire and a Circular Loop",
  oneLineDefinition:
    "A current-carrying straight wire is circled by concentric field lines whose direction the right-hand thumb rule gives; a circular loop gives nearly straight lines at its centre.",
  whyItMatters:
    "18 questions, the biggest page in the chapter. Half are the right-hand thumb rule stated, or the field round a straight wire drawn. Two find the field above and below a power line and two draw a circular loop. The other MCQs ask the shape of the field and the name of the rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsme-straight-wire",
      name: "The field pattern round a straight wire",
      intuition:
        "Pass a wire straight down through a card covered with iron filings and switch on the current: the filings arrange themselves in rings round the wire, like ripples round a stick in a pond.",
      definition:
        "- **Activity:** a thick copper wire passes vertically through a horizontal cardboard; it is joined to a battery, key and rheostat. Iron filings sprinkled on the card form **concentric circles** round the wire when the card is tapped.\n" +
        "- The field lines are **concentric circles** centred on the wire, in a plane **perpendicular** to it.\n" +
        "- The circles are **closer near the wire**: the field is stronger there.\n" +
        "- The field at a point **increases with the current** and **decreases with distance** from the wire.\n" +
        "- Reversing the current reverses the direction of the field lines.\n" +
        "- **Diagram:** label the wire, the direction of current, the cardboard, the concentric circles and arrows on them.",
      formula: {
        label: "Field of a straight wire",
        latex: "B \\propto I \\qquad B \\propto \\frac{1}{r}",
      },
      authoredExample: {
        prompt: "The current in a straight wire is doubled and you move to twice the distance. How does the field change?",
        steps: [
          "Doubling the current doubles the field.",
          "Doubling the distance halves it.",
          "The two effects cancel.",
        ],
        answer: "It stays the same",
      },
      practiceSet: [
        { prompt: "What shape are the field lines round a straight current-carrying wire?", answer: "Concentric circles centred on the wire" },
        { prompt: "Give two factors on which the field of a straight wire depends.", answer: "The current, and the distance from the wire" },
        { prompt: "What happens to the field lines if the current is reversed?", answer: "Their direction reverses" },
      ],
      pyqExampleId: "43a7c426-24fa-4bb3-8be8-f409dfc41146",
      traps: [
        {
          title: "Lines parallel to the wire",
          body: "The lines go round the wire, in a plane at right angles to it. They are circles, not straight lines along the wire.",
        },
        {
          title: "Circles drawn evenly spaced",
          body: "Draw the circles closer together near the wire and farther apart away from it, to show the field weakening.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsme-thumb-rule",
      name: "The right-hand thumb rule",
      intuition:
        "Grip the wire with your right hand, thumb along the current. Your curled fingers wrap round the wire exactly the way the field lines go.",
      definition:
        "- **Right-hand thumb rule:** imagine holding the current-carrying straight conductor in your **right hand** with the **thumb along the current**. The direction in which your **fingers curl** is the direction of the **magnetic field lines**.\n" +
        "- It is also called **Maxwell's corkscrew rule**.\n" +
        "- **Use:** to find the direction of the field round a straight wire, a circular loop or a solenoid.\n" +
        "- A current flowing **towards you** gives **anticlockwise** field lines; flowing **away from you**, **clockwise**.\n" +
        "- Do not confuse it with **Fleming's left-hand rule** (force on a conductor) or **Fleming's right-hand rule** (induced current).",
      formula: {
        label: "Seen end-on",
        latex: "\\text{current towards you} \\rightarrow \\text{anticlockwise} \\qquad \\text{current away} \\rightarrow \\text{clockwise}",
      },
      authoredExample: {
        prompt: "A vertical wire carries current downwards. Looking down from above, which way do the field lines go?",
        steps: [
          "Thumb points down, along the current.",
          "Seen from above, the current is flowing away from you.",
          "The fingers curl clockwise.",
        ],
        answer: "Clockwise",
      },
      practiceSet: [
        { prompt: "Which rule gives the direction of the field round a straight wire?", answer: "The right-hand thumb rule" },
        { prompt: "A wire's current flows towards you. Which way do the field lines turn?", answer: "Anticlockwise" },
        { prompt: "What is another name for the right-hand thumb rule?", answer: "Maxwell's corkscrew rule" },
      ],
      pyqExampleId: "4ce9674b-da77-4b0f-985a-293b4ae62f12",
      traps: [
        {
          title: "Using the left hand",
          body: "The field round a wire comes from the right-hand thumb rule. The left hand is only for the force on a conductor.",
        },
        {
          title: "Same direction above and below",
          body: "The field goes round the wire, so it points one way above the wire and the opposite way below it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "utsme-loop",
      name: "The field of a circular loop",
      intuition:
        "Bend the straight wire into a ring. Every bit of it still makes little circles of field round itself, but inside the ring they all point the same way and pile up, so the centre gets a strong, nearly straight field.",
      definition:
        "- Each small part of the loop acts like a straight wire, with circular field lines round it.\n" +
        "- Near the wire the lines are nearly circles; towards the **centre** they grow larger and become almost **straight lines perpendicular to the plane** of the loop.\n" +
        "- Inside the loop the fields of all parts point the **same way** and add up.\n" +
        "- The field at the centre **increases** with the **current** and the **number of turns**, and **decreases** as the **radius** increases.\n" +
        "- **Diagram:** a loop passing through a card at two points, circles round each point, and straight lines at the centre.",
      formula: {
        label: "Field at the centre of a coil",
        latex: "B \\propto \\frac{nI}{r}",
      },
      authoredExample: {
        prompt: "A coil of 50 turns is rewound as a coil of 100 turns with the same radius and current. How does the field at its centre change?",
        steps: [
          "The field at the centre is proportional to the number of turns.",
          "The turns double.",
          "So the field doubles.",
        ],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "What do the field lines look like at the centre of a circular loop?", answer: "Nearly straight lines perpendicular to the plane of the loop" },
        { prompt: "Give two ways to make the field at the centre of a coil stronger.", answer: "Increase the current; increase the number of turns (or reduce the radius)" },
      ],
      pyqExampleId: "ecc0ddb8-a20c-4620-bc3a-5168a69b1ef0",
      traps: [
        {
          title: "Circles at the centre too",
          body: "Only near the wire are the lines circles. At the centre they straighten out, perpendicular to the loop.",
        },
      ],
    },
  ],
};

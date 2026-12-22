import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "Field of a Current: Oersted and the Right-hand Thumb Rule",
  oneLineDefinition:
    "A current in a wire makes a magnetic field round it: Oersted saw it deflect a compass in 1820, the field lines of a straight wire are circles round it, and the right-hand thumb rule gives their direction.",
  whyItMatters:
    "3 questions, all MCQs: two from 2025 and one from 2026. They asked what a current-carrying wire does to a nearby compass (2025), how the field above the wire compares with the field below it (2025), and who discovered the magnetic effect of current (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-oersted",
      name: "Oersted's discovery: a current makes a magnetic field",
      intuition:
        "Lay a wire over a compass and switch on the current. The needle swings away from north at once, and swings back when you switch off. Something round the wire is acting like a magnet, and it comes only from the current.",
      definition:
        "- In **1820 Hans Christian Oersted** found by accident that a current in a metal wire **deflected a nearby compass needle**.\n" +
        "- So an **electric current produces a magnetic field** round the conductor. Electricity and magnetism are linked.\n" +
        "- When the current is **switched off**, the needle returns to its north-south position.\n" +
        "- When the **direction of the current is reversed**, the needle is deflected the **opposite way**.\n" +
        "- The unit of magnetic field strength, the **oersted**, is named after him.",
      table: {
        columns: ["Change made", "What the compass needle does"],
        rows: [
          { cells: ["Current switched on", "It is deflected"] },
          { cells: ["Current switched off", "It returns north-south"] },
          { cells: ["Current reversed", "It is deflected the other way"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year did Oersted find the magnetic effect of current?", answer: "1820" },
        { prompt: "What happens to a deflected compass needle near a wire when the current is switched off?", answer: "It goes back to pointing north and south" },
        { prompt: "What does reversing the current do to the deflection of the needle?", answer: "The needle is deflected in the opposite direction" },
      ],
      pyqExampleId: "58316ad3-09a9-4fc8-a33b-43dd9621b18a",
      traps: [
        {
          title: "Faraday named for the magnetic effect",
          body: "Oersted found that a current makes a magnetic field (1820). Faraday found the reverse, that a changing magnetic field makes a current (electromagnetic induction).",
        },
        {
          title: "The wire, not the needle, moves",
          body: "A compass near a current-carrying wire: it is the needle that is deflected. The fixed wire stays where it is.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "btsme-thumb-rule",
      name: "Field of a straight wire and the right-hand thumb rule",
      intuition:
        "Push a straight wire through a card, pass a strong current and sprinkle iron filings on the card. The filings settle in rings round the wire. Grip the wire with your right hand, thumb along the current, and your fingers curl the same way as those rings.",
      definition:
        "- The field lines of a **straight current-carrying wire** are **concentric circles** with the wire at the centre, in a plane at right angles to the wire.\n" +
        "- **Right-hand thumb rule:** hold the wire in the **right hand** with the **thumb** pointing along the **current**. The **curl of the fingers** gives the **direction of the field lines**.\n" +
        "- Because the lines are circles, the field **above** the wire points the **opposite way** to the field **below** it.\n" +
        "- The field is **stronger** when the **current is larger**, and **weaker farther from the wire**.",
      authoredExample: {
        prompt: "A vertical wire passes through a horizontal card and carries a current downwards. A small compass is placed on the card just to the north of the wire. In which direction does its north pole point?",
        steps: [
          "Rule: right-hand thumb rule. Hold the wire with the thumb pointing down, along the current.",
          "Seen from above, the fingers curl clockwise round the wire.",
          "On a clockwise circle seen from above, the part of the circle to the north of the centre runs from west to east.",
          "The compass's north pole points along the field there.",
        ],
        answer: "Towards the east",
      },
      selfCheckExample: {
        prompt: "A wire stands straight up and carries current upwards. Seen from above, do the field lines go clockwise or anticlockwise?",
        steps: [
          "Hold the wire with the right thumb pointing up, along the current.",
          "Looking down from above, the fingers curl anticlockwise.",
        ],
        answer: "Anticlockwise",
      },
      practiceSet: [
        { prompt: "What is the shape of the field lines round a straight current-carrying wire?", answer: "Concentric circles with the wire at the centre" },
        { prompt: "How does the field near a wire change if the current is made larger?", answer: "It becomes stronger" },
        { prompt: "Which hand is used for the thumb rule that gives the field of a straight wire?", answer: "The right hand" },
      ],
      pyqExampleId: "95d0158c-ef4a-4281-b6c9-1252e6175e29",
      traps: [
        {
          title: "Same field above and below",
          body: "The field lines are circles, so the field above a wire is opposite in direction to the field below it. \"Similar type\" is the wrong option.",
        },
        {
          title: "Field gets stronger far from the wire",
          body: "The field is strongest near the wire and grows weaker as you move away. It grows stronger only with a larger current.",
        },
      ],
    },
  ],
};

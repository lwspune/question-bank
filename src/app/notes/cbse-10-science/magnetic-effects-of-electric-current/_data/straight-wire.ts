import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SC_ME_STRAIGHT_WIRE_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Current-carrying Conductor",
  title: "Field of a Straight Wire and a Circular Loop",
  oneLineDefinition:
    "A current-carrying straight wire is surrounded by circular field lines whose direction is given by the right-hand thumb rule and whose strength grows with the current and falls with distance; bent into a loop, the lines through the centre become almost straight and the field there adds up turn by turn.",
  whyItMatters:
    "30 questions, twenty-seven of them from the board papers. Drawing the circles round a straight wire was asked every year from 2022 to 2026; the right-hand thumb rule comes as one-mark direction questions and as the first part of a three-mark answer, and the circular loop came in 2023, 2025 and 2026.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctsme-straight-wire",
      name: "Field around a straight wire: pattern and strength",
      intuition:
        "Push a straight wire through a card, pass a current and sprinkle iron filings: they form rings round the wire, like ripples round a stick in water. The rings are tight and strong near the wire and spread out and weaken further away.",
      definition:
        "- A current in a wire produces a magnetic field: a compass needle near the wire **deflects** when the key is closed, swings the **other way** when the current is reversed, and returns when the current is switched off.\n" +
        "- The field lines round a straight wire are **concentric circles** centred on the wire, in planes **perpendicular** to it.\n" +
        "- The field at a point is **stronger** when the **current is larger** (the deflection of the compass grows).\n" +
        "- It is **weaker** at points **farther from the wire** (the circles spread out).\n" +
        "- The **pattern depends on the shape** of the conductor: circles for a straight wire, nearly straight lines at the centre of a loop, a bar-magnet pattern for a solenoid.\n" +
        "- **Diagram**: a vertical wire through a horizontal card, a battery and key in series, three or four concentric circles on the card closer together near the wire, an arrow for the current and arrows on every circle.",
      table: {
        columns: ["Change", "Effect on the field at a point"],
        rows: [
          { cells: ["Current increased", "Stronger; compass deflects more"] },
          { cells: ["Point moved farther away", "Weaker; circles more widely spaced"] },
          { cells: ["Current reversed", "Same strength, opposite direction"] },
          { cells: ["Current switched off", "No field; needle returns"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the shape of the field lines round a straight current-carrying wire?", answer: "Concentric circles centred on the wire, in planes perpendicular to it" },
        { prompt: "Name two factors on which the field of a straight wire at a point depends.", answer: "The current in the wire, and the distance of the point from the wire" },
        { prompt: "The current in a wire is doubled. What happens to the deflection of a nearby compass?", answer: "It increases, because the field becomes stronger" },
        { prompt: "Of two points 2 cm and 6 cm from a wire, where is the field stronger?", answer: "At 2 cm, the point nearer the wire" },
      ],
      pyqExampleId: "5ca28013-6c44-4a14-860a-e40ce428a379",
      traps: [
        {
          title: "More current, less deflection",
          body: "A larger current makes the field stronger, so the compass deflects more, not less (board 2024 assertion-reason item: the assertion is false, the reason true).",
        },
        {
          title: "Circles drawn evenly spaced",
          body: "The circles must get farther apart away from the wire, because the field weakens with distance. Evenly spaced circles describe the wrong field.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctsme-thumb-rule",
      name: "Right-hand thumb rule: direction of the field",
      intuition:
        "Grip the wire with your right hand as if holding a stick, thumb along the current. Your curled fingers wrap round the wire the same way the field lines do.",
      definition:
        "- **Right-hand thumb rule** (Maxwell's corkscrew rule): hold the current-carrying straight conductor in the **right hand** with the **thumb** pointing in the direction of the **current**; the direction in which the **fingers curl** round the conductor is the direction of the **magnetic field lines**.\n" +
        "- Seen from above, a current flowing **up** through a horizontal card gives **anticlockwise** circles; a current flowing **down** gives **clockwise** circles.\n" +
        "- For a horizontal wire, the field **above** and **below** it point in **opposite** directions.\n" +
        "- **Two parallel wires with equal currents in the same direction**: at the point midway between them the two fields are equal and opposite, so the field there is **zero**.\n" +
        "- For the **force** on a conductor use Fleming's **left**-hand rule, not this one.",
      formula: {
        label: "Right-hand thumb rule",
        latex: "\\text{thumb} \\to \\text{current}, \\qquad \\text{curled fingers} \\to \\text{field lines}",
      },
      authoredExample: {
        prompt: "A horizontal wire runs north-south and carries a current towards the north. Find the direction of the field at a point directly above the wire and at a point directly below it.",
        steps: [
          "Point the right thumb north, along the current.",
          "The fingers curl over the top of the wire from west to east, so above the wire the field points east.",
          "They come back under the wire from east to west, so below the wire the field points west.",
        ],
        answer: "Above: towards the east; below: towards the west",
      },
      selfCheckExample: {
        prompt: "A vertical wire passes through a horizontal card and carries a current upwards. Seen from above, do the field lines on the card go clockwise or anticlockwise?",
        steps: [
          "Point the right thumb upwards, along the current.",
          "Seen from above, the curled fingers turn anticlockwise.",
        ],
        answer: "Anticlockwise",
      },
      practiceSet: [
        { prompt: "State the right-hand thumb rule.", answer: "Hold the conductor in the right hand with the thumb along the current; the curled fingers give the direction of the field lines" },
        { prompt: "A current flows down a vertical wire. Seen from above, which way do the field lines go?", answer: "Clockwise" },
        { prompt: "Two long parallel wires carry equal currents in the same direction. What is the field midway between them?", answer: "Zero; the two fields are equal and opposite there" },
        { prompt: "Reversing the current in a wire does what to its field lines?", answer: "Reverses their direction; the pattern stays the same" },
      ],
      pyqExampleId: "d33d096b-09aa-43ca-a901-93f04f117179",
      traps: [
        {
          title: "Left hand used for the field",
          body: "The field of a current comes from the right-hand thumb rule. Fleming's left-hand rule gives the force on a current placed in a field. Many three-mark questions ask for both rules, so name each one before using it.",
        },
        {
          title: "Same field above and below the wire",
          body: "Above and below a horizontal wire the fields point opposite ways: for a current from east to west, the field below is north to south and above it is south to north (board 2023 MCQ).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctsme-circular-loop",
      name: "Field of a circular loop and a coil",
      intuition:
        "Bend the straight wire into a ring. Every small piece of it still makes its own circles, and at the centre all of them push the field the same way through the ring, so the lines there are almost straight.",
      definition:
        "- Near each point where the loop crosses a card, the field lines are **concentric circles** round the wire; the two sets go round in **opposite senses**.\n" +
        "- Moving towards the **centre** the circles get larger, and at the centre the lines are **nearly straight and parallel**, perpendicular to the plane of the loop.\n" +
        "- Every part of the loop sends the field through the centre in the **same direction**, so the contributions **add up**.\n" +
        "- A **coil of n turns** gives a field about **n times** that of one turn, since the current in each turn flows the same way.\n" +
        "- The field at the centre is stronger with **more current** and **more turns**, and weaker for a **larger radius**.\n" +
        "- Direction: use the right-hand thumb rule on any part of the loop. For a loop flat on a table, an **anticlockwise** current (seen from above) gives a field coming **up out of** the table inside the loop; a **clockwise** current gives a field going **down into** it.",
      table: {
        columns: ["Place", "Field lines"],
        rows: [
          { cells: ["Near the wire", "Small concentric circles round it"] },
          { cells: ["At the centre", "Nearly straight, perpendicular to the loop"] },
          { cells: ["Inside the loop (current anticlockwise from above)", "Out of the plane"] },
          { cells: ["Outside the loop (same current)", "Into the plane"] },
        ],
      },
      practiceSet: [
        { prompt: "What do the field lines look like at the centre of a current-carrying circular loop?", answer: "Nearly straight lines, perpendicular to the plane of the loop" },
        { prompt: "Why does a coil of many turns give a stronger field than one turn?", answer: "The current in every turn flows the same way, so the fields of the turns add up" },
        { prompt: "List two factors that increase the field at the centre of a loop.", answer: "A larger current, more turns (also a smaller radius)" },
        { prompt: "A loop lies flat on a table with a clockwise current seen from above. Which way is the field inside the loop?", answer: "Downwards, into the table" },
      ],
      pyqExampleId: "07b8da7e-fd8d-488e-ba98-101190c17088",
      traps: [
        {
          title: "The two sides of the loop drawn the same way",
          body: "Where the loop passes through the card at two points, the current goes up through one and down through the other, so the circles round them turn in opposite senses.",
        },
        {
          title: "Loop drawn like a solenoid",
          body: "A single loop has straight lines only near its centre; the uniform field across the whole inside belongs to a long solenoid.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const HB9_MG_FIELD_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field and Electromagnets",
  title: "Magnetic Field and Electromagnets",
  oneLineDefinition:
    "The space around a magnet or a current-carrying wire where a compass needle turns is a magnetic field; lines of force show it, and a coil carrying a current becomes an electromagnet with a north and a south pole.",
  whyItMatters:
    "Six questions in the bank, one EASY and five MODERATE: which statement about lines of force is wrong, which drawings of lines of force are right, which unit belongs to magnetism, why a circuit with opposing cells makes no magnet, whether an electromagnet has poles, and what bending a wire into a loop does to the field at its centre.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hb9mgfi-lines",
      name: "Magnetic field and lines of force",
      intuition:
        "Sprinkle iron filings on a card placed over a bar magnet and tap the card. The filings line up in curves that run from one end of the magnet round to the other. Those curves are the lines of force: a compass placed on any of them points along it.",
      definition:
        "- A **magnetic field** is the region around a magnet in which its effect, such as turning a compass needle, can be felt.\n" +
        "- **Lines of force** show the field. Outside the magnet they run **from the north pole to the south pole**; inside the magnet they run from south to north, so each line is a **closed loop**.\n" +
        "- Two lines of force **never cross**: at any point the field has only one direction.\n" +
        "- Where the lines are **crowded** the field is **strong** (near the poles); where they spread out it is weak.\n" +
        "- Lines of force behave like stretched elastic: they tend to **shorten along their length** and **push each other apart sideways**.\n" +
        "- The SI unit of magnetic field is the **tesla**; an older unit is the **gauss** (1 tesla is 10,000 gauss).",
      table: {
        columns: ["Property of lines of force", "True or false", "What to remember"],
        rows: [
          { cells: ["Outside a magnet they go from N to S", "True", "The compass N end points along them"] },
          { cells: ["They always start at S and end at N", "False", "That is the direction inside the magnet only"] },
          { cells: ["Two lines can cross", "False", "A point has only one field direction"] },
          { cells: ["They are closest near the poles", "True", "The field is strongest there"] },
          { cells: ["They repel each other sideways", "True", "They spread apart where they can"] },
        ],
        caption: "Units: ohm is resistance, newton is force, coulomb is charge, gauss and tesla are magnetic field.",
      },
      selfCheckExample: {
        prompt: "A compass is placed above the middle of a bar magnet lying flat with its north pole to the east. Which way does the compass needle's north end point?",
        steps: [
          "Above the magnet, outside it, the lines of force run from the north pole to the south pole.",
          "The north pole is to the east, so the lines there run from east to west.",
          "A compass needle's north end points along the line of force.",
        ],
        answer: "Towards the west, from the magnet's north pole towards its south pole",
      },
      practiceSet: [
        { prompt: "In which direction do magnetic lines of force run inside a bar magnet?", answer: "From the south pole to the north pole" },
        { prompt: "Why can two magnetic lines of force never cross each other?", answer: "At the crossing the field would have two directions, which is impossible" },
        { prompt: "Near which parts of a bar magnet are the lines of force most crowded?", answer: "Near its poles, where the field is strongest" },
        { prompt: "Name the SI unit of magnetic field.", answer: "The tesla" },
      ],
      pyqExampleId: "3c143b48-4c02-44b9-80f8-752c2d327a17",
      traps: [
        {
          title: "Drawing lines of force from S to N outside a magnet",
          body: "Outside a magnet the lines run from the north pole to the south pole. They run from south to north only inside it, closing the loop.",
        },
        {
          title: "Letting two lines of force cross",
          body: "Lines of force never cross, because the field at any point has one direction only. A drawing with crossing lines is wrong.",
        },
        {
          title: "Taking gauss for an electrical unit",
          body: "Gauss, like tesla, measures magnetic field. Ohm (resistance), coulomb (charge) and newton (force) belong to other quantities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hb9mgfi-current",
      name: "Magnetic effect of current and electromagnets",
      intuition:
        "Lay a compass beside a wire and switch on the current: the needle swings. Switch off and it swings back. A current makes a magnetic field, and only while it flows. Wind the wire into a coil round an iron nail and the nail picks up pins until you break the circuit.",
      definition:
        "- A wire carrying an electric current has a **magnetic field** around it. Oersted found this when a current deflected a compass needle. **No current, no field.**\n" +
        "- Around a straight wire the lines of force are **circles** round the wire; the field is stronger close to the wire and with a larger current.\n" +
        "- Bend the wire into a **circular loop** and every part of it sends its field through the centre in the **same direction**, so the field at the centre **increases**.\n" +
        "- A coil of many turns (a **solenoid**) acts like a bar magnet. With a **soft iron core** it becomes an **electromagnet**, which has a **north pole and a south pole**.\n" +
        "- **Reversing the current** (swapping the battery terminals) **swaps the poles**. More current or more turns make a stronger electromagnet, and it loses its magnetism when the current stops.\n" +
        "- Two cells joined so that they **oppose** each other (positive to positive) push no current, so they make no field at all.",
      table: {
        columns: ["Change", "Effect on the magnet made by the current"],
        rows: [
          { cells: ["Switch the current off", "The magnetism disappears"] },
          { cells: ["Reverse the current", "The north and south poles change places"] },
          { cells: ["Increase the current", "A stronger magnetic field"] },
          { cells: ["Wind more turns in the coil", "A stronger electromagnet"] },
          { cells: ["Put a soft iron core in the coil", "A much stronger electromagnet"] },
          {
            cells: ["Bend a straight wire into a loop", "A stronger field at the loop's centre"],
            noteAmber: "The current is the same; the field grows because every part of the loop adds to it at the centre.",
          },
        ],
        caption: "An electromagnet is a magnet you can switch on, switch off and reverse.",
      },
      selfCheckExample: {
        prompt: "An electromagnet's left end is a north pole. The battery is turned round so the current flows the other way. What is the left end now, and does the magnet get weaker?",
        steps: [
          "Reversing the current reverses the direction of the field, so the poles swap.",
          "The size of the current is unchanged, so the strength stays the same.",
        ],
        answer: "The left end becomes a south pole; the strength stays the same",
      },
      practiceSet: [
        { prompt: "What did Oersted observe when a current flowed in a wire near a compass?", answer: "The compass needle was deflected" },
        { prompt: "What is the shape of the magnetic lines of force around a straight current-carrying wire?", answer: "Circles round the wire" },
        { prompt: "Why is soft iron used for the core of an electromagnet?", answer: "It becomes a strong magnet when the current flows and loses its magnetism when the current stops" },
        { prompt: "Does an electromagnet have a north pole and a south pole?", answer: "Yes, just like a bar magnet" },
      ],
      pyqExampleId: "bc605ff7-2731-4f8a-8eff-d08285f3691d",
      traps: [
        {
          title: "Thinking an electromagnet has no poles",
          body: "An electromagnet has a north pole and a south pole like any bar magnet. Reversing the current only makes them swap ends.",
        },
        {
          title: "Expecting a field from a battery that pushes no current",
          body: "The field comes from the current, not from the battery. Cells that oppose each other, or an open switch, give no current and so no field.",
        },
        {
          title: "Thinking bending the wire weakens the field",
          body: "In a loop every part of the wire is close to the centre and adds to the field there, so the field at the centre gets stronger.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_SOLENOID_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Field due to a Solenoid",
  title: "The Solenoid and the Electromagnet",
  oneLineDefinition:
    "A current-carrying solenoid has a field like a bar magnet's, uniform and parallel to its axis inside; with a soft iron core it becomes an electromagnet.",
  whyItMatters:
    "11 questions. Five ask you to draw the field of a solenoid, one also asking what reversing the current does. The rest are the uniform field inside, how to make the field stronger, and how an electromagnet is made and differs from a permanent magnet.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsme-solenoid",
      name: "The field of a solenoid",
      intuition:
        "Stack many circular loops side by side and their fields join up into one long, straight field through the middle. Outside, the lines loop round from one end to the other, so the coil behaves just like a bar magnet.",
      definition:
        "- **Solenoid:** a coil of many circular turns of insulated copper wire wound closely in the shape of a **cylinder**.\n" +
        "- With current, its field is like that of a **bar magnet**: one end is a north pole, the other a south pole.\n" +
        "- **Inside**, the field lines are **straight, parallel to the axis and equally spaced**: the field is **uniform**.\n" +
        "- **Outside**, the lines leave one end (N), curve round and enter the other (S).\n" +
        "- **Reversing the current** swaps the poles: the field lines reverse direction.\n" +
        "- **Stronger field:** (1) more turns; (2) larger current; (3) a soft iron core inside.\n" +
        "- **Diagram:** the coil with a battery and key, current arrows in the turns, parallel lines inside, curved lines outside, and the ends marked N and S.",
      formula: {
        label: "Strength of a solenoid's field",
        latex: "B \\propto nI \\quad (n = \\text{turns per unit length})",
      },
      authoredExample: {
        prompt: "Looking at one end of a solenoid, the current in its turns flows anticlockwise. Is that end a north or a south pole?",
        steps: [
          "Use the right-hand thumb rule on the coil: curl the fingers with the current.",
          "Anticlockwise current, seen from your side, puts the thumb pointing towards you.",
          "The thumb gives the north pole, so field lines come out at your end.",
        ],
        answer: "A north pole",
      },
      practiceSet: [
        { prompt: "What is the field like inside a long solenoid?", answer: "Uniform: straight, parallel lines along the axis" },
        { prompt: "Give three ways to increase the strength of a solenoid's field.", answer: "More turns, more current, a soft iron core" },
        { prompt: "What happens to the poles of a solenoid when the current is reversed?", answer: "They swap" },
      ],
      pyqExampleId: "e21157f4-ddda-4dc3-b535-6bb527e6a11a",
      traps: [
        {
          title: "Zero field inside",
          body: "The field inside a long solenoid is not zero. It is uniform, the strongest and most even part of the field.",
        },
        {
          title: "Unlabelled poles",
          body: "Mark N at the end where lines come out and S where they go in, and put arrows on the lines inside and outside.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsme-electromagnet",
      name: "The electromagnet and the permanent magnet",
      intuition:
        "An electromagnet is a magnet with an on-off switch. Soft iron inside a solenoid becomes a strong magnet the moment current flows, and loses it the moment the current stops, which is why cranes use it to lift and drop scrap iron.",
      definition:
        "- **Electromagnet:** a **soft iron core** placed inside a solenoid. When current flows, the strong field inside magnetises the core.\n" +
        "- **Made by** winding insulated copper wire closely round a soft iron bar and passing a current.\n" +
        "- It is magnetic **only while the current flows**.\n" +
        "- Its strength can be **changed** (current, turns) and its polarity **reversed** (reverse the current).\n" +
        "- A **permanent magnet** is made of steel or alloys such as alnico; it keeps its magnetism.",
      table: {
        columns: ["Electromagnet", "Permanent magnet"],
        rows: [
          { cells: ["A magnet only while current flows (temporary)", "Always a magnet"] },
          { cells: ["Strength can be changed", "Strength is fixed"] },
          { cells: ["Polarity can be reversed", "Polarity is fixed"] },
          { cells: ["Core of soft iron", "Made of steel, alnico, cobalt steel"] },
          { cells: ["Can be made very strong", "Usually weaker"] },
        ],
      },
      practiceSet: [
        { prompt: "Why is the core of an electromagnet made of soft iron?", answer: "It is magnetised strongly and loses its magnetism as soon as the current stops" },
        { prompt: "How can the polarity of an electromagnet be reversed?", answer: "By reversing the current" },
        { prompt: "Name a material used for permanent magnets.", answer: "Steel (or alnico)" },
      ],
      pyqExampleId: "1635d86c-6455-4fac-8f38-77068c2808cc",
      traps: [
        {
          title: "Steel core for an electromagnet",
          body: "Steel stays magnetised after the current stops, which makes a permanent magnet. An electromagnet needs soft iron so it can be switched off.",
        },
      ],
    },
  ],
};

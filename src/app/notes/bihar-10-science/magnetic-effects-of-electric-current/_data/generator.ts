import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SC_ME_GENERATOR_NOTE: SubtopicNote = {
  subtopicName: "Electric Generator",
  title: "The Electric Generator (Dynamo): AC and DC",
  oneLineDefinition:
    "An electric generator, or dynamo, turns mechanical energy into electrical energy by rotating a coil in a magnetic field, so that a current is induced in it; slip rings give alternating current and a split ring gives direct current.",
  whyItMatters:
    "1 question, a 2025 written answer: what a dynamo is and what it is used for. The present NCERT book has dropped the generator, but it is the other half of the motor and the Bihar paper sets it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btsme-dynamo",
      name: "How a generator works, and AC against DC",
      intuition:
        "A bicycle lamp that glows only while you pedal has a small dynamo touching the wheel. Your legs turn a magnet and coil inside it, and the turning makes the current. Stop pedalling and the lamp goes out.",
      definition:
        "- **Electric generator (dynamo):** a device that converts **mechanical energy into electrical energy**.\n" +
        "- **Principle:** **electromagnetic induction**. A coil **rotated in a magnetic field** has a current induced in it.\n" +
        "- **Parts:** a rectangular **coil** (armature) on an axle, the poles of a strong **magnet**, two **slip rings** joined to the ends of the coil, and two fixed **brushes** that take the current to the outer circuit.\n" +
        "- As the coil turns, each arm moves up through the field and then down, so the induced current **reverses every half turn**. This gives **alternating current (AC)**.\n" +
        "- If a **split ring** is used instead of slip rings, the connections swap every half turn and the outer circuit gets current in **one direction only**: a **DC generator**.\n" +
        "- **Uses:** making electricity in **power stations**, lighting a **bicycle lamp**, and back-up generators in shops and hospitals.\n" +
        "- In India the AC supply changes direction **every 1/100 second**, so its **frequency is 50 Hz**.",
      table: {
        columns: ["Point", "Electric motor", "Electric generator"],
        rows: [
          { cells: ["Energy change", "Electrical to mechanical", "Mechanical to electrical"] },
          { cells: ["Principle", "Force on a current in a field", "Electromagnetic induction"] },
          { cells: ["Fleming's rule", "Left-hand rule", "Right-hand rule"] },
        ],
      },
      practiceSet: [
        { prompt: "What kind of current does a generator with slip rings give?", answer: "Alternating current (AC)" },
        { prompt: "What must be fitted in place of slip rings to get direct current from a generator?", answer: "A split ring (commutator)" },
        { prompt: "On which principle does an electric generator work?", answer: "Electromagnetic induction" },
      ],
      pyqExampleId: "84195bb6-61c4-4dd1-9f9c-e71225fd700d",
      traps: [
        {
          title: "A dynamo said to make energy",
          body: "A dynamo does not create energy. It changes the mechanical energy of the turning coil into electrical energy.",
        },
        {
          title: "AC from a split ring",
          body: "Slip rings give AC. A split ring gives DC. Mixing them up is the commonest slip in a generator answer.",
        },
      ],
    },
  ],
};

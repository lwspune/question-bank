import type { SubtopicNote } from "@/app/notes/_types";

export const UT_SC_ME_INDUCTION_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Induction",
  title: "Electromagnetic Induction and the Generator",
  oneLineDefinition:
    "A changing magnetic field through a closed coil produces a current in it; this induced current is the working principle of the generator, and Fleming's right-hand rule gives its direction.",
  whyItMatters:
    "5 questions, all from 2025. Two long answers ask what electromagnetic induction or induced current is, and the MCQs name the generator, mutual induction and Fleming's right-hand rule.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "utsme-induction",
      name: "Electromagnetic induction and induced current",
      intuition:
        "A current makes a magnetic field. Faraday asked whether a magnet could make a current, and found it could, but only while something is changing. Push a magnet into a coil and the meter kicks; hold it still and nothing happens.",
      definition:
        "- **Electromagnetic induction:** a **changing magnetic field** linked with a closed coil produces a current in it. It was discovered by **Michael Faraday**.\n" +
        "- The current so produced is the **induced current**.\n" +
        "- **Activity:** join a coil to a galvanometer. Move a magnet **towards** the coil: the needle deflects. Move it **away**: it deflects the **other way**. Hold it **still**: no deflection.\n" +
        "- A current flows only while the field through the coil is **changing**. Moving the magnet faster gives a larger current.\n" +
        "- **Mutual induction:** a changing current in one coil induces a current in a nearby coil, because the field linked with the second coil changes.",
      formula: {
        label: "When a current is induced",
        latex: "\\text{changing field through a closed coil} \\rightarrow \\text{induced current}",
      },
      authoredExample: {
        prompt: "A magnet rests inside a coil joined to a galvanometer. What does the needle show, and what happens when the magnet is pulled out quickly?",
        steps: [
          "At rest, the field through the coil is not changing, so no current: no deflection.",
          "Pulling it out changes the field, so a current is induced.",
          "Pulling it quickly makes the change faster, so the deflection is larger.",
        ],
        answer: "No deflection at rest; a large deflection while it is pulled out quickly",
      },
      practiceSet: [
        { prompt: "Who discovered electromagnetic induction?", answer: "Michael Faraday" },
        { prompt: "Does a magnet held still inside a coil induce a current?", answer: "No; the field must be changing" },
        { prompt: "What is mutual induction?", answer: "A changing current in one coil inducing a current in a nearby coil" },
      ],
      pyqExampleId: "d7ff1d16-62ee-4b9c-9d53-56ff6bd6c2b9",
      traps: [
        {
          title: "A magnet alone makes a current",
          body: "A still magnet induces nothing. Only a change in the field through the coil, from motion or a changing current, induces a current.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "utsme-generator",
      name: "Fleming's right-hand rule, the generator and the motor",
      intuition:
        "A generator and a motor are the same machine run in opposite directions. Turn the coil and you get current: a generator. Feed in current and the coil turns: a motor. Each has its own hand rule.",
      definition:
        "- **Electric generator:** converts **mechanical energy** into **electrical energy** by electromagnetic induction, as a coil is rotated in a magnetic field.\n" +
        "- **Fleming's right-hand rule:** stretch the thumb, forefinger and middle finger of the **right hand** mutually perpendicular. If the **forefinger** points along the **field** and the **thumb** along the **motion** of the conductor, the **middle finger** gives the **induced current**.\n" +
        "- An **AC generator** uses slip rings and gives a current that reverses direction; a **DC generator** uses a split-ring commutator and gives current in one direction.\n" +
        "- In India the AC supply reverses direction **100 times a second**, a frequency of **50 Hz**.\n" +
        "- An **electric motor** does the reverse: electrical energy into mechanical energy, using Fleming's left-hand rule.",
      table: {
        columns: ["Feature", "Electric generator", "Electric motor"],
        rows: [
          { cells: ["Energy change", "Mechanical to electrical", "Electrical to mechanical"] },
          { cells: ["Principle", "Electromagnetic induction", "Force on a current in a field"] },
          { cells: ["Hand rule", "Fleming's right-hand rule", "Fleming's left-hand rule"] },
          { cells: ["Thumb shows", "Motion of the conductor", "Force on the conductor"] },
          { cells: ["Middle finger shows", "Induced current", "Current supplied"] },
        ],
      },
      practiceSet: [
        { prompt: "What energy change happens in a generator?", answer: "Mechanical energy into electrical energy" },
        { prompt: "In Fleming's right-hand rule, what does the middle finger show?", answer: "The direction of the induced current" },
        { prompt: "What is the frequency of the AC supply in India?", answer: "50 Hz" },
      ],
      pyqExampleId: "5daff20d-cca3-485d-a18b-8aa16fd28e5c",
      traps: [
        {
          title: "Left and right hands swapped",
          body: "Generator: right hand, current induced. Motor: left hand, force on a current. Tie each hand to its machine.",
        },
        {
          title: "Galvanometer as a generator",
          body: "A galvanometer only detects current. The device that produces current is the generator.",
        },
      ],
    },
  ],
};

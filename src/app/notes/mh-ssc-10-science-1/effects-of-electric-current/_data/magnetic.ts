import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_EE_MAGNETIC_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Effect of Current and Electric Motor",
  title: "Magnetic Effect of Current, Fleming's Left Hand Rule and the Electric Motor",
  oneLineDefinition:
    "A current produces a magnetic field around it; a current-carrying conductor in a magnetic field feels a force given by Fleming's left hand rule, and the electric motor uses this force to turn electrical energy into mechanical energy.",
  whyItMatters:
    "23 questions, seventeen of them from board papers. The 2022 paper built a whole long question on the motor (identify it, principle, working, use). The board also asked the right hand thumb rule (2018, 2026), Fleming's left hand rule (2022, 2026), whether lines of force cross (2018), the field of series and parallel circuits (2019), the solenoid (2024), appliances using the magnetic effect (2024), and an odd one out among measuring instruments or devices (2016, 2020, 2023, 2025, 2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ee-fieldlines",
      name: "Magnetic field of a straight wire, a loop and a solenoid",
      intuition:
        "Put a compass near a wire and switch the current on: the needle turns. The current has made a magnet out of empty space around the wire, and the shape of that field depends on the shape of the wire.",
      definition:
        "- **Oersted** observed in **1820** that a magnetic needle near a wire turns when a current passes through the wire. The unit of intensity of magnetic field is named **Oersted** after him.\n" +
        "- **Straight wire:** iron filings arrange themselves in **concentric circles** around the wire, in a plane **perpendicular** to it. The field becomes **weaker** farther from the wire and **stronger** when the current is increased.\n" +
        "- **Right hand thumb rule** (Maxwell's cork-screw rule): hold the conductor in your right hand with the **thumb along the current**; the **fingers curled** round it show the direction of the magnetic lines of force.\n" +
        "- **Loop:** every point of the loop gives lines of force at its centre **in the same direction**, nearly straight there. A loop of **n turns** gives **n times** the field of one turn.\n" +
        "- **Solenoid:** a copper wire with a resistive coating wound in a chain of loops, like a spring. Its field is very **similar to a bar magnet's**: one end acts as a **north pole**, the other as a **south pole**. Inside, the lines of force are **parallel**, so the field is **uniform**.",
      table: {
        columns: ["Case", "Field"],
        rows: [
          { cells: ["Straight current-carrying wire", "Concentric circles round the wire, in a plane perpendicular to it"] },
          {
            cells: ["Right hand thumb rule", "Thumb along the current, curled fingers give the direction of the lines of force"],
            pyqExampleId: "7f5365cc-378a-48cb-be09-70fef4016f27",
            noteAmber: "Board 2018 and 2026 asked to state this rule.",
          },
          {
            cells: ["Larger current", "Stronger field (parallel resistors draw more current than series, so a stronger field)"],
            pyqExampleId: "5f2d25aa-8391-438e-9acb-c95c4078aabe",
            noteAmber: "Board 2019: the field in the series set-up is less than in the parallel one.",
          },
          { cells: ["Loop of n turns", "n times the field of one turn; lines at the centre in one direction"] },
          {
            cells: ["Solenoid", "Like a bar magnet: one end north, other end south; uniform field inside"],
            pyqExampleId: "04326646-2549-425e-942a-9c7fc0c9fbb2",
            noteAmber: "Board 2024 asked what a solenoid is, with a labelled diagram.",
          },
          {
            cells: ["Magnetic lines of force", "Never cross each other"],
            pyqExampleId: "14695f08-54de-4f4c-b618-da1917ca9c7d",
            noteAmber: "Board 2018: 'lines of force always cross' is false.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "How is the magnetic field inside a current-carrying solenoid, and why?",
        steps: [
          "The magnetic lines of force inside the solenoid are parallel to each other.",
          "Parallel, evenly spaced lines mean the field has the same strength and direction everywhere inside.",
        ],
        answer: "Uniform, because the lines of force inside are parallel",
      },
      practiceSet: [
        { prompt: "Who first showed that a current produces a magnetic field, and in which year?", answer: "Hans Christian Oersted, in 1820" },
        { prompt: "What happens to the field around a straight wire as you move away from the wire?", answer: "It becomes weaker, so the circles are drawn bigger and farther apart" },
        { prompt: "What is another name for the right hand thumb rule?", answer: "Maxwell's cork-screw rule" },
      ],
      pyqExampleId: "7f5365cc-378a-48cb-be09-70fef4016f27",
      traps: [
        {
          title: "Radial or straight lines round a wire",
          body: "The lines of force round a straight wire are concentric circles in a plane perpendicular to the wire, not straight lines going outward.",
        },
        {
          title: "A solenoid without its labels",
          body: "The diagram carries marks: label the coil, the battery and key, the lines of force and the N and S ends.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-lefthand",
      name: "Force on a conductor and Fleming's left hand rule",
      intuition:
        "A current makes its own magnetic field. Put the wire inside a magnet's field and the two fields push on each other, so the wire is shoved sideways.",
      definition:
        "- A copper wire hangs between the poles of a horse shoe magnet. With **no current** it stays straight. With current one way it bends one way; **reverse the current** and it bends the **other way**.\n" +
        "- So whenever a current flows through a conductor in a magnetic field, a **force** acts on it, **perpendicular to both** the field and the current.\n" +
        "- Reversing the current, or reversing the magnet, **reverses the force**. The force is **maximum** when the current is **perpendicular** to the field.\n" +
        "- **Fleming's left hand rule:** stretch the **thumb, index finger and middle finger** of the **left hand** perpendicular to each other. If the index finger shows the **magnetic field** and the middle finger the **current**, the thumb shows the **force** on the conductor.",
      table: {
        columns: ["Finger of the left hand", "Shows"],
        rows: [
          {
            cells: ["Thumb", "Force (motion) on the conductor"],
            pyqExampleId: "98fd9afd-7496-44fb-bcfe-27f29622052f",
            noteAmber: "Board 2022 labelled the thumb and asked for the other two fingers.",
          },
          { cells: ["Index finger", "Direction of the magnetic field"] },
          { cells: ["Middle finger", "Direction of the current"] },
        ],
      },
      selfCheckExample: {
        prompt: "The current in a wire placed in a magnetic field and the direction of the field are both reversed. What happens to the force on the wire?",
        steps: [
          "Reversing the current alone reverses the force.",
          "Reversing the field as well reverses it once more.",
        ],
        answer: "The force stays in its original direction",
      },
      practiceSet: [
        { prompt: "In which position of a conductor in a magnetic field is the force on it maximum?", answer: "When the current is perpendicular to the magnetic field" },
        { prompt: "What does the middle finger show in Fleming's left hand rule?", answer: "The direction of the current" },
        { prompt: "In which direction is the force on a current-carrying wire in a magnetic field?", answer: "Perpendicular to both the current and the magnetic field" },
      ],
      pyqExampleId: "f65bf3b6-be4e-4447-967b-cad89e9d0aa4",
      traps: [
        {
          title: "Mixing the fingers",
          body: "Index finger is the field, middle finger the current, thumb the force. Swapping the index and middle fingers gives the wrong direction.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-motor",
      name: "The electric motor: principle, construction and working",
      intuition:
        "Fleming's left hand rule pushes one side of a coil down and the other side up, so the coil turns. A clever switch on the axle flips the current every half turn, so the push never changes sides and the coil keeps spinning.",
      definition:
        "- **Electric motor:** a device that changes **electrical energy into mechanical energy**. Used in fans, refrigerators, mixers, washing machines, computers and pumps.\n" +
        "- **Principle:** a current-carrying conductor in a magnetic field experiences a **force** (Fleming's left hand rule).\n" +
        "- **Construction:** a rectangular loop ABCD of copper wire with a resistive coating lies between the N and S poles of a magnet, with AB and CD perpendicular to the field. Its ends go to the two halves **X and Y of a split ring**, fixed on the **axle**, which touch two stationary **carbon brushes E and F**.\n" +
        "- **Working:** current flows from A to B. The force pushes **AB down** and **CD up**, so the loop turns **anticlockwise**.\n" +
        "- After **half a rotation**, X and Y touch F and E, so the current in the loop flows **DCBA**. The force is again down on the branch on that side, and the loop keeps turning anticlockwise.\n" +
        "- So the split ring **reverses the current after each half rotation**, and the motor rotates continuously in one direction.",
      table: {
        columns: ["Part", "Job"],
        rows: [
          { cells: ["Rectangular copper loop ABCD", "Carries the current; forces on AB and CD turn it"] },
          { cells: ["Magnet (N and S poles)", "Gives the magnetic field"] },
          { cells: ["Split ring (halves X and Y)", "Reverses the current in the loop every half rotation"] },
          { cells: ["Carbon brushes E and F", "Stationary contacts that pass current to the split ring"] },
          {
            cells: ["Energy change", "Electrical energy to mechanical energy"],
            pyqExampleId: "ce31a0dd-a4bd-4573-a256-03b1775b3604",
            noteAmber: "Board 2022: 'a motor converts mechanical energy into electrical energy' is false.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why does the loop of an electric motor keep turning in the same direction instead of rocking back?",
        steps: [
          "After half a rotation the branches AB and CD change places.",
          "The split ring then touches the other brush, so the current in the loop is reversed.",
          "The force on the branch on each side stays in the same direction, so the turning goes on.",
        ],
        answer: "The split ring reverses the current in the loop after every half rotation",
      },
      practiceSet: [
        { prompt: "Name four appliances that use an electric motor.", answer: "Fan, mixer, washing machine, pump (also refrigerator, computer)" },
        { prompt: "After how much rotation is the current in the loop of a motor reversed?", answer: "After every half rotation" },
        { prompt: "Which parts of a motor stay still and press on the split ring?", answer: "The carbon brushes E and F" },
      ],
      pyqExampleId: "ce31a0dd-a4bd-4573-a256-03b1775b3604",
      traps: [
        {
          title: "Rings instead of a split ring in a motor",
          body: "A motor uses a split ring (X and Y). Two separate rings belong to the AC generator.",
        },
        {
          title: "A motor diagram without labels",
          body: "Label the loop ABCD, the N and S poles, the split ring, the carbon brushes, the axle and the battery. The labels carry marks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-galvanometer",
      name: "Galvanometer, ammeter, voltmeter and odd one out",
      intuition:
        "A galvanometer is a tiny motor that is not allowed to spin. The coil turns only a little, and how far it turns tells you how big the current is.",
      definition:
        "- **Galvanometer:** a **sensitive** device that works on the **same principle as the electric motor**. A coil sits between the pole pieces of a magnet, with a pointer joined to it.\n" +
        "- When a small current (for example **1 mA**) flows through the coil, it rotates; the rotation is **proportional to the current**.\n" +
        "- The pointer deflects to **both sides of the zero** mark, depending on the direction of the current.\n" +
        "- **Voltmeter and ammeter** work on the same principle.\n" +
        "- **Odd one out:** give the odd item and the reason that joins the other three.",
      table: {
        columns: ["Group", "Odd one", "Reason"],
        rows: [
          {
            cells: ["Voltmeter, ammeter, galvanometer, thermometer", "Thermometer", "It measures temperature; the others are electrical measuring instruments working on the motor principle"],
            pyqExampleId: "5c997135-f25b-41ff-839c-ecb4b884b1f8",
            noteAmber: "Board 2016, 2020 and 2026 asked this group.",
          },
          {
            cells: ["Loudspeaker, microphone, electric motor, magnet", "Magnet", "The others are devices in which a current and a magnetic field act together"],
            pyqExampleId: "33f296b9-637d-4bb6-98e7-8723016c5229",
            noteAmber: "Board 2023 and 2025 asked this group.",
          },        ],
      },
      selfCheckExample: {
        prompt: "Find the odd one out: fan, mixer, washing machine, electric bulb.",
        steps: [
          "A fan, a mixer and a washing machine each run on an electric motor.",
          "An electric bulb works on the heating effect of current.",
        ],
        answer: "Electric bulb",
      },
      practiceSet: [
        { prompt: "Name two instruments that work on the same principle as the galvanometer.", answer: "Voltmeter and ammeter" },
        { prompt: "How does a galvanometer show the direction of a current?", answer: "Its pointer deflects to one side or the other of the zero mark" },
      ],
      pyqExampleId: "5c997135-f25b-41ff-839c-ecb4b884b1f8",
      traps: [
        {
          title: "An odd one out without a reason",
          body: "Naming the odd item is only half the answer. Say what the other three have in common.",
        },
      ],
    },
  ],
};

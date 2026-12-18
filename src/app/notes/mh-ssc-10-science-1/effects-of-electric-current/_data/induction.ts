import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_EE_INDUCTION_NOTE: SubtopicNote = {
  subtopicName: "Electromagnetic Induction and Generator",
  title: "Electromagnetic Induction, AC and DC, and the Electric Generator",
  oneLineDefinition:
    "When the number of magnetic lines of force through a coil changes, a current is induced in it (Faraday's law); the electric generator uses this to turn mechanical energy into electrical energy, giving AC with two rings and DC with a split ring.",
  whyItMatters:
    "18 questions, twelve of them from board papers. The board asked the device that produces current (2023, 2025), the frequency of AC in India (2020, 2026), Fleming's right hand rule from a figure (2020, 2025), the AC generator with its principle and working (2024) and a figure to identify (2024). Four rows on this page are about the motor: its construction and working (2016, 2018, 2026) and an odd one out (2016). The textbook adds AC versus DC generators and the meaning of electromagnetic induction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-ee-faraday",
      name: "Electromagnetic induction and Fleming's right hand rule",
      intuition:
        "A current can make a magnet; Faraday asked whether a magnet can make a current. It can, but only while something is changing: move the magnet, move the coil or change the current near it, and the galvanometer kicks.",
      definition:
        "- In **1831** **Faraday** showed that a current can be produced in a conductor with the help of a **moving magnet**.\n" +
        "- Move a wire over a magnet, or move the magnet under a fixed wire: the **galvanometer deflects**.\n" +
        "- A solenoid coil near a second coil: switching its current **on or off**, increasing or decreasing it, or **moving** it towards or away from the coil all induce a current. The **faster** the motion, the **larger** the deflection.\n" +
        "- **Faraday's law of induction:** whenever the **number of magnetic lines of force** passing through a coil **changes**, a current is induced in the coil. This current is the **induced current**.\n" +
        "- The induced current is **maximum** when the conductor moves **perpendicular** to the magnetic field.\n" +
        "- **Fleming's right hand rule:** stretch the thumb, index finger and middle finger of the **right hand** perpendicular to each other. The thumb shows the **motion of the conductor**, the index finger the **magnetic field**, and the middle finger the **induced current**.\n" +
        "- Left hand rule: motor (force on a current). Right hand rule: generator (induced current).",
      table: {
        columns: ["Finger of the right hand", "Shows"],
        rows: [
          { cells: ["Thumb", "Direction of motion of the conductor"] },
          {
            cells: ["Index finger", "Direction of the magnetic field"],
            pyqExampleId: "a85cc3ef-9f2e-4032-8b2c-8c30df321ea6",
            noteAmber: "Board 2020 labelled the thumb and asked for the other two fingers.",
          },
          { cells: ["Middle finger", "Direction of the induced current"] },
          {
            cells: ["Which rule for which machine", "Left hand rule for the motor, right hand rule for the generator"],
            pyqExampleId: "c2cd5772-91c9-4e45-8872-345aaf1d6a70",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A bar magnet is held still inside a coil joined to a galvanometer. Does the galvanometer show a current? Why?",
        steps: [
          "A current is induced only when the number of magnetic lines of force through the coil changes.",
          "With the magnet and coil both still, that number does not change.",
        ],
        answer: "No; the lines of force through the coil do not change, so no current is induced",
      },
      practiceSet: [
        { prompt: "State Faraday's law of induction.", answer: "Whenever the number of magnetic lines of force passing through a coil changes, a current is induced in the coil" },
        { prompt: "When is the induced current in a moving conductor maximum?", answer: "When the conductor moves perpendicular to the magnetic field" },
        { prompt: "What happens to the deflection of the galvanometer if the solenoid coil is moved faster?", answer: "The deflection becomes larger" },
      ],
      pyqExampleId: "a85cc3ef-9f2e-4032-8b2c-8c30df321ea6",
      traps: [
        {
          title: "Left hand for the generator",
          body: "The generator's induced current uses the right hand rule. The left hand rule gives the force on a current, used for the motor.",
        },
        {
          title: "Induction from a magnet at rest",
          body: "A current is induced only while the lines of force through the coil change: something must move, or the current nearby must change.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-acdc",
      name: "Direct current and alternating current",
      intuition:
        "Direct current is a one-way street: it may speed up or slow down but never turns back. Alternating current keeps turning round, flowing forward and then backward again and again.",
      definition:
        "- **Direct current (DC):** flows in **one direction**, from the cell round to the cell. It can increase, stay steady or reduce, but it is **not oscillatory**.\n" +
        "- **Alternating current (AC):** changes in **magnitude and direction** after **equal intervals of time**. It rises to a maximum, falls to zero, rises to a maximum in the other direction and falls to zero again. It changes in a **sinusoidal** way and is shown by the symbol **~**.\n" +
        "- In India the frequency of AC from power stations is **50 Hz** (50 cycles per second).\n" +
        "- AC is better for sending power over **long distances** because the **power loss** in transmission is minimum. The **home supply is AC**.",
      table: {
        columns: ["Point", "DC", "AC"],
        rows: [
          { cells: ["Direction", "One direction only", "Forward and reverse in each cycle"] },
          { cells: ["Nature", "Not oscillatory (may increase, stay steady or reduce)", "Oscillatory, sinusoidal, symbol ~"] },
          { cells: ["Source in the book", "Cell", "Power stations, home supply"] },
          {
            cells: ["Frequency in India", "No frequency (one direction)", "50 Hz"],
            pyqExampleId: "4a411f1c-f733-4763-91eb-dc345beae9b2",
            noteAmber: "Board 2020 (true or false) and 2026 (MCQ) asked the frequency of AC in India.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A current increases, stays steady for a while and then decreases, but always flows the same way round the circuit. Is it AC or DC?",
        steps: [
          "AC must change its direction after equal intervals of time.",
          "This current never changes direction, so it is not oscillatory.",
        ],
        answer: "DC (a changing direct current)",
      },
      practiceSet: [
        { prompt: "Why is electric power sent over long distances in AC form?", answer: "The power loss during transmission is minimum" },
        { prompt: "Which symbol is used for an alternating current?", answer: "~" },
        { prompt: "Is the supply in our homes AC or DC?", answer: "AC" },
      ],
      pyqExampleId: "4a411f1c-f733-4763-91eb-dc345beae9b2",
      traps: [
        {
          title: "A changing current is always AC",
          body: "DC can increase or decrease; it is DC as long as it does not change direction. AC changes direction after equal intervals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-generator",
      name: "The electric generator: AC and DC",
      intuition:
        "A generator is a motor run backwards. Instead of feeding current in to get rotation, you turn the coil with a machine and get current out.",
      definition:
        "- **Generator:** mechanical energy is used to rotate a coil in a magnetic field around an axle, thereby **producing electricity**. Principle: **electromagnetic induction**.\n" +
        "- **AC generator construction:** a copper coil ABCD between the pole pieces of a magnet. Its ends are joined to two separate **conducting rings R1 and R2** fixed on the axle (with a resistive coating between ring and axle). Stationary **carbon brushes B1 and B2** connect the rings to a **galvanometer**. A machine turns the axle.\n" +
        "- **Working:** AB goes up and CD goes down (clockwise). By Fleming's right hand rule the current flows **A to B to C to D**, and in the external circuit from **B2 to B1**.\n" +
        "- After half a rotation AB and CD change places, so the current is **DCBA**. AB stays joined to B1 and CD to B2, so the external current now flows **B1 to B2**: it reverses every half rotation. This is **AC**.\n" +
        "- A coil of several turns gives a current several times larger.\n" +
        "- **DC generator:** a **split ring** is fixed on the axle, as in the motor. The branch going up always touches one brush and the branch going down the other, so the current in the external circuit flows in **one direction**.",
      table: {
        columns: ["Point", "AC generator", "DC generator"],
        rows: [
          { cells: ["Joint to the brushes", "Two separate conducting rings R1 and R2", "One split ring, as in the motor"] },
          { cells: ["Brush contact", "Each branch stays on its own brush", "The rising branch is always on the same brush"] },
          { cells: ["External current", "Reverses every half rotation", "Always in one direction"] },
          {
            cells: ["Energy change", "Mechanical to electrical", "Mechanical to electrical"],
            pyqExampleId: "1efb5da6-49e1-4507-b9b3-fe46ee6a060b",
            noteAmber: "Board 2023 and 2025 asked, as an MCQ, the device used to produce current: the generator.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In an AC generator the branch AB moves up and CD moves down. In what order does the current flow in the coil, and in what order after half a rotation?",
        steps: [
          "By Fleming's right hand rule the current flows A to B and C to D, that is ABCD.",
          "After half a rotation AB and CD change places, so the current flows DCBA.",
        ],
        answer: "ABCD, then DCBA",
      },
      practiceSet: [
        { prompt: "What energy change takes place in an electric generator?", answer: "Mechanical energy to electrical energy" },
        { prompt: "Which part makes a generator give direct current?", answer: "The split ring fixed on the axle" },
        { prompt: "What happens to the current if a coil of several turns is used in place of one loop?", answer: "A current several times larger flows" },
      ],
      pyqExampleId: "1efb5da6-49e1-4507-b9b3-fe46ee6a060b",
      traps: [
        {
          title: "A split ring in the AC generator",
          body: "The AC generator has two separate rings R1 and R2. The split ring is what makes a DC generator (and a motor).",
        },
        {
          title: "Generator: principle without working",
          body: "A 5-mark generator answer needs the principle, a labelled figure (coil, magnet poles, rings, brushes, axle, galvanometer) and the working.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-ee-motorgen",
      name: "Motor and generator side by side",
      intuition:
        "Both machines are a coil, a magnet and an axle. What you put in decides which one it is: put current in and get turning (motor), put turning in and get current (generator).",
      definition:
        "- **Motor:** electrical energy to mechanical energy. Principle: force on a current-carrying conductor in a magnetic field. **Fleming's left hand rule**. Split ring. A **battery** in the circuit.\n" +
        "- **Generator:** mechanical energy to electrical energy. Principle: **electromagnetic induction**. **Fleming's right hand rule**. Two rings (AC) or a split ring (DC). A **galvanometer** or ammeter in the circuit and no cell.\n" +
        "- A long answer on the motor asks for the figure, the principle, the working and uses (fans, refrigerators, mixers, washing machines, computers, pumps). Write each part under its own heading.",
      table: {
        columns: ["Point", "Electric motor", "Electric generator"],
        rows: [
          {
            cells: ["Energy change", "Electrical to mechanical", "Mechanical to electrical"],
            pyqExampleId: "8c8516a6-864c-40ca-a866-7f7f14b13048",
            noteAmber: "Board 2026 asked for a labelled motor diagram and its principle; 2016 and 2018 asked its construction, working and uses.",
          },
          { cells: ["Principle", "Force on a current-carrying conductor in a magnetic field", "Electromagnetic induction"] },
          { cells: ["Rule", "Fleming's left hand rule", "Fleming's right hand rule"] },
          { cells: ["Rings", "Split ring", "Two rings (AC) or split ring (DC)"] },
          { cells: ["In the circuit", "Battery and key", "Galvanometer or ammeter, no cell"] },
        ],
      },
      selfCheckExample: {
        prompt: "A figure shows a coil between magnet poles, a split ring, brushes and a battery in the circuit. Is it a motor or a generator?",
        steps: [
          "A battery supplies current to the coil.",
          "A coil fed with current in a magnetic field turns: that is a motor.",
        ],
        answer: "An electric motor",
      },
      practiceSet: [
        { prompt: "Name the device that changes electrical energy into mechanical energy.", answer: "Electric motor" },
        { prompt: "Which rule gives the direction of rotation of a motor's coil?", answer: "Fleming's left hand rule" },
      ],
      pyqExampleId: "8c8516a6-864c-40ca-a866-7f7f14b13048",
      traps: [
        {
          title: "Swapping the energy changes",
          body: "Motor: electrical to mechanical. Generator: mechanical to electrical. Learn them as a pair so they cannot be mixed up.",
        },
      ],
    },
  ],
};

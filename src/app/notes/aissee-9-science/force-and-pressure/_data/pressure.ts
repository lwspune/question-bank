import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_FP_PRESSURE_NOTE: SubtopicNote = {
  subtopicName: "Forces, Pressure and Air",
  title: "Forces, Pressure and Air",
  oneLineDefinition:
    "A force is a push or a pull, with or without contact; forces in opposite directions subtract; pressure is force divided by area; and the air around us presses on everything with atmospheric pressure.",
  whyItMatters:
    "All eight questions of the chapter are on this page: 6 EASY and 2 MODERATE. Two are on forces (the net force on a cart and the magnet's non-contact force), two on pressure as force over area (its formula and a cube's pressure on the floor), and four on air and water pressing (the sucker, the dropper, normal atmospheric pressure and swimming in the sea).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ais9fppr-force",
      name: "Kinds of force and the net force",
      intuition:
        "In a tug of war, if one team pulls with more force, the rope moves its way. What moves the rope is not either pull alone but the difference between them. Forces in the same direction help each other; forces in opposite directions work against each other.",
      definition:
        "- A **force** is a **push or a pull**. It can change an object's **speed**, its **direction** of motion, or its **shape**. Its unit is the **newton (N)**.\n" +
        "- **Contact forces** need touching: **muscular force** and **friction**.\n" +
        "- **Non-contact forces** act from a distance: **magnetic force**, **electrostatic force** and the **force of gravity**.\n" +
        "- Forces in the **same direction add**. Forces in **opposite directions subtract**, and the object moves in the direction of the larger force.\n" +
        "- **Friction** always acts **against** the motion.",
      formula: {
        label: "Net force",
        latex: "\\text{net force} = F_1 + F_2 \\ \\text{(same direction)}, \\quad \\text{net force} = F_1 - F_2 \\ \\text{(opposite directions)}",
        symbols: [
          { symbol: "F₁, F₂", meaning: "the two forces, in newtons" },
        ],
      },
      authoredExample: {
        prompt: "Two girls push a box to the right with forces of 40 N and 30 N. Friction on the box is 15 N. Find the net force on the box.",
        steps: [
          "The two pushes are in the same direction: \\(40 + 30 = 70\\) N to the right.",
          "Friction acts against the motion, so take it away: \\(70 - 15 = 55\\) N.",
        ],
        answer: "55 N to the right",
      },
      selfCheckExample: {
        prompt: "In a tug of war, team P pulls with 500 N to the left and team Q pulls with 450 N to the right. What is the net force, and which way does the rope move?",
        steps: ["Opposite directions, so subtract: \\(500 - 450 = 50\\) N, towards the larger pull."],
        answer: "50 N, to the left (towards team P)",
      },
      practiceSet: [
        { prompt: "A man pushes a trolley with 60 N and friction on it is 25 N. What net force moves the trolley?", answer: "60 − 25 = 35 N" },
        { prompt: "Two boys pull a cart in the same direction with 30 N and 45 N. What is the net force?", answer: "75 N" },
        { prompt: "Is friction a contact force or a non-contact force?", answer: "A contact force" },
        { prompt: "Is the force of gravity a contact force or a non-contact force?", answer: "A non-contact force" },
      ],
      pyqExampleId: "4207b2ec-6653-4a10-8625-7b0deffa1587",
      traps: [
        {
          title: "Friction is taken away, not added",
          body: "Friction acts against the pull, so subtract it from the pull to get the force that moves the object.",
        },
        {
          title: "Magnetic force needs no touching",
          body: "A magnet pulls iron from a distance, so magnetic force is a non-contact force, like gravity and electrostatic force.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ais9fppr-pressure",
      name: "Pressure is force over area",
      intuition:
        "Press a drawing pin into a board with your thumb. The flat head does not hurt your thumb, but the sharp point goes into the wood. The same force acts on both ends; the point has a tiny area, so the pressure there is huge.",
      definition:
        "- **Pressure = force ÷ area** on which the force acts.\n" +
        "- Its unit is the **newton per square metre (N/m²)**, called the **pascal (Pa)**.\n" +
        "- The **same force on a smaller area** gives **more pressure**: a knife cuts well when sharp; nails and pins have pointed tips.\n" +
        "- A **larger area** gives **less pressure**: school bags have broad straps; heavy trucks have wide tyres.\n" +
        "- A resting object presses down with its **weight**: weight = mass × g (take g = 10 N per kg).",
      formula: {
        label: "Pressure",
        latex: "\\text{pressure} = \\frac{\\text{force}}{\\text{area}}, \\quad \\text{weight} = m \\times g",
        symbols: [
          { symbol: "force", meaning: "in newtons (N); for a resting object, its weight" },
          { symbol: "area", meaning: "in square metres (m²)" },
          { symbol: "m, g", meaning: "mass in kg, and g = 10 N per kg" },
        ],
      },
      authoredExample: {
        prompt: "A box of mass 20 kg rests on the floor on a face of area 0.5 m². Find the pressure it exerts on the floor (take g = 10 N per kg).",
        steps: [
          "Force = weight \\(= 20 \\times 10 = 200\\) N.",
          "Pressure \\(= \\frac{200}{0.5} = 400\\) N/m², that is 400 Pa.",
        ],
        answer: "400 Pa",
      },
      selfCheckExample: {
        prompt: "A force of 60 N acts on an area of 3 m². Find the pressure.",
        steps: ["Pressure \\(= \\frac{60}{3} = 20\\) N/m²."],
        answer: "20 Pa",
      },
      practiceSet: [
        { prompt: "A force of 100 N acts on an area of 0.25 m². Find the pressure.", answer: "100 ÷ 0.25 = 400 Pa" },
        { prompt: "What is the SI unit of pressure?", answer: "The pascal (N/m²)" },
        { prompt: "Why are the straps of a school bag made broad?", answer: "A larger area means less pressure on the shoulders" },
        { prompt: "A block of mass 40 kg rests on a face of area 2 m². Find its pressure on the ground (take g = 10 N per kg).", answer: "400 ÷ 2 = 200 Pa" },
      ],
      pyqExampleId: "a76ce5eb-e838-4e75-8c4f-7760bc16217c",
      traps: [
        {
          title: "Force on top, area below",
          body: "Pressure is force divided by area, never area divided by force.",
        },
        {
          title: "Use weight, not mass",
          body: "The force a resting object puts on the floor is its weight in newtons, mass × 10, not its mass in kilograms.",
        },
        {
          title: "Area of one face only",
          body: "A cube resting on the floor touches it with one face, so use side × side for the area, not the area of all six faces.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9fppr-atmosphere",
      name: "Air pressure and water pressure",
      intuition:
        "We live at the bottom of a huge ocean of air, and it presses on us from every side. We do not feel it because the air inside our bodies presses back. Take the air out from under a rubber sucker, and the outside air pins it to the wall.",
      definition:
        "- The pressure of the air around us is **atmospheric pressure**. It acts in all directions.\n" +
        "- **Normal atmospheric pressure** is about **101325 pascals**, the same as the pressure of a **76 cm** column of mercury.\n" +
        "- **Rubber sucker:** pressing it pushes out the air beneath, and atmospheric pressure outside holds it to the surface.\n" +
        "- **Dropper** and **drinking straw:** squeezing or sucking lowers the pressure inside, and atmospheric pressure pushes the liquid up.\n" +
        "- **Liquids** press on the walls and bottom of their container. The pressure **increases with depth**, which is why a dam wall is **thicker at the bottom**.\n" +
        "- **Sea water** is **denser** than river water because of its salt, so it pushes up harder and swimming in it is easier.",
      table: {
        columns: ["Everyday thing", "Why it works"],
        rows: [
          { cells: ["Rubber sucker sticks", "atmospheric pressure outside, little air inside"] },
          { cells: ["Dropper fills", "atmospheric pressure pushes water in"] },
          { cells: ["Drinking straw", "atmospheric pressure pushes the drink up"] },
          { cells: ["Dam wall thick at the bottom", "water pressure is greatest at the bottom"] },
          { cells: ["Easier to float in the sea", "salty water is denser and pushes up harder"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the wall of a dam made thicker at the bottom than at the top?",
        steps: ["Water pressure grows with depth, so the bottom must take the most pressure."],
        answer: "Water pressure is greatest at the bottom",
      },
      practiceSet: [
        { prompt: "What is normal atmospheric pressure in pascals?", answer: "About 101325 Pa" },
        { prompt: "What pushes a drink up a straw when you suck it?", answer: "Atmospheric pressure" },
        { prompt: "Why does a rubber sucker stick to a smooth wall?", answer: "Air is pushed out from under it, and atmospheric pressure presses it on" },
        { prompt: "Why is it easier to float in sea water than in river water?", answer: "Sea water is denser" },
      ],
      pyqExampleId: "acb875ed-9c8e-48aa-b096-14930a695a06",
      traps: [
        {
          title: "76 centimetres, not millimetres",
          body: "Normal atmospheric pressure equals a mercury column 76 cm high, which is 760 mm. 76 mm is ten times too small.",
        },
        {
          title: "The air pushes, the liquid does not pull",
          body: "A dropper or straw fills because atmospheric pressure outside pushes the liquid in, not because the water or gravity pulls it up.",
        },
        {
          title: "Denser water helps you float",
          body: "Sea water is easier to swim in because it is denser than river water, not because it has waves or more water.",
        },
      ],
    },
  ],
};

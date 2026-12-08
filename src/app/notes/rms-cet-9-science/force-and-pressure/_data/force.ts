import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_FP_FORCE_NOTE: SubtopicNote = {
  subtopicName: "Force, Pressure and Energy",
  title: "Force, Pressure and Energy",
  oneLineDefinition:
    "A force is a push or a pull; forces come in equal and opposite pairs acting on two different bodies, pressure is force spread over an area, and energy changes form but is never created or destroyed.",
  whyItMatters:
    "All seven questions of the chapter are on this page: five on forces and pressure (contact forces, Newton's third law, a rocket, two boys pushing a block, the barometer), and two on energy (conservation, and what stays constant in a free fall).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9fpfo-forces",
      name: "Kinds of force, Newton's third law and pressure",
      intuition:
        "Push a wall and the wall pushes back on your hand just as hard. The two forces act on two different things, you and the wall, so they never cancel. A rocket uses the same idea: it throws gas backward and the gas throws the rocket forward.",
      definition:
        "- **Contact forces** need touching: **muscular force**, friction. **Non-contact forces** act from a distance: **magnetic, electrostatic, gravitational**.\n" +
        "- **Newton's third law**: every action has an **equal and opposite reaction**, acting on a **different** body.\n" +
        "- A rocket works by **conservation of momentum**: gases go back, the rocket goes forward.\n" +
        "- Forces in opposite directions: the **net force** is their difference, and the body moves the way the **bigger** force points.\n" +
        "- **Pressure = force ÷ area**. Air presses on everything: **atmospheric pressure**, measured by a **barometer**.",
      table: {
        columns: ["Instrument", "Measures"],
        rows: [
          { cells: ["Barometer", "Atmospheric pressure"] },
          { cells: ["Altimeter", "Height above sea level"] },
          { cells: ["Fathometer", "Depth of the sea"] },
          { cells: ["Ammeter", "Electric current"] },
          { cells: ["Spring balance", "Force (weight)"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is friction a contact or a non-contact force?",
        steps: ["It acts only between surfaces that touch."],
        answer: "A contact force",
      },
      practiceSet: [
        { prompt: "A magnet pulls a pin without touching it. What kind of force is this?", answer: "Non-contact (magnetic)" },
        { prompt: "A gun moves back when fired. Which law explains this?", answer: "Newton's third law (conservation of momentum)" },
        { prompt: "Why are knives sharpened?", answer: "A smaller area gives more pressure for the same force" },
        { prompt: "Two people pull a rope with 50 N and 30 N in opposite directions. Find the net force.", answer: "20 N towards the 50 N side" },
      ],
      pyqExampleId: "9f5c9437-75f3-40f3-bd2c-be7adc028f2d",
      traps: [
        {
          title: "Action and reaction cancel",
          body: "A horse pulls a cart and the cart pulls the horse back equally, yet the cart moves. Ask which body each force acts on before you add them.",
        },
        {
          title: "Gravity as a contact force",
          body: "The Earth pulls a falling apple without touching it. Gravity, magnetism and electric attraction are non-contact.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rms9fpfo-energy",
      name: "Conservation of energy",
      intuition:
        "Hold a ball up high: it has stored energy because of its height. Let it go and the stored energy turns into energy of motion as it speeds up. With no air to slow it, whatever potential energy it loses, it gains as kinetic energy, so the total never changes.",
      definition:
        "- **Law of conservation of energy**: energy can **neither be created nor destroyed**, only changed from one form to another.\n" +
        "- **Potential energy** (due to height) = mgh. **Kinetic energy** (due to motion) = ½mv².\n" +
        "- In a **free fall in vacuum**, PE falls and KE rises, but **PE + KE (total mechanical energy) stays constant**.\n" +
        "- The falling body's speed and momentum keep **increasing**.",
      formula: {
        label: "Potential and kinetic energy",
        latex: "PE = mgh \\qquad KE = \\tfrac{1}{2}mv^2 \\qquad PE + KE = \\text{constant}",
        symbols: [
          { symbol: "m", meaning: "mass in kg" },
          { symbol: "g", meaning: "acceleration due to gravity, about 10 m/s²" },
          { symbol: "h, v", meaning: "height and speed" },
        ],
      },
      authoredExample: {
        prompt: "A 2 kg ball is dropped from 5 m in vacuum. Find its kinetic energy just before it hits the ground. (g = 10 m/s²)",
        steps: [
          "PE at the top \\(= 2 \\times 10 \\times 5 = 100\\) J, and KE there is 0.",
          "At the ground all of it has turned into KE: 100 J.",
        ],
        answer: "100 J",
      },
      selfCheckExample: {
        prompt: "A falling ball has 60 J of PE and 40 J of KE at one point. What is its total energy halfway further down (no air)?",
        steps: ["The total stays the same."],
        answer: "100 J",
      },
      practiceSet: [
        { prompt: "Find the PE of a 3 kg box on a shelf 2 m high. (g = 10 m/s²)", answer: "60 J" },
        { prompt: "Find the KE of a 4 kg ball moving at 3 m/s.", answer: "18 J" },
        { prompt: "A bulb turns electrical energy into which forms?", answer: "Light and heat" },
        { prompt: "In a free fall, which grows: PE or KE?", answer: "KE" },
      ],
      pyqExampleId: "c41b8be3-5adf-478c-b9f1-b727d84f0cee",
      traps: [
        {
          title: "Energy gets used up",
          body: "Energy never disappears: a stopping car's energy turns into heat in the brakes. It changes form; the total stays.",
        },
        {
          title: "Kinetic energy stays the same in a fall",
          body: "The body speeds up all the way down, so its KE keeps growing while its PE shrinks.",
        },
      ],
    },
  ],
};

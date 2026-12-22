import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SC_MT_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Moving Things, People and Ideas",
  title: "Motion, force, energy and pressure",
  oneLineDefinition:
    "Moving things are described by distance, speed and graphs; a net force is needed to change their motion; work and energy are measured in joules; and the same force presses harder on a smaller area.",
  whyItMatters:
    "15 questions, all from Paper II, from six of the eight sittings: five from August 2023, five from the January and July 2024 sittings and five from the three 2026 sittings. The papers ask what an odometer measures and which graphs are straight lines, the time period of a pendulum, balanced and unbalanced forces (a box on a table, a falling feather, a ball at its highest point), work, energy and their units, and pressure and floating. Several are two-statement items that test whether a general rule really holds.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "c2smtmo-motion",
      name: "Distance, speed, graphs and the pendulum",
      intuition:
        "Speed tells how much distance is covered in each unit of time. A graph of the motion is a straight line only when the thing it plots changes by equal amounts in equal times.",
      definition:
        "- **Speed** = distance covered ÷ time taken. Its unit is m/s (or km/h). If the speed changes, the **average speed** = total distance ÷ total time.\n" +
        "- In a vehicle, the **odometer** measures the **distance** travelled and the **speedometer** shows the speed at that moment.\n" +
        "- **Distance-time graph**: a body at rest gives a straight line **parallel to the time axis**; uniform speed gives a **straight sloping line**; uniform acceleration gives a **curve**.\n" +
        "- **Velocity-time graph**: a body at rest gives a straight line **along the time axis**; uniform velocity a line parallel to the time axis; **uniform acceleration** a **straight sloping line**.\n" +
        "- A **simple pendulum** is a small heavy bob hung from a thread. One **oscillation** is the movement from one extreme to the other and back. The **time period** is the time for one oscillation; it depends on the **length** of the pendulum, **not on the mass** of the bob.",
      formula: {
        label: "Speed",
        latex: "\\text{speed} = \\frac{\\text{distance}}{\\text{time}}",
      },
      authoredExample: {
        prompt:
          "A bus covers 120 km in the first 3 hours of a journey and then 60 km in the next 1 hour. What is its average speed for the whole journey?",
        steps: [
          "Total distance = 120 + 60 = 180 km.",
          "Total time = 3 + 1 = 4 hours.",
          "Average speed = 180 ÷ 4 = 45 km/h.",
          "Do not average the two speeds (40 km/h and 60 km/h give 50 km/h): the bus spent longer at the lower speed.",
        ],
        answer: "45 km/h",
      },
      selfCheckExample: {
        prompt: "A pendulum makes 20 complete oscillations in 36 seconds. What is its time period?",
        steps: ["Time period = total time ÷ number of oscillations = 36 ÷ 20."],
        answer: "1.8 seconds",
      },
      practiceSet: [
        { prompt: "What does the distance-time graph of a body moving at uniform speed look like?", answer: "A straight sloping line" },
        { prompt: "A car moves at 54 km/h. What is its speed in m/s?", answer: "15 m/s", method: "54 × 1000 ÷ 3600" },
        { prompt: "A train covers 400 m in 25 s at uniform speed. What is its speed?", answer: "16 m/s" },
        { prompt: "Does the time period of a simple pendulum depend on the mass of its bob?", answer: "No. It depends on the length of the pendulum." },
      ],
      pyqExampleId: "67ddd852-2bc8-4879-853d-2e885f6b95b9",
      traps: [
        {
          title: "Odometer is distance, speedometer is speed",
          body: "Neither shows the average speed or the acceleration. The average speed must be worked out as total distance ÷ total time.",
        },
        {
          title: "Uniform acceleration curves the distance graph",
          body: "Under uniform acceleration the velocity-time graph is straight, but the distance-time graph is a curve. A body at rest gives straight lines on both.",
        },
        {
          title: "One oscillation covers the swing twice",
          body: "From one extreme to the other is only half an oscillation. A full oscillation goes there and back, so the bob covers twice the distance between the extremes.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2smtmo-force",
      name: "Force, balanced forces and momentum",
      intuition:
        "A body keeps doing what it is doing unless the forces on it fail to cancel. Gravity never switches off, even at the top of a throw.",
      definition:
        "- A **force** is a push or a pull. Forces that are **equal and opposite** are **balanced**: the body stays at rest or keeps moving at a constant velocity.\n" +
        "- An **unbalanced (net) force** changes the speed or the direction of motion, so it produces **acceleration**.\n" +
        "- **Newton's first law**: a body at rest stays at rest, and a moving body keeps moving with the same velocity, unless a net force acts. So **constant velocity means zero net force**.\n" +
        "- **Weight** = mass × g, acting downwards. On a table the table pushes up with an equal force.\n" +
        "- **Momentum** = mass × velocity. A **net force is needed to change momentum**, in size or in direction.\n" +
        "- For a ball thrown up, **gravity acts all the time**: the acceleration is g downwards while it rises, at the top and while it falls. At the highest point the velocity is zero for an instant, but the force is not.",
      table: {
        columns: ["Situation", "Forces", "Result"],
        rows: [
          {
            cells: ["Box lying on a table", "Weight down, equal push of the table up", "Balanced; the box stays at rest"],
            pyqExampleId: "5bca5c06-81bf-4e24-b03d-96d4863095af",
            noteAmber: "Paper II, January 2024: a pair of balanced forces, not 'no force'.",
          },
          {
            cells: ["Feather falling at constant velocity", "Weight balanced by air resistance", "Net force zero"],
            pyqExampleId: "d7f41c59-10de-47cd-868b-4094c2cd40b2",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["Ball at the top of its throw", "Gravity only", "Velocity zero for an instant; still accelerating downwards"] },
          {
            cells: ["Stone whirled in a circle at steady speed", "A force towards the centre", "Momentum changes direction, yet no work is done"],
            pyqExampleId: "1dbfb91a-45bc-4fdf-bef1-a129553166c3",
            noteAmber: "Paper II, 8 February 2026: changing momentum needs a net force, not work.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A car moves along a straight, level road at a steady 40 km/h. The engine pushes it forward with a force of 800 N. How large is the total of the friction and air resistance on it, and what is the net force?",
        steps: [
          "Steady speed in a straight line means constant velocity, so the net force is zero.",
          "So the backward forces must exactly balance the forward push of 800 N.",
        ],
        answer: "Friction and air resistance together are 800 N; the net force is zero",
      },
      practiceSet: [
        { prompt: "What is the net force on a body moving with constant velocity?", answer: "Zero" },
        { prompt: "What is the weight of a 2 kg bag? (g = 10 m/s²)", answer: "20 N, acting downwards" },
        { prompt: "What is the momentum of a 3 kg ball moving at 4 m/s?", answer: "12 kg m/s" },
        { prompt: "Can a body be at rest while forces act on it?", answer: "Yes, if the forces are balanced." },
      ],
      pyqExampleId: "68da554e-d84d-4f6b-b491-07ed1abc9c19",
      traps: [
        {
          title: "At rest is not 'no force'",
          body: "A box on a table has two forces on it that balance. 'No force acts on it' is wrong.",
        },
        {
          title: "Zero velocity is not zero force",
          body: "At the top of a throw the velocity is zero but gravity still acts. 'Net force is zero' there is the common mistake.",
        },
        {
          title: "Change of momentum needs force, not work",
          body: "In steady circular motion the momentum keeps changing direction, but the force is at right angles to the motion and does no work.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2smtmo-energy",
      name: "Work, energy and their units",
      intuition:
        "Work is done only when a force moves something along its own direction. Energy is the ability to do work: a moving body has it because it moves, a raised or squeezed body because of where or how it is held.",
      definition:
        "- **Work** = force × displacement in the direction of the force. Work is **zero** when there is **no displacement** (pushing a wall that does not move) or when the force is **at right angles** to the motion.\n" +
        "- **Kinetic energy** is the energy of motion. **Potential energy** is stored: by **height** (mass × g × height) or by **compressing or stretching** a spring. **Mechanical energy** = kinetic + potential.\n" +
        "- A body at rest at a height has potential energy but **zero momentum**, so it can have mechanical energy without momentum.\n" +
        "- A spring at its natural length, lying on the ground, has the **least** potential energy: it is neither deformed nor raised.\n" +
        "- **Units**: force in newtons (1 N = 1 kg m/s²); work and energy in **joules** (1 J = 1 N m = 1 kg m²/s² = 1 watt-second); **power** in watts (1 W = 1 J/s).",
      formula: {
        label: "Kinetic energy",
        latex: "KE = \\frac{1}{2} m v^2 = \\frac{p^2}{2m}",
        symbols: [
          { symbol: "m", meaning: "mass in kg" },
          { symbol: "v", meaning: "speed in m/s" },
          { symbol: "p", meaning: "momentum, m × v" },
        ],
      },
      authoredExample: {
        prompt:
          "A 2 kg ball rolls at 3 m/s. Find its momentum and its kinetic energy, and check the kinetic energy using the momentum.",
        steps: [
          "Momentum \\(p = mv = 2 \\times 3 = 6\\) kg m/s.",
          "\\(KE = \\frac{1}{2} m v^2 = \\frac{1}{2} \\times 2 \\times 3^2 = 9\\) J.",
          "Check: \\(\\frac{p^2}{2m} = \\frac{36}{4} = 9\\) J. The two agree.",
        ],
        answer: "Momentum 6 kg m/s; kinetic energy 9 J",
      },
      selfCheckExample: {
        prompt: "A 5 kg box is lifted straight up through 2 m (g = 10 m/s²). How much potential energy does it gain?",
        steps: ["Potential energy gained = m × g × h = 5 × 10 × 2."],
        answer: "100 J",
      },
      practiceSet: [
        { prompt: "A 0.5 kg ball moves at 4 m/s. What is its kinetic energy?", answer: "4 J", method: "\\(\\frac{1}{2} \\times 0.5 \\times 16\\)" },
        { prompt: "A body of mass 4 kg has a momentum of 8 kg m/s. What is its kinetic energy?", answer: "8 J", method: "\\(\\frac{p^2}{2m} = \\frac{64}{8}\\)" },
        { prompt: "What is 1 watt?", answer: "1 joule per second" },
        { prompt: "Does a spring store potential energy when it is compressed, when it is stretched, or both?", answer: "Both" },
      ],
      pyqExampleId: "21ae8a35-3874-495b-8517-237c25eb2a07",
      traps: [
        {
          title: "Force without work",
          body: "A force can act and still do zero work: on a wall that does not move, or at right angles to the motion. 'Every force does work' is false.",
        },
        {
          title: "Joule, newton and watt are different",
          body: "N m and kg m²/s² and W s are all joules (energy). kg m/s² is the newton (force) and J/s is the watt (power). An option pairing two of these is wrong.",
        },
        {
          title: "Energy without momentum",
          body: "A raised body at rest has potential energy but no momentum. Mechanical energy and momentum need not be zero together.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2smtmo-pressure",
      name: "Pressure and floating",
      intuition:
        "The same push hurts more through a pin point than through a palm, because it is spread over less area. A thing floats when it is lighter than the same volume of the liquid.",
      definition:
        "- **Pressure** = force ÷ area on which it acts. Its unit is the **pascal** (1 Pa = 1 N/m²).\n" +
        "- The **smaller the area**, the **greater the pressure** for the same force: a sharp knife, a pointed nail. A **larger area** lowers the pressure: wide straps on a school bag, broad tyres on heavy vehicles. A **blunt** knife has a larger area of contact, so it cuts badly.\n" +
        "- An object **floats** in a liquid if its **density is less** than the liquid's, and sinks if it is more.\n" +
        "- A floating object sinks until it displaces its own weight of liquid, so the **fraction under the liquid = density of object ÷ density of liquid**. It floats **higher in a denser liquid**.\n" +
        "- If an object floats in one liquid, it surely floats in any **denser** liquid; in a **less dense** liquid it may or may not.",
      formula: {
        label: "Pressure",
        latex: "P = \\frac{F}{A}",
        symbols: [
          { symbol: "P", meaning: "pressure in pascals" },
          { symbol: "F", meaning: "force in newtons" },
          { symbol: "A", meaning: "area in square metres" },
        ],
      },
      authoredExample: {
        prompt:
          "A box weighing 60 N can rest on its large face (area 0.2 m²) or on its small face (area 0.05 m²). Find the pressure it puts on the floor each way.",
        steps: [
          "On the large face: \\(P = 60 \\div 0.2 = 300\\) Pa.",
          "On the small face: \\(P = 60 \\div 0.05 = 1200\\) Pa.",
          "The force is the same, so the face with a quarter of the area gives four times the pressure.",
        ],
        answer: "300 Pa on the large face, 1200 Pa on the small face",
      },
      selfCheckExample: {
        prompt:
          "A solid has a density of 900 kg/m³. It is put first in kerosene (800 kg/m³) and then in water (1000 kg/m³). In which does it float?",
        steps: [
          "It is denser than kerosene (900 > 800), so it sinks in kerosene.",
          "It is less dense than water (900 < 1000), so it floats in water.",
        ],
        answer: "It floats in water and sinks in kerosene",
      },
      practiceSet: [
        { prompt: "A force of 50 N acts on an area of 0.25 m². What is the pressure?", answer: "200 Pa" },
        { prompt: "Why are school bags given wide straps?", answer: "A larger area lowers the pressure on the shoulders." },
        {
          prompt: "A block of density 600 kg/m³ floats in water of density 1000 kg/m³. What fraction of it is under water?",
          answer: "Three-fifths",
          method: "600 ÷ 1000",
        },
        { prompt: "What is the unit of pressure?", answer: "The pascal (N/m²)" },
      ],
      pyqExampleId: "d3c7c2cb-98fd-4898-ba3b-4aa4403205fa",
      traps: [
        {
          title: "Blunt means more area, less pressure",
          body: "A blunt knife cuts badly because its larger area of contact lowers the pressure. The force has not changed, and the pressure has not increased.",
        },
        {
          title: "Floating higher means a denser liquid",
          body: "An object with more of its volume above the surface is floating in the denser liquid, not the lighter one.",
        },
        {
          title: "'Surely' only towards the denser liquid",
          body: "Floating in a liquid guarantees floating in a denser one. For a less dense liquid the answer is 'may or may not'.",
        },
      ],
    },
  ],
};

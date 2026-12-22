import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_WE_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Work, Power and Energy Conversion",
  title: "Work, Power and Energy Conversion",
  oneLineDefinition:
    "Work is force times the distance moved along the force, energy is the ability to do work, power is how fast the work is done, and energy only ever changes from one form to another.",
  whyItMatters:
    "Five questions in the bank, from 5 of the 32 shifts (two in May, three in June), all EASY. One asks when work is negative, one what kinetic energy depends on, one which quantity is force times velocity, and two which energy changes into which. Four ideas cover all five.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rruween-work",
      name: "Work and its sign",
      intuition:
        "Push a stalled car and it rolls forward: your force did work on it. Push hard against a wall that does not move and you get tired, but in physics you did no work, because nothing moved. Work needs a force and a movement, and it counts only the part of the movement along the force.",
      definition:
        "- **Work** is done when a force moves an object. It is the force multiplied by the displacement along the direction of the force.\n" +
        "- If the force makes an angle \\(\\theta\\) with the displacement, only \\(F\\cos\\theta\\) acts along the motion.\n" +
        "- SI unit: the **joule** (J). One joule is the work done when a force of 1 N moves an object 1 m along the force. Work is a **scalar**: it has size but no direction.\n" +
        "- **Positive work** (\\(\\theta\\) from 0° up to 90°): the force helps the motion. A horse pulling a cart forward.\n" +
        "- **Zero work** (\\(\\theta = 90^\\circ\\), or no displacement at all): a porter carrying a load on his head while walking on level ground does no work against gravity; the Earth's pull does no work on a satellite moving round it in a circular orbit; a man pushing a wall that does not move does no work.\n" +
        "- **Negative work** (\\(\\theta\\) more than 90° up to 180°): the force opposes the motion. Friction on a sliding block, and gravity on a ball while it is rising.",
      formula: {
        label: "Work done by a force",
        latex: "W = F\\,s\\cos\\theta",
        symbols: [
          { symbol: "\\(W\\)", meaning: "work done (joule)" },
          { symbol: "\\(F\\)", meaning: "force (newton)" },
          { symbol: "\\(s\\)", meaning: "displacement (metre)" },
          { symbol: "\\(\\theta\\)", meaning: "angle between the force and the displacement" },
        ],
      },
      authoredExample: {
        prompt: "A girl pulls a toy cart 8 m along a level floor with a string. The string pulls with a force of 25 N at 60° to the floor. How much work does she do on the cart?",
        steps: [
          "Use \\(W = F\\,s\\cos\\theta\\) with \\(F = 25\\) N, \\(s = 8\\) m and \\(\\theta = 60^\\circ\\).",
          "\\(\\cos 60^\\circ = \\tfrac{1}{2}\\), so \\(W = 25 \\times 8 \\times \\tfrac{1}{2}\\).",
          "\\(W = 100\\) J. It is positive, because 60° is less than 90°.",
        ],
        answer: "100 J",
      },
      selfCheckExample: {
        prompt: "A wooden block slides 6 m across a rough table, and friction acts on it with a force of 4 N against its motion. How much work does friction do on the block?",
        steps: [
          "Friction points opposite to the motion, so \\(\\theta = 180^\\circ\\) and \\(\\cos 180^\\circ = -1\\).",
          "\\(W = 4 \\times 6 \\times (-1) = -24\\) J.",
        ],
        answer: "−24 J (negative work, because friction opposes the motion)",
      },
      practiceSet: [
        { prompt: "What is the SI unit of work?", answer: "The joule (J)" },
        { prompt: "A force of 50 N moves a crate 3 m in the direction of the force. How much work is done?", answer: "150 J" },
        { prompt: "A porter walks along a level platform with a suitcase on his head. How much work does he do against gravity on the suitcase?", answer: "Zero, because the force he applies (upward) is at 90° to the motion (along the ground)." },
        { prompt: "What is the sign of the work done by gravity on a ball while the ball is moving upward?", answer: "Negative, because gravity acts downward, opposite to the motion." },
        { prompt: "Is work a scalar or a vector quantity?", answer: "A scalar" },
      ],
      pyqExampleId: "c01e8ae2-0f0d-41c2-b8a0-8b738ee907d6",
      tricks: [
        {
          title: "Read the angle, then the sign",
          body:
            "Sort the options by angle before thinking: **below 90°** is positive work, **exactly 90°** is zero work, **above 90°** is negative work. Same direction is 0° (positive) and opposite directions is 180° (negative), so an option of each kind can be struck out at once.",
        },
      ],
      traps: [
        {
          title: "Perpendicular means zero work, not negative work",
          body:
            "At 90° the cosine is **zero**, so the work is zero. Work turns negative only once the angle passes 90°.",
        },
        {
          title: "Effort is not work",
          body:
            "Holding a heavy bag still, or pushing a wall that does not move, tires you out but does **no work**, because there is no displacement.",
        },
        {
          title: "Work has no direction",
          body:
            "Work is a **scalar**. Its minus sign tells you the force opposed the motion; it does not point anywhere.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruween-kinetic",
      name: "Kinetic and potential energy",
      intuition:
        "A moving cricket ball can knock over the stumps, and a stone held up high can crack a tile when it drops. Both can do work, so both have energy: the ball because it moves, the stone because of where it is.",
      definition:
        "- **Energy** is the ability to do work. Its SI unit is the same as that of work: the **joule**.\n" +
        "- **Kinetic energy** is the energy a body has because it is **moving**. It depends on the body's **mass** and its **speed**, and on nothing else (not its shape, size or colour).\n" +
        "- Kinetic energy grows with the **square** of the speed: double the speed and the kinetic energy becomes **four** times; double the mass and it only doubles.\n" +
        "- **Potential energy** is energy stored because of a body's **position** or **shape**. A body raised to height \\(h\\) stores \\(mgh\\); a stretched rubber band, a wound spring and a bent bow store **elastic** potential energy.\n" +
        "- **Work-energy theorem:** the work done by the net force on a body equals the change in its kinetic energy.",
      formula: {
        label: "Kinetic energy, potential energy and the work-energy theorem",
        latex: "KE = \\frac{1}{2}mv^2, \\qquad PE = mgh, \\qquad W_{\\text{net}} = \\frac{1}{2}mv^2-\\frac{1}{2}mu^2",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass (kg)" },
          { symbol: "\\(v\\)", meaning: "speed of the body (m/s), at the end in the theorem" },
          { symbol: "\\(u\\)", meaning: "speed of the body at the start (m/s)" },
          { symbol: "\\(g\\)", meaning: "acceleration due to gravity (about 9.8 m/s², taken as 10 m/s² in quick sums)" },
          { symbol: "\\(h\\)", meaning: "height above the chosen level (m)" },
        ],
      },
      authoredExample: {
        prompt: "A cyclist and her bicycle together have a mass of 60 kg and move at 5 m/s. Find their kinetic energy. What does it become if the speed rises to 10 m/s?",
        steps: [
          "\\(KE = \\tfrac{1}{2} m v^2 = \\tfrac{1}{2} \\times 60 \\times 5^2 = 30 \\times 25 = 750\\) J.",
          "At 10 m/s: \\(KE = \\tfrac{1}{2} \\times 60 \\times 10^2 = 30 \\times 100 = 3000\\) J.",
          "The speed doubled, so the kinetic energy became \\(2^2 = 4\\) times: \\(750 \\times 4 = 3000\\) J.",
        ],
        answer: "750 J, and 3,000 J at the doubled speed (four times as much)",
      },
      selfCheckExample: {
        prompt: "A 2 kg flower pot sits on a shelf 3 m above the floor. Taking g = 10 m/s², how much potential energy does it store compared with the floor?",
        steps: [
          "\\(PE = mgh = 2 \\times 10 \\times 3\\).",
          "\\(PE = 60\\) J.",
        ],
        answer: "60 J",
      },
      practiceSet: [
        { prompt: "A 4 kg ball moves at 3 m/s. What is its kinetic energy?", answer: "18 J" },
        { prompt: "The speed of a car becomes three times as large. How many times does its kinetic energy become?", answer: "Nine times" },
        { prompt: "What kind of energy does a wound spring of a toy car store?", answer: "Elastic potential energy" },
        { prompt: "A 5 kg box is lifted 2 m straight up. Taking g = 10 m/s², what potential energy does it gain?", answer: "100 J" },
        { prompt: "The net force on a body does 40 J of work on it. By how much does its kinetic energy change?", answer: "It rises by 40 J (work-energy theorem)." },
      ],
      pyqExampleId: "56739278-7e29-4f21-bff8-578a1ac7cd16",
      tricks: [
        {
          title: "Mass and speed, nothing more",
          body:
            "For any question on what kinetic energy depends on, the answer names **both mass and speed**. Shape, size, colour and the material of the body drop out at once, and so does any option with only one of the two.",
        },
      ],
      traps: [
        {
          title: "Doubling the speed does not double the kinetic energy",
          body:
            "Kinetic energy goes with the **square** of the speed, so twice the speed gives **four** times the kinetic energy. Twice the mass gives only twice.",
        },
        {
          title: "A body at rest has no kinetic energy",
          body:
            "Kinetic energy needs motion. A book lying on a high shelf has **potential** energy because of its height, but zero kinetic energy.",
        },
        {
          title: "A stretched rubber band stores energy because of its shape",
          body:
            "Its energy is **elastic potential energy**, stored by the change in shape. It is not kinetic energy until the band is let go and starts moving.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rruween-power",
      name: "Power: the rate of doing work",
      intuition:
        "Two boys carry the same bag of rice up the same stairs. They do the same work, but the one who runs up in half the time has twice the power. Power asks how fast the work is done.",
      definition:
        "- **Power** is the work done (or energy used) in unit time: \\(P = W/t\\).\n" +
        "- SI unit: the **watt** (W). One watt is one joule of work each second (1 W = 1 J/s). Larger units: 1 kilowatt (kW) = 1,000 W. Power is a **scalar**.\n" +
        "- **Horsepower** (hp) is an older unit of power: 1 hp = 746 W.\n" +
        "- Since work is force times distance, \\(P = Fs/t = F \\times v\\): a steady force times the speed it keeps up gives the power.\n" +
        "- The **kilowatt hour** (kWh) is a unit of **energy**, not power: it is the energy used by a 1 kW machine running for one hour. \\(1\\ \\text{kWh} = 3.6 \\times 10^{6}\\) J. The electricity bill's \"unit\" is 1 kWh.",
      formula: {
        label: "Power, and power as force times velocity",
        latex: "P = \\frac{W}{t} = F\\,v, \\qquad 1\\ \\text{kWh} = 3.6 \\times 10^{6}\\ \\text{J}, \\qquad 1\\ \\text{hp} = 746\\ \\text{W}",
        symbols: [
          { symbol: "\\(P\\)", meaning: "power (watt)" },
          { symbol: "\\(W\\)", meaning: "work done or energy used (joule)" },
          { symbol: "\\(t\\)", meaning: "time taken (second)" },
          { symbol: "\\(F\\)", meaning: "steady force (newton)" },
          { symbol: "\\(v\\)", meaning: "speed along the force (m/s)" },
        ],
      },
      authoredExample: {
        prompt: "A pump lifts 80 kg of water through a height of 5 m in 20 s. Taking g = 10 m/s², find the power of the pump.",
        steps: [
          "Work done = gain in potential energy \\(= mgh = 80 \\times 10 \\times 5 = 4000\\) J.",
          "\\(P = W/t = 4000 / 20 = 200\\) W.",
        ],
        answer: "200 W",
      },
      selfCheckExample: {
        prompt: "A tractor pulls a trailer with a steady force of 1,200 N at a steady speed of 4 m/s. What power does the tractor deliver?",
        steps: [
          "For a steady force at a steady speed, \\(P = F\\,v\\).",
          "\\(P = 1200 \\times 4 = 4800\\) W, which is 4.8 kW.",
        ],
        answer: "4,800 W (4.8 kW)",
      },
      practiceSet: [
        { prompt: "What is the SI unit of power?", answer: "The watt (W), which is one joule per second" },
        { prompt: "A machine does 3,000 J of work in 15 s. What is its power?", answer: "200 W" },
        { prompt: "How many watts make one horsepower?", answer: "746 W" },
        { prompt: "A 500 W heater runs for 4 hours. How much energy does it use, in kilowatt hours?", answer: "2 kWh (0.5 kW × 4 h)" },
        { prompt: "Is the kilowatt hour a unit of power or of energy?", answer: "Of energy (\\(1\\ \\text{kWh} = 3.6 \\times 10^{6}\\) J)" },
      ],
      pyqExampleId: "0a34741a-7d39-4b04-a028-8183772031f3",
      tricks: [
        {
          title: "Match the product to its quantity",
          body:
            "Four products of force are asked and they never change: force × distance is **work** (or energy), force × time is **impulse**, force ÷ area is **pressure**, force × velocity is **power**. Say the pair to yourself and pick the option it names.",
        },
      ],
      traps: [
        {
          title: "Force times velocity is power, not energy",
          body:
            "Energy and work are force × **distance**. Multiply force by **velocity** and you get work per second, which is **power**.",
        },
        {
          title: "The kilowatt hour measures energy",
          body:
            "The word \"kilowatt\" sits inside it, but a kWh is power multiplied by time, so it is a unit of **energy**: \\(3.6 \\times 10^{6}\\) J.",
        },
        {
          title: "More work does not always mean more power",
          body:
            "Power depends on the time too. A small motor doing a big job slowly can have **less** power than a strong man doing a small job fast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rruween-convert",
      name: "Conservation of energy and energy changes",
      intuition:
        "Switch on a torch and nothing is made out of nothing: energy that was locked in the cells comes out as light, with a little warmth. Every machine and every everyday event is energy moving from one form into another.",
      definition:
        "- **Law of conservation of energy:** energy can neither be created nor destroyed. It can only be changed from one form to another, and the total stays the same.\n" +
        "- The main forms: **kinetic**, **potential** (gravitational and elastic), **chemical** (in fuels, food and cells), **electrical**, **heat (thermal)**, **light**, **sound** and **nuclear**.\n" +
        "- Most changes also give out some **heat**, which is why a bulb or a motor gets warm. That heat is not lost energy; it is energy in a form we did not want.\n" +
        "- A swinging pendulum keeps trading the two kinds of mechanical energy: its **potential** energy is greatest at the ends of the swing, and its **kinetic** energy is greatest at the lowest point.\n" +
        "- **Speed move:** name the energy going **in** and the energy coming **out** of the device in the stem, then strike out every option with the wrong starting form. A cell or a battery always starts from **chemical** energy; anything plugged into the mains starts from **electrical** energy.",
      table: {
        columns: ["Device or event", "Energy going in", "Energy coming out"],
        rows: [
          { cells: ["Torch (flashlight) switched on", "Chemical (in the cells)", "Electrical, then light and heat in the bulb"], pyqExampleId: "e104fdf7-2fd6-4a7e-adbe-3139f8106244" },
          { cells: ["Stretched rubber band or bow let go", "Elastic potential", "Kinetic"], pyqExampleId: "44602a43-dd35-4d84-b581-b4b745bfcdc2" },
          { cells: ["Burning candle", "Chemical (in the wax)", "Light and heat"] },
          { cells: ["Electric fan or electric motor", "Electrical", "Kinetic (mechanical), with some heat and sound"] },
          { cells: ["Electric bulb", "Electrical", "Light and heat"] },
          { cells: ["Electric iron or room heater", "Electrical", "Heat"] },
          { cells: ["Generator or bicycle dynamo", "Kinetic (mechanical)", "Electrical"] },
          { cells: ["Hydroelectric power station", "Potential energy of stored water, then kinetic", "Electrical"] },
          { cells: ["Solar cell", "Light", "Electrical"] },
          { cells: ["Loudspeaker", "Electrical", "Sound"] },
          { cells: ["Microphone", "Sound", "Electrical"] },
          { cells: ["Photosynthesis in a green leaf", "Light", "Chemical (in food)"] },
          { cells: ["Ball falling from a height", "Potential", "Kinetic"] },
        ],
        caption: "In every row the total energy out equals the energy in; part of it usually leaves as heat.",
      },
      pyqExampleId: "e104fdf7-2fd6-4a7e-adbe-3139f8106244",
      selfCheckExample: {
        prompt: "In a hydroelectric power station, which form of energy of the water stored behind the dam is finally turned into electrical energy?",
        steps: [
          "The stored water is high up, so it has potential energy.",
          "As it falls, that becomes kinetic energy, which turns the turbine and the generator.",
        ],
        answer: "Its potential energy (through kinetic energy of the falling water)",
      },
      practiceSet: [
        { prompt: "What does the law of conservation of energy say?", answer: "Energy can neither be created nor destroyed; it only changes from one form to another." },
        { prompt: "Which energy change takes place in a solar cell?", answer: "Light energy into electrical energy" },
        { prompt: "Which energy change takes place in a microphone?", answer: "Sound energy into electrical energy" },
        { prompt: "In which form is the energy of an electric fan's moving blades?", answer: "Kinetic (mechanical) energy, which comes from electrical energy" },
        { prompt: "At which point of its swing does a simple pendulum have the most kinetic energy?", answer: "At the lowest point (the middle of the swing)" },
      ],
      tricks: [
        {
          title: "Find the source of the energy first",
          body:
            "A device running on **cells** starts from chemical energy; a device on the **mains** starts from electrical energy; anything raised up or stretched starts from **potential** energy. Fix the starting form and most options fall away.",
        },
      ],
      traps: [
        {
          title: "A candle and a torch are not the same chain",
          body:
            "A candle turns chemical energy **straight** into light and heat. A torch has an **electrical** step in between: chemical to electrical to light and heat.",
        },
        {
          title: "Energy is changed, never used up",
          body:
            "When a ball stops rolling its energy has not vanished. It has turned into **heat** (and a little sound) through friction. The total is the same.",
        },
        {
          title: "A fan starts from electrical energy, not chemical",
          body:
            "An electric fan turns **electrical** energy into the **kinetic** energy of its blades. Chemical energy is the start only for a device that runs on cells or burns a fuel.",
        },
      ],
    },
  ],
};

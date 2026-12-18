import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_GR_ESCAPE_NOTE: SubtopicNote = {
  subtopicName: "Escape Velocity",
  title: "Escape Velocity, Potential Energy and Satellites",
  oneLineDefinition:
    "Escape velocity is the initial velocity above which an object thrown upwards overcomes the earth's pull and never falls back; from conservation of energy it is √(2GM/R), about 11.2 km/s for the earth.",
  whyItMatters:
    "6 questions, all from board papers. The board asked to calculate the escape velocity on the moon (2023), to define escape velocity and free fall (2024), to explain escape velocity in detail (2025), whether the moon's escape velocity is less than the earth's (2025), an MCQ on its formula (2026), and the time a satellite 35780 km up takes for one revolution (2024).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1gr-energy",
      name: "The idea of escape velocity and gravitational potential energy",
      intuition:
        "Throw a ball harder and it goes higher. Since the earth's pull weakens with height, there is a speed at which the ball keeps going and never comes back. That speed is the escape velocity.",
      definition:
        "- A ball thrown up slows down, stops and falls back. Its **maximum height** is \\(\\dfrac{u^2}{2g}\\): the higher the initial velocity, the greater the height.\n" +
        "- g decreases as the ball goes higher, so the downward pull weakens. Above a particular initial velocity the ball **overcomes the earth's pull and escapes the earth forever**. This velocity is the **escape velocity**.\n" +
        "- The force of gravity becomes zero only at an **infinite distance**, so the escaping object comes to rest there and stays there.\n" +
        "- **Gravitational potential energy** is taken as **zero at infinite distance**; nearer the earth it is **negative**. At height h it is \\(-\\dfrac{GMm}{R+h}\\). The formula mgh works only when h is small compared with R.\n" +
        "- **On the surface:** kinetic energy \\(\\tfrac{1}{2}mv_{esc}^2\\), potential energy \\(-\\dfrac{GMm}{R}\\), total \\(E_1 = \\tfrac{1}{2}mv_{esc}^2 - \\dfrac{GMm}{R}\\). **At infinity:** both are zero, so \\(E_2 = 0\\).\n" +
        "- By **conservation of energy**, \\(E_1 = E_2\\), which gives \\(v_{esc} = \\sqrt{\\dfrac{2GM}{R}}\\).\n" +
        "- Spacecraft sent to the moon or other planets must start faster than the escape velocity.",
      table: {
        columns: ["Position", "Kinetic energy", "Potential energy", "Total energy"],
        rows: [
          {
            cells: ["On the earth's surface", "½ m v² (v = escape velocity)", "−GMm/R", "½ m v² − GMm/R"],
            pyqExampleId: "ecbe2525-cb98-4e94-adbb-6e5450f25959",
            noteAmber: "Board 2025 asked to explain escape velocity in detail.",
          },
          { cells: ["At infinite distance", "0", "0", "0"] },
          { cells: ["At height h", "Depends on the speed there", "−GMm/(R + h)", "Same as on the surface, by conservation of energy"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the gravitational potential energy of an object near the earth taken to be negative?",
        steps: [
          "At an infinite distance g is zero and the earth's force does not act, so the potential energy there is taken as zero.",
          "Potential energy increases as we go higher, so at any smaller distance it must be less than zero.",
        ],
        answer: "Because it is taken as zero at infinite distance and increases with height, so nearer the earth it is below zero",
      },
      practiceSet: [
        { prompt: "Define escape velocity.", answer: "The initial velocity above which an object thrown vertically upwards overcomes the earth's gravitational pull and escapes the earth forever" },
        { prompt: "At what distance does the earth's gravitational force become zero?", answer: "Only at an infinite distance" },
        { prompt: "Write the gravitational potential energy of an object of mass m at a height h above the earth.", answer: "\\(-\\dfrac{GMm}{R+h}\\)" },
      ],
      pyqExampleId: "ecbe2525-cb98-4e94-adbb-6e5450f25959",
      traps: [
        {
          title: "Taking potential energy as zero on the ground",
          body: "For escape velocity the zero of potential energy is at infinite distance. On the surface it is \\(-\\dfrac{GMm}{R}\\), not zero.",
        },
        {
          title: "An 'explain in detail' with only the formula",
          body: "Explain the ball thrown higher and higher, the weakening pull, the energies on the surface and at infinity, and then the formula with 11.2 km/s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-escape",
      name: "Calculating escape velocity",
      intuition:
        "The more massive and the more compact a planet is, the harder it is to leave. The moon is light, so leaving it needs only about a fifth of the speed needed to leave the earth.",
      definition:
        "- \\(v_{esc} = \\sqrt{\\dfrac{2GM}{R}}\\), where M and R are the mass and radius of the planet or moon.\n" +
        "- Using \\(GM = gR^2\\): \\(v_{esc} = \\sqrt{2gR}\\).\n" +
        "- For the earth: \\(\\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^{6}} = 11.2\\) km/s. For the moon it is about **2.37 km/s**, less than the earth's.\n" +
        "- The mass of the object does not appear: escape velocity is the same for a pebble and a rocket.\n" +
        "- Work in SI units, get the answer in m/s, then divide by 1000 for km/s.",
      formula: {
        label: "Escape velocity",
        latex: "v_{esc} = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR}",
        symbols: [
          { symbol: "\\(M\\)", meaning: "mass of the planet or moon" },
          { symbol: "\\(R\\)", meaning: "its radius" },
          { symbol: "\\(g\\)", meaning: "acceleration due to gravity on its surface" },
        ],
      },
      authoredExample: {
        prompt: "Find the escape velocity from the earth, taking g = 9.8 m/s² and the radius of the earth as \\(6.4 \\times 10^{6}\\) m.",
        steps: [
          "Given: \\(g = 9.8\\) m/s², \\(R = 6.4 \\times 10^{6}\\) m.",
          "Formula: \\(v_{esc} = \\sqrt{2gR}\\).",
          "Substitution: \\(v_{esc} = \\sqrt{2 \\times 9.8 \\times 6.4 \\times 10^{6}} = \\sqrt{125.44 \\times 10^{6}}\\).",
          "\\(v_{esc} = 11.2 \\times 10^{3}\\) m/s \\(= 11.2\\) km/s.",
        ],
        answer: "11.2 km/s",
      },
      selfCheckExample: {
        prompt: "A planet has the same radius as the earth but 4 times its mass. What is the escape velocity from it, if the earth's is 11.2 km/s?",
        steps: [
          "\\(v_{esc} \\propto \\sqrt{M}\\) when R is the same.",
          "\\(\\sqrt{4} = 2\\), so the escape velocity doubles.",
          "\\(2 \\times 11.2 = 22.4\\) km/s.",
        ],
        answer: "22.4 km/s",
      },
      practiceSet: [
        { prompt: "On a planet, g = 4 m/s² and the radius is \\(2 \\times 10^{6}\\) m. Find the escape velocity.", answer: "4000 m/s, that is 4 km/s" },
        { prompt: "Does the escape velocity depend on the mass of the object being launched?", answer: "No" },
        { prompt: "True or false: the escape velocity on the moon is more than that on the earth.", answer: "False; it is about 2.37 km/s against 11.2 km/s" },
      ],
      pyqExampleId: "68d2d4db-f61c-4de4-8cef-9243b9cf3930",
      traps: [
        {
          title: "Leaving out the 2",
          body: "The formula is \\(\\sqrt{\\dfrac{2GM}{R}}\\). \\(\\sqrt{\\dfrac{GM}{R}}\\) and \\(\\sqrt{\\dfrac{GM}{2R}}\\) are the wrong options in the board MCQ.",
        },
        {
          title: "Forgetting the square root",
          body: "\\(\\dfrac{2GM}{R}\\) is the escape velocity squared. Take the square root, then change m/s to km/s.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-orbit",
      name: "Time for one revolution of a satellite",
      intuition:
        "A satellite going round the earth covers one full circle each revolution. Divide the length of that circle by its speed and you get the time.",
      definition:
        "- A satellite moves along a circular orbit under the earth's gravity alone, so it is in free fall; it does not fall on the earth because of its velocity along the orbit.\n" +
        "- Radius of the orbit \\(r = R + h\\): the earth's radius plus the height of the satellite.\n" +
        "- Distance in one revolution \\(= 2\\pi r\\), so the period \\(T = \\dfrac{2\\pi r}{v}\\).\n" +
        "- Keep r and v in the same units (km and km/s give T in seconds).",
      formula: {
        label: "Period of a satellite",
        latex: "T = \\dfrac{2\\pi (R + h)}{v}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "radius of the earth" },
          { symbol: "\\(h\\)", meaning: "height of the satellite above the surface" },
          { symbol: "\\(v\\)", meaning: "speed of the satellite along its orbit" },
        ],
      },
      authoredExample: {
        prompt: "A satellite moves at 7.7 km/s in a circular orbit 400 km above the earth. Taking the radius of the earth as 6400 km and \\(\\pi = 3.14\\), find the time for one revolution.",
        steps: [
          "Given: \\(R = 6400\\) km, \\(h = 400\\) km, \\(v = 7.7\\) km/s.",
          "\\(r = R + h = 6800\\) km.",
          "Formula: \\(T = \\dfrac{2\\pi r}{v} = \\dfrac{2 \\times 3.14 \\times 6800}{7.7} = \\dfrac{42704}{7.7}\\).",
          "\\(T \\approx 5546\\) s, about 92 minutes.",
        ],
        answer: "About 5546 s (about 92 minutes)",
      },
      selfCheckExample: {
        prompt: "A satellite in an orbit of radius 7000 km takes 6000 s for one revolution. Taking \\(\\pi = 3.14\\), find its speed.",
        steps: [
          "\\(v = \\dfrac{2\\pi r}{T}\\).",
          "\\(v = \\dfrac{2 \\times 3.14 \\times 7000}{6000} = \\dfrac{43960}{6000}\\).",
          "\\(v \\approx 7.33\\) km/s.",
        ],
        answer: "About 7.33 km/s",
      },
      practiceSet: [
        { prompt: "Why does the moon not fall on the earth though the earth attracts it?", answer: "Because of its velocity along its orbit" },
        { prompt: "A satellite is 600 km above the earth (radius 6400 km). What is the radius of its orbit?", answer: "7000 km" },
        { prompt: "Write the distance a satellite covers in one revolution of an orbit of radius r.", answer: "\\(2\\pi r\\)" },
      ],
      pyqExampleId: "5685136a-256b-4404-8308-3204314e49b8",
      traps: [
        {
          title: "Using the height as the radius",
          body: "The orbit's radius is measured from the centre of the earth: add the earth's radius to the height first.",
        },
        {
          title: "Mixing km and m",
          body: "If r is in km, v must be in km/s; the time then comes out in seconds. Change to hours by dividing by 3600.",
        },
      ],
    },
  ],
};

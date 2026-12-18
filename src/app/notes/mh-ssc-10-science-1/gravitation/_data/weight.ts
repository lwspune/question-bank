import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_GR_WEIGHT_NOTE: SubtopicNote = {
  subtopicName: "Acceleration due to Gravity, Mass and Weight",
  title: "Mass, Weight and How g Changes",
  oneLineDefinition:
    "Mass is the amount of matter in an object and is the same everywhere; weight is the force with which the earth attracts it, W = mg, so it changes wherever g changes.",
  whyItMatters:
    "7 questions, three of them from board papers. The board asked for the scientific reason why weight changes from place to place though mass is constant (2020), to distinguish mass and weight (2025), and to complete the analogy mass : kilogram :: weight : newton (2026). The textbook items ask for the weight on the moon, the difference on Mars, the effect of a doubled g, and the matching table of units.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1gr-massweight",
      name: "Mass and weight distinguished",
      intuition:
        "Take a bag of rice to the moon. The rice inside is exactly the same, so its mass is unchanged. But the moon pulls on it far less than the earth does, so it weighs much less there.",
      definition:
        "- **Mass:** the **amount of matter** present in the object. SI unit **kg**. It is a **scalar**. Its value is the **same everywhere**, even on another planet. By Newton's first law it is the **measure of inertia**: higher the mass, higher the inertia.\n" +
        "- **Weight:** the **force with which the earth attracts** the object, \\(W = mg\\). Being a force, its SI unit is the **newton** and it is a **vector**, directed towards the centre of the earth.\n" +
        "- Since g is not the same everywhere, the weight of an object **changes from place to place** though its mass stays constant.\n" +
        "- In daily speech we say 'Rajeev's weight is 75 kg'; scientifically that is his **mass**. His weight is \\(75 \\times 9.8 = 735\\) N.\n" +
        "- Our weighing machines tell us the **mass**; the two-pan scale balances in shops **compare two weights**, that is, two masses.",
      table: {
        columns: ["Point", "Mass", "Weight"],
        rows: [
          {
            cells: ["Meaning", "Amount of matter in the object", "Force with which the earth attracts the object"],
            pyqExampleId: "0c8770a9-d25c-4975-9180-66cab26eb419",
            noteAmber: "Board 2025 asked to distinguish mass and weight.",
          },
          { cells: ["SI unit", "kilogram (kg)", "newton (N)"] },
          { cells: ["Type of quantity", "Scalar", "Vector, towards the centre of the earth"] },
          { cells: ["From place to place", "Same everywhere, even on another planet", "Changes, because g changes"] },
          { cells: ["Other point", "Measure of inertia", "W = mg"] },
        ],
      },
      selfCheckExample: {
        prompt: "An object is taken from the earth to Mars. Will its mass and its weight stay the same? Why?",
        steps: [
          "Mass is the amount of matter; nothing is added or removed, so the mass stays the same.",
          "Weight is mg, and the value of g on Mars is different from that on the earth, because every planet has a different mass and radius.",
          "So the weight changes.",
        ],
        answer: "Mass stays the same; weight changes because g on Mars is different",
      },
      practiceSet: [
        { prompt: "Is weight a scalar or a vector quantity?", answer: "A vector, directed towards the centre of the earth" },
        { prompt: "What is the weight of a 1 kg mass on the earth (g = 9.8 m/s²)?", answer: "9.8 N" },
        { prompt: "Which quantity is the measure of the inertia of an object?", answer: "Its mass" },
      ],
      pyqExampleId: "0c8770a9-d25c-4975-9180-66cab26eb419",
      traps: [
        {
          title: "Giving weight in kilograms",
          body: "Weight is a force, so its unit is the newton. A weight written in kg is a mass.",
        },
        {
          title: "A one-sided 'distinguish'",
          body: "Each point must be written for both mass and weight, side by side: meaning, unit, scalar or vector, and whether it changes.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-weightcalc",
      name: "Finding weight with W = mg",
      intuition:
        "Weight follows g. Where g is one sixth, as on the moon, the weight is one sixth too, but the mass does not move at all.",
      definition:
        "- \\(W = mg\\): weight in newton, mass in kg, g in m/s².\n" +
        "- On the moon, g is about **one sixth** of its value on the earth, so the weight is about one sixth. With the same force we can jump **6 times higher** on the moon.\n" +
        "- The mass is never divided by 6: it stays the same on the moon.\n" +
        "- Weight on another body follows from \\(g = \\dfrac{GM}{R^2}\\): \\(\\dfrac{W_{moon}}{W_{earth}} = \\dfrac{M_{moon}}{M_{earth}} \\times \\dfrac{R_{earth}^2}{R_{moon}^2}\\).\n" +
        "- If g itself doubled, every weight would double, so a heavy object would be twice as hard to pull along the floor.",
      formula: {
        label: "Weight",
        latex: "W = mg, \\qquad W_{moon} \\approx \\dfrac{W_{earth}}{6}",
      },
      authoredExample: {
        prompt: "A person weighs 750 N on the earth. The moon's mass is 1/81 of the earth's and its radius is 1/3.7 of the earth's. Find the person's weight on the moon.",
        steps: [
          "Given: \\(W_{earth} = 750\\) N, \\(\\dfrac{M_{earth}}{M_{moon}} = 81\\), \\(\\dfrac{R_{earth}}{R_{moon}} = 3.7\\).",
          "Formula: \\(W_{moon} = W_{earth} \\times \\dfrac{M_{moon}}{M_{earth}} \\times \\dfrac{R_{earth}^2}{R_{moon}^2}\\).",
          "Substitution: \\(W_{moon} = 750 \\times \\dfrac{1}{81} \\times (3.7)^2 = \\dfrac{750 \\times 13.69}{81}\\).",
          "\\(W_{moon} = 126.8\\) N, nearly one sixth of 750 N.",
        ],
        answer: "126.8 N",
      },
      selfCheckExample: {
        prompt: "A person weighs 600 N on the surface of the earth. What would the weight be at a distance of 2R from the centre of the earth, R being the earth's radius?",
        steps: [
          "g is proportional to \\(\\dfrac{1}{r^2}\\).",
          "At 2R, g becomes \\(\\dfrac{1}{2^2} = \\dfrac{1}{4}\\) of its surface value.",
          "Weight \\(= \\dfrac{600}{4} = 150\\) N.",
        ],
        answer: "150 N",
      },
      practiceSet: [
        { prompt: "An object has a mass of 12 kg. Find its weight on the moon, taking g on the earth as 9.8 m/s² and g on the moon as one sixth of it.", answer: "19.6 N" },
        { prompt: "Rajeev's mass is 75 kg. Find his weight on the earth (g = 9.8 m/s²).", answer: "735 N" },
        { prompt: "What happens to the mass of an object on the moon?", answer: "It stays the same as on the earth" },
      ],
      pyqExampleId: "855b1075-c531-447e-a380-6cb62944dbf9",
      traps: [
        {
          title: "Dividing the mass by 6",
          body: "On the moon only the weight becomes about one sixth. The mass stays the same.",
        },
        {
          title: "No unit on the weight",
          body: "Write N after every weight. A weight given as a bare number loses the unit mark.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1gr-weightvaries",
      name: "Why g, and so weight, changes from place to place",
      intuition:
        "g depends on how far you are from the centre of the earth. The earth is a little flattened, and you can climb up or dig down, so that distance, and with it g, is not the same everywhere.",
      definition:
        "- **Along the surface:** the earth is not exactly spherical. Because of its rotation it **bulges at the equator** and is **flatter at the poles**. So g is **highest at the poles (9.832 m/s²)** and **lowest at the equator (9.78 m/s²)**.\n" +
        "- **With height:** going up increases r, so g **decreases**. The change is negligible for small heights: an aeroplane 10 km up is at 6410 km instead of 6400 km from the centre.\n" +
        "- **With depth:** going inside, r decreases, but the part of the earth that pulls the object also decreases. Together, g **decreases** with depth and is **zero at the centre**.\n" +
        "- **On other bodies:** each planet and satellite has its own mass and radius, so its own g. On the moon g is about **1/6** of the earth's.\n" +
        "- **Scientific reason:** weight = mg. Mass is constant, but g changes from place to place, so weight changes from place to place.",
      table: {
        columns: ["Place", "Height above the surface", "g (m/s²)"],
        rows: [
          { cells: ["Surface of the earth (average)", "0 km", "9.8"] },
          { cells: ["Mount Everest", "8.8 km", "9.8"] },
          { cells: ["Highest man-made balloon", "36.6 km", "9.77"] },
          { cells: ["Typical weather satellite", "400 km", "8.7"] },
          { cells: ["Communication satellite", "35700 km", "0.225"] },
          {
            cells: ["Poles and equator", "On the surface", "9.832 at the poles, 9.78 at the equator"],
            pyqExampleId: "301c3fde-44a9-4f3c-bdda-9e382720c9e1",
            noteAmber: "Board 2020 asked the reason why weight changes from place to place though mass is constant.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why is the value of g greater at the poles than at the equator?",
        steps: [
          "The earth bulges at the equator and is flatter at the poles, so its radius is largest at the equator.",
          "\\(g = \\dfrac{GM}{R^2}\\) falls as R grows.",
          "So g is greatest at the poles, where R is smallest.",
        ],
        answer: "The radius of the earth is smallest at the poles, so g is largest there",
      },
      practiceSet: [
        { prompt: "Where on the earth's surface is g the lowest, and what is its value?", answer: "At the equator, 9.78 m/s²" },
        { prompt: "What is the value of g at the height of a typical weather satellite (400 km)?", answer: "8.7 m/s²" },
        { prompt: "Does g increase or decrease as we go deep inside the earth?", answer: "It decreases, and becomes zero at the centre" },
      ],
      pyqExampleId: "301c3fde-44a9-4f3c-bdda-9e382720c9e1",
      traps: [
        {
          title: "A reason that states the fact only",
          body: "Saying 'weight changes' is not a reason. Give the principle: W = mg, mass is constant but g changes from place to place, so W changes.",
        },
        {
          title: "Thinking g rises as we go deeper",
          body: "r falls, but the mass that pulls also falls, and the result is that g decreases with depth, down to zero at the centre.",
        },
      ],
    },
  ],
};

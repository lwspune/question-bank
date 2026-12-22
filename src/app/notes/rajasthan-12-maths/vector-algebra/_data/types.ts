import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_MA_VA_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Vectors",
  title: "Types of Vectors",
  oneLineDefinition:
    "A scalar has a size only, a vector has a size and a direction, and the kinds of vectors are names for how two arrows compare in length and line.",
  whyItMatters:
    "1 question, a 2026 MCQ: pick the vector quantity from time, volume, force and speed. Force is the only one of the four that needs a direction to describe it.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjmva-quantity",
      name: "Scalar quantities and vector quantities",
      intuition:
        "Ask one question about the quantity: does it make sense to say which way? A bag weighs 3 kg, and no direction is needed, but you push a door with some force in some direction. If the direction changes the result, the quantity is a vector.",
      definition:
        "- A **scalar** is a quantity fixed by one real number, its magnitude. Length, mass, time, distance, speed, area, volume, temperature and work are scalars.\n" +
        "- A **vector** is a quantity that has both magnitude and direction. Displacement, velocity, acceleration, force, weight and momentum are vectors.\n" +
        "- Speed and velocity are a pair to remember: speed is only how fast, velocity is how fast and which way.",
      table: {
        columns: ["Quantity", "Type", "Reason"],
        rows: [
          {
            cells: ["Force", "Vector", "A push or pull acts in a definite direction"],
            pyqExampleId: "69f68262-1656-4f17-8841-b8e3e7a8231d",
            noteAmber: "Board 2026 asked which of time, volume, force and speed is a vector. Force is the answer.",
          },
          { cells: ["Displacement", "Vector", "It is the straight move from start to finish, with its direction"] },
          { cells: ["Weight", "Vector", "It is a force that always points towards the centre of the earth"] },
          { cells: ["Velocity", "Vector", "Speed together with the direction of motion"] },
          { cells: ["Speed", "Scalar", "Only the rate of motion, with no direction"] },
          { cells: ["Time", "Scalar", "A number of seconds; it has no direction"] },
          { cells: ["Volume", "Scalar", "The space a body fills, a number of cubic units"] },
          { cells: ["Work done", "Scalar", "A number of joules, even though force and displacement are vectors"] },
        ],
        caption: "If you can sensibly ask which way, it is a vector. If one number says it all, it is a scalar.",
      },
      pyqExampleId: "69f68262-1656-4f17-8841-b8e3e7a8231d",
      practiceSet: [
        { prompt: "Is momentum a scalar or a vector quantity?", answer: "A vector: it has the direction of the velocity" },
        { prompt: "Is density a scalar or a vector quantity?", answer: "A scalar: one number per unit volume, with no direction" },
        { prompt: "Classify 40 km per hour towards the west.", answer: "A vector, since it gives a direction as well as a size (it is a velocity)" },
      ],
      traps: [
        {
          title: "Taking speed for velocity",
          body: "Speed and velocity have the same unit, so a hurried student calls both vectors. Speed has no direction, so it is a scalar; only velocity is a vector.",
        },
        {
          title: "Calling work a vector",
          body: "Work comes from a force and a displacement, which are both vectors, but work itself is a scalar. It is measured by one number of joules.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjmva-kinds",
      name: "Magnitude and the kinds of vectors",
      intuition:
        "Draw a vector as an arrow. Its length is the magnitude, and in space you get that length by Pythagoras on all three components. Once you know lengths and lines, each kind of vector is just a way of comparing two arrows.",
      definition:
        "- A directed line segment \\(\\overrightarrow{AB}\\) is a vector with **initial point** A and **terminal point** B. Its length \\(|\\overrightarrow{AB}|\\) is its **magnitude**, which is never negative.\n" +
        "- **Zero vector** \\(\\vec{0}\\): initial and terminal points coincide; magnitude 0 and no fixed direction.\n" +
        "- **Unit vector**: magnitude exactly 1, written with a cap, as \\(\\hat{a}\\).\n" +
        "- **Coinitial vectors**: two or more vectors with the same initial point.\n" +
        "- **Collinear vectors**: parallel to the same line, whatever their magnitudes and directions.\n" +
        "- **Equal vectors**: same magnitude and same direction, wherever they start.\n" +
        "- **Negative of a vector**: same magnitude, opposite direction, so \\(\\overrightarrow{BA} = -\\overrightarrow{AB}\\).",
      formula: {
        label: "Magnitude of a vector",
        latex: "\\vec{a} = x\\hat{i} + y\\hat{j} + z\\hat{k} \\;\\Rightarrow\\; |\\vec{a}| = \\sqrt{x^2 + y^2 + z^2}",
      },
      authoredExample: {
        prompt: "Find the magnitude of \\(\\vec{p} = 6\\hat{i} + 2\\hat{j} - 9\\hat{k}\\).",
        steps: [
          "Square the components: \\(36\\), \\(4\\) and \\(81\\).",
          "Add them: \\(36 + 4 + 81 = 121\\).",
          "Take the positive square root: \\(|\\vec{p}| = \\sqrt{121} = 11\\).",
        ],
        answer: "\\(|\\vec{p}| = 11\\)",
      },
      selfCheckExample: {
        prompt: "Find the magnitude of \\(\\vec{q} = -\\hat{i} + 4\\hat{j} + 8\\hat{k}\\).",
        steps: ["\\(1 + 16 + 64 = 81\\), and \\(\\sqrt{81} = 9\\)."],
        answer: "9",
      },
      practiceSet: [
        { prompt: "Is \\(\\dfrac{3}{5}\\hat{i} - \\dfrac{4}{5}\\hat{k}\\) a unit vector?", answer: "Yes: \\(\\dfrac{9}{25} + \\dfrac{16}{25} = 1\\)" },
        { prompt: "Name the vector whose initial and terminal points are the same point.", answer: "The zero (null) vector \\(\\vec{0}\\)" },
        { prompt: "Are \\(\\vec{u}\\) and \\(-2\\vec{u}\\) collinear, equal, or neither?", answer: "Collinear but not equal: they lie along one line but differ in length and direction" },
      ],
      traps: [
        {
          title: "A negative magnitude",
          body: "The minus signs vanish when the components are squared, so a magnitude is never negative. \\(|-5\\hat{j}|\\) is 5, not \\(-5\\).",
        },
        {
          title: "Same length, so the same vector",
          body: "Two arrows of equal length are equal vectors only if they also point the same way. \\(\\vec{u}\\) and \\(-\\vec{u}\\) have one length but are different vectors.",
        },
      ],
    },
  ],
};

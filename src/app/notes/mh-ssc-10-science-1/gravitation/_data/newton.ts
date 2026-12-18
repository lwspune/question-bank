import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_GR_NEWTON_NOTE: SubtopicNote = {
  subtopicName: "Newton's Universal Law of Gravitation",
  title: "Centripetal Force and Newton's Law of Gravitation",
  oneLineDefinition:
    "Every object in the universe attracts every other object with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them: F = Gm₁m₂/d².",
  whyItMatters:
    "6 questions, four of them from board papers. The board asked for the force when the distance becomes 3d (2019), to state the law and say how the force changes when the distance is tripled or one mass is doubled (2024), to match weight, g and G with their units and properties (2026), and an MCQ naming the centripetal force (2026). The two textbook items are calculations of a force and of the mass of the Sun.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss1gr-centripetal",
      name: "Circular motion and centripetal force",
      intuition:
        "Whirl a stone tied to a string and you feel your hand pulling it inwards all the time. Let go and the stone flies off in a straight line along the tangent. The inward pull is what keeps it on the circle.",
      definition:
        "- A force acts on any object moving along a circle, and it is **directed towards the centre** of the circle. This is the **centripetal force**. 'Centripetal' means **centre seeking**.\n" +
        "- When the force stops (the string is released), the object flies off along the **tangent** to the circle, because that is the direction of its velocity at that instant. A 5 rupee coin on a rotating disc flies off the same way.\n" +
        "- For an object of mass m moving with speed v on a circle of radius r: \\(F = \\dfrac{mv^2}{r}\\).\n" +
        "- In one revolution the object covers the perimeter \\(2\\pi r\\) in the period T, so \\(v = \\dfrac{2\\pi r}{T}\\).\n" +
        "- The moon goes round the earth because the **earth attracts it**; the planets go round the Sun because the **Sun attracts them**. The moon does not fall on the earth because of its velocity along the orbit.",
      formula: {
        label: "Centripetal force",
        latex: "F = \\dfrac{mv^2}{r}, \\qquad v = \\dfrac{2\\pi r}{T}",
        symbols: [
          { symbol: "\\(m\\)", meaning: "mass of the moving object" },
          { symbol: "\\(v\\)", meaning: "its speed" },
          { symbol: "\\(r\\)", meaning: "radius of the circle" },
        ],
      },
      authoredExample: {
        prompt: "A stone of mass 0.5 kg moves on a circle of radius 2 m with a speed of 4 m/s. Find the centripetal force on it.",
        steps: [
          "Given: \\(m = 0.5\\) kg, \\(v = 4\\) m/s, \\(r = 2\\) m.",
          "Formula: \\(F = \\dfrac{mv^2}{r}\\).",
          "Substitution: \\(F = \\dfrac{0.5 \\times 4^2}{2} = \\dfrac{0.5 \\times 16}{2}\\).",
          "\\(F = 4\\) N, directed towards the centre.",
        ],
        answer: "4 N towards the centre",
      },
      selfCheckExample: {
        prompt: "A stone tied to a string is whirled in a circle and the string is suddenly let go. In which direction does the stone move?",
        steps: [
          "Once the string is released, no force pulls the stone towards the centre.",
          "It keeps the velocity it had at that instant, which is along the tangent.",
        ],
        answer: "In a straight line along the tangent to the circle",
      },
      practiceSet: [
        { prompt: "What does the word centripetal mean?", answer: "Centre seeking" },
        { prompt: "A body of mass 2 kg moves at 3 m/s on a circle of radius 1.5 m. Find the centripetal force.", answer: "12 N" },
        { prompt: "Which force keeps the moon moving round the earth?", answer: "The gravitational force of the earth, acting as the centripetal force" },
      ],
      pyqExampleId: "9ae6c795-9561-4a44-9e3b-c115d578ec78",
      traps: [
        {
          title: "Choosing centrifugal force",
          body: "The force towards the centre is the centripetal force. 'Centrifugal' is a distractor in the board MCQ; the book does not use it.",
        },
        {
          title: "The stone flying outwards along the radius",
          body: "A released stone moves along the tangent at the point of release, not straight out from the centre.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-law",
      name: "Newton's universal law of gravitation",
      intuition:
        "Every two objects pull on each other. More mass means a bigger pull; more distance means a much smaller pull, because the force falls with the square of the distance.",
      definition:
        "- **Law:** every object in the Universe attracts every other object with a definite force. This force is **directly proportional to the product of the masses** of the two objects and **inversely proportional to the square of the distance** between them.\n" +
        "- \\(F \\propto \\dfrac{m_1 m_2}{d^2}\\), so \\(F = \\dfrac{G m_1 m_2}{d^2}\\), where G is the **universal gravitational constant**.\n" +
        "- If the mass of one object is **doubled**, the force **doubles**. If the distance is **doubled**, the force becomes **one fourth**.\n" +
        "- For spherical bodies the force acts along the line joining their **centres**, and d is the distance between the centres. For irregular bodies, use the line joining their **centres of mass**.\n" +
        "- **Centre of mass:** the point, inside or outside the object, at which its whole mass can be taken to be concentrated. For a uniform sphere it is the geometrical centre.\n" +
        "- The gravitational force is much weaker than other forces in nature, but it controls the Universe because planets and stars have huge masses.",
      formula: {
        label: "Newton's law of gravitation",
        latex: "F = \\dfrac{G m_1 m_2}{d^2}",
        symbols: [
          { symbol: "\\(m_1, m_2\\)", meaning: "masses of the two objects" },
          { symbol: "\\(d\\)", meaning: "distance between their centres" },
          { symbol: "\\(G\\)", meaning: "universal gravitational constant" },
        ],
      },
      authoredExample: {
        prompt: "The distance between two objects is made 4 times and the mass of one of them is made 8 times. How does the gravitational force change?",
        steps: [
          "\\(F \\propto \\dfrac{m_1 m_2}{d^2}\\).",
          "The mass factor multiplies F by 8.",
          "The distance factor divides F by \\(4^2 = 16\\).",
          "New force \\(= \\dfrac{8}{16}F = \\dfrac{F}{2}\\).",
        ],
        answer: "It becomes half",
      },
      selfCheckExample: {
        prompt: "The distance between two masses is halved while the masses stay the same. What happens to the force between them?",
        steps: [
          "\\(F \\propto \\dfrac{1}{d^2}\\).",
          "Halving d makes \\(d^2\\) one fourth.",
          "So the force becomes four times.",
        ],
        answer: "Four times the original force",
      },
      practiceSet: [
        { prompt: "Both masses are doubled and the distance is also doubled. What happens to the force?", answer: "It stays the same" },
        { prompt: "The distance between two bodies becomes 5 times. What fraction of the force remains?", answer: "One twenty-fifth" },
        { prompt: "Between which two points is d measured for two spheres?", answer: "Between their centres" },
      ],
      pyqExampleId: "65ad01eb-889b-470d-b966-e02b015931a8",
      traps: [
        {
          title: "Dividing by d instead of d squared",
          body: "The force falls with the SQUARE of the distance. Making the distance four times makes the force one sixteenth, not one fourth.",
        },
        {
          title: "Measuring d between the surfaces",
          body: "For two spheres, d is the distance between their centres, not the gap between their surfaces.",
        },
        {
          title: "Stating the law without 'product' and 'square'",
          body: "Full marks need both halves: directly proportional to the product of the masses, inversely proportional to the square of the distance.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ss1gr-calc",
      name: "Calculating the gravitational force",
      intuition:
        "Between two people the pull is tiny, so small you never notice it. Between the earth and the moon it is enormous, because their masses are enormous.",
      definition:
        "- Write the given values in **SI units**: masses in kg, distance in metres. Change km to m by multiplying by \\(10^3\\).\n" +
        "- Put them into \\(F = \\dfrac{G m_1 m_2}{d^2}\\) with \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\) (or the value the question gives).\n" +
        "- Handle the numbers and the powers of 10 separately, then combine them.\n" +
        "- To find an unknown mass, rearrange first: \\(M = \\dfrac{F d^2}{G m}\\).\n" +
        "- The book's example: two people of 75 kg and 80 kg sitting 1 m apart attract each other with only \\(4.002 \\times 10^{-7}\\) N, while the earth pulls the 75 kg person with about 733 N.",
      formula: {
        label: "Force and unknown mass",
        latex: "F = \\dfrac{G m_1 m_2}{d^2}, \\qquad M = \\dfrac{F d^2}{G m}",
      },
      authoredExample: {
        prompt: "Mahendra (75 kg) and Virat (80 kg) sit 1 m apart. Find the gravitational force between them. \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\).",
        steps: [
          "Given: \\(m_1 = 75\\) kg, \\(m_2 = 80\\) kg, \\(d = 1\\) m.",
          "Formula: \\(F = \\dfrac{G m_1 m_2}{d^2}\\).",
          "Substitution: \\(F = \\dfrac{6.67 \\times 10^{-11} \\times 75 \\times 80}{1^2}\\).",
          "\\(6.67 \\times 6000 = 40020\\), so \\(F = 40020 \\times 10^{-11} = 4.002 \\times 10^{-7}\\) N.",
        ],
        answer: "\\(4.002 \\times 10^{-7}\\) N",
      },
      selfCheckExample: {
        prompt: "Two balls of 50 kg each are placed with their centres 0.5 m apart. Find the gravitational force between them. \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\).",
        steps: [
          "\\(F = \\dfrac{6.67 \\times 10^{-11} \\times 50 \\times 50}{(0.5)^2}\\).",
          "\\(\\dfrac{2500}{0.25} = 10000\\).",
          "\\(F = 6.67 \\times 10^{-11} \\times 10^4 = 6.67 \\times 10^{-7}\\) N.",
        ],
        answer: "\\(6.67 \\times 10^{-7}\\) N",
      },
      practiceSet: [
        { prompt: "What is the gravitational force between two masses of 1 kg each kept 1 m apart?", answer: "\\(6.67 \\times 10^{-11}\\) N, equal to G" },
        { prompt: "Two equal masses 1 m apart attract each other with \\(6.67 \\times 10^{-9}\\) N. Find each mass. \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\).", answer: "10 kg" },
        { prompt: "Find the gravitational force of the earth on a 75 kg man on its surface. Mass of the earth \\(6 \\times 10^{24}\\) kg, radius \\(6.4 \\times 10^6\\) m, \\(G = 6.67 \\times 10^{-11}\\ \\text{N m}^2/\\text{kg}^2\\).", answer: "About 733 N" },
      ],
      pyqExampleId: "70e53cfe-52b9-4a26-a80a-576f4a134e1d",
      traps: [
        {
          title: "Leaving the distance in km",
          body: "G is in N m²/kg², so the distance must be in metres. A distance left in km makes the answer a million times too big.",
        },
        {
          title: "Not squaring the distance",
          body: "Square the whole distance, both the number and its power of 10: \\((2 \\times 10^{5})^2 = 4 \\times 10^{10}\\).",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1gr-units",
      name: "G, g, mass and weight: units and properties",
      intuition:
        "Four quantities in this chapter look alike on paper. Each one has its own unit and its own special property, and the board likes to mix them up and ask you to sort them.",
      definition:
        "- **G** is the gravitational force between two masses of **1 kg kept 1 m apart**. It was first measured by **Henry Cavendish**; its value is \\(6.673 \\times 10^{-11}\\ \\text{N m}^2\\ \\text{kg}^{-2}\\). It is the **same in the entire universe**.\n" +
        "- Unit of G: from \\(G = \\dfrac{F d^2}{m_1 m_2}\\), the unit is \\(\\dfrac{\\text{N} \\times \\text{m}^2}{\\text{kg}^2} = \\text{N m}^2\\ \\text{kg}^{-2}\\).\n" +
        "- **g**, the acceleration due to gravity, is measured in **m/s²**; it is **zero at the centre** of the earth.\n" +
        "- **Mass** is measured in **kg** and is the **measure of inertia**. **Weight** is a force, measured in **newton (N)**, and it **depends on height** (changes from place to place).",
      table: {
        columns: ["Quantity", "SI unit", "Property"],
        rows: [
          { cells: ["Mass", "kg", "Measure of inertia"] },
          { cells: ["Weight", "N", "Changes from place to place; depends on height"] },
          { cells: ["Acceleration due to gravity", "m/s²", "Zero at the centre of the earth"] },
          {
            cells: ["Gravitational constant", "N m²/kg²", "Same in the entire universe"],
            pyqExampleId: "2bc29d1e-942c-49ca-8601-71021c0d4591",
            noteAmber: "Board 2026 asked to match weight, g and G with their units and properties.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Show that the SI unit of G is N m² kg⁻².",
        steps: [
          "From \\(F = \\dfrac{G m_1 m_2}{d^2}\\), \\(G = \\dfrac{F d^2}{m_1 m_2}\\).",
          "Unit of G \\(= \\dfrac{\\text{N} \\times \\text{m}^2}{\\text{kg} \\times \\text{kg}}\\).",
        ],
        answer: "N m² kg⁻²",
      },
      practiceSet: [
        { prompt: "Who first measured the value of G?", answer: "Henry Cavendish" },
        { prompt: "Which quantity in this chapter has the same value everywhere in the universe?", answer: "The gravitational constant G" },
        { prompt: "Mass : kg :: weight : ?", answer: "Newton (N)" },
      ],
      pyqExampleId: "2bc29d1e-942c-49ca-8601-71021c0d4591",
      traps: [
        {
          title: "Mixing up G and g",
          body: "Capital G is the universal constant, the same everywhere, in N m²/kg². Small g is an acceleration in m/s² that changes from place to place.",
        },
        {
          title: "A matching row half done",
          body: "Each row needs the quantity, its unit and its property. A row with the right unit but the wrong property earns nothing.",
        },
      ],
    },
  ],
};

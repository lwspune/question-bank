/**
 * Per-exam chapter order for the print books, where the notes order and the
 * bank's order_index do not give a teaching order. An exam listed here must
 * name EVERY chapter of each listed subject (lib orderChapters refuses a gap).
 * Exams not listed print in notes order, then order_index, then name.
 */
export const CHAPTER_ORDER: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>> = {
  // SPI (2026-12-20): ingestion left order_index tied, and the notes were written
  // in no teaching order. Simplest topics first, the way a teacher sets them.
  spi: {
    Mathematics: [
      "Number System", "Surds, Indices and Simplification", "Algebraic Identities and Simplification", "Polynomials",
      "Linear Equations", "Quadratic Equations", "Sequence and Series", "Sets",
      "Ratio, Proportion and Variation", "Percentage, Profit and Loss", "Simple and Compound Interest", "Averages",
      "Time and Work", "Time, Speed and Distance",
      "Lines, Angles and Polygons", "Triangles", "Quadrilaterals", "Circles", "Coordinate Geometry",
      "Mensuration 2D", "Mensuration 3D", "Trigonometric Ratios and Identities", "Heights and Distances",
      "Statistics", "Data Interpretation", "Probability",
    ],
    Reasoning: [
      "Series", "Analogy", "Classification", "Coding-Decoding", "Mathematical Operations", "Arithmetic Reasoning",
      "Order, Ranking and Arrangement", "Direction Sense", "Blood Relations", "Calendar and Clock", "Venn Diagrams",
      "Figure Counting", "Dice and Cubes",
    ],
    English: [
      "Grammar", "Spotting Errors", "Fill in the Blanks", "Vocabulary", "Idioms and Phrases",
      "Sentence Rearrangement", "Reading Comprehension",
    ],
    Physics: [
      "Units, Measurement and Dimensions", "Kinematics and Motion", "Laws of Motion and Forces", "Work, Energy and Power",
      "Gravitation", "Fluid Mechanics and Properties of Matter", "Heat and Thermodynamics", "Oscillations and Waves",
      "Sound", "Light and Optics", "Electricity and Magnetism", "Modern Physics", "Energy Sources",
    ],
    Chemistry: [
      "Matter and Its States", "Atomic Structure and Periodic Classification", "Chemical Bonding",
      "Mole Concept and Stoichiometry", "Chemical Reactions", "Acids, Bases and Salts", "Metals and Non-Metals",
      "Hydrogen and Water", "Carbon and Its Compounds", "Chemistry in Everyday Life", "Industrial and Applied Chemistry",
    ],
    Biology: [
      "Cell Biology", "Biochemistry", "Biodiversity and Classification", "Plant Biology", "Human Physiology",
      "Reproduction", "Genetics and Evolution", "Microbiology and Disease", "Ecology and Environment",
    ],
    Geography: [
      "Earth's Structure, Landforms and Geological Time", "Climatology, Atmosphere and Weather",
      "World and Human Geography", "Indian Geography — Physical Features",
      "Indian Geography — Economy, Resources and Transport", "Maharashtra Geography",
    ],
    History: ["Ancient India", "Modern India", "History of Maharashtra", "World History"],
    Polity: [
      "Indian Constitution — Making, Foundation and Amendments", "Fundamental Rights, DPSP and Local Governance",
      "Government Structure — Parliament, Judiciary and Constitutional Bodies",
      "World Polity, Democracy and International Relations",
    ],
    Economics: ["Indian Economy"],
    "General Knowledge": [
      "Defence and Armed Forces", "National Events, Persons and India General Knowledge",
      "International Affairs and Relations", "Awards, Honours, Books and Culture", "Science and Technology",
      "Environment, Ecology and Energy", "Government Schemes, Policy and Governance",
    ],
  },
};

/** Subject order where an exam has no mock blueprint to take it from. */
export const SUBJECT_ORDER: Readonly<Record<string, readonly string[]>> = {};

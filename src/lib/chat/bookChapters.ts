/**
 * The textbook's own chapter numbers, for V (2026-12-21). In 14 days 19
 * students asked V for "chapter 4" or "biology 2nd chapter", and V answered
 * "we don't keep chapter numbers".
 *
 * WHY A LIST AND NOT chapters.order_index: the stored order is the book's for
 * most board subjects, but not all (Maharashtra Class 9 Science's is not), and
 * several subjects hold chapters the book does not (an [Outdated] chapter, PYQ
 * chapters after the book's last). So only the books below, each checked on
 * 2026-12-21 against its source (the lane's per-chapter PDF names or page
 * ranges: scripts/stateboard, mh-sb-11, mh-sb-9, mh-ssc-10-text; NCERT's
 * numbering for CBSE), get numbers. A book in two parts that each start at
 * chapter 1 (Maharashtra Maths) is two parts here, so "chapter 4" names both.
 *
 * Names are the DB's chapter names exactly; tests/chat-book-chapters-live.test.ts
 * (prod-contract, daily) fails when one is renamed. Pure: no I/O.
 */

export type BookPart = { label: string | null; chapters: readonly string[] };
export type Book = { exam: string; subject: string; bookParts: readonly BookPart[] };

const one = (chapters: readonly string[]): readonly BookPart[] => [{ label: null, chapters }];

export const BOOKS: readonly Book[] = [
  {
    exam: "cbse-12",
    subject: "Physics",
    bookParts: one([
      "Electric Charges and Fields",
      "Electrostatic Potential and Capacitance",
      "Current Electricity",
      "Moving Charges and Magnetism",
      "Magnetism and Matter",
      "Electromagnetic Induction",
      "Alternating Current",
      "Electromagnetic Waves",
      "Ray Optics and Optical Instruments",
      "Wave Optics",
      "Dual Nature of Radiation and Matter",
      "Atoms",
      "Nuclei",
      "Semiconductor Electronics: Materials, Devices and Simple Circuits",
    ]),
  },
  {
    exam: "cbse-12",
    subject: "Chemistry",
    bookParts: one([
      "Solutions",
      "Electrochemistry",
      "Chemical Kinetics",
      "The d-and f-Block Elements",
      "Coordination Compounds",
      "Haloalkanes and Haloarenes",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Amines",
      "Biomolecules",
    ]),
  },
  {
    exam: "cbse-12",
    subject: "Mathematics",
    bookParts: one([
      "Relations and Functions",
      "Inverse Trigonometric Functions",
      "Matrices",
      "Determinants",
      "Continuity and Differentiability",
      "Application of Derivatives",
      "Integrals",
      "Application of Integrals",
      "Differential Equations",
      "Vector Algebra",
      "Three Dimensional Geometry",
      "Linear Programming",
      "Probability",
    ]),
  },
  {
    exam: "cbse-12",
    subject: "Biology",
    bookParts: one([
      "Sexual Reproduction in Flowering Plants",
      "Human Reproduction",
      "Reproductive Health",
      "Principles of Inheritance and Variation",
      "Molecular Basis of Inheritance",
      "Evolution",
      "Human Health and Disease",
      "Microbes in Human Welfare",
      "Biotechnology: Principles and Processes",
      "Biotechnology and its Applications",
      "Organisms and Populations",
      "Ecosystem",
      "Biodiversity and Conservation",
    ]),
  },
  {
    exam: "cbse-11",
    subject: "Physics",
    bookParts: one([
      "Units and Measurement",
      "Motion in a Straight Line",
      "Motion in a Plane",
      "Laws of Motion",
      "Work, Energy and Power",
      "System of Particles and Rotational Motion",
      "Gravitation",
      "Mechanical Properties of Solids",
      "Mechanical Properties of Fluids",
      "Thermal Properties of Matter",
      "Thermodynamics",
      "Kinetic Theory",
      "Oscillations",
      "Waves",
    ]),
  },
  {
    exam: "cbse-11",
    subject: "Chemistry",
    bookParts: one([
      "Some Basic Concepts of Chemistry",
      "Structure of Atom",
      "Classification of Elements and Periodicity in Properties",
      "Chemical Bonding and Molecular Structure",
      "Thermodynamics",
      "Equilibrium",
      "Redox Reactions",
      "Organic Chemistry – Some Basic Principles and Techniques",
      "Hydrocarbons",
    ]),
  },
  {
    exam: "cbse-11",
    subject: "Mathematics",
    bookParts: one([
      "Sets",
      "Relations and Functions",
      "Trigonometric Functions",
      "Complex Numbers and Quadratic Equations",
      "Linear Inequalities",
      "Permutations and Combinations",
      "Binomial Theorem",
      "Sequences and Series",
      "Straight Lines",
      "Conic Sections",
      "Introduction to Three Dimensional Geometry",
      "Limits and Derivatives",
      "Statistics",
      "Probability",
    ]),
  },
  {
    exam: "cbse-11",
    subject: "Biology",
    bookParts: one([
      "The Living World",
      "Biological Classification",
      "Plant Kingdom",
      "Animal Kingdom",
      "Morphology of Flowering Plants",
      "Anatomy of Flowering Plants",
      "Structural Organisation in Animals",
      "Cell: The Unit of Life",
      "Biomolecules",
      "Cell Cycle and Cell Division",
      "Photosynthesis in Higher Plants",
      "Respiration in Plants",
      "Plant Growth and Development",
      "Breathing and Exchange of Gases",
      "Body Fluids and Circulation",
      "Excretory Products and their Elimination",
      "Locomotion and Movement",
      "Neural Control and Coordination",
      "Chemical Coordination and Integration",
    ]),
  },
  {
    exam: "cbse-10",
    subject: "Mathematics",
    bookParts: one([
      "Real Numbers",
      "Polynomials",
      "Pair of Linear Equations in Two Variables",
      "Quadratic Equations",
      "Arithmetic Progressions",
      "Triangles",
      "Coordinate Geometry",
      "Introduction to Trigonometry",
      "Some Applications of Trigonometry",
      "Circles",
      "Areas Related to Circles",
      "Surface Areas and Volumes",
      "Statistics",
      "Probability",
    ]),
  },
  {
    exam: "cbse-10",
    subject: "Science",
    bookParts: one([
      "Chemical Reactions and Equations",
      "Acids, Bases and Salts",
      "Metals and Non-metals",
      "Carbon and its Compounds",
      "Life Processes",
      "Control and Coordination",
      "How do Organisms Reproduce?",
      "Heredity",
      "Light — Reflection and Refraction",
      "The Human Eye and the Colourful World",
      "Electricity",
      "Magnetic Effects of Electric Current",
      "Our Environment",
    ]),
  },
  {
    // One subject, four books, each numbered from 1.
    exam: "cbse-10",
    subject: "Social Science",
    bookParts: [
      {
        label: "History",
        chapters: [
          "The Rise of Nationalism in Europe",
          "Nationalism in India",
          "The Making of a Global World",
          "The Age of Industrialisation",
          "Print Culture and the Modern World",
        ],
      },
      {
        label: "Geography",
        chapters: [
          "Resources and Development",
          "Forest and Wildlife Resources",
          "Water Resources",
          "Agriculture",
          "Minerals and Energy Resources",
          "Manufacturing Industries",
          "Lifelines of National Economy",
        ],
      },
      {
        label: "Political Science",
        chapters: ["Power-sharing", "Federalism", "Gender, Religion and Caste", "Political Parties", "Outcomes of Democracy"],
      },
      {
        label: "Economics",
        chapters: [
          "Development",
          "Sectors of the Indian Economy",
          "Money and Credit",
          "Globalisation and the Indian Economy",
          "Consumer Rights",
        ],
      },
    ],
  },
  {
    exam: "mh-hsc-12",
    subject: "Physics",
    bookParts: one([
      "Rotational Dynamics",
      "Mechanical Properties of Fluids",
      "Kinetic Theory of Gases and Radiation",
      "Thermodynamics",
      "Oscillations",
      "Superposition of Waves",
      "Wave Optics",
      "Electrostatics",
      "Current Electricity",
      "Magnetic Fields due to Electric Current",
      "Magnetic Materials",
      "Electromagnetic Induction",
      "AC Circuits",
      "Dual Nature of Radiation and Matter",
      "Structure of Atoms and Nuclei",
      "Semiconductor Devices",
    ]),
  },
  {
    exam: "mh-hsc-12",
    subject: "Chemistry",
    bookParts: one([
      "Solid State",
      "Solutions",
      "Ionic Equilibria",
      "Chemical Thermodynamics",
      "Electrochemistry",
      "Chemical Kinetics",
      "Elements of Groups 16, 17 and 18",
      "Transition and Inner Transition Elements",
      "Coordination Compounds",
      "Halogen Derivatives",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Amines",
      "Biomolecules",
      "Introduction to Polymer Chemistry",
      "Green Chemistry and Nanochemistry",
    ]),
  },
  {
    exam: "mh-hsc-12",
    subject: "Biology",
    bookParts: one([
      "Reproduction in Lower and Higher Plants",
      "Reproduction in Lower and Higher Animals",
      "Inheritance and Variation",
      "Molecular Basis of Inheritance",
      "Origin and Evolution of Life",
      "Plant Water Relation",
      "Plant Growth and Mineral Nutrition",
      "Respiration and Circulation",
      "Control and Coordination",
      "Human Health and Diseases",
      "Enhancement of Food Production",
      "Biotechnology",
      "Organisms and Populations",
      "Ecosystems and Energy Flow",
      "Biodiversity, Conservation and Environmental Issues",
    ]),
  },
  {
    exam: "mh-hsc-12",
    subject: "Geography",
    bookParts: one([
      "Population: Part 1",
      "Population: Part 2",
      "Human Settlements and Land Use",
      "Primary Economic Activities",
      "Secondary Economic Activities",
      "Tertiary Economic Activities",
      "Region and Regional Development",
      "Geography: Nature and Scope",
    ]),
  },
  {
    exam: "mh-hsc-12",
    subject: "Mathematics",
    bookParts: [
      {
        label: "Part I",
        chapters: [
          "Mathematical Logic",
          "Matrices",
          "Trigonometric Functions",
          "Pair of Straight Lines",
          "Vectors",
          "Line and Planes",
          "Linear Programming",
        ],
      },
      {
        label: "Part II",
        chapters: [
          "Differentiation",
          "Application of Derivatives",
          "Indefinite Integration",
          "Definite Integration",
          "Application of Definite Integration",
          "Differential Equations",
          "Probability Distributions",
          "Binomial Distribution",
        ],
      },
    ],
  },
  {
    exam: "mh-sb-11",
    subject: "Physics",
    bookParts: one([
      "Units and Measurements",
      "Mathematical Methods",
      "Motion in a Plane",
      "Laws of Motion",
      "Gravitation",
      "Mechanical Properties of Solids",
      "Thermal Properties of Matter",
      "Sound",
      "Optics",
      "Electrostatics",
      "Electric Current Through Conductors",
      "Magnetism",
      "Electromagnetic Waves and Communication System",
      "Semiconductors",
    ]),
  },
  {
    exam: "mh-sb-11",
    subject: "Chemistry",
    bookParts: one([
      "Some Basic Concepts of Chemistry",
      "Introduction to Analytical Chemistry",
      "Some Analytical Techniques",
      "Structure of Atom",
      "Chemical Bonding",
      "Redox Reactions",
      "Modern Periodic Table",
      "Elements of Group 1 and 2",
      "Elements of Group 13, 14 and 15",
      "States of Matter",
      "Adsorption and Colloids",
      "Chemical Equilibrium",
      "Nuclear Chemistry and Radioactivity",
      "Basic Principles of Organic Chemistry",
      "Hydrocarbons",
      "Chemistry in Everyday Life",
    ]),
  },
  {
    exam: "mh-sb-11",
    subject: "Biology",
    bookParts: one([
      "Living World",
      "Systematics of Living Organisms",
      "Kingdom Plantae",
      "Kingdom Animalia",
      "Cell Structure and Organization",
      "Biomolecules",
      "Cell Division",
      "Plant Tissues and Anatomy",
      "Morphology of Flowering Plants",
      "Animal Tissue",
      "Study of Animal Type: Cockroach",
      "Photosynthesis",
      "Respiration and Energy Transfer",
      "Human Nutrition",
      "Excretion and Osmoregulation",
      "Skeleton and Movement",
    ]),
  },
  {
    exam: "mh-sb-11",
    subject: "Mathematics",
    bookParts: [
      {
        label: "Part I",
        chapters: [
          "Angle and its Measurement",
          "Trigonometry - I",
          "Trigonometry - II",
          "Determinants and Matrices",
          "Straight Line",
          "Circle",
          "Conic Sections",
          "Measures of Dispersion",
          "Probability",
        ],
      },
      {
        label: "Part II",
        chapters: [
          "Complex Numbers",
          "Sequences and Series",
          "Permutations and Combination",
          "Binomial Theorem",
          "Sets and Relations",
          "Functions",
          "Limits",
          "Continuity",
          "Differentiation",
        ],
      },
    ],
  },
  {
    exam: "mh-ssc-10",
    subject: "Science and Technology I",
    bookParts: one([
      "Gravitation",
      "Periodic Classification of Elements",
      "Chemical Reactions and Equations",
      "Effects of Electric Current",
      "Heat",
      "Refraction of Light",
      "Lenses",
      "Metallurgy",
      "Carbon Compounds",
      "Space Missions",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "Science and Technology II",
    bookParts: one([
      "Heredity and Evolution",
      "Life Processes in Living Organisms Part 1",
      "Life Processes in Living Organisms Part 2",
      "Environmental Management",
      "Towards Green Energy",
      "Animal Classification",
      "Introduction to Microbiology",
      "Cell Biology and Biotechnology",
      "Social Health",
      "Disaster Management",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "Algebra",
    bookParts: one([
      "Linear Equations in Two Variables",
      "Quadratic Equations",
      "Arithmetic Progression",
      "Financial Planning",
      "Probability",
      "Statistics",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "Geometry",
    bookParts: one([
      "Similarity",
      "Pythagoras Theorem",
      "Circle",
      "Geometric Constructions",
      "Co-ordinate Geometry",
      "Trigonometry",
      "Mensuration",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "History",
    bookParts: one([
      "Historiography: Development in the West",
      "Historiography: Indian Tradition",
      "Applied History",
      "History of Indian Arts",
      "Mass Media and History",
      "Entertainment and History",
      "Sports and History",
      "Tourism and History",
      "Heritage Management",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "Political Science",
    bookParts: one([
      "Working of the Constitution",
      "The Electoral Process",
      "Political Parties",
      "Social and Political Movements",
      "Challenges faced by Indian Democracy",
    ]),
  },
  {
    exam: "mh-ssc-10",
    subject: "Geography",
    bookParts: one([
      "Field Visit",
      "Location and Extent",
      "Physiography and Drainage",
      "Climate",
      "Natural Vegetation and Wildlife",
      "Population",
      "Human Settlements",
      "Economy and Occupations",
      "Tourism, Transport and Communication",
    ]),
  },
  {
    // The book's order, not the stored one (checked against the lane's page ranges).
    exam: "mh-sb-9",
    subject: "Science and Technology",
    bookParts: one([
      "Laws of Motion",
      "Work and Energy",
      "Current Electricity",
      "Measurement of Matter",
      "Acids, Bases and Salts",
      "Classification of Plants",
      "Energy Flow in an Ecosystem",
      "Useful and Harmful Microbes",
      "Environmental Management",
      "Information Communication Technology (ICT)",
      "Reflection of Light",
      "Study of Sound",
      "Carbon: An Important Element",
      "Substances in Common Use",
      "Life Processes in Living Organisms",
      "Heredity and Variation",
      "Introduction to Biotechnology",
      "Observing Space: Telescopes",
    ]),
  },
  {
    exam: "mh-sb-9",
    subject: "Mathematics",
    bookParts: [
      {
        label: "Part I",
        chapters: [
          "Sets",
          "Real Numbers",
          "Polynomials",
          "Ratio and Proportion",
          "Linear Equations in Two Variables",
          "Financial Planning",
          "Statistics",
        ],
      },
      {
        label: "Part II",
        chapters: [
          "Basic Concepts in Geometry",
          "Parallel Lines",
          "Triangles",
          "Constructions of Triangles",
          "Quadrilaterals",
          "Circle",
          "Co-ordinate Geometry",
          "Trigonometry",
          "Surface Area and Volume",
        ],
      },
    ],
  },
  {
    exam: "mh-sb-9",
    subject: "History",
    bookParts: one([
      "Sources of History",
      "India : Events after 1960",
      "India's Internal Challenges",
      "Economic Development",
      "Education",
      "Empowerment of Women and other Weaker Sections",
      "Science and Technology",
      "Industry and Trade",
      "Changing Life : 1",
      "Changing Life : 2",
    ]),
  },
  {
    exam: "mh-sb-9",
    subject: "Political Science",
    bookParts: one([
      "Post World War Political Developments",
      "India's Foreign Policy",
      "India's Defence System",
      "The United Nations",
      "India and Other Countries",
      "International Problems",
    ]),
  },
  {
    exam: "mh-sb-9",
    subject: "Geography",
    bookParts: one([
      "Distributional Maps",
      "Endogenetic Movements",
      "Exogenetic Processes Part-1",
      "Exogenetic Processes Part-2",
      "Precipitation",
      "The Properties of Sea Water",
      "International Date Line",
      "Introduction to Economics",
      "Trade",
      "Urbanisation",
      "Transport and Communication",
      "Tourism",
    ]),
  },
];

/** The book for an exam's subject, or null when we do not know its numbering. */
export function bookFor(exam: string, subject: string): Book | null {
  return BOOKS.find((b) => b.exam === exam && b.subject === subject) ?? null;
}

/** A chapter's number in its book ("Part II, chapter 4"), or null when the book or the chapter is not listed. */
export function bookNumberOf(exam: string, subject: string, chapter: string): { part: string | null; n: number } | null {
  const book = bookFor(exam, subject);
  if (!book) return null;
  for (const p of book.bookParts) {
    const i = p.chapters.indexOf(chapter);
    if (i >= 0) return { part: p.label, n: i + 1 };
  }
  return null;
}

/** Chapter `n` of each part of the book: one name for a one-part book, one per part otherwise. */
export function chaptersAt(exam: string, subject: string, n: number): { part: string | null; chapter: string }[] {
  const book = bookFor(exam, subject);
  if (!book || !Number.isInteger(n) || n < 1) return [];
  return book.bookParts.flatMap((p) => (n <= p.chapters.length ? [{ part: p.label, chapter: p.chapters[n - 1] }] : []));
}

/** "chapter 4", "ch-14", "chapter no 6", "chapter10,11", "2nd chapter": the first chapter number a message gives, else null. */
export function chapterNumberIn(text: string): number | null {
  const s = text.toLowerCase();
  // "class 12 chapter 3" is chapter 3, so a number after the word wins over one before it.
  const pick =
    /\b(?:chapter|chap|ch|lesson|unit|adhyay)s?\s*[-.:#]?\s*(?:no\.?|number)?\s*(\d{1,2})(?:st|nd|rd|th)?\b/.exec(s) ??
    /\b(\d{1,2})(?:st|nd|rd|th)?\s+(?:chapter|chap|lesson|unit)\b/.exec(s);
  if (!pick) return null;
  const n = Number(pick[1]);
  return n >= 1 ? n : null;
}

/**
 * CUET (UG) chapters and subtopics per subject. Physics, Chemistry, Mathematics
 * and Biology follow NTA's syllabus, which is the NCERT Class 12 book, so they
 * reuse the bank's CBSE Class 12 chapter and subtopic names exactly (read from
 * the live taxonomy, 2026-12-08). A subject is added here when its first paper
 * is transcribed.
 */
import type { Chapter } from "./lib";
import type { SubjectSlug } from "./config";

/** English (101): NTA's syllabus is skills, not a book, so the chapters are the kinds of question the papers set. */
const ENGLISH: Chapter[] = [
  { name: "Reading Comprehension", subtopics: ["Factual Passages","Narrative Passages","Literary Passages"] },
  { name: "Vocabulary", subtopics: ["Synonyms","Antonyms","One-Word Substitution","Spelling","Choosing the Right Word"] },
  { name: "Idioms and Phrasal Verbs", subtopics: ["Idioms and Phrases","Phrasal Verbs"] },
  { name: "Grammar and Usage", subtopics: ["Prepositions","Conjunctions","Word Forms","Sentence Correction","Active and Passive Voice","Direct and Indirect Speech","Modals","Articles and Determiners","Question Tags","Transformation of Sentences"] },
  { name: "Sentence Rearrangement", subtopics: ["Rearranging Parts of a Sentence","Rearranging Sentences"] },
  { name: "Figures of Speech", subtopics: ["Identifying Figures of Speech"] },
  { name: "Writing Skills", subtopics: ["Formal Letters"] },
];

const GENERAL_TEST: Chapter[] = [
  { name: "Numerical Ability", subtopics: ["Ratio and Proportion","Percentages","Profit and Loss","Simple and Compound Interest","Averages","Time and Work","Time, Speed and Distance","Number System","Mensuration","Algebra","Probability and Counting","Trigonometry and Heights","Coordinate Geometry","Sequences and Series","Data Interpretation"] },
  { name: "Logical and Analytical Reasoning", subtopics: ["Number and Letter Series","Coding-Decoding","Blood Relations","Directions","Seating Arrangement","Syllogism","Analogy","Odd One Out","Statements and Conclusions","Calendar and Clock","Ranking and Order","Venn Diagrams","Puzzles","Non-Verbal Reasoning"] },
  { name: "General Knowledge and Current Affairs", subtopics: ["History","Geography","Polity","Economy","Science","Art and Culture","Current Affairs","Sports","Awards and Books","Science and Technology"] },
];

const PHYSICS: Chapter[] = [
  { name: "Electric Charges and Fields", subtopics: ["Electric Charge and its Basic Properties", "Coulomb's Law and Forces Between Multiple Charges", "Electric Field and Field Lines", "Electric Dipole and Dipole in a Uniform Field", "Electric Flux and Gauss's Law", "Applications of Gauss's Law"] },
  { name: "Electrostatic Potential and Capacitance", subtopics: ["Electrostatic Potential due to Charges and Dipoles", "Equipotential Surfaces", "Potential Energy of a System of Charges", "Electrostatics of Conductors and Dielectrics", "Capacitors, Capacitance and their Combinations", "Energy Stored in a Capacitor"] },
  { name: "Current Electricity", subtopics: ["Electric Current and Ohm's Law", "Drift of Electrons and Resistivity", "Temperature Dependence of Resistivity", "Electrical Energy and Power", "Combination of Resistors", "Cells, EMF and Internal Resistance", "Kirchhoff's Rules and Wheatstone Bridge"] },
  { name: "Moving Charges and Magnetism", subtopics: ["Magnetic Force and Motion in a Magnetic Field", "Biot-Savart Law and Field of a Circular Loop", "Ampere's Circuital Law and the Solenoid", "Force Between Parallel Currents", "Torque on a Current Loop and Magnetic Dipole", "The Moving Coil Galvanometer"] },
  { name: "Magnetism and Matter", subtopics: ["The Bar Magnet", "Magnetism and Gauss's Law", "Magnetisation and Magnetic Intensity", "Magnetic Properties of Materials"] },
  { name: "Electromagnetic Induction", subtopics: ["Magnetic Flux and Faraday's Law", "Lenz's Law and Conservation of Energy", "Motional Electromotive Force", "Inductance", "AC Generator"] },
  { name: "Alternating Current", subtopics: ["AC Voltage Applied to a Resistor", "AC Voltage Applied to an Inductor and a Capacitor", "Series LCR Circuit and Resonance", "Power in AC Circuits and the Power Factor", "Transformers"] },
  { name: "Electromagnetic Waves", subtopics: ["Displacement Current", "Electromagnetic Waves and their Properties", "Electromagnetic Spectrum"] },
  { name: "Ray Optics and Optical Instruments", subtopics: ["Reflection by Spherical Mirrors", "Refraction and Total Internal Reflection", "Refraction at Spherical Surfaces and by Lenses", "Refraction Through a Prism", "Optical Instruments"] },
  { name: "Wave Optics", subtopics: ["Huygens Principle", "Refraction and Reflection of Plane Waves", "Interference and Young's Experiment", "Diffraction", "Polarisation"] },
  { name: "Dual Nature of Radiation and Matter", subtopics: ["Electron Emission", "Photoelectric Effect and its Experimental Study", "Einstein's Photoelectric Equation and the Photon", "Wave Nature of Matter"] },
  { name: "Atoms", subtopics: ["Alpha-Particle Scattering and Rutherford's Model", "Atomic Spectra", "Bohr Model of the Hydrogen Atom", "Line Spectra of the Hydrogen Atom", "de Broglie's Explanation of Bohr's Postulate"] },
  { name: "Nuclei", subtopics: ["Atomic Masses and Composition of the Nucleus", "Size of the Nucleus", "Mass-Energy and Nuclear Binding Energy", "Nuclear Force", "Nuclear Energy"] },
  { name: "Semiconductor Electronics: Materials, Devices and Simple Circuits", subtopics: ["Classification of Metals, Conductors and Semiconductors", "Intrinsic and Extrinsic Semiconductors", "p-n Junction and the Semiconductor Diode", "Application of Junction Diode as a Rectifier", "Special Purpose p-n Junction Diodes", "Junction Transistor", "Digital Electronics and Logic Gates"] },
  { name: "Communication Systems", subtopics: ["Elements of a Communication System", "Modulation and Amplitude Modulation"] },
];

const CHEMISTRY: Chapter[] = [
  { name: "Some Basic Concepts of Chemistry", subtopics: ["Mole Concept and Molar Masses"] },
  { name: "Solutions", subtopics: ["Types of Solutions","Expressing Concentration of Solutions","Solubility","Vapour Pressure of Liquid Solutions","Ideal and Non-ideal Solutions","Colligative Properties and Determination of Molar Mass","Abnormal Molar Masses"] },
  { name: "Electrochemistry", subtopics: ["Galvanic Cells","Nernst Equation","Conductance of Electrolytic Solutions","Electrolytic Cells and Electrolysis","Batteries","Fuel Cells","Corrosion"] },
  { name: "Chemical Kinetics", subtopics: ["Rate of a Chemical Reaction","Factors Influencing Rate of a Reaction","Integrated Rate Equations","Temperature Dependence of the Rate of a Reaction"] },
  { name: "The d-and f-Block Elements", subtopics: ["Position in the Periodic Table","Electronic Configurations of the d-Block Elements","General Properties of the Transition Elements (d-Block)","Some Important Compounds of Transition Elements","The Lanthanoids","The Actinoids"] },
  { name: "Coordination Compounds", subtopics: ["Werner’s Theory of Coordination Compounds","Definitions of Some Important Terms Pertaining to Coordination Compounds","Nomenclature of Coordination Compounds","Isomerism in Coordination Compounds","Bonding in Coordination Compounds","Bonding in Metal Carbonyls","Importance and Applications of Coordination Compounds"] },
  { name: "Haloalkanes and Haloarenes", subtopics: ["Classification","Nomenclature","Nature of C-X Bond","Methods of Preparation of Haloalkanes","Physical Properties","Chemical Reactions","Polyhalogen Compounds"] },
  { name: "Alcohols, Phenols and Ethers", subtopics: ["Classification","Nomenclature","Alcohols and Phenols","Ethers"] },
  { name: "Aldehydes, Ketones and Carboxylic Acids", subtopics: ["Nomenclature and Structure of Carbonyl Group","Preparation of Aldehydes and Ketones","Physical Properties of Aldehydes and Ketones","Chemical Reactions of Aldehydes and Ketones","Nomenclature and Structure of Carboxyl Group","Methods of Preparation of Carboxylic Acids","Chemical Reactions of Carboxylic Acids"] },
  { name: "Amines", subtopics: ["Classification","Nomenclature","Preparation of Amines","Chemical Reactions of Amines","Chemical Reactions of Diazonium Salts","Importance of Diazonium Salts in Synthesis of Aromatic Compounds"] },
  { name: "Biomolecules", subtopics: ["Carbohydrates","Proteins","Enzymes","Vitamins","Nucleic Acids","Hormones"] },
  { name: "The Solid State", subtopics: ["Classification of Crystalline Solids","Crystal Lattices and Unit Cells"] },
  { name: "Surface Chemistry", subtopics: ["Adsorption","Colloids"] },
  { name: "General Principles and Processes of Isolation of Elements", subtopics: ["Extraction of Aluminium","Refining"] },
  { name: "The p-Block Elements", subtopics: ["Group 15 Elements","Group 16 Elements","Group 17 Elements","Group 18 Elements"] },
  { name: "Hydrocarbons", subtopics: ["Aromatic Hydrocarbons"] },
  { name: "Polymers", subtopics: ["Classification of Polymers"] },
  { name: "Chemistry in Everyday Life", subtopics: ["Drugs and their Classification"] },
];

const BIOLOGY: Chapter[] = [
  { name: "Sexual Reproduction in Flowering Plants", subtopics: ["The Flower","Stamen, Microsporangium and Pollen Grain","Pistil, Megasporangium and Embryo Sac","Pollination","Double Fertilisation","Post-fertilisation: Structures and Events","Apomixis and Polyembryony"] },
  { name: "Human Reproduction", subtopics: ["The Male Reproductive System","The Female Reproductive System","Gametogenesis","Menstrual Cycle","Fertilisation and Implantation","Pregnancy and Embryonic Development","Parturition and Lactation"] },
  { name: "Reproductive Health", subtopics: ["Reproductive Health: Problems and Strategies","Population Explosion and Birth Control","Medical Termination of Pregnancy","Sexually Transmitted Infections","Infertility"] },
  { name: "Principles of Inheritance and Variation", subtopics: ["Mendel's Laws of Inheritance","Inheritance of One Gene","Inheritance of Two Genes","Chromosomal Theory, Linkage and Recombination","Sex Determination","Mutation","Genetic Disorders"] },
  { name: "Molecular Basis of Inheritance", subtopics: ["The DNA","The Search for Genetic Material","Replication","Transcription","Genetic Code","Translation","Regulation of Gene Expression","Human Genome Project","DNA Fingerprinting"] },
  { name: "Evolution", subtopics: ["Evidences for Evolution","Adaptive Radiation","Biological Evolution","Mechanism of Evolution","Origin and Evolution of Man"] },
  { name: "Human Health and Disease", subtopics: ["Common Diseases in Humans","Immunity","AIDS","Cancer","Drugs and Alcohol Abuse"] },
  { name: "Microbes in Human Welfare", subtopics: ["Microbes in Household Products","Microbes in Industrial Products","Microbes in Sewage Treatment","Microbes in Production of Biogas","Microbes as Biocontrol Agents","Microbes as Biofertilisers"] },
  { name: "Biotechnology: Principles and Processes", subtopics: ["Principles of Biotechnology","Restriction Enzymes","Cloning Vectors and Competent Host","Isolation, Cutting and Amplification of DNA","Insertion, Expression and Downstream Processing"] },
  { name: "Biotechnology and its Applications", subtopics: ["Biotechnological Applications in Agriculture","Biotechnological Applications in Medicine","Ethical Issues"] },
  { name: "Organisms and Populations", subtopics: ["Population Attributes","Population Growth","Population Interactions"] },
  { name: "Ecosystem", subtopics: ["Ecosystem: Structure and Function","Productivity","Decomposition","Energy Flow","Ecological Pyramids"] },
  { name: "Biodiversity and Conservation", subtopics: ["Species Numbers and Patterns of Biodiversity","Importance of Species Diversity","Loss of Biodiversity","Biodiversity Conservation"] },
  { name: "Reproduction in Organisms", subtopics: ["Asexual Reproduction","Sexual Reproduction"] },
  { name: "Strategies for Enhancement in Food Production", subtopics: ["Animal Husbandry","Plant Breeding","Single Cell Proteins","Tissue Culture"] },
  { name: "Environmental Issues", subtopics: ["Air Pollution and its Control","Water Pollution and its Control","Solid Wastes","Ozone Depletion","Deforestation"] },
];

const MATHEMATICS: Chapter[] = [
  { name: "Relations and Functions", subtopics: ["Types of Relations","Equivalence Relations and Classes","One-One and Onto Functions","Composition and Invertible Functions"] },
  { name: "Inverse Trigonometric Functions", subtopics: ["Domains, Ranges and Principal Value Branches","Evaluating Inverse Trigonometric Expressions","Properties of Inverse Trigonometric Functions"] },
  { name: "Matrices", subtopics: ["Order and Types of Matrices","Equality of Matrices","Addition and Scalar Multiplication","Multiplication of Matrices","Transpose of a Matrix","Symmetric and Skew-Symmetric Matrices","Elementary Operations and Inverse of a Matrix"] },
  { name: "Determinants", subtopics: ["Determinant and its Properties","Area of a Triangle","Minors and Cofactors","Adjoint and Inverse of a Matrix","Solving System of Linear Equations"] },
  { name: "Continuity and Differentiability", subtopics: ["Continuity","Differentiability and the Chain Rule","Derivatives of Implicit and Inverse Trigonometric Functions","Derivatives of Exponential and Logarithmic Functions","Logarithmic Differentiation","Derivatives of Functions in Parametric Form","Second Order Derivatives"] },
  { name: "Application of Derivatives", subtopics: ["Rate of Change of Quantities","Increasing and Decreasing Functions","Tangents and Normals","Maxima and Minima","Absolute Maximum and Minimum on a Closed Interval"] },
  { name: "Integrals", subtopics: ["Integration as the Inverse of Differentiation","Integration by Substitution","Integration using Trigonometric Identities","Integrals of Some Particular Functions","Integration by Partial Fractions","Integration by Parts","Integrals of Special Forms","Definite Integrals and the Fundamental Theorem","Definite Integrals by Substitution","Properties of Definite Integrals"] },
  { name: "Application of Integrals", subtopics: ["Area Under Simple Curves","Area Bounded by a Curve and a Line"] },
  { name: "Differential Equations", subtopics: ["Order and Degree of a Differential Equation","General and Particular Solutions","Variables Separable","Homogeneous Differential Equations","Linear Differential Equations"] },
  { name: "Vector Algebra", subtopics: ["Types of Vectors","Addition of Vectors","Components and Direction Cosines","Section Formula","Scalar (Dot) Product and Projection","Vector (Cross) Product"] },
  { name: "Three Dimensional Geometry", subtopics: ["Direction Cosines and Direction Ratios","Equation of a Line in Space","Angle Between Two Lines","Shortest Distance Between Two Lines","Plane"] },
  { name: "Linear Programming", subtopics: ["Linear Inequalities and Half-Planes","Graphical Solution and the Feasible Region"] },
  { name: "Probability", subtopics: ["Classical Probability","Conditional Probability","Multiplication Theorem on Probability","Independent Events","Theorem of Total Probability","Bayes' Theorem","Random Variables and Probability Distributions"] },
];

const ACCOUNTANCY: Chapter[] = [
  { name: "Accounting for Not-for-Profit Organisations", subtopics: ["Receipts and Payments Account","Income and Expenditure Account","Special Items"] },
  { name: "Accounting for Partnership Firms: Fundamentals", subtopics: ["Partnership Deed and Provisions in its Absence","Fixed and Fluctuating Capital","Interest on Capital and Drawings","Distribution of Profit and Past Adjustments","Guarantee of Profit"] },
  { name: "Goodwill: Nature and Valuation", subtopics: ["Nature of Goodwill","Methods of Valuation"] },
  { name: "Change in Profit-Sharing Ratio", subtopics: ["Sacrificing and Gaining Ratio","Reserves and Revaluation"] },
  { name: "Admission of a Partner", subtopics: ["New Ratio and Sacrificing Ratio","Treatment of Goodwill","Treatment of Reserves and Accumulated Profits","Revaluation and Capital Adjustment"] },
  { name: "Retirement and Death of a Partner", subtopics: ["Gaining Ratio","Treatment of Reserves and Revaluation","Death of a Partner","Settlement of Accounts"] },
  { name: "Dissolution of Partnership Firm", subtopics: ["Modes of Dissolution","Settlement of Accounts","Realisation Account"] },
  { name: "Accounting for Share Capital", subtopics: ["Features of a Company and Kinds of Shares","Issue of Shares","Securities Premium","Forfeiture and Reissue of Shares"] },
  { name: "Issue and Redemption of Debentures", subtopics: ["Nature and Types of Debentures","Issue of Debentures","Debentures as Collateral Security","Interest and Redemption"] },
  { name: "Financial Statements of a Company", subtopics: ["Balance Sheet","Statement of Profit and Loss"] },
  { name: "Tools of Financial Analysis", subtopics: ["Objectives and Limitations","Comparative and Common Size Statements"] },
  { name: "Accounting Ratios", subtopics: ["Liquidity Ratios","Solvency Ratios","Activity Ratios","Profitability Ratios"] },
  { name: "Cash Flow Statement", subtopics: ["Classification of Activities","Cash from Operating Activities","Investing and Financing Activities"] },
  { name: "Computerised Accounting System", subtopics: ["Features and Advantages","Accounting Software and Database"] },
  { name: "Spreadsheet", subtopics: ["Cell References and Ranges","Data Handling Commands","Financial Functions","Graphs and Charts"] },
];

const BUSINESS_STUDIES: Chapter[] = [
  { name: "Nature and Significance of Management", subtopics: ["Concept and Objectives","Management as Science, Art and Profession","Levels and Functions of Management","Coordination"] },
  { name: "Principles of Management", subtopics: ["Nature and Significance of Principles","Fayol's Principles","Taylor's Scientific Management"] },
  { name: "Business Environment", subtopics: ["Features and Importance","Dimensions of Business Environment","Liberalisation, Privatisation and Globalisation"] },
  { name: "Planning", subtopics: ["Features, Importance and Limitations","Planning Process","Types of Plans"] },
  { name: "Organising", subtopics: ["Organising Process and Importance","Organisation Structure","Formal and Informal Organisation","Delegation and Decentralisation"] },
  { name: "Staffing", subtopics: ["Importance and Process of Staffing","Recruitment","Selection","Training and Development"] },
  { name: "Directing", subtopics: ["Importance and Principles of Directing","Supervision","Motivation","Leadership","Communication"] },
  { name: "Controlling", subtopics: ["Importance and Limitations","Controlling Process","Relationship with Planning"] },
  { name: "Financial Management", subtopics: ["Financial Decisions","Financial Planning","Capital Structure","Fixed and Working Capital"] },
  { name: "Financial Markets", subtopics: ["Money Market","Capital Market","Stock Exchange","SEBI"] },
  { name: "Marketing Management", subtopics: ["Marketing Concepts and Functions","Marketing Mix","Product, Branding and Packaging","Pricing","Physical Distribution","Promotion"] },
  { name: "Consumer Protection", subtopics: ["Consumer Rights and Responsibilities","Consumer Protection Act and Redressal","Role of Consumer Organisations"] },
  { name: "Entrepreneurship Development", subtopics: ["Concept and Characteristics","Entrepreneurship Development Process"] },
];

const ECONOMICS: Chapter[] = [
  { name: "Introduction to Microeconomics", subtopics: ["Central Problems and Production Possibilities","Opportunity Cost"] },
  { name: "Theory of Consumer Behaviour", subtopics: ["Utility","Budget Set and Indifference Curves","Demand","Elasticity of Demand"] },
  { name: "Production and Costs", subtopics: ["Production Function and Returns to Scale","Isoquants","Law of Variable Proportions","Costs"] },
  { name: "Theory of the Firm under Perfect Competition", subtopics: ["Perfect Competition","Profit Maximisation","Supply Curve and its Determinants","Price Elasticity of Supply"] },
  { name: "Market Equilibrium", subtopics: ["Equilibrium, Excess Demand and Excess Supply","Shifts in Demand and Supply","Price Ceiling and Price Floor"] },
  { name: "Non-Competitive Markets", subtopics: ["Monopoly","Monopolistic Competition and Oligopoly"] },
  { name: "Introduction to Macroeconomics", subtopics: ["Emergence of Macroeconomics","Sectors of the Economy"] },
  { name: "National Income Accounting", subtopics: ["Circular Flow and Basic Concepts","Methods of Measuring National Income","Real and Nominal GDP","GDP and Welfare"] },
  { name: "Money and Banking", subtopics: ["Functions of Money","Measures of Money Supply","Money Creation by Banks","Central Bank and Money Supply"] },
  { name: "Income Determination", subtopics: ["Consumption Function and Propensities","Equilibrium Output and the Multiplier","Excess and Deficient Demand"] },
  { name: "Government Budget and the Economy", subtopics: ["Objectives of the Budget","Public Goods","Classification of Receipts and Expenditure","Deficits"] },
  { name: "Open Economy Macroeconomics", subtopics: ["Balance of Payments","Foreign Exchange Market","Exchange Rate Systems","Open Economy and Aggregate Demand"] },
  { name: "Indian Economy on the Eve of Independence", subtopics: ["Agriculture and Industry under Colonial Rule","Demographic Condition","Foreign Trade and Infrastructure"] },
  { name: "Indian Economy 1950-1990", subtopics: ["Planning and Policy Milestones","Agriculture and the Green Revolution","Industry and Trade"] },
  { name: "Liberalisation, Privatisation and Globalisation", subtopics: ["Reforms in the Industrial Sector","Stabilisation and Structural Measures","Privatisation and Globalisation"] },
  { name: "Human Capital Formation in India", subtopics: ["Human Capital and Growth","Education in India"] },
  { name: "Rural Development", subtopics: ["Meaning of Rural Development","Rural Credit","Agricultural Marketing","Diversification of Production Activities","Sustainable Development and Organic Farming"] },
  { name: "Employment: Growth, Informalisation and Other Issues", subtopics: ["Workers and Employment","Formal and Informal Sector"] },
  { name: "Environment and Sustainable Development", subtopics: ["Functions of the Environment","Sustainable Development"] },
  { name: "Development Experiences of India and its Neighbours", subtopics: ["Development Paths","Structure of Growth and Sectors","Human Development Indicators"] },
];

export const CUET_TAXONOMY: Partial<Record<SubjectSlug, Chapter[]>> = {
  physics: PHYSICS,
  chemistry: CHEMISTRY,
  english: ENGLISH,
  "general-test": GENERAL_TEST,
  biology: BIOLOGY,
  mathematics: MATHEMATICS,
  accountancy: ACCOUNTANCY,
  economics: ECONOMICS,
  "business-studies": BUSINESS_STUDIES,
};

export function taxonomyFor(subject: SubjectSlug): Chapter[] {
  const t = CUET_TAXONOMY[subject];
  if (!t) throw new Error(`no CUET taxonomy for "${subject}" yet: add it to scripts/cuet/taxonomy.ts`);
  return t;
}

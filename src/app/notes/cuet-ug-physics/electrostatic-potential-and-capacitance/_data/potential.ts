import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential, Potential Energy and Conductors",
  title: "Electrostatic Potential, Potential Energy and Conductors",
  oneLineDefinition:
    "Potential as work per unit charge, the potential of a point charge, a ring and a dipole, the potential energy of a pair of charges, and how charge behaves on conductors.",
  whyItMatters:
    "This page has 6 questions, three of them in 2025. Two find a potential: statements about a dipole's potential (2025) and the centre of a charged ring (2026). Two find work: bringing a charge in from infinity and pulling two charges apart (both 2025). Two are about conductors: a set of statements on equipotentials, cavities and rubbing (2023) and two spheres that share charge on contact (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpep-potential",
      name: "Potential of a point charge, a ring and a dipole",
      intuition:
        "Potential at a point is the work done per unit charge to bring a small positive charge there from infinity. Unlike the field, it is a plain number with a sign, so the potentials of several charges simply add. Every bit of charge on a ring is the same distance from its centre, so the ring acts like a single point charge there.",
      definition:
        "- Point charge: \\(V = \\dfrac{kq}{r}\\), falling as \\(\\dfrac{1}{r}\\). Potentials add as numbers, with their signs.\n" +
        "- Ring of charge Q and radius R, at its centre: \\(V = \\dfrac{kQ}{R}\\) (the field there is zero, the potential is not).\n" +
        "- Dipole: \\(V = \\dfrac{kp\\cos\\theta}{r^{2}}\\). It depends on r, on the angle θ between \\(\\vec{r}\\) and \\(\\vec{p}\\), and on the charge separation through \\(p = q(2a)\\). It falls as \\(\\dfrac{1}{r^{2}}\\) and is zero everywhere on the equatorial line.\n" +
        "- Work to move a charge q between two points: \\(W = q(V_B - V_A)\\). Moving along an equipotential takes no work.",
      formula: {
        label: "Potential",
        latex: "V = \\frac{kq}{r}, \\qquad V_{\\text{ring centre}} = \\frac{kQ}{R}, \\qquad V_{\\text{dipole}} = \\frac{kp\\cos\\theta}{r^{2}}",
      },
      authoredExample: {
        prompt: "Find the potential 0.3 m from a point charge of 5 µC.",
        steps: ["\\(V = \\dfrac{kq}{r} = \\dfrac{9 \\times 10^{9} \\times 5 \\times 10^{-6}}{0.3} = 1.5 \\times 10^{5}\\ \\text{V}\\)."],
        answer: "\\(1.5 \\times 10^{5}\\) V",
      },
      selfCheckExample: {
        prompt: "What is the potential at a point on the equatorial line of a dipole, and why?",
        steps: ["On the equatorial line θ = 90°, so \\(\\cos\\theta = 0\\); the two charges are also at equal distances with opposite signs."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Charges +q, +q, −q and −q sit at the corners of a square. What is the potential at its centre?", answer: "Zero" },
        { prompt: "Far from a dipole, how does its potential fall with distance?", answer: "As 1/r²" },
        { prompt: "Is electric potential a scalar or a vector?", answer: "A scalar" },
        { prompt: "How much work is done moving a charge along an equipotential surface?", answer: "None" },
      ],
      pyqExampleId: "d5445931-96fa-4c33-bbad-edde6ee31f07",
      traps: [
        {
          title: "Potential falls as 1/r, field as 1/r²",
          body: "For a point charge the potential is \\(kq/r\\) and the field \\(kq/r^{2}\\); for a dipole the potential goes as \\(1/r^{2}\\) and the field as \\(1/r^{3}\\). Each potential falls one power of r slower than its field.",
        },
        {
          title: "Zero field does not mean zero potential",
          body: "At the centre of a charged ring the fields of opposite bits cancel, but their potentials all add: \\(V = kQ/R\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpep-energy",
      name: "Potential energy of charges and the work to separate them",
      intuition:
        "Bringing two like charges together means pushing against their repulsion, so the work done is held as positive potential energy. Unlike charges pull each other in, so their energy is negative: to pull them apart you must supply work equal to the size of that negative energy.",
      definition:
        "- Two charges: \\(U = \\dfrac{kq_1q_2}{r}\\), with the signs of the charges kept in.\n" +
        "- Bringing q from infinity to a point at potential V: \\(W = qV\\).\n" +
        "- Work to separate two charges to infinity: \\(W = 0 - U = -U\\). For unlike charges U is negative, so this work is positive.\n" +
        "- Three or more charges: add U for every pair.\n" +
        "- 1 eV \\(= 1.6 \\times 10^{-19}\\) J, the energy an electron gains through 1 V.",
      formula: {
        label: "Potential energy of a pair",
        latex: "U = \\frac{kq_1q_2}{r}, \\qquad W_{\\text{separate}} = -U, \\qquad W = qV",
      },
      authoredExample: {
        prompt: "Charges of +2 µC and +5 µC are 0.3 m apart. Find their potential energy.",
        steps: [
          "\\(U = \\dfrac{9 \\times 10^{9} \\times 2 \\times 10^{-6} \\times 5 \\times 10^{-6}}{0.3} = \\dfrac{9 \\times 10^{-2}}{0.3}\\).",
          "\\(U = 0.3\\ \\text{J}\\), positive because the charges are alike.",
        ],
        answer: "0.3 J",
      },
      selfCheckExample: {
        prompt: "How much work does a field do on a 2 µC charge that moves through a potential difference of 50 V?",
        steps: ["\\(W = qV = 2 \\times 10^{-6} \\times 50 = 1 \\times 10^{-4}\\ \\text{J}\\)."],
        answer: "\\(10^{-4}\\) J",
      },
      practiceSet: [
        { prompt: "Is the potential energy of a pair of unlike charges positive or negative?", answer: "Negative" },
        { prompt: "Two like charges are pushed closer together. Does their potential energy rise or fall?", answer: "It rises" },
        { prompt: "How many joules is 1 eV?", answer: "\\(1.6 \\times 10^{-19}\\) J" },
        { prompt: "How do you find the potential energy of three point charges?", answer: "Add kq₁q₂/r for each of the three pairs" },
      ],
      pyqExampleId: "596442c6-08a5-4da7-95bc-773df570539c",
      traps: [
        {
          title: "Work to separate is minus the energy",
          body: "For unlike charges U is negative, so separating them to infinity needs a POSITIVE amount of work, −U. An option with a negative sign is the energy, not the work asked for.",
        },
        {
          title: "Use the distance between the charges",
          body: "Charges at x = −6 cm and x = +6 cm are 12 cm apart. Take r as their separation, not either coordinate.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpep-conductors",
      name: "Conductors, equipotentials and charge sharing",
      intuition:
        "In a conductor in equilibrium charges move until nothing pushes them any more: the field inside is zero and the whole conductor is at one potential. Any extra charge sits on the outer surface. Two conductors touched together share charge until they reach the same potential, and a bigger sphere takes more of it.",
      definition:
        "- Inside a conductor, and inside a charge-free cavity in it, the field is zero; the potential is the same everywhere.\n" +
        "- Excess charge lives on the outer surface; the field just outside is perpendicular to the surface.\n" +
        "- **Equipotential surfaces** are perpendicular to the field. For a point charge they are concentric spheres. The earth is taken as zero potential.\n" +
        "- Sphere of radius R with charge Q: \\(V = \\dfrac{kQ}{R}\\) on and inside it. Two spheres touched together reach a common potential, so \\(\\dfrac{Q_1}{Q_2} = \\dfrac{R_1}{R_2}\\).\n" +
        "- When two insulators are rubbed, the one with the HIGHER work function holds electrons more tightly, gains them and becomes negative.\n" +
        "- **Dielectric polarisation**: the field lines up tiny dipoles inside an insulator.",
      formula: {
        label: "Charged sphere",
        latex: "V = \\frac{kQ}{R}, \\qquad \\frac{Q_1}{Q_2} = \\frac{R_1}{R_2} \\ \\text{(after contact)}",
      },
      authoredExample: {
        prompt: "A conducting sphere of radius 0.2 m carries 2 µC. Find the potential at its surface and at its centre.",
        steps: [
          "Surface: \\(V = \\dfrac{kQ}{R} = \\dfrac{9 \\times 10^{9} \\times 2 \\times 10^{-6}}{0.2} = 9 \\times 10^{4}\\ \\text{V}\\).",
          "The field inside is zero, so the potential does not change inside: the centre is also at \\(9 \\times 10^{4}\\) V.",
        ],
        answer: "\\(9 \\times 10^{4}\\) V at both",
      },
      selfCheckExample: {
        prompt: "Two different insulators are rubbed together. Which one becomes negatively charged?",
        steps: ["The material with the higher work function holds electrons more tightly, so it pulls electrons from the other."],
        answer: "The one with the higher work function",
      },
      practiceSet: [
        { prompt: "What is the electric field inside a charge-free cavity in a conductor?", answer: "Zero" },
        { prompt: "What shape are the equipotential surfaces of a point charge?", answer: "Concentric spheres centred on the charge" },
        { prompt: "At what angle do field lines meet an equipotential surface?", answer: "90°" },
        { prompt: "Where does the excess charge on a conductor reside?", answer: "On its outer surface" },
      ],
      pyqExampleId: "88f450ed-304b-46b4-9b3c-97f130a7db26",
      traps: [
        {
          title: "Spheres in contact share potential, not charge",
          body: "Two touched spheres end at the same potential, so their charges are in the ratio of their radii. They do not split the charge equally unless the radii are equal.",
        },
        {
          title: "Higher work function becomes negative",
          body: "In charging by rubbing, the material that holds electrons more tightly (higher work function) takes electrons and becomes negative. A statement that it becomes positive is false.",
        },
      ],
    },
  ],
};

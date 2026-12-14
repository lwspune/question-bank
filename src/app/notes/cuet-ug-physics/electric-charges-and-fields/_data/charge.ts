import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_EF_CHARGE_NOTE: SubtopicNote = {
  subtopicName: "Electric Charge and Coulomb's Law",
  title: "Electric Charge and Coulomb's Law",
  oneLineDefinition:
    "What charge is and why it comes in whole multiples of e, Coulomb's law and how the force scales, and how several charges balance one another.",
  whyItMatters:
    "This page has 7 questions, asked every year. Two test quantisation (2024 and 2025). Three use Coulomb's law: one charge doubled (2025), both charges doubled (2024) and the dimensions of permittivity (2023). Two balance forces: hanging charged pith balls in 2023, the chapter's only HARD question, and a charge at the middle of two equal charges in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpef-charge-properties",
      name: "Basic properties of electric charge",
      intuition:
        "Bodies become charged by gaining or losing electrons, and electrons come one at a time. So every charge you can observe is a whole number of electron charges. Charges also simply add, with their signs, and the total charge of an isolated system never changes.",
      definition:
        "- **Quantisation**: \\(q = ne\\), with n a whole number and \\(e = 1.6 \\times 10^{-19}\\) C. The evidence is that charge is transferred by a whole number of electrons.\n" +
        "- **Additivity**: the total charge is the algebraic sum, so x electrons and y protons give \\((y - x)e\\).\n" +
        "- **Conservation**: charge is neither created nor destroyed in an isolated system; it only moves.\n" +
        "- A body charged by rubbing loses electrons (becomes positive) or gains them (becomes negative); its mass changes very slightly.",
      formula: {
        label: "Quantisation of charge",
        latex: "q = ne, \\qquad e = 1.6 \\times 10^{-19}\\ \\text{C}",
      },
      authoredExample: {
        prompt: "A body gains \\(5 \\times 10^{12}\\) electrons. What is its charge?",
        steps: [
          "Each electron carries \\(-1.6 \\times 10^{-19}\\) C.",
          "\\(q = 5 \\times 10^{12} \\times (-1.6 \\times 10^{-19}) = -8 \\times 10^{-7}\\ \\text{C}\\).",
        ],
        answer: "\\(-8 \\times 10^{-7}\\) C (−0.8 µC)",
      },
      selfCheckExample: {
        prompt: "Can a body carry a charge of \\(2.4 \\times 10^{-19}\\) C?",
        steps: [
          "\\(\\dfrac{2.4 \\times 10^{-19}}{1.6 \\times 10^{-19}} = 1.5\\).",
          "That is not a whole number of electron charges.",
        ],
        answer: "No: charge must be a whole multiple of e",
      },
      practiceSet: [
        { prompt: "How many electrons make up a charge of −1 C?", answer: "\\(6.25 \\times 10^{18}\\)" },
        { prompt: "Which law says the total charge of an isolated system stays the same?", answer: "Conservation of charge" },
        { prompt: "A glass rod rubbed with silk becomes positive. Has it gained or lost electrons?", answer: "Lost" },
        { prompt: "What is the net charge of a body with 10 protons and 12 electrons, in terms of e?", answer: "−2e" },
      ],
      pyqExampleId: "e598e322-aea2-4f54-a72f-2f026af4ffc7",
      traps: [
        {
          title: "Charge cannot take any value",
          body: "A statement that a body's charge can be any value above e is false. Charge comes only in whole multiples of e, though for large charges the steps are too small to notice.",
        },
        {
          title: "Protons count plus, electrons minus",
          body: "With x electrons and y protons the net charge is \\((y - x)e\\), not \\((x - y)e\\). Write each sign before adding.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpef-coulomb",
      name: "Coulomb's law and how the force scales",
      intuition:
        "The force between two point charges grows with each charge and falls with the square of the distance between them. Most questions change one quantity and ask what must change to keep the force the same: use the proportion and never the full numbers.",
      definition:
        "- \\(F = k\\dfrac{q_1q_2}{r^{2}}\\), with \\(k = \\dfrac{1}{4\\pi\\varepsilon_0} = 9 \\times 10^{9}\\ \\text{N m}^{2}\\ \\text{C}^{-2}\\). Like charges repel, unlike attract; the force acts along the line joining them.\n" +
        "- \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\ \\text{C}^{2}\\ \\text{N}^{-1}\\ \\text{m}^{-2}\\), with dimensions \\([M^{-1}L^{-3}T^{4}A^{2}]\\).\n" +
        "- In a medium of dielectric constant K the force is \\(\\dfrac{F}{K}\\).\n" +
        "- To keep F fixed when the product \\(q_1q_2\\) is multiplied by m, multiply the distance by \\(\\sqrt{m}\\).",
      formula: {
        label: "Coulomb's law",
        latex: "F = \\frac{1}{4\\pi\\varepsilon_0}\\,\\frac{q_1 q_2}{r^{2}}, \\qquad F_{\\text{medium}} = \\frac{F}{K}",
      },
      authoredExample: {
        prompt: "Charges of 2 µC and 3 µC are 30 cm apart in vacuum. Find the force between them.",
        steps: [
          "\\(F = \\dfrac{9 \\times 10^{9} \\times 2 \\times 10^{-6} \\times 3 \\times 10^{-6}}{(0.3)^{2}}\\).",
          "Numerator: \\(9 \\times 10^{9} \\times 6 \\times 10^{-12} = 5.4 \\times 10^{-2}\\). Divide by 0.09: \\(F = 0.6\\ \\text{N}\\), repulsive.",
        ],
        answer: "0.6 N, repulsive",
      },
      selfCheckExample: {
        prompt: "Two charges exert a force of 8 N on each other in air. What is the force when the same charges, at the same distance, are placed in a medium of dielectric constant 4?",
        steps: ["In a medium the force is divided by K: \\(\\dfrac{8}{4} = 2\\ \\text{N}\\)."],
        answer: "2 N",
      },
      practiceSet: [
        { prompt: "The distance between two charges is halved. What happens to the force?", answer: "It becomes four times" },
        { prompt: "Both charges and the distance between them are tripled. What happens to the force?", answer: "It stays the same" },
        { prompt: "What is the SI unit of ε₀?", answer: "\\(\\text{C}^{2}\\ \\text{N}^{-1}\\ \\text{m}^{-2}\\)" },
        { prompt: "What is the value of \\(\\dfrac{1}{4\\pi\\varepsilon_0}\\) in SI units?", answer: "\\(9 \\times 10^{9}\\ \\text{N m}^{2}\\ \\text{C}^{-2}\\)" },
      ],
      pyqExampleId: "0c934bd2-7afe-4835-be81-6c251da8aa61",
      traps: [
        {
          title: "Distance goes by the square root",
          body: "To keep the force the same when the product of the charges doubles, the distance becomes \\(\\sqrt{2}\\) times, not 2 times. When both charges double, the product is 4 times and the distance doubles.",
        },
        {
          title: "Convert µC and cm first",
          body: "Coulomb's law needs coulombs and metres. A charge in µC is \\(10^{-6}\\) C, and 30 cm is 0.3 m, squared to 0.09.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpef-equilibrium",
      name: "Forces between several charges and balance",
      intuition:
        "Each pair of charges pulls or pushes on its own, as if the others were not there; the net force on a charge is the vector sum of these pair forces. A charge is in balance when that sum is zero. For a charge hanging on a thread, the electric force, its weight and the tension must close into a triangle.",
      definition:
        "- **Superposition**: \\(\\vec{F}_{\\text{net}} = \\vec{F}_{12} + \\vec{F}_{13} + \\dots\\), each found from Coulomb's law alone.\n" +
        "- Balance on a line: set the two opposing forces equal and solve for the unknown distance or charge.\n" +
        "- For a whole system to balance, check EVERY charge, not just one. A charge at the centre of two equal charges is balanced for any value; the end charges fix the answer.\n" +
        "- A charged ball on a thread at angle θ to the vertical: \\(F_e = mg\\tan\\theta\\).\n" +
        "- Equal forces F at 60° to each other (equilateral triangle) give a resultant \\(\\sqrt{3}F\\).",
      formula: {
        label: "Charge on a thread",
        latex: "\\vec{F}_{\\text{net}} = \\sum_i \\vec{F}_{i}, \\qquad F_e = mg\\tan\\theta",
      },
      authoredExample: {
        prompt:
          "A charge of +4 µC sits at x = 0 and +1 µC at x = 3 m. Where between them would a third charge feel no net force?",
        steps: [
          "Let the point be x metres from the 4 µC charge. The two forces on the third charge must be equal: \\(\\dfrac{4}{x^{2}} = \\dfrac{1}{(3 - x)^{2}}\\).",
          "Take square roots: \\(\\dfrac{2}{x} = \\dfrac{1}{3 - x}\\), so \\(6 - 2x = x\\) and \\(x = 2\\ \\text{m}\\).",
        ],
        answer: "At x = 2 m, nearer the smaller charge",
      },
      selfCheckExample: {
        prompt:
          "Three equal charges +q sit at the corners of an equilateral triangle. If each pair repels with force F, what is the net force on any one charge?",
        steps: [
          "The two forces on one charge are each F, at 60° to each other.",
          "\\(F_{\\text{net}} = \\sqrt{F^{2} + F^{2} + 2F^{2}\\cos 60^{\\circ}} = \\sqrt{3}F\\).",
        ],
        answer: "\\(\\sqrt{3}F\\)",
      },
      practiceSet: [
        { prompt: "Is the net force on a charge found by adding the pair forces as numbers or as vectors?", answer: "As vectors" },
        { prompt: "Two equal positive charges are fixed. Where on the line between them is the net force on a test charge zero?", answer: "At the midpoint" },
        { prompt: "A charged ball hangs with its thread at 45° to the vertical. How does the electric force compare with its weight?", answer: "They are equal" },
        { prompt: "Between two LIKE charges of different size, is the balance point nearer the larger or the smaller charge?", answer: "Nearer the smaller charge" },
      ],
      pyqExampleId: "553b2add-aba9-49a6-80b3-afff5792dcff",
      traps: [
        {
          title: "Balance the end charges, not only the middle one",
          body: "A charge midway between two equal charges is always balanced, whatever its value. For the whole system, each end charge must also feel zero net force, and that fixes the middle charge.",
        },
        {
          title: "Hanging threads: use the separation, not the thread length",
          body: "For two balls on threads of length L meeting at angle 2θ, the balls are \\(2L\\sin\\theta\\) apart. Coulomb's law uses that separation.",
        },
      ],
    },
  ],
};

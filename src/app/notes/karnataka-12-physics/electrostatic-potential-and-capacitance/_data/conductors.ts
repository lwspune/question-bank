import type { SubtopicNote } from "@/app/notes/_types";

export const KA_PH_EP_CONDUCTORS_NOTE: SubtopicNote = {
  subtopicName: "Electrostatics of Conductors and Dielectrics",
  title: "Electrostatics of Conductors and Electrostatic Shielding",
  oneLineDefinition:
    "In electrostatics a conductor has zero field inside, no excess charge inside, a field normal to its surface and one potential throughout; a charge-free cavity in it is shielded from every outside field.",
  whyItMatters:
    "2 questions, both written and both from 2026: a 2-mark answer on what electrostatic shielding is with one use (Exam 1) and a 3-mark list of three important results for conductors in electrostatics (Exam 2).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "kapep-conductor-results",
      name: "The results for a conductor in electrostatics",
      intuition:
        "A metal is crowded with free electrons. Put a field on it and they slide until the charges they pile up cancel that field inside. Once everything is still, nothing inside the metal pushes on a charge any more, and that single fact gives every result in the list.",
      definition:
        "- The results hold for a conductor at rest, charged or not, in any outside field.\n" +
        "- Each result comes from the one before it, so learn them in order and give a one-line reason for each.\n" +
        "- A 3-mark \"list three results\" answer earns one mark a result: state each one in a full sentence.",
      table: {
        columns: ["Result", "Why it is true"],
        rows: [
          { cells: ["The electrostatic field inside a conductor is zero", "Free electrons move until their charges cancel any field inside; in the static state they have stopped"], noteAmber: "Board 2026 (Exam 2) asked for three of these results." },
          { cells: ["Just outside a charged conductor the field is normal to the surface", "A part of the field along the surface would move the surface charges, so the state would not be static"] },
          { cells: ["The interior has no excess charge; any extra charge sits on the surface", "Gauss's law over a small surface inside, where E = 0, gives zero enclosed charge"] },
          { cells: ["The potential is the same throughout the volume and equal to its value on the surface", "E = 0 inside and has no part along the surface, so no work is done moving a charge within or on it"] },
          { cells: ["Field just outside is σ/ε₀, along the outward normal", "Gauss's law applied to a small pill-box across the surface"] },
        ],
      },
      practiceSet: [
        { prompt: "True or false: the extra charge given to a metal ball spreads evenly through its volume.", answer: "False. It stays on the outer surface." },
        { prompt: "A charged metal sphere has a potential of 120 V at its surface. What is the potential at its centre?", answer: "120 V, since the potential is the same throughout a conductor" },
        { prompt: "The surface charge density on a metal plate is \\(1.77 \\times 10^{-7}\\) C m⁻². Find the field just outside it (ε₀ = \\(8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²).", answer: "\\(E = \\dfrac{\\sigma}{\\varepsilon_0} = 2 \\times 10^4\\) N/C, normal to the plate" },
      ],
      pyqExampleId: "e9805f45-c193-44b6-b697-dcea90f05ba1",
      traps: [
        {
          title: "Zero field taken as zero potential",
          body: "Inside a charged conductor E = 0, but V is not zero: it is constant and equal to the surface value. Since \\(E = -\\dfrac{dV}{dx} = 0\\), V simply does not change.",
        },
        {
          title: "Result written without \"in electrostatics\"",
          body: "These results hold only when the charges are at rest. When a current flows in a wire there is a field inside it. Add the words \"in the static situation\" to each result.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "kapep-shielding",
      name: "Electrostatic shielding and its use",
      intuition:
        "Wrap something in a closed metal box and the outside world's electric fields stop at the metal. The free charges in the box rearrange on its outer surface and cancel the field everywhere inside the hollow, however strong the field outside is.",
      definition:
        "- **Electrostatic shielding:** the electric field inside a charge-free cavity of a conductor is zero, whatever the size and shape of the cavity, the charge on the conductor and the outside fields. So the cavity is protected from outside electric influence.\n" +
        "- Any charge on the conductor, given or induced, sits on its outer surface.\n" +
        "- **Use:** sensitive instruments are kept inside closed metal cases so that outside fields cannot disturb them.\n" +
        "- The condition matters: the cavity must hold no charge of its own.",
      table: {
        columns: ["Situation", "Field inside the hollow", "Reason"],
        rows: [
          { cells: ["Empty hollow conductor placed near a charged rod", "Zero", "Induced charges on the outer surface cancel the rod's field inside"], noteAmber: "Board 2026 (Exam 1) asked what shielding is and one use of it." },
          { cells: ["Empty hollow conductor that is itself charged", "Zero", "Its charge stays on the outer surface"] },
          { cells: ["Instrument inside a closed metal case", "Zero, so the instrument is protected", "The case is a conductor with a charge-free cavity"] },
          { cells: ["A charge placed inside the cavity", "Not zero", "The cavity is no longer charge-free, so shielding does not apply"] },
        ],
      },
      practiceSet: [
        { prompt: "A hollow metal sphere is given a charge of 5 nC. What is the electric field at its centre?", answer: "Zero, because the field inside a charge-free cavity of a conductor is zero" },
        { prompt: "State the condition under which the field inside a cavity in a conductor is zero.", answer: "The cavity must contain no charge" },
      ],
      pyqExampleId: "bc3a6e17-8480-4ec3-8db0-6c1514bb826e",
      traps: [
        {
          title: "Definition without the cavity",
          body: "Say that the field is zero inside a CAVITY of a conductor with no charge in it. \"The field inside a conductor is zero\" alone is a different result and earns only part of the 2 marks.",
        },
        {
          title: "Use not named",
          body: "The question asks for one use: write a concrete one, such as sensitive instruments kept in metal cases. \"It protects things\" is too vague for the mark.",
        },
      ],
    },
  ],
};

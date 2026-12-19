import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EF_APPLICATIONS_NOTE: SubtopicNote = {
  subtopicName: "Applications of Gauss's Law",
  title: "Applications of Gauss's Law",
  oneLineDefinition:
    "Gauss's law gives the field of symmetric charges in one line: outside a uniformly charged spherical shell the field is q/(4πε₀r²), as if all the charge sat at the centre, and inside the shell or a charged conductor it is zero.",
  whyItMatters:
    "2 questions, one from 2024 and one from 2025. The 2024 MCQ asked how the field changes from the surface of a charged metal sphere to its centre (it is zero everywhere inside); the 2025 long answer asked Gauss's theorem with its proof and then the field outside a uniformly charged hollow sphere.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpef-shell",
      name: "Field outside a charged spherical shell",
      intuition:
        "A uniformly charged shell looks the same from every direction, so its field must point straight out and have the same size everywhere on a sphere drawn round it. That symmetry lets Gauss's law do all the work.",
      definition:
        "**Steps** (board long answer, after Gauss's law):\n" +
        "- Shell of radius R, charge q. Point P at distance r > R from the centre.\n" +
        "- Draw a concentric spherical Gaussian surface of radius r through P.\n" +
        "- By symmetry E is radial and the same at every point of it, so \\(\\phi = E \\times 4\\pi r^2\\).\n" +
        "- The whole charge q is inside: \\(E \\times 4\\pi r^2 = \\dfrac{q}{\\varepsilon_0}\\).\n" +
        "- So \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{r^2}\\): the shell acts as a point charge at its centre.\n" +
        "- **On the surface** (r = R): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q}{R^2} = \\dfrac{\\sigma}{\\varepsilon_0}\\).",
      formula: {
        label: "Field of a charged shell",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}\\ (r \\ge R), \\qquad E = 0\\ (r < R)",
      },
      authoredExample: {
        prompt: "A hollow sphere of radius 10 cm carries \\(2 \\times 10^{-8}\\) C spread evenly. Find the field 30 cm from its centre.",
        steps: [
          "The point is outside (30 cm > 10 cm), so treat the charge as if at the centre.",
          "\\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 10^{-8}}{(0.3)^2} = \\dfrac{180}{0.09} = 2000\\) N/C, radially outward.",
        ],
        answer: "2000 N/C",
      },
      selfCheckExample: {
        prompt: "For the same hollow sphere, what is the field 5 cm from its centre?",
        steps: ["The point is inside the shell, where the enclosed charge is zero, so \\(E = 0\\)."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "Why is the Gaussian surface for a shell taken as a concentric sphere?", answer: "On it the field is radial and has the same size everywhere, so φ = E × 4πr²" },
        { prompt: "How does the field outside a charged shell compare with that of a point charge at its centre?", answer: "It is the same" },
      ],
      pyqExampleId: "e8d60cc3-c445-4cfd-a841-e653c834d820",
      traps: [
        {
          title: "Using R instead of r",
          body: "Outside the shell, the distance in the formula is from the CENTRE to the point, r, not the shell's radius R.",
        },
        {
          title: "Skipping the symmetry step",
          body: "Say why E can be taken out of the integral: it is radial and has the same size all over the Gaussian sphere. That sentence carries a mark.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpef-inside-conductor",
      name: "No field inside a charged conductor",
      intuition:
        "In a metal the electrons are free. If there were any field inside, they would move until it vanished. So in the steady state the field inside a conductor is zero and all the extra charge sits on its outer surface.",
      definition:
        "- In electrostatics the field inside a conductor is **zero** at every point.\n" +
        "- Any extra charge on a conductor lies on its **outer surface**.\n" +
        "- A Gaussian surface drawn anywhere inside a charged metal sphere encloses no charge, so E = 0 there, right up to the centre.\n" +
        "- Just outside the surface the field is \\(\\dfrac{\\sigma}{\\varepsilon_0}\\), along the normal.\n" +
        "- This is why a metal box shields what is inside it (electrostatic shielding).",
      formula: {
        label: "Field inside a conductor",
        latex: "E_{inside} = 0, \\qquad E_{just\\ outside} = \\frac{\\sigma}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "A metal sphere of radius 0.1 m carries 1 μC. Find the field at its centre and just outside its surface.",
        steps: [
          "Inside a conductor E = 0, so at the centre E = 0.",
          "Just outside: \\(E = 9 \\times 10^9 \\times \\dfrac{1 \\times 10^{-6}}{(0.1)^2} = 9 \\times 10^5\\) N/C.",
        ],
        answer: "0 at the centre; 9 × 10⁵ N/C just outside",
      },
      selfCheckExample: {
        prompt: "Where does the extra charge given to a hollow metal sphere go?",
        steps: ["It spreads over the outer surface; none stays inside."],
        answer: "On the outer surface",
      },
      practiceSet: [
        { prompt: "Why is it safer to sit inside a car during a thunderstorm?", answer: "The metal body shields the inside: the field inside a conductor is zero" },
        { prompt: "What is the field at the centre of a charged metal sphere?", answer: "Zero" },
      ],
      pyqExampleId: "932d80b0-6989-498c-a6d0-34546339b02b",
      traps: [
        {
          title: "Field rising towards the centre",
          body: "Inside a conducting sphere the field does not grow or shrink: it is zero at every point. Do not confuse it with a uniformly charged SOLID insulating sphere.",
        },
        {
          title: "Zero field taken as zero potential",
          body: "Inside a charged conductor E is zero, but the potential is not zero: it is constant and equal to the surface value.",
        },
      ],
    },
  ],
};

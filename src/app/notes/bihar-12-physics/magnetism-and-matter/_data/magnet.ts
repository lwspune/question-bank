import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_MM_MAGNET_NOTE: SubtopicNote = {
  subtopicName: "The Bar Magnet",
  title: "The Bar Magnet",
  oneLineDefinition:
    "A bar magnet is a magnetic dipole of moment M = m × 2l; its field on the axis is twice its field on the equatorial line at the same distance, and in a uniform field it feels a torque MB sin θ and oscillates with T = 2π√(I/MB).",
  whyItMatters:
    "14 questions, the biggest page of this chapter, ten of them from 2022 alone, then two from 2024 and one each from 2025 and 2026. The 2022 paper asked almost everything: the unit of pole strength, the end-on position, the field on the equatorial line (a long answer), axial against equatorial field, the work done in turning a magnet, its time period and frequency, the tangent law, the relation of B to its two components, and the earth's field strength. Later papers asked the magnetic potential of a pole (2024), cutting a magnet lengthwise (2024) and across (2026), and neutral points (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpmm-dipole-moment",
      name: "Pole strength, magnetic moment and cutting a magnet",
      intuition:
        "A bar magnet behaves as if it had a north pole and a south pole near its ends. How strong a magnet it is depends on how strong the poles are and how far apart. Break it and you never get a lone pole: each piece is a complete smaller magnet.",
      definition:
        "- **Magnetic moment:** \\(M = m \\times 2l\\), m the pole strength, 2l the magnetic length; directed from S to N. Unit A m².\n" +
        "- **Pole strength** m: unit A m (since M/2l).\n" +
        "- **Cut across** (n pieces, transverse): pole strength stays m, length becomes 2l/n, so each M becomes M/n.\n" +
        "- **Cut along** the length (n pieces, lengthwise): length stays 2l, pole strength becomes m/n, so each M becomes M/n.\n" +
        "- **End-on (axial) position:** a point on the line through both poles. **Broad-side-on (equatorial):** a point on the perpendicular bisector.\n" +
        "- **Magnetic potential** of a pole at distance r: \\(V = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r}\\), like the potential of a point charge.\n" +
        "- Monopoles do not exist: every piece has both poles.",
      formula: {
        label: "Magnetic moment of a bar magnet",
        latex: "M = m \\times 2l",
      },
      authoredExample: {
        prompt: "A bar magnet of magnetic length 10 cm has pole strength 12 A m. Find its moment. It is cut across into three equal pieces; find the moment of each.",
        steps: [
          "\\(M = m \\times 2l = 12 \\times 0.1 = 1.2\\) A m².",
          "Cut across: each piece keeps m = 12 A m but has length 0.1/3 m, so \\(M' = \\dfrac{1.2}{3} = 0.4\\) A m².",
        ],
        answer: "1.2 A m²; 0.4 A m² each",
      },
      selfCheckExample: {
        prompt: "A magnet of moment 2 A m² is cut along its length into two equal strips. Find the moment of each strip.",
        steps: ["Length unchanged, pole strength halved, so each moment = 1 A m²."],
        answer: "1 A m²",
      },
      practiceSet: [
        { prompt: "What is the SI unit of pole strength?", answer: "A m" },
        { prompt: "What happens when a bar magnet is broken into two?", answer: "Each piece is a complete magnet with its own N and S pole" },
        { prompt: "What is the end-on position of a magnet?", answer: "A point on its axis, the line through its poles" },
      ],
      pyqExampleId: "9bc9a026-53f6-44bc-a63b-e2285962655e",
      traps: [
        {
          title: "Cutting gives single poles",
          body: "No cut ever isolates a pole. Each piece is a new magnet with a smaller moment.",
        },
        {
          title: "A m² for pole strength",
          body: "A m² is the unit of MOMENT. Pole strength is moment ÷ length: A m.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmm-axial-equatorial",
      name: "Field on the axis and on the equatorial line",
      intuition:
        "On the axis, both poles' fields point along the same line, so they add strongly. On the equatorial line the two fields slant in from either side, their sideways parts cancel, and only a smaller part along the axis is left: half as much for a short magnet.",
      definition:
        "**Equatorial field** (board long answer):\n" +
        "- Magnet NS, pole strength m, length 2l, centre O; point P on the perpendicular bisector at OP = r; \\(NP = SP = \\sqrt{r^2 + l^2}\\).\n" +
        "- \\(B_N = B_S = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m}{r^2 + l^2}\\); B_N points away from N, B_S towards S.\n" +
        "- Components perpendicular to the axis cancel; components along the axis add: \\(B = 2B_N\\cos\\theta\\), \\(\\cos\\theta = \\dfrac{l}{\\sqrt{r^2 + l^2}}\\).\n" +
        "- \\(B = \\dfrac{\\mu_0}{4\\pi}\\dfrac{m \\cdot 2l}{(r^2 + l^2)^{3/2}} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{M}{(r^2 + l^2)^{3/2}}\\), parallel to the axis, from N towards S.\n" +
        "- Short magnet (l ≪ r): \\(B_{eq} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{M}{r^3}\\).\n" +
        "**Axial field** of a short magnet: \\(B_{ax} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{2M}{r^3}\\), along M. So \\(B_{ax} = 2B_{eq}\\).",
      formula: {
        label: "Fields of a short bar magnet",
        latex: "B_{ax} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}, \\qquad B_{eq} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}",
      },
      authoredExample: {
        prompt: "A short magnet of moment 0.5 A m². Find its field 10 cm from its centre on the axis and on the equatorial line.",
        steps: [
          "\\(B_{ax} = 10^{-7} \\times \\dfrac{2 \\times 0.5}{(0.1)^3} = 10^{-7} \\times 1000 = 1 \\times 10^{-4}\\) T.",
          "\\(B_{eq} = \\dfrac{B_{ax}}{2} = 5 \\times 10^{-5}\\) T.",
        ],
        answer: "1 × 10⁻⁴ T on the axis; 5 × 10⁻⁵ T on the equator",
      },
      selfCheckExample: {
        prompt: "The distance from a short magnet is doubled along its axis. By what factor does the field change?",
        steps: ["\\(B \\propto \\dfrac{1}{r^3}\\), so it becomes \\(\\dfrac{1}{8}\\) of its value."],
        answer: "1/8",
      },
      practiceSet: [
        { prompt: "How does the field of a short magnet fall with distance?", answer: "As 1/r³" },
        { prompt: "What is the direction of the equatorial field relative to the magnetic moment?", answer: "Opposite to M (from N towards S)" },
      ],
      pyqExampleId: "dd02f334-2c6d-410d-ba41-02dfc03bfebd",
      traps: [
        {
          title: "Equatorial field taken as twice the axial",
          body: "It is the other way round: for a short magnet the AXIAL field is twice the equatorial field at the same distance.",
        },
        {
          title: "Adding the perpendicular parts",
          body: "In the equatorial derivation the components at right angles to the axis CANCEL; only the components along the axis add. Say so with the figure.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmm-oscillation",
      name: "Magnet in a uniform field: torque, work and oscillation",
      intuition:
        "A field tries to turn a magnet into line with itself, just as an electric field turns an electric dipole. Pull the magnet a little aside and let go, and it swings back and forth about the field direction, faster in a stronger field.",
      definition:
        "- **Torque:** \\(\\tau = MB\\sin\\theta\\), \\(\\vec{\\tau} = \\vec{M} \\times \\vec{B}\\).\n" +
        "- **Work to turn from 0 to θ:** \\(W = \\int_0^\\theta MB\\sin\\theta\\,d\\theta = MB(1 - \\cos\\theta)\\). **Potential energy:** \\(U = -MB\\cos\\theta\\).\n" +
        "- **Oscillation:** for small θ the restoring torque is \\(-MB\\theta\\), so the motion is simple harmonic with \\(T = 2\\pi\\sqrt{\\dfrac{I}{MB}}\\), I being the moment of inertia.\n" +
        "- **Frequency:** \\(n = \\dfrac{1}{2\\pi}\\sqrt{\\dfrac{MB}{I}}\\), so \\(n^2 \\propto B\\) (in the earth's field, \\(n^2 \\propto B_H\\)).",
      formula: {
        label: "Torque, work and time period",
        latex: "\\tau = MB\\sin\\theta, \\qquad W = MB(1 - \\cos\\theta), \\qquad T = 2\\pi\\sqrt{\\frac{I}{MB}}",
      },
      authoredExample: {
        prompt: "A magnet of moment 2 A m² lies along a field of 0.1 T. Find the work needed to turn it through 60°, and the torque on it in that position.",
        steps: [
          "\\(W = MB(1 - \\cos 60^\\circ) = 2 \\times 0.1 \\times 0.5 = 0.1\\) J.",
          "\\(\\tau = MB\\sin 60^\\circ = 0.2 \\times 0.866 = 0.173\\) N m.",
        ],
        answer: "0.1 J; 0.17 N m",
      },
      selfCheckExample: {
        prompt: "A magnet oscillates with period 4 s in a field. The field is made four times stronger. Find the new period.",
        steps: ["\\(T \\propto \\dfrac{1}{\\sqrt{B}}\\), so \\(T' = \\dfrac{4}{\\sqrt{4}} = 2\\) s."],
        answer: "2 s",
      },
      practiceSet: [
        { prompt: "How is the frequency of a vibrating magnet related to the field?", answer: "n² ∝ B" },
        { prompt: "What is the work done in turning a magnet from 0° to 90° in a field B?", answer: "MB" },
      ],
      pyqExampleId: "a809c7bf-6e83-4738-8b04-1cc1c7cc5134",
      traps: [
        {
          title: "MB inside the square root on top",
          body: "T = 2π√(I/MB): a stronger field or magnet makes the swing FASTER, so they sit below the line. The inverted option is the frequency's form.",
        },
        {
          title: "Work written with sin θ",
          body: "Work is MB(1 − cos θ). MB sin θ is the torque at that angle, not the work done.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bhpmm-earth-field",
      name: "Earth's field, the tangent law and neutral points",
      intuition:
        "The earth acts like a huge weak magnet. Its field at any place has a part along the ground and a part straight down. A compass needle feels the ground part; put a second field across it and the needle settles in between, at an angle that tells you how the two compare.",
      definition:
        "- **Size:** the earth's field at its surface is of the order of \\(10^{-5}\\) T (about 0.3 to 0.6 gauss).\n" +
        "- **Components:** horizontal \\(B_H = B\\cos I\\), vertical \\(B_V = B\\sin I\\), I being the dip; so \\(B^2 = B_H^2 + B_V^2\\) and \\(\\tan I = \\dfrac{B_V}{B_H}\\).\n" +
        "- **Tangent law:** a needle under two perpendicular fields B and B_H rests at θ to B_H where \\(MB\\cos\\theta = MB_H\\sin\\theta\\), so \\(B = B_H\\tan\\theta\\).\n" +
        "- **Neutral point:** where the magnet's field is equal and opposite to B_H, so the net horizontal field is zero: there \\(B = B_H\\) in size.\n" +
        "- The present NCERT book has dropped the earth's magnetism section; Bihar still asked these in 2022 and 2025.",
      formula: {
        label: "Earth's field and the tangent law",
        latex: "B^2 = B_H^2 + B_V^2, \\qquad \\tan I = \\frac{B_V}{B_H}, \\qquad B = B_H\\tan\\theta",
      },
      authoredExample: {
        prompt: "At a place \\(B_H = 3 \\times 10^{-5}\\) T and \\(B_V = 4 \\times 10^{-5}\\) T. Find the total field and the angle of dip.",
        steps: [
          "\\(B = \\sqrt{(3 \\times 10^{-5})^2 + (4 \\times 10^{-5})^2} = 5 \\times 10^{-5}\\) T.",
          "\\(\\tan I = \\dfrac{4}{3}\\), so \\(I = 53^\\circ\\) (to the nearest degree).",
        ],
        answer: "5 × 10⁻⁵ T; about 53°",
      },
      selfCheckExample: {
        prompt: "A compass needle rests at 45° to the magnetic meridian when a coil's field acts at right angles to B_H. Compare the two fields.",
        steps: ["\\(B = B_H\\tan 45^\\circ = B_H\\): the fields are equal."],
        answer: "B = B_H",
      },
      practiceSet: [
        { prompt: "What is the net horizontal field at a neutral point?", answer: "Zero" },
        { prompt: "What is the order of the earth's magnetic field at its surface?", answer: "10⁻⁵ T" },
      ],
      pyqExampleId: "37b6f7fd-cab2-4614-aadf-9a035b9e0a8d",
      traps: [
        {
          title: "B = 0 at a neutral point",
          body: "At a neutral point the NET field is zero, because the magnet's field B equals B_H and opposes it. The magnet's own field is not zero.",
        },
        {
          title: "Subtracting the components",
          body: "B_H and B_V are at right angles, so B² = B_H² + B_V². A minus sign belongs to no form of it.",
        },
      ],
    },
  ],
};

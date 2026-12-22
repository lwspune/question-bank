import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_EP_POTENTIAL_NOTE: SubtopicNote = {
  subtopicName: "Electrostatic Potential due to Charges and Dipoles",
  title: "Electrostatic Potential due to Charges and Dipoles",
  oneLineDefinition:
    "Electric potential is the work done per unit positive charge in bringing it from infinity to a point; a point charge gives V = q/(4πε₀r), the potential falls along the field, and a dipole's field on its axis is 2p/(4πε₀r³) far away.",
  whyItMatters:
    "5 questions, one each from 2023, 2024 and 2025 and two from 2026. Three are written: why an electron moves towards higher potential (2023), the derivation of the field on the axis of a dipole (2025) and the derivation of the potential of a point charge (2026). Two are one-mark parts: a blank on what potential does along the field (2024, it decreases) and an MCQ on the potential of the earth (2026, zero).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppep-point-charge",
      name: "Electric potential and the potential of a point charge",
      intuition:
        "Carrying a small positive charge towards a big positive charge is like walking uphill: you must keep pushing. The potential at a spot says how much of that pushing, per coulomb, it took to arrive there from very far away. Being a plain number, the potentials of many charges just add up.",
      definition:
        "- **Definition:** the electrostatic potential at a point is the work done by an external force in bringing a unit positive charge, without acceleration, from infinity to that point. \\(V = \\dfrac{W}{q}\\), unit volt (1 V = 1 J C⁻¹). It is a scalar.\n" +
        "- **Zero of potential:** the derivations take V = 0 at infinity. In practice the earth is taken as the zero of potential, because it is so large that adding or removing charge does not change its potential.\n" +
        "**Derivation for a point charge Q at O** (board answer, one step a line):\n" +
        "- Take the path along the radius from infinity to P, at distance r from O. At an in-between point P′ at distance r′, the force on a unit positive charge is \\(\\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\), directed away from O.\n" +
        "- The external force is equal and opposite, so the work done from r′ to r′ + Δr′ is \\(\\Delta W = -\\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}\\Delta r'\\) (positive, since Δr′ is negative on the way in).\n" +
        "- Integrate from \\(r' = \\infty\\) to \\(r' = r\\): \\(W = -\\displaystyle\\int_\\infty^r \\dfrac{Q}{4\\pi\\varepsilon_0 r'^2}dr' = \\dfrac{Q}{4\\pi\\varepsilon_0 r}\\).\n" +
        "- So \\(V(r) = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\). It holds for Q of either sign: negative near a negative charge.\n" +
        "- **Several charges:** \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\left(\\dfrac{q_1}{r_1} + \\dfrac{q_2}{r_2} + \\dots\\right)\\), each with its own sign.",
      formula: {
        label: "Potential of a point charge",
        latex: "V = \\frac{W}{q}, \\qquad V(r) = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}",
        symbols: [
          { symbol: "\\(Q\\)", meaning: "the source charge, with its sign" },
          { symbol: "\\(r\\)", meaning: "distance of the point from the charge" },
          { symbol: "\\(\\frac{1}{4\\pi\\varepsilon_0}\\)", meaning: "9 × 10⁹ N m² C⁻²" },
        ],
      },
      authoredExample: {
        prompt: "Find the potential at a point 0.27 m from a charge of \\(-6 \\times 10^{-9}\\) C. How much work must an external agent do to bring a charge of \\(+2\\ \\mu\\)C from infinity to that point?",
        steps: [
          "Given: \\(Q = -6 \\times 10^{-9}\\) C, \\(r = 0.27\\) m, \\(q = 2 \\times 10^{-6}\\) C.",
          "Formula: \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{r}\\).",
          "Substitution: \\(V = 9 \\times 10^9 \\times \\dfrac{-6 \\times 10^{-9}}{0.27} = \\dfrac{-54}{0.27} = -200\\) V.",
          "Work: \\(W = qV = 2 \\times 10^{-6} \\times (-200) = -4 \\times 10^{-4}\\) J. The negative sign means the attraction pulls the charge in, so the agent holds it back.",
        ],
        answer: "V = −200 V; W = −4 × 10⁻⁴ J",
      },
      selfCheckExample: {
        prompt: "At what distance from a charge of \\(2 \\times 10^{-9}\\) C is the potential 60 V?",
        steps: ["\\(r = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{Q}{V} = \\dfrac{9 \\times 10^9 \\times 2 \\times 10^{-9}}{60} = \\dfrac{18}{60} = 0.3\\) m."],
        answer: "0.3 m",
      },
      practiceSet: [
        { prompt: "The potential at distance r from a point charge is V. What is it at distance 2r?", answer: "V/2 (potential varies as 1/r)" },
        { prompt: "A point P is 0.1 m from a charge of \\(+2\\) nC and 0.2 m from a charge of \\(-2\\) nC. Find the potential at P.", answer: "\\(9 \\times 10^9 \\times (2 \\times 10^{-8} - 1 \\times 10^{-8}) = 90\\) V" },
        { prompt: "Is electric potential a scalar or a vector quantity?", answer: "A scalar" },
      ],
      pyqExampleId: "ef85f339-429d-4951-aafe-86bb4c5f54ec",
      traps: [
        {
          title: "Potential written with r squared",
          body: "The FIELD of a point charge falls as \\(\\dfrac{1}{r^2}\\); its POTENTIAL falls as \\(\\dfrac{1}{r}\\). Writing \\(\\dfrac{Q}{4\\pi\\varepsilon_0 r^2}\\) for V loses the final mark of the derivation.",
        },
        {
          title: "Earth's potential taken as infinite",
          body: "The earth is the zero of potential in practice, so the answer is zero. \"Infinite\" and \"one\" are the options set for a guess.",
        },
        {
          title: "Derivation without the limits",
          body: "Show the integral from \\(r' = \\infty\\) to \\(r' = r\\) and say why the work is done against a repulsive force. Writing only the final formula earns one mark of the derivation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppep-downhill",
      name: "Potential along the field, and which way a charge moves",
      intuition:
        "The field always points downhill in potential, the way the potential drops fastest. A positive charge rolls downhill with it. An electron is pushed the other way, so it climbs to higher potential, yet its potential energy still falls, because its charge is negative.",
      definition:
        "- **Direction:** the electric field points in the direction in which the potential **decreases** most steeply. So moving along the field, potential decreases.\n" +
        "- **Size:** \\(E = -\\dfrac{dV}{dr}\\); in a uniform field \\(E = \\dfrac{V}{d}\\), so a field can be given in V m⁻¹.\n" +
        "- **A positive charge** feels \\(\\vec{F} = q\\vec{E}\\), along the field: it moves from high to low potential.\n" +
        "- **An electron** feels \\(\\vec{F} = -e\\vec{E}\\), opposite to the field: it moves from low to **high** potential.\n" +
        "- Both move towards lower potential energy. For the electron \\(U = -eV\\), which falls as V rises; the energy lost as potential energy appears as kinetic energy.\n" +
        "- An electron moving through a potential difference of V volts gains V electron-volt of energy, 1 eV = \\(1.6 \\times 10^{-19}\\) J.",
      formula: {
        label: "Field and potential",
        latex: "E = -\\frac{dV}{dr}, \\qquad \\Delta U = q\\,\\Delta V",
      },
      authoredExample: {
        prompt: "An electron moves from point A at 20 V to point B at 70 V. Find the change in its potential energy and the kinetic energy it gains.",
        steps: [
          "Given: \\(q = -1.6 \\times 10^{-19}\\) C, \\(\\Delta V = V_B - V_A = 70 - 20 = 50\\) V.",
          "Formula: \\(\\Delta U = q\\,\\Delta V\\).",
          "Substitution: \\(\\Delta U = (-1.6 \\times 10^{-19}) \\times 50 = -8 \\times 10^{-18}\\) J, a fall in potential energy.",
          "The kinetic energy gained equals this fall: \\(8 \\times 10^{-18}\\) J, which is 50 eV.",
        ],
        answer: "ΔU = −8 × 10⁻¹⁸ J; KE gained = 8 × 10⁻¹⁸ J (50 eV)",
      },
      selfCheckExample: {
        prompt: "Points A and B lie on one field line, and the field points from A to B. The potential at A is 50 V. Is the potential at B more or less than 50 V?",
        steps: ["Potential decreases along the field, so \\(V_B < 50\\) V."],
        answer: "Less than 50 V",
      },
      practiceSet: [
        { prompt: "The potential in a region is \\(V = 40 - 10x\\) volt, with x in metre. Find the electric field.", answer: "\\(E = -\\dfrac{dV}{dx} = 10\\) V/m, along +x" },
        { prompt: "An electron starts from rest and moves through a potential difference of 100 V. How much energy does it gain, in eV?", answer: "100 eV" },
      ],
      pyqExampleId: "847a72be-17a4-4ceb-9eb1-32173748c839",
      traps: [
        {
          title: "\"Increases\" in the blank",
          body: "Along the direction of the field the potential DECREASES. The field points from high potential to low potential.",
        },
        {
          title: "Electron sent to low potential",
          body: "A positive charge goes to lower potential; an electron goes to HIGHER potential, because the force on it is opposite to the field. Give that reason, \\(\\vec{F} = -e\\vec{E}\\), or the answer is half marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mppep-dipole-axis",
      name: "Dipole: its potential and the field on its axis",
      intuition:
        "On the axis of a dipole you are nearer one charge than the other. The nearer charge wins, but only just, because the farther one nearly cancels it. That near-cancellation is why a dipole's field falls off faster than a single charge's.",
      definition:
        "- **Potential of a dipole** (far away, \\(r \\gg a\\)): \\(V = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{p\\cos\\theta}{r^2}\\). On the axis \\(V = \\dfrac{p}{4\\pi\\varepsilon_0 r^2}\\); on the equatorial plane V = 0.\n" +
        "**Field on the axis** (taught in Chapter 1 of the book, asked under this chapter in 2025):\n" +
        "- Charges \\(-q\\) at A and \\(+q\\) at B, distance 2a apart, centre O; P on the axis at distance r from O, on the side of \\(+q\\).\n" +
        "- Field due to \\(+q\\), along \\(\\hat{p}\\): \\(E_{+q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r - a)^2}\\).\n" +
        "- Field due to \\(-q\\), opposite to \\(\\hat{p}\\): \\(E_{-q} = \\dfrac{q}{4\\pi\\varepsilon_0 (r + a)^2}\\).\n" +
        "- Total: \\(E = \\dfrac{q}{4\\pi\\varepsilon_0}\\left[\\dfrac{1}{(r - a)^2} - \\dfrac{1}{(r + a)^2}\\right] = \\dfrac{q}{4\\pi\\varepsilon_0}\\dfrac{4ar}{(r^2 - a^2)^2}\\), along \\(\\hat{p}\\).\n" +
        "- With \\(p = q \\times 2a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2pr}{(r^2 - a^2)^2}\\).\n" +
        "- For \\(r \\gg a\\): \\(E = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2p}{r^3}\\).",
      formula: {
        label: "Short dipole on its axis",
        latex: "E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}, \\qquad V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^2}",
      },
      authoredExample: {
        prompt: "A short dipole has dipole moment \\(8 \\times 10^{-10}\\) C m. Find the electric field and the potential at a point on its axis 0.2 m from its centre.",
        steps: [
          "Given: \\(p = 8 \\times 10^{-10}\\) C m, \\(r = 0.2\\) m, so \\(r^3 = 0.008\\) m³ and \\(r^2 = 0.04\\) m².",
          "Field: \\(E = 9 \\times 10^9 \\times \\dfrac{2 \\times 8 \\times 10^{-10}}{0.008} = \\dfrac{14.4}{0.008} = 1800\\) N/C, along the dipole moment.",
          "Potential: \\(V = 9 \\times 10^9 \\times \\dfrac{8 \\times 10^{-10}}{0.04} = \\dfrac{7.2}{0.04} = 180\\) V.",
        ],
        answer: "E = 1800 N/C along p; V = 180 V",
      },
      selfCheckExample: {
        prompt: "The field at a far point on the axis of a short dipole is E. What is it at twice that distance on the axis?",
        steps: ["\\(E \\propto \\dfrac{1}{r^3}\\), so doubling r divides E by \\(2^3 = 8\\)."],
        answer: "E/8",
      },
      practiceSet: [
        { prompt: "What is the potential at a point on the equatorial plane of a dipole?", answer: "Zero" },
        { prompt: "In which direction does the field at an axial point of a dipole point?", answer: "Along the dipole moment, from −q towards +q" },
      ],
      pyqExampleId: "ac20e0c9-59e2-4daf-87a2-d862be52c052",
      traps: [
        {
          title: "Adding the two fields",
          body: "On the axis the two fields point in OPPOSITE directions, so subtract: \\(E_{+q} - E_{-q}\\). The nearer charge \\(+q\\) gives the larger field.",
        },
        {
          title: "1/r² for the dipole field",
          body: "A dipole's FIELD falls as \\(\\dfrac{1}{r^3}\\) and its POTENTIAL as \\(\\dfrac{1}{r^2}\\). State \\(r \\gg a\\) before dropping \\(a^2\\), and give the direction of E.",
        },
      ],
    },
  ],
};

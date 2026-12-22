import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_MC_GALVANOMETER_NOTE: SubtopicNote = {
  subtopicName: "The Moving Coil Galvanometer",
  title: "The Moving Coil Galvanometer",
  oneLineDefinition:
    "In a moving coil galvanometer a coil in a radial field feels the torque NIAB, which a spring or suspension balances with kθ, so the deflection is proportional to the current; it is made an ammeter with a small shunt in parallel and a voltmeter with a large resistance in series.",
  whyItMatters:
    "3 questions. Two are Section A blanks: what is joined in parallel to make a galvanometer an ammeter (a shunt, 2025) and the name of the deflection per unit voltage (voltage sensitivity, 2026). The third is a long answer from the 2020 paper, on the old syllabus: the construction of a suspended coil galvanometer with a labelled diagram, and the proof that the current is proportional to the deflection.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpmc-coil",
      name: "Construction and the proof that current is proportional to deflection",
      intuition:
        "The current tries to turn the coil and the spring (or the twisted strip) tries to turn it back. The coil stops where the two turning effects are equal. Since the magnetic turning effect grows in step with the current, the angle at which the coil stops measures the current.",
      definition:
        "- **NCERT's galvanometer:** a coil of many turns, free to rotate about a fixed axis, in a uniform radial magnetic field. A cylindrical soft iron core inside the coil makes the field radial and also stronger. A spring gives the restoring torque and a pointer moves over a scale.\n" +
        "- **Suspended coil type (2020 paper, old syllabus):** a rectangular coil of fine insulated copper wire on a non-magnetic frame hangs by a thin phosphor-bronze strip from a torsion head, between the concave poles of a strong horseshoe magnet, with a soft iron cylinder inside. A loosely coiled spring joins its lower end to a terminal, and a small mirror on the strip, with a lamp and scale, reads the deflection.\n" +
        "- **Labels for the diagram:** torsion head, phosphor-bronze strip, mirror, coil, soft iron core, concave N and S poles, spring, terminals.\n" +
        "**Proof that I ∝ θ:**\n" +
        "- In the radial field the plane of the coil always stays along B, so sin of the angle is 1 and the deflecting torque is \\(\\tau = NIAB\\).\n" +
        "- The twisted spring or strip gives a restoring torque \\(k\\theta\\), k being the torsional constant.\n" +
        "- At equilibrium \\(k\\theta = NIAB\\), so \\(\\theta = \\left(\\dfrac{NAB}{k}\\right)I\\), that is \\(I \\propto \\theta\\). The scale is therefore linear.",
      formula: {
        label: "Balance of torques in the galvanometer",
        latex: "k\\theta = NIAB, \\qquad \\theta = \\left(\\frac{NAB}{k}\\right) I",
        symbols: [
          { symbol: "\\(k\\)", meaning: "torsional constant, restoring torque per unit twist" },
          { symbol: "\\(\\theta\\)", meaning: "steady deflection of the coil" },
          { symbol: "\\(A\\)", meaning: "area of the coil" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer coil has 150 turns, each of area \\(1.2 \\times 10^{-4}\\) m², in a radial field of 0.5 T. The torsional constant is \\(3 \\times 10^{-6}\\) N m per radian. Find the deflection for a current of 40 μA.",
        steps: [
          "Given: \\(N = 150\\), \\(A = 1.2 \\times 10^{-4}\\) m², \\(B = 0.5\\) T, \\(k = 3 \\times 10^{-6}\\) N m rad⁻¹, \\(I = 4 \\times 10^{-5}\\) A.",
          "Formula: \\(\\theta = \\dfrac{NIAB}{k}\\).",
          "Substitution: \\(\\theta = \\dfrac{150 \\times 4 \\times 10^{-5} \\times 1.2 \\times 10^{-4} \\times 0.5}{3 \\times 10^{-6}} = \\dfrac{3.6 \\times 10^{-7}}{3 \\times 10^{-6}}\\).",
          "\\(\\theta = 0.12\\) rad.",
        ],
        answer: "0.12 rad",
      },
      selfCheckExample: {
        prompt: "A galvanometer turns through 0.25 rad when 20 μA flows in it. What current turns it through 0.6 rad?",
        steps: [
          "\\(I \\propto \\theta\\), so \\(I_2 = I_1 \\times \\dfrac{\\theta_2}{\\theta_1} = 20 \\times \\dfrac{0.6}{0.25}\\) μA.",
          "\\(I_2 = 48\\) μA.",
        ],
        answer: "48 μA",
      },
      practiceSet: [
        { prompt: "Why is a soft iron cylinder placed inside the coil of a moving coil galvanometer?", answer: "It makes the field radial and also makes it stronger" },
        { prompt: "Why are the pole pieces of the magnet made concave?", answer: "With the soft iron core they make the field radial, so the plane of the coil always lies along the field" },
        { prompt: "Why is the scale of a moving coil galvanometer evenly marked?", answer: "Because the deflection is proportional to the current, θ = (NAB/k) I" },
      ],
      pyqExampleId: "015c7bdd-82f8-4c21-a9de-5bce36eac49b",
      traps: [
        {
          title: "sin θ kept in the torque",
          body: "In a radial field the plane of the coil always lies along B, so the torque is NIAB with no sine. Say that the field is radial; that is the reason for the step.",
        },
        {
          title: "The diagram without labels",
          body: "When the question says draw a labelled diagram, the labels carry the marks: name the strip, mirror, coil, core, poles and spring.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-sensitivity",
      name: "Current sensitivity and voltage sensitivity",
      intuition:
        "A sensitive meter is one that swings a long way for a small cause. Measure the swing per ampere and you have the current sensitivity; divide by the coil's resistance as well and you have the swing per volt, the voltage sensitivity.",
      definition:
        "- **Current sensitivity:** the deflection per unit current, \\(\\dfrac{\\theta}{I} = \\dfrac{NAB}{k}\\).\n" +
        "- **Voltage sensitivity:** the deflection per unit voltage, \\(\\dfrac{\\theta}{V} = \\dfrac{NAB}{kR}\\), R being the resistance of the galvanometer, since V = IR.\n" +
        "- **To raise the current sensitivity:** more turns N, a bigger area A, a stronger field B or a smaller torsional constant k. A maker usually adds turns.\n" +
        "- **More turns do not raise the voltage sensitivity:** if N is doubled with the same wire, R doubles too, so NAB/kR is unchanged.\n" +
        "- **Units:** current sensitivity in rad/A (or divisions per ampere), voltage sensitivity in rad/V.",
      formula: {
        label: "Current and voltage sensitivity",
        latex: "\\frac{\\theta}{I} = \\frac{NAB}{k}, \\qquad \\frac{\\theta}{V} = \\frac{NAB}{kR}",
        symbols: [
          { symbol: "\\(R\\)", meaning: "resistance of the galvanometer coil" },
          { symbol: "\\(k\\)", meaning: "torsional constant" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer has a current sensitivity of 800 rad/A and a coil resistance of 50 Ω. Find its voltage sensitivity.",
        steps: [
          "Given: \\(\\dfrac{\\theta}{I} = 800\\) rad/A, \\(R = 50\\ \\Omega\\).",
          "Formula: \\(\\dfrac{\\theta}{V} = \\dfrac{\\theta}{IR} = \\dfrac{1}{R} \\times \\dfrac{\\theta}{I}\\).",
          "Substitution: \\(\\dfrac{\\theta}{V} = \\dfrac{800}{50}\\).",
          "\\(\\dfrac{\\theta}{V} = 16\\) rad/V.",
        ],
        answer: "16 rad/V",
      },
      selfCheckExample: {
        prompt: "A galvanometer coil is rewound with four times as many turns of the same wire, so its resistance becomes four times. How do its current and voltage sensitivities change?",
        steps: [
          "Current sensitivity NAB/k is proportional to N, so it becomes 4 times.",
          "Voltage sensitivity NAB/kR has both N and R four times, so it is unchanged.",
        ],
        answer: "Current sensitivity 4 times; voltage sensitivity the same",
      },
      practiceSet: [
        { prompt: "Define the current sensitivity of a galvanometer.", answer: "The deflection per unit current through it, θ/I = NAB/k" },
        { prompt: "Name two ways of raising the current sensitivity of a moving coil galvanometer.", answer: "Any two of: more turns, a larger coil area, a stronger magnetic field, a smaller torsional constant" },
      ],
      pyqExampleId: "c33dc73f-aee1-4d96-b8c2-88ab68a4b713",
      traps: [
        {
          title: "The two sensitivities swapped",
          body: "Deflection per unit CURRENT is current sensitivity; deflection per unit VOLTAGE is voltage sensitivity. The 2026 blank wanted voltage sensitivity.",
        },
        {
          title: "A stiffer spring for more sensitivity",
          body: "k is in the denominator. A spring that twists EASILY, with a small k, makes the galvanometer more sensitive.",
        },
        {
          title: "More turns raise everything",
          body: "More turns raise the current sensitivity, but the resistance rises in the same ratio, so the voltage sensitivity stays the same.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpmc-meters",
      name: "Making an ammeter and a voltmeter from a galvanometer",
      intuition:
        "A galvanometer reaches full scale with a tiny current. To measure a big current, give most of it a low-resistance side path past the coil: that is an ammeter. To measure a voltage without drawing current, put a big resistance in line with the coil: that is a voltmeter.",
      definition:
        "- **Ammeter:** a small resistance \\(r_s\\), called the **shunt**, is joined in **parallel** with the coil. Most of the current goes through the shunt, and the meter's resistance is about \\(r_s\\), small.\n" +
        "- **Shunt for range I** (full-scale current \\(I_g\\), coil resistance G): the shunt and coil share one voltage, \\(I_g G = (I - I_g)r_s\\), so \\(r_s = \\dfrac{I_g G}{I - I_g}\\).\n" +
        "- **Voltmeter:** a large resistance R is joined in **series** with the coil. The voltmeter is then joined in parallel across the part of the circuit, and it draws very little current.\n" +
        "- **Series resistance for range V:** \\(V = I_g(G + R)\\), so \\(R = \\dfrac{V}{I_g} - G\\).\n" +
        "- **Ideal meters:** an ideal ammeter has zero resistance; an ideal voltmeter has infinite resistance.",
      formula: {
        label: "Shunt and series resistance",
        latex: "r_s = \\frac{I_g G}{I - I_g}, \\qquad R = \\frac{V}{I_g} - G",
        symbols: [
          { symbol: "\\(I_g\\)", meaning: "current for full-scale deflection" },
          { symbol: "\\(G\\)", meaning: "resistance of the galvanometer coil" },
          { symbol: "\\(r_s\\)", meaning: "shunt resistance, in parallel with the coil" },
        ],
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 45 Ω gives full-scale deflection for 3 mA. What shunt converts it into an ammeter reading up to 1.5 A, and how is it joined?",
        steps: [
          "Given: \\(G = 45\\ \\Omega\\), \\(I_g = 3 \\times 10^{-3}\\) A, \\(I = 1.5\\) A.",
          "Formula: \\(r_s = \\dfrac{I_g G}{I - I_g}\\).",
          "Substitution: \\(r_s = \\dfrac{3 \\times 10^{-3} \\times 45}{1.5 - 0.003} = \\dfrac{0.135}{1.497}\\).",
          "\\(r_s = 0.09\\ \\Omega\\), joined in parallel with the coil.",
        ],
        answer: "about 0.09 Ω in parallel",
      },
      selfCheckExample: {
        prompt: "A galvanometer of resistance 45 Ω gives full-scale deflection for 3 mA. What resistance makes it a voltmeter reading up to 15 V, and how is it joined?",
        steps: [
          "\\(R = \\dfrac{V}{I_g} - G = \\dfrac{15}{3 \\times 10^{-3}} - 45 = 5000 - 45\\).",
          "\\(R = 4955\\ \\Omega\\), in series with the coil.",
        ],
        answer: "4955 Ω in series",
      },
      practiceSet: [
        { prompt: "What is the resistance of an ideal ammeter?", answer: "Zero" },
        { prompt: "How is a voltmeter joined to the part of a circuit across which it measures the voltage?", answer: "In parallel with that part" },
        { prompt: "Does a shunt raise or lower the resistance of a galvanometer?", answer: "It lowers it: the shunt in parallel makes the total resistance smaller than the shunt itself" },
      ],
      pyqExampleId: "03ede4da-0d7a-4e9d-a83f-39296d773ff0",
      traps: [
        {
          title: "Shunt in series, resistance in parallel",
          body: "It is the other way round. Ammeter: a small shunt in PARALLEL with the coil. Voltmeter: a large resistance in SERIES with the coil.",
        },
        {
          title: "A large resistance written in the ammeter blank",
          body: "An ammeter must have a small resistance, so the part joined in parallel is a SHUNT, a low resistance. A high resistance there is the voltmeter's part, and loses the mark.",
        },
      ],
    },
  ],
};

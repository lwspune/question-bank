import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_PH_MC_LOOPS_NOTE: SubtopicNote = {
  subtopicName: "Current Loops, Magnetic Moment and the Galvanometer",
  title: "Current Loops, Magnetic Moment and the Galvanometer",
  oneLineDefinition:
    "A current loop as a magnetic dipole, its magnetic moment and the torque on it in a field, and the moving coil galvanometer turned into an ammeter or a voltmeter.",
  whyItMatters:
    "This page has 6 questions, at least one every year. Three use the magnetic moment: a charge going round a circle (2023), an orbiting electron (2026), and the torque on a square loop (2024). Three are on the galvanometer: the torque on its coil, the resistance of a shunted ammeter, and a set of statements on loops, wires, meters and conversion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "cuetpmc-moment",
      name: "Magnetic moment and the torque on a loop",
      intuition:
        "A current loop behaves like a small bar magnet. Its strength is the magnetic moment, current times area. A field turns the loop until its moment lines up with the field; the twisting is largest when the moment is at right angles to the field, which happens when the field lies in the plane of the loop.",
      definition:
        "- Magnetic moment: \\(m = NIA\\), pointing along the normal to the loop (right-hand rule).\n" +
        "- Torque: \\(\\vec\\tau = \\vec m \\times \\vec B\\), \\(\\tau = NIAB\\sin\\theta\\), θ between the normal and B.\n" +
        "- Field in the plane of the loop: θ = 90°, torque largest. Field along the normal: no torque.\n" +
        "- Torque depends on the area, not the shape, of a flat loop. Net FORCE in a uniform field is zero.\n" +
        "- A charge q going round a circle of radius r at speed v, or with frequency ν, is a current \\(I = \\dfrac{q}{T} = q\\nu = \\dfrac{qv}{2\\pi r}\\), so \\(m = I\\pi r^{2}\\).",
      formula: {
        label: "Moment and torque",
        latex: "m = NIA, \\qquad \\tau = NIAB\\sin\\theta, \\qquad I = q\\nu = \\frac{qv}{2\\pi r}",
      },
      authoredExample: {
        prompt: "A circular coil of 50 turns and area \\(2 \\times 10^{-3}\\ \\text{m}^{2}\\) carries 4 A in a field of 0.3 T at 30° to its normal. Find the torque.",
        steps: [
          "\\(m = NIA = 50 \\times 4 \\times 2 \\times 10^{-3} = 0.4\\ \\text{A m}^{2}\\).",
          "\\(\\tau = mB\\sin\\theta = 0.4 \\times 0.3 \\times 0.5 = 0.06\\ \\text{N m}\\).",
        ],
        answer: "0.06 N m",
      },
      selfCheckExample: {
        prompt: "A charge of 2 µC goes round a circle 100 times a second. What current does it make?",
        steps: ["\\(I = q\\nu = 2 \\times 10^{-6} \\times 100 = 2 \\times 10^{-4}\\ \\text{A}\\)."],
        answer: "\\(2 \\times 10^{-4}\\) A",
      },
      practiceSet: [
        { prompt: "What is the net force on a current loop in a uniform field?", answer: "Zero" },
        { prompt: "A square loop is reshaped into a rectangle of the same area. What happens to the torque on it?", answer: "It stays the same" },
        { prompt: "What is the SI unit of magnetic moment?", answer: "A m²" },
        { prompt: "In which position is the torque on a loop zero?", answer: "When its normal is along the field" },
      ],
      pyqExampleId: "3aa494bc-f278-4264-8d61-8f7e87e4ec0e",
      traps: [
        {
          title: "Field in the plane means maximum torque",
          body: "θ is measured from the NORMAL of the loop. A field parallel to the plane is at 90° to the normal, so the torque is NIAB, not zero.",
        },
        {
          title: "Convert cm² to m²",
          body: "A side of 1 cm gives an area of \\(10^{-4}\\ \\text{m}^{2}\\), not \\(10^{-2}\\). Squaring the conversion is the step most often skipped.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cuetpmc-galvanometer",
      name: "The galvanometer, ammeter and voltmeter",
      intuition:
        "A galvanometer is a coil on a spring in a radial field: the current's torque turns it until the spring balances it, so the turn is proportional to the current. It reads only tiny currents. A small resistance in parallel lets most of a big current bypass it (an ammeter); a large resistance in series lets it measure voltage (a voltmeter).",
      definition:
        "- Torque on the coil in a radial field: \\(\\tau = NIAB\\), balanced by the spring \\(k\\phi\\), so \\(\\phi = \\dfrac{NAB}{k}I\\).\n" +
        "- **Current sensitivity** \\(\\dfrac{\\phi}{I} = \\dfrac{NAB}{k}\\); **voltage sensitivity** \\(\\dfrac{\\phi}{V} = \\dfrac{NAB}{kG}\\).\n" +
        "- Ammeter: a small **shunt** S in parallel, \\(S = \\dfrac{I_g G}{I - I_g}\\). The ammeter's resistance is \\(\\dfrac{GS}{G + S}\\), less than S.\n" +
        "- Voltmeter: a large R in series, \\(R = \\dfrac{V}{I_g} - G\\).\n" +
        "- Ideal ammeter: zero resistance (in series). Ideal voltmeter: infinite resistance (in parallel).",
      formula: {
        label: "Conversion",
        latex: "S = \\frac{I_g G}{I - I_g}, \\qquad R = \\frac{V}{I_g} - G",
      },
      authoredExample: {
        prompt: "A galvanometer of resistance 50 Ω gives full deflection at 2 mA. What resistance in series turns it into a voltmeter reading up to 10 V?",
        steps: [
          "\\(R = \\dfrac{V}{I_g} - G = \\dfrac{10}{2 \\times 10^{-3}} - 50\\).",
          "\\(R = 5000 - 50 = 4950\\ \\Omega\\).",
        ],
        answer: "4950 Ω in series",
      },
      selfCheckExample: {
        prompt: "A galvanometer of 90 Ω gives full deflection at 1 mA. What shunt lets it read up to 10 mA?",
        steps: ["\\(S = \\dfrac{I_gG}{I - I_g} = \\dfrac{1 \\times 90}{10 - 1} = 10\\ \\Omega\\)."],
        answer: "10 Ω in parallel",
      },
      practiceSet: [
        { prompt: "Why is the field in a moving coil galvanometer made radial?", answer: "So the plane of the coil is always along the field and the torque is NIAB at every angle" },
        { prompt: "Is a shunt joined in series or in parallel with the galvanometer?", answer: "In parallel" },
        { prompt: "Which has the higher resistance, an ammeter or a voltmeter?", answer: "A voltmeter" },
        { prompt: "A 100 Ω galvanometer is shunted by 100 Ω. What is the resistance of the ammeter?", answer: "50 Ω" },
      ],
      pyqExampleId: "86ca7ae2-d85c-48ce-8cd7-851a4bd86460",
      traps: [
        {
          title: "Shunt in parallel, multiplier in series",
          body: "An ammeter has its small resistance in PARALLEL; a voltmeter has its large one in SERIES. The combined ammeter resistance is less than the shunt itself.",
        },
        {
          title: "The voltmeter resistance subtracts G",
          body: "\\(V/I_g\\) is the total resistance needed. The series resistor is that minus the galvanometer's own G.",
        },
      ],
    },
  ],
};

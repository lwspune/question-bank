import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_EI_MOTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Motional Electromotive Force",
  title: "Motional Electromotive Force",
  oneLineDefinition:
    "A conductor moving through a magnetic field has an emf across it: ε = Blv for a straight rod of length l sliding at speed v at right angles to B, and ε = ½BωR² for a rod of length R turning about one end with angular speed ω.",
  whyItMatters:
    "1 question: the 2026 paper set an MCQ on a bicycle wheel turning in the earth's field, asking what happens to the emf between the axle and the rim when the number of spokes is doubled. To answer it you need the emf of one rotating rod and the reason the spokes act in parallel. The sliding-rod result Blv comes first, because the rotating rod is built from it.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpei-blv",
      name: "Motional emf of a sliding rod, Blv",
      intuition:
        "Lay a wire frame flat in a magnetic field and slide one side of it along the rails. The frame grows or shrinks, so the flux through it changes, and an emf appears even though the field itself never changes. From the rod's point of view, its free electrons are being carried through the field, and the magnetic force on them pushes them along the rod, piling charge at one end.",
      definition:
        "**Set-up (describe the figure):** a rectangular frame PQRS lies in a uniform field B at right angles to its plane. The arm PQ, of length l, is free to slide along the rails with speed v. Let x be the distance of PQ from the fixed end RS.\n" +
        "- Flux through the frame: \\(\\Phi_B = Blx\\).\n" +
        "- Faraday's law: \\(\\varepsilon = -\\dfrac{d\\Phi_B}{dt} = -Bl\\dfrac{dx}{dt}\\).\n" +
        "- PQ moves towards RS, so x decreases and \\(\\dfrac{dx}{dt} = -v\\).\n" +
        "- Hence \\(\\varepsilon = Blv\\), the **motional emf**.\n" +
        "**From the Lorentz force:** a charge q in the moving rod feels a force of size qvB along the rod. Carrying it from one end to the other, this force does work qvBl, and emf is work per unit charge, so \\(\\varepsilon = Blv\\) again.\n" +
        "- The formula needs B, l and v at right angles to one another. A rod moving along the field, or along its own length, has no emf.",
      formula: {
        label: "Motional emf of a straight rod",
        latex: "\\varepsilon = Blv",
        symbols: [
          { symbol: "\\(B\\)", meaning: "magnetic field, in tesla" },
          { symbol: "\\(l\\)", meaning: "length of the moving rod, in metre" },
          { symbol: "\\(v\\)", meaning: "speed of the rod at right angles to the field, in metre per second" },
        ],
      },
      authoredExample: {
        prompt:
          "A metal rod 40 cm long slides at 6 m/s along two parallel rails placed at right angles to a uniform field of 0.15 T. The rails are joined by a resistor so that the whole circuit has a resistance of 3 Ω. Find the emf across the rod and the current in the circuit.",
        steps: [
          "Given: \\(l = 0.4\\ \\text{m}\\), \\(v = 6\\ \\text{m/s}\\), \\(B = 0.15\\ \\text{T}\\), \\(R = 3\\ \\Omega\\).",
          "Formula: \\(\\varepsilon = Blv\\), \\(I = \\dfrac{\\varepsilon}{R}\\).",
          "Substitution: \\(\\varepsilon = 0.15 \\times 0.4 \\times 6 = 0.36\\ \\text{V}\\).",
          "\\(I = \\dfrac{0.36}{3} = 0.12\\ \\text{A}\\).",
        ],
        answer: "0.36 V and 0.12 A",
      },
      selfCheckExample: {
        prompt:
          "A straight rod 2 m long moves at 15 m/s at right angles to a uniform magnetic field, and an emf of 0.6 V is measured across its ends. Find the field.",
        steps: ["\\(B = \\dfrac{\\varepsilon}{lv} = \\dfrac{0.6}{2 \\times 15} = 0.02\\ \\text{T}\\)."],
        answer: "0.02 T",
      },
      practiceSet: [
        { prompt: "A rod is moved parallel to a uniform magnetic field. What emf is induced across it?", answer: "Zero, because its velocity is along the field" },
        { prompt: "The speed of a rod sliding on rails in a magnetic field is halved. What happens to the motional emf?", answer: "It is halved, since ε = Blv" },
        { prompt: "Name the force on the free electrons of a moving rod that separates the charges and causes the motional emf.", answer: "The magnetic part of the Lorentz force, of size qvB" },
      ],
      traps: [
        {
          title: "Only the result written",
          body: "Jumping straight to \\(Blv\\) earns little in a long answer. Each line scores: the frame and its sliding arm, the flux \\(\\Phi_B = Blx\\), Faraday's law, the sign \\(dx/dt = -v\\), and then the result.",
        },
        {
          title: "Length in centimetre",
          body: "B in tesla and v in m/s need l in METRE. A rod of 40 cm is 0.4 m; putting 40 into Blv makes the emf a hundred times too large.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rjpei-spin",
      name: "Rotating rod and the spokes of a wheel",
      intuition:
        "A rod spinning about one end is a sliding rod whose speed changes along its length: zero at the pivot, fastest at the tip. Its emf is the field times the length times the average speed, which is half the tip speed. A wheel's spokes all run from the same axle to the same rim, side by side like cells in parallel, so adding spokes does not raise the emf.",
      definition:
        "- A rod of length R turns with angular speed ω about one end, in a plane at right angles to a uniform field B.\n" +
        "- The speed of a point at distance r from the pivot is \\(v = \\omega r\\): zero at the pivot and \\(\\omega R\\) at the free end.\n" +
        "- Average speed \\(= \\dfrac{\\omega R}{2}\\), so \\(\\varepsilon = B \\times R \\times \\dfrac{\\omega R}{2} = \\dfrac{1}{2}B\\omega R^2\\).\n" +
        "- Same result from the flux: in time t the rod sweeps an area \\(\\dfrac{1}{2}R^2\\omega t\\), so \\(\\varepsilon = \\dfrac{d}{dt}\\left(\\dfrac{1}{2}BR^2\\omega t\\right) = \\dfrac{1}{2}B\\omega R^2\\).\n" +
        "- \\(\\omega = 2\\pi\\nu\\), with ν in revolutions per second.\n" +
        "- **A wheel with metal spokes:** every spoke has the same emf \\(\\dfrac{1}{2}B\\omega R^2\\) and joins the axle to the rim. The spokes are in **parallel**, so the emf between axle and rim is that of ONE spoke, whatever the number of spokes.\n" +
        "- For a wheel turning in a plane normal to the earth's horizontal field, use \\(B = H_E\\), that horizontal component.",
      formula: {
        label: "Emf of a rod rotating about one end",
        latex: "\\varepsilon = \\frac{1}{2}B\\omega R^2, \\qquad \\omega = 2\\pi\\nu",
        symbols: [
          { symbol: "\\(R\\)", meaning: "length of the rod (radius of the wheel), in metre" },
          { symbol: "\\(\\omega\\)", meaning: "angular speed, in radian per second" },
          { symbol: "\\(\\nu\\)", meaning: "frequency of rotation, in revolutions per second" },
        ],
      },
      authoredExample: {
        prompt:
          "A copper rod 0.8 m long rotates at 5 revolutions per second about one end, in a plane at right angles to a uniform magnetic field of 0.5 T. Find the emf between its ends.",
        steps: [
          "Given: \\(R = 0.8\\ \\text{m}\\), \\(\\nu = 5\\ \\text{s}^{-1}\\), \\(B = 0.5\\ \\text{T}\\).",
          "\\(\\omega = 2\\pi\\nu = 2\\pi \\times 5 = 10\\pi \\approx 31.4\\ \\text{rad/s}\\).",
          "Formula: \\(\\varepsilon = \\dfrac{1}{2}B\\omega R^2\\).",
          "Substitution: \\(\\varepsilon = 0.5 \\times 0.5 \\times 31.4 \\times 0.64 \\approx 5.0\\ \\text{V}\\).",
        ],
        answer: "About 5.0 V",
      },
      selfCheckExample: {
        prompt:
          "A rod 0.5 m long turns about one end at 40 rad/s in a plane perpendicular to a field of 0.3 T. Find the emf between the pivot and the free end.",
        steps: [
          "\\(\\varepsilon = \\dfrac{1}{2}B\\omega R^2 = 0.5 \\times 0.3 \\times 40 \\times 0.25\\).",
          "\\(\\varepsilon = 1.5\\ \\text{V}\\).",
        ],
        answer: "1.5 V",
      },
      practiceSet: [
        { prompt: "The length of a rod rotating about one end in a magnetic field is doubled at the same angular speed. What happens to its emf?", answer: "It becomes four times, since ε ∝ R²" },
        { prompt: "Why does the emf between the axle and the rim of a wheel not depend on the number of spokes?", answer: "Each spoke has the same emf and all of them join the axle to the rim, so they are in parallel" },
        { prompt: "A wheel's speed of rotation is tripled. What happens to the emf between its axle and rim?", answer: "It becomes three times, since ε ∝ ω" },
      ],
      pyqExampleId: "3e09f8d7-3f07-4cb8-a48a-9b8ade2fa34c",
      traps: [
        {
          title: "Spokes added like cells in series",
          body: "The hurried choice is to multiply the emf by the number of spokes. The spokes are in PARALLEL between axle and rim, so the emf stays that of a single spoke, however many spokes the wheel has.",
        },
        {
          title: "Tip speed used in Blv",
          body: "Different points of a rotating rod move at different speeds. Use the AVERAGE speed ωR/2, which gives the half in \\(\\frac{1}{2}B\\omega R^2\\); using ωR doubles the answer.",
        },
      ],
    },
  ],
};

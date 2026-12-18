import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EI_MOTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Motional Electromotive Force",
  title: "Motional Electromotive Force",
  oneLineDefinition:
    "A rod moving across a magnetic field has an emf Bvl between its ends; a rod spinning about one end gives ½Bωl², and pulling a loop out of a field needs a force B²l²v/R.",
  whyItMatters:
    "7 questions, from the 2023, 2025 and 2026 papers. The emf of a moving straight conductor appears four ways: across the sides of a triangle moving in a field (2023), between the wing tips of an aeroplane, used to find the angle of dip (2023), on a rod charging a capacitor with which plate is positive (2023), and between rails under a train at 180 km/h (2025). A rod rotating about one end came in 2023 (the formula) and 2025 (a 1 m rod at 400 rad/s), and the force on a loop pulled out of a field in 2026.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppei-motional-emf",
      name: "Emf of a rod moving in a field",
      intuition:
        "The free electrons in a moving rod move with it, so the field pushes them sideways, along the rod. They pile up at one end until their own electric field stops the flow. That separation of charge is an emf, and it is bigger for a faster rod, a longer rod or a stronger field.",
      definition:
        "- **Rod of length l** moving with velocity v at right angles both to itself and to B: \\(e = Bvl\\).\n" +
        "- From flux: a rod sliding on rails sweeps area lv each second, so \\(e = \\dfrac{d\\Phi}{dt} = Blv\\).\n" +
        "- From force: each charge feels \\(qvB\\) along the rod; the work per unit charge over the length l is Bvl.\n" +
        "- Only the length **perpendicular to v** counts: a slanting side gives Bv times its projection across v. A side moving along its own length gives nothing.\n" +
        "- **Direction:** the force \\(q\\vec{v} \\times \\vec{B}\\) on positive charge points to the positive end (Fleming's right-hand rule).\n" +
        "- **Earth's field:** a horizontal rod moving horizontally (wings, a train axle) cuts only the vertical component \\(B_V\\): \\(e = B_V v l\\). With \\(\\tan\\delta = \\dfrac{B_V}{B_H}\\), the emf gives the dip.\n" +
        "- A closed loop moving wholly inside a uniform field has zero net emf: the flux through it does not change.",
      formula: {
        label: "Motional emf",
        latex: "e = Bvl, \\qquad e_{\\text{Earth}} = B_V v l",
      },
      authoredExample: {
        prompt: "An aeroplane with a wingspan of 25 m flies horizontally at 200 m/s where the vertical component of the Earth's field is \\(4 \\times 10^{-5}\\) T. Find the emf between its wing tips.",
        steps: ["\\(e = B_V v l = 4 \\times 10^{-5} \\times 200 \\times 25 = 0.2\\) V."],
        answer: "0.2 V",
      },
      selfCheckExample: {
        prompt: "A rod moves along its own length through a field. What emf appears across it?",
        steps: ["No part of it moves across its length, so the force on charges is not along the rod."],
        answer: "Zero",
      },
      practiceSet: [
        { prompt: "What emf is induced in a 2 m rod moving at 5 m/s at right angles to a 0.1 T field?", answer: "1 V" },
        { prompt: "Which component of the Earth's field does a horizontally flying plane's wing cut?", answer: "The vertical component" },
      ],
      pyqExampleId: "7725bdde-c3a2-4dbd-a070-5ecb755b4ac3",
      traps: [
        {
          title: "km/h put in directly",
          body: "Change km/h to m/s by multiplying by 5/18 before using Bvl.",
        },
        {
          title: "Total field for the Earth",
          body: "A horizontal rod moving horizontally cuts only the VERTICAL component. Using the total field or the horizontal part gives the wrong emf.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppei-motional-force",
      name: "Force and power to move a conductor",
      intuition:
        "Once the emf drives a current round a circuit, the current in the moving rod sits in the field and feels a force. Lenz's law says this force pulls back against the motion, so to keep the rod going steadily you must keep pushing, and the work you do turns into heat in the resistance.",
      definition:
        "- Current in a circuit of resistance R: \\(I = \\dfrac{Blv}{R}\\).\n" +
        "- Magnetic force on the moving arm: \\(F_m = IlB = \\dfrac{B^2 l^2 v}{R}\\), opposite to the velocity.\n" +
        "- To move at steady speed, an equal external force is needed; its power is \\(P = Fv = \\dfrac{B^2 l^2 v^2}{R}\\), which equals the heat \\(I^2R\\).\n" +
        "- A loop being pulled OUT of a field: the arm still inside cuts the field; the forces on the two arms along the motion cancel.",
      formula: {
        label: "Force and power",
        latex: "I = \\frac{Blv}{R}, \\qquad F = \\frac{B^{2}l^{2}v}{R}, \\qquad P = \\frac{B^{2}l^{2}v^{2}}{R}",
      },
      authoredExample: {
        prompt: "A rod 0.5 m long slides at 4 m/s on rails joined by a 2 Ω resistor, at right angles to a field of 0.3 T. Find the current, the force needed and the power.",
        steps: [
          "\\(e = Blv = 0.3 \\times 0.5 \\times 4 = 0.6\\) V; \\(I = \\dfrac{0.6}{2} = 0.3\\) A.",
          "\\(F = IlB = 0.3 \\times 0.5 \\times 0.3 = 0.045\\) N.",
          "\\(P = Fv = 0.045 \\times 4 = 0.18\\) W (check: \\(I^2R = 0.09 \\times 2 = 0.18\\) W).",
        ],
        answer: "0.3 A; 0.045 N; 0.18 W",
      },
      selfCheckExample: {
        prompt: "The speed of the rod is doubled. What happens to the force needed to keep it moving steadily?",
        steps: ["\\(F = \\dfrac{B^2 l^2 v}{R} \\propto v\\)."],
        answer: "It doubles",
      },
      practiceSet: [
        { prompt: "Which way does the magnetic force on a conductor being pulled out of a field act?", answer: "Opposite to its velocity, back into the field" },
      ],
      pyqExampleId: "953d556f-4f8b-447e-823b-627a15b145c6",
      traps: [
        {
          title: "Force with the motion",
          body: "The magnetic force on the induced current always opposes the motion. If it helped, energy would come from nothing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppei-rotating-rod",
      name: "Emf of a rod rotating about one end",
      intuition:
        "In a spinning rod, the part near the axis barely moves while the tip races round, so each small piece gives a different emf. Add them up and the answer is the same as if the whole rod moved at the speed of its middle point.",
      definition:
        "- A rod of length l rotating with angular speed ω about one end, in a plane perpendicular to B.\n" +
        "- A piece dr at distance r moves at ωr: \\(de = B\\omega r\\,dr\\). Adding, \\(e = \\int_0^l B\\omega r\\,dr = \\dfrac{1}{2}B\\omega l^2\\).\n" +
        "- Same result from flux: area swept per second is \\(\\dfrac{1}{2}l^2\\omega\\). Same again from the average speed \\(\\dfrac{\\omega l}{2}\\) times Bl.\n" +
        "- With ν revolutions per second, \\(\\omega = 2\\pi\\nu\\), so \\(e = B\\pi\\nu l^2\\).\n" +
        "- A wheel with many metal spokes: the spokes are in parallel, so the emf between axle and rim is still ½Bωl².",
      formula: {
        label: "Rotating rod",
        latex: "e = \\frac{1}{2}B\\omega l^{2} = B\\pi\\nu l^{2}",
      },
      authoredExample: {
        prompt: "A rod 0.5 m long spins at 100 rad/s about one end in a field of 0.2 T along the axis. Find the emf between its ends.",
        steps: ["\\(e = \\dfrac{1}{2}B\\omega l^2 = \\dfrac{1}{2} \\times 0.2 \\times 100 \\times 0.25 = 2.5\\) V."],
        answer: "2.5 V",
      },
      selfCheckExample: {
        prompt: "A wheel has 8 metal spokes instead of 4. What happens to the emf between the axle and the rim?",
        steps: ["Spokes are in parallel, so each gives the same emf and adding spokes does not add emf."],
        answer: "No change",
      },
      practiceSet: [
        { prompt: "The length of a rotating rod is doubled. What happens to the emf?", answer: "It becomes four times" },
      ],
      pyqExampleId: "9af1af6b-9877-4402-b51d-f14f325cab08",
      traps: [
        {
          title: "Bωl with no half",
          body: "Not every point moves at ωl. The average speed is ωl/2, which gives the factor ½.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EI_FARADAY_NOTE: SubtopicNote = {
  subtopicName: "Magnetic Flux and Faraday's Law",
  title: "Magnetic Flux and Faraday's Law",
  oneLineDefinition:
    "Magnetic flux is BA cos θ; whenever the flux through a circuit changes, an emf equal to the rate of change of flux linkage is induced, and the charge that flows depends only on the total change.",
  whyItMatters:
    "9 questions, from every year from 2023 to 2026. Faraday's laws are stated in five of them (twice in 2023, in 2024 and twice in 2026), what electromagnetic induction is in four, and the factors on which flux depends with the cause, size and direction of the induced emf in 2024. The sums: the emf and current from a flux given as a function of time (2026), a coil turned through 180° in a field (2024, 2025), a circular wire pulled into a square in a field (2023), and the flux, emf, current and charge as the field through a square loop falls to zero (2023).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppei-faraday-law",
      name: "Electromagnetic induction and Faraday's laws",
      intuition:
        "A magnet sitting still beside a coil does nothing. Move it, and the meter flicks; stop, and it falls back to zero. What matters is not how much field passes through the coil but how fast that amount is changing, and the faster the change, the bigger the emf.",
      definition:
        "- **Magnetic flux** through an area A: \\(\\Phi = \\vec{B} \\cdot \\vec{A} = BA\\cos\\theta\\), θ the angle between B and the normal. Unit weber (Wb = T m²). It depends on the field, the area and the angle.\n" +
        "- **Electromagnetic induction:** an emf is set up in a circuit whenever the flux through it changes. Devices using it: the generator, the transformer, the induction coil, the dynamo.\n" +
        "- **Faraday's first law:** an emf is induced whenever the flux linked with a circuit changes, and lasts only as long as the change goes on.\n" +
        "- **Faraday's second law:** the induced emf equals the rate of change of the flux linkage: \\(e = -N\\dfrac{d\\Phi}{dt}\\). The minus sign is Lenz's law: the emf opposes the change.\n" +
        "- Induced current \\(I = \\dfrac{e}{R}\\). For a flux given as a function of time, differentiate and put in the time.",
      formula: {
        label: "Faraday's law",
        latex: "\\Phi = BA\\cos\\theta, \\qquad e = -N\\frac{d\\Phi}{dt}, \\qquad I = \\frac{e}{R}",
      },
      authoredExample: {
        prompt: "The flux through a coil of resistance 10 Ω is \\(\\Phi = 4t^2 + 3t\\) Wb. Find the emf and the current at t = 1.5 s.",
        steps: [
          "\\(\\dfrac{d\\Phi}{dt} = 8t + 3 = 8(1.5) + 3 = 15\\) Wb/s.",
          "\\(|e| = 15\\) V, so \\(I = \\dfrac{15}{10} = 1.5\\) A.",
        ],
        answer: "15 V; 1.5 A",
      },
      selfCheckExample: {
        prompt: "A coil lies in a steady, strong field. Is any emf induced in it?",
        steps: ["The flux does not change, so \\(\\dfrac{d\\Phi}{dt} = 0\\)."],
        answer: "No",
      },
      practiceSet: [
        { prompt: "On what three things does the flux through a coil depend?", answer: "The field B, the area A, and the angle between B and the normal" },
        { prompt: "Name two devices that work on electromagnetic induction.", answer: "The ac generator and the transformer" },
        { prompt: "What is the unit of magnetic flux?", answer: "Weber (T m²)" },
      ],
      pyqExampleId: "e8e3d8cf-bbff-43ba-aac5-575828d19e85",
      traps: [
        {
          title: "Flux in place of its rate",
          body: "The emf depends on how fast the flux changes, not on how big it is. A large steady flux induces nothing.",
        },
        {
          title: "Angle with the plane",
          body: "θ in BA cos θ is measured from the NORMAL. A coil whose plane is along the field has zero flux through it.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppei-flux-change",
      name: "Turning a coil, changing its area, and the induced charge",
      intuition:
        "The flux can change in three ways: change the field, change the area, or tilt the coil. Flip a coil right over and its flux does not just drop to zero, it reverses, so the change is twice the starting flux. And however fast or slowly the change happens, the charge that flows round depends only on how much the flux changed.",
      definition:
        "- **Average emf:** \\(e = \\dfrac{\\Delta(N\\Phi)}{\\Delta t}\\).\n" +
        "- **Field changing:** \\(\\Delta\\Phi = A\\,\\Delta B\\cos\\theta\\). **Area changing** (a wire reshaped, a loop growing): \\(\\Delta\\Phi = B\\,\\Delta A\\).\n" +
        "- **Coil turned** from perpendicular to the field (normal along B): through 90°, \\(\\Delta(N\\Phi) = NBA\\); through 180°, the flux goes from +NBA to −NBA, so \\(\\Delta(N\\Phi) = 2NBA\\).\n" +
        "- **Induced charge:** \\(q = I\\Delta t = \\dfrac{\\Delta(N\\Phi)}{R}\\), independent of how fast the change is made.\n" +
        "- A wire of fixed length encloses the most area as a circle, so reshaping a circle into a square reduces the flux.",
      formula: {
        label: "Average emf and induced charge",
        latex: "e = \\frac{\\Delta(N\\Phi)}{\\Delta t}, \\qquad q = \\frac{\\Delta(N\\Phi)}{R}, \\qquad \\Delta(N\\Phi)_{180^\\circ} = 2NBA",
      },
      authoredExample: {
        prompt: "A coil of 200 turns and area 0.02 m², resistance 4 Ω, lies perpendicular to a field of 0.5 T. The field falls to zero in 0.05 s. Find the emf, the current and the charge that flows.",
        steps: [
          "\\(\\Delta(N\\Phi) = NBA = 200 \\times 0.5 \\times 0.02 = 2\\) Wb.",
          "\\(e = \\dfrac{2}{0.05} = 40\\) V; \\(I = \\dfrac{40}{4} = 10\\) A.",
          "\\(q = \\dfrac{\\Delta(N\\Phi)}{R} = \\dfrac{2}{4} = 0.5\\) C.",
        ],
        answer: "40 V; 10 A; 0.5 C",
      },
      selfCheckExample: {
        prompt: "The same field change is made in half the time. What happens to the emf and to the charge that flows?",
        steps: ["e doubles because Δt halves; q = Δ(NΦ)/R does not contain Δt."],
        answer: "The emf doubles; the charge stays the same",
      },
      practiceSet: [
        { prompt: "A coil perpendicular to a field is turned through 180°. What is the change in its flux linkage?", answer: "2NBA" },
        { prompt: "Does the charge flowing through a coil depend on how quickly the flux changes?", answer: "No, only on the change in flux and the resistance" },
      ],
      pyqExampleId: "cce17bc6-789d-49b3-9ff4-5ea4f5635d43",
      traps: [
        {
          title: "Taking NBA for a 180° turn",
          body: "Turning through 180° reverses the flux: the change is 2NBA, not NBA.",
        },
        {
          title: "Area in cm²",
          body: "500 cm² is 5 × 10⁻² m². Convert before multiplying by B.",
        },
      ],
    },
  ],
};

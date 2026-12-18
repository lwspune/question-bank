import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_MC_AMPERE_NOTE: SubtopicNote = {
  subtopicName: "Ampere's Circuital Law and the Solenoid",
  title: "Ampere's Circuital Law and the Solenoid",
  oneLineDefinition:
    "Round any closed loop, the sum of B along the path equals μ₀ times the current threading the loop; with a symmetric loop this gives the field of a long wire, μ₀I/2πr, and inside a long solenoid, μ₀nI.",
  whyItMatters:
    "14 questions, from every year from 2023 to 2026. The field of a long straight wire from Ampere's law was asked twice in 2023, in 2025 and in 2026, and the law was stated in 2024 and stated and proved in 2025. The field inside a long solenoid from Ampere's law came twice in 2025 and twice in 2026. The rest: Gauss's law and Ampere's law compared (2023), what field surrounds a wire and how its field lines look (2024), and the field 10 cm from a 10 A wire along the z-axis (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppmc-ampere-law",
      name: "Ampere's circuital law and the long straight wire",
      intuition:
        "Walk once round any closed path and keep adding up the part of B that lies along each step. However the path wanders, the total comes out the same: μ₀ times the current that pierces the path. Pick a path that matches the symmetry, a circle round a wire, and B comes straight out of the sum.",
      definition:
        "- **Ampere's circuital law:** \\(\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}\\), where \\(I_{\\text{enc}}\\) is the net current through the surface bounded by the loop. Currents outside the loop add nothing to the sum.\n" +
        "- Sign of a current: positive if it points along the thumb when the fingers of the right hand curl along the loop.\n" +
        "- **Long straight wire:** take a circle of radius r round the wire. B is the same all round and along the circle, so \\(B(2\\pi r) = \\mu_0 I\\), giving \\(B = \\dfrac{\\mu_0 I}{2\\pi r}\\).\n" +
        "- The field lines are **concentric circles** round the wire, closer together near it; their direction comes from the right-hand thumb rule.\n" +
        "- **Compared with Gauss's law:** Gauss's law uses a closed SURFACE and the charge inside it; Ampere's law uses a closed LOOP and the current through it. Both are easy to use only when the symmetry is high.\n" +
        "- A current makes a magnetic field because it is moving charge; the wire as a whole is neutral, so it has no electric field outside.",
      formula: {
        label: "Ampere's law and the long wire",
        latex: "\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}, \\qquad B = \\frac{\\mu_0 I}{2\\pi r}",
      },
      authoredExample: {
        prompt: "A long wire along the y-axis carries 6 A in the +y direction. Find the field at the point (0, 0, 3 cm).",
        steps: [
          "\\(B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2 \\times 10^{-7} \\times 6}{0.03} = 4 \\times 10^{-5}\\) T.",
          "Direction: the field circles the wire as \\(\\hat{j} \\times \\hat{k} = \\hat{i}\\), so along +x at this point.",
        ],
        answer: "4 × 10⁻⁵ T, along +x",
      },
      selfCheckExample: {
        prompt: "A loop encloses a current of 3 A going up and one of 5 A coming down. What is the line integral of B round the loop?",
        steps: ["Net enclosed current = 5 − 3 = 2 A, so the integral is \\(\\mu_0 \\times 2 = 8\\pi \\times 10^{-7}\\) T m in size."],
        answer: "8π × 10⁻⁷ T m (2μ₀)",
      },
      practiceSet: [
        { prompt: "What is the shape of the magnetic field lines round a long straight wire?", answer: "Concentric circles centred on the wire" },
        { prompt: "Does a current outside an Amperian loop change the line integral of B round it?", answer: "No" },
        { prompt: "The distance from a long wire is tripled. What happens to B?", answer: "It becomes one third" },
      ],
      pyqExampleId: "9b60f4b1-2430-457a-b777-d30b80b6a8a9",
      traps: [
        {
          title: "Integral zero means B zero",
          body: "A zero line integral means zero net current through the loop. B itself can be large at every point on the loop.",
        },
        {
          title: "Loop that does not suit the symmetry",
          body: "Ampere's law is always true, but it gives B easily only if B is the same size and along the path at every point of the loop you choose.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppmc-solenoid",
      name: "Field inside a long solenoid",
      intuition:
        "Wind a wire into a long tight coil and the fields of the turns add up inside, all along the axis, while outside they nearly cancel. The inside becomes a region of steady, uniform field, which is why a solenoid is the electrical version of a bar magnet.",
      definition:
        "- **Solenoid:** a long wire wound in a tight helix; its length is much greater than its radius.\n" +
        "- **Amperian loop:** a rectangle with one side of length l inside along the axis, the opposite side outside. Outside B ≈ 0, and on the short sides B is perpendicular to the path, so only the inside side counts: \\(Bl = \\mu_0 (nl) I\\).\n" +
        "- **Field inside:** \\(B = \\mu_0 n I\\), where n = N/L is the number of turns per metre. It is uniform and along the axis.\n" +
        "- At either end of a long solenoid the field is half: \\(\\dfrac{\\mu_0 nI}{2}\\).\n" +
        "- **With a core** of relative permeability μᵣ: \\(B = \\mu_0 \\mu_r nI\\).\n" +
        "- **Toroid** (a solenoid bent into a ring of mean radius r): \\(B = \\dfrac{\\mu_0 NI}{2\\pi r}\\) inside, zero outside and in the hole.",
      formula: {
        label: "Solenoid and toroid",
        latex: "B = \\mu_0 n I, \\quad n = \\frac{N}{L}, \\qquad B_{\\text{toroid}} = \\frac{\\mu_0 N I}{2\\pi r}",
      },
      authoredExample: {
        prompt: "A solenoid 25 cm long has 500 turns and carries 2 A. Find the field inside it.",
        steps: [
          "\\(n = \\dfrac{500}{0.25} = 2000\\) turns per metre.",
          "\\(B = \\mu_0 nI = 4\\pi \\times 10^{-7} \\times 2000 \\times 2 = 5.03 \\times 10^{-3}\\) T.",
        ],
        answer: "About 5.0 × 10⁻³ T",
      },
      selfCheckExample: {
        prompt: "How does the field at the end of a long solenoid compare with the field at its middle?",
        steps: ["At an end only one side of the coil is present, so the field is half."],
        answer: "Half of it",
      },
      practiceSet: [
        { prompt: "What is the field outside a long ideal solenoid?", answer: "Nearly zero" },
        { prompt: "The turns per metre are doubled and the current halved. What happens to B inside?", answer: "It stays the same" },
      ],
      pyqExampleId: "f7485853-58f0-448e-bdcb-9a3222107fc8",
      traps: [
        {
          title: "Total turns in place of turns per metre",
          body: "n in μ₀nI is turns PER METRE. Divide N by the length in metres first.",
        },
        {
          title: "Field depends on the radius",
          body: "For a long solenoid, B = μ₀nI does not contain the radius of the coil. A wider solenoid with the same n has the same field.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const UP_PH_EP_CONDUCTORS_NOTE: SubtopicNote = {
  subtopicName: "Electrostatics of Conductors and Dielectrics",
  title: "Electrostatics of Conductors and Dielectrics",
  oneLineDefinition:
    "Inside a conductor the field is zero and the charge sits on the surface; a dielectric is polarised by a field, which weakens the field inside it by the factor K = 1 + χ.",
  whyItMatters:
    "6 questions, from the 2023, 2024 and 2026 papers. Dielectrics take four: the dielectric constant of silver (2023), electric susceptibility and its relation to relative permittivity (2024), polarisation with the effect of a dielectric on a capacitor (2026), and the capacitance of a capacitor partly filled with a dielectric (2023). The conductor questions ask for the charge densities of two spheres at one potential (2023) and the effect of an uncharged rod brought near a charged one (2024).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "uppep-conductor",
      name: "A conductor in electrostatics",
      intuition:
        "A conductor is full of free electrons. Put it in a field and they move until their own charges cancel the field inside. Once they stop, the inside has no field, no net charge, and one single potential throughout.",
      definition:
        "- Inside a conductor in equilibrium the electric field is **zero**.\n" +
        "- Any net charge lives on the **outer surface**; inside there is no net charge.\n" +
        "- The field just outside is **normal** to the surface, of size \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\).\n" +
        "- The whole conductor, surface and inside, is at **one potential**.\n" +
        "- Charge crowds at sharp points, where the radius is small: \\(\\sigma \\propto \\dfrac{1}{R}\\) for spheres at the same potential.\n" +
        "- **Electrostatic shielding:** the field in a cavity inside a conductor is zero, whatever the field outside.\n" +
        "- **A neutral conductor brought near a charged one:** opposite charge is induced on its near side. This lowers the potential of the charged conductor, so its capacitance \\(C = Q/V\\) rises.",
      formula: {
        label: "Field at the surface of a conductor",
        latex: "E = \\frac{\\sigma}{\\varepsilon_0}\\ \\text{(just outside)}, \\qquad E = 0\\ \\text{(inside)}",
      },
      authoredExample: {
        prompt: "A conductor has a surface charge density of \\(4.425 \\times 10^{-8}\\) C/m² at a point. Find the field just outside it there, and the field inside.",
        steps: [
          "Outside: \\(E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{4.425 \\times 10^{-8}}{8.85 \\times 10^{-12}} = 5000\\) N/C, normal to the surface.",
          "Inside a conductor in equilibrium, E = 0.",
        ],
        answer: "5000 N/C outside; zero inside",
      },
      selfCheckExample: {
        prompt: "Two metal spheres of radii 5 cm and 15 cm are joined by a wire. On which is the surface charge density larger, and by what factor?",
        steps: ["They reach one potential, so \\(\\sigma \\propto \\dfrac{1}{R}\\): \\(\\dfrac{\\sigma_5}{\\sigma_{15}} = \\dfrac{15}{5} = 3\\)."],
        answer: "On the 5 cm sphere, three times larger",
      },
      practiceSet: [
        { prompt: "Where does the excess charge of a conductor reside?", answer: "On its outer surface" },
        { prompt: "Why is it safe to sit in a car during lightning?", answer: "The metal body shields its inside: the field in a cavity of a conductor is zero" },
        { prompt: "An uncharged rod is brought near a charged rod. What happens to the potential of the charged rod?", answer: "It decreases" },
      ],
      pyqExampleId: "2b17ea38-b1a8-4387-b31a-65326adabd95",
      traps: [
        {
          title: "Charge spread through the volume",
          body: "Net charge on a conductor sits on the SURFACE. A solid and a hollow metal sphere of the same radius hold charge the same way.",
        },
        {
          title: "Bigger sphere, denser charge",
          body: "At one potential the SMALLER sphere has the larger surface density, σ ∝ 1/R. That is why charge leaks from sharp points.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uppep-dielectric",
      name: "Dielectrics, polarisation and susceptibility",
      intuition:
        "An insulator has no free charges, but a field can stretch its molecules or line up their existing dipoles. Their ends add up to a layer of charge on each face of the slab that opposes the outside field, so the field inside the dielectric is weaker.",
      definition:
        "- **Dielectric:** an insulator in which a field causes polarisation (glass, mica, paper, wax).\n" +
        "- **Non-polar molecules** (O₂, H₂) get an induced dipole moment; **polar molecules** (H₂O, HCl) have permanent dipoles that line up with the field.\n" +
        "- **Polarisation** \\(\\vec{P}\\): the dipole moment per unit volume. For most materials \\(\\vec{P} = \\varepsilon_0\\chi\\vec{E}\\), where χ is the **electric susceptibility** (no unit).\n" +
        "- **Relation:** \\(\\varepsilon = \\varepsilon_0(1 + \\chi)\\), so the relative permittivity (dielectric constant) is \\(K = \\dfrac{\\varepsilon}{\\varepsilon_0} = 1 + \\chi\\).\n" +
        "- The field inside the dielectric is reduced: \\(E = \\dfrac{E_0}{K}\\). A metal has K = ∞, so the field inside it is zero.\n" +
        "- A dielectric filling a capacitor multiplies its capacitance by K: \\(C = KC_0\\).\n" +
        "- **Partly filled** (slab of thickness t in a gap d): \\(C = \\dfrac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}\\).",
      formula: {
        label: "Susceptibility and dielectric constant",
        latex: "K = \\frac{\\varepsilon}{\\varepsilon_0} = 1 + \\chi, \\qquad E = \\frac{E_0}{K}, \\qquad C = KC_0",
      },
      authoredExample: {
        prompt: "A dielectric has susceptibility 3. Find its dielectric constant and its permittivity, and the field inside it when placed in an outside field of 800 N/C.",
        steps: [
          "\\(K = 1 + \\chi = 4\\).",
          "\\(\\varepsilon = K\\varepsilon_0 = 4 \\times 8.85 \\times 10^{-12} = 3.54 \\times 10^{-11}\\) C² N⁻¹ m⁻².",
          "\\(E = \\dfrac{E_0}{K} = \\dfrac{800}{4} = 200\\) N/C.",
        ],
        answer: "K = 4; ε = 3.54 × 10⁻¹¹ C² N⁻¹ m⁻²; 200 N/C",
      },
      selfCheckExample: {
        prompt: "What is the dielectric constant of a metal such as silver?",
        steps: ["The field inside a metal is zero, so \\(E_0/K = 0\\): K must be infinite."],
        answer: "Infinite",
      },
      practiceSet: [
        { prompt: "What is the relation between the dielectric constant K and the susceptibility χ?", answer: "K = 1 + χ" },
        { prompt: "What happens to the capacitance of an air capacitor when a dielectric fills the gap?", answer: "It becomes K times" },
        { prompt: "Give an example of a polar molecule.", answer: "Water (H₂O) or HCl" },
      ],
      pyqExampleId: "8fb1d589-d53b-4926-914c-6e7b57fb1e50",
      traps: [
        {
          title: "K = χ",
          body: "The dielectric constant is one MORE than the susceptibility: K = 1 + χ. Vacuum has χ = 0 and K = 1.",
        },
        {
          title: "Dielectric raising the field",
          body: "Polarisation charges oppose the outside field, so the field INSIDE the dielectric is smaller, E₀/K, and the capacitance rises.",
        },
      ],
    },
  ],
};

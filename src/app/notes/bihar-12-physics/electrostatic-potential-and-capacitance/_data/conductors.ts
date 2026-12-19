import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_EP_CONDUCTORS_NOTE: SubtopicNote = {
  subtopicName: "Electrostatics of Conductors and Dielectrics",
  title: "Electrostatics of Conductors and Dielectrics",
  oneLineDefinition:
    "In a conductor the free electrons cancel any field inside, so charge sits on the surface and the field there is σ/ε₀, at right angles to it; a dielectric only partly cancels an applied field, reducing it K times.",
  whyItMatters:
    "9 questions, all MCQs: two from 2022, one from 2024, two from 2025 and four from 2026. On conductors Bihar asks the field inside one (zero, 2025), the direction of the field at its surface (perpendicular, 2025), the field of two spheres with equal σ (2026) and why a charged soap bubble swells (2026). On dielectrics it asks the value of ε₀ (2022), the dielectric strength of air (2022), the dielectric constant of a metal (2024) and of water (2026), and what a dielectric does to a field (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpep-conductors",
      name: "Conductors in electrostatics",
      intuition:
        "A metal is full of free electrons. Put it in a field and they rush to one side until their own field cancels the outside one inside the metal. Then nothing moves any more: inside, the field is zero, and every bit of extra charge has pushed out to the surface.",
      definition:
        "- **Inside a conductor** E = 0 in electrostatics, even in an external field.\n" +
        "- **Extra charge** lies only on the outer surface.\n" +
        "- The whole conductor, surface included, is at **one potential**: the surface is an equipotential.\n" +
        "- So the field **just outside** is perpendicular to the surface, with size \\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\). Equal σ means equal field, whatever the size of the body.\n" +
        "- Charge crowds at sharp points (high σ), which is why lightning conductors are pointed.\n" +
        "- Like charges on a soap bubble repel each other outward, so a charged bubble **expands**.",
      formula: {
        label: "Field at the surface of a conductor",
        latex: "E_{inside} = 0, \\qquad E_{surface} = \\frac{\\sigma}{\\varepsilon_0}",
      },
      authoredExample: {
        prompt: "The surface charge density of a charged metal plate is \\(1.77 \\times 10^{-6}\\) C m⁻². Find the field just outside it. (\\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻²)",
        steps: [
          "\\(E = \\dfrac{\\sigma}{\\varepsilon_0} = \\dfrac{1.77 \\times 10^{-6}}{8.85 \\times 10^{-12}}\\).",
          "\\(E = 2 \\times 10^5\\) N/C, at right angles to the surface.",
        ],
        answer: "2 × 10⁵ N/C",
      },
      selfCheckExample: {
        prompt: "Sphere A has radius 2 cm and sphere B radius 6 cm. Both carry the same surface charge density. Find the ratio of the fields at their surfaces.",
        steps: ["\\(E = \\dfrac{\\sigma}{\\varepsilon_0}\\) depends only on σ, so \\(E_A : E_B = 1 : 1\\)."],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "Why must the field at the surface of a charged conductor be normal to it?", answer: "A tangential part would push charges along the surface, which cannot happen once they are at rest" },
        { prompt: "Where does the extra charge on a conductor reside?", answer: "On its outer surface" },
        { prompt: "What happens to the size of a soap bubble when it is charged?", answer: "It increases" },
      ],
      pyqExampleId: "d93f1f78-0d48-4aa0-9c6a-47c2fa24aca2",
      traps: [
        {
          title: "Field ratio from the radii",
          body: "With equal σ the fields are equal. The radius ratio would matter only if the CHARGES were equal, since then σ changes with the area.",
        },
        {
          title: "Field along the surface",
          body: "The surface of a charged conductor is an equipotential, so the field just outside is perpendicular to it, never parallel.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhpep-dielectrics",
      name: "Dielectrics, dielectric constant and dielectric strength",
      intuition:
        "A dielectric has no free electrons. In a field its molecules only stretch or turn, so that a layer of charge appears on its faces. That layer sets up a field opposing the applied one, and the field inside drops, but not to zero.",
      definition:
        "- **Polarisation:** the applied field E₀ lines up the molecular dipoles; bound charges on the faces make an opposing field.\n" +
        "- **Field inside:** \\(E = \\dfrac{E_0}{K}\\), smaller than E₀. **Dielectric constant** \\(K = \\dfrac{E_0}{E} = \\dfrac{\\varepsilon}{\\varepsilon_0}\\), no unit.\n" +
        "- **Metal:** the field inside is zero, so K is infinite.\n" +
        "- **Permittivity of free space:** \\(\\varepsilon_0 = 8.85 \\times 10^{-12}\\) C² N⁻¹ m⁻² = F m⁻¹.\n" +
        "- **Dielectric strength:** the largest field a dielectric can bear without breaking down (sparking). For air about \\(3 \\times 10^6\\) V m⁻¹.",
      table: {
        columns: ["Material", "Dielectric constant K", "Why"],
        rows: [
          { cells: ["Vacuum", "1", "The reference value"] },
          { cells: ["Air", "About 1.0006 (taken as 1)", "Very few molecules"] },
          { cells: ["Glass", "About 5 to 10", "Induced dipoles in the solid"] },
          { cells: ["Water", "About 80", "Strongly polar molecules"], noteAmber: "Board 2026 asked the dielectric constant of water: 80." },
          { cells: ["Metal", "Infinite", "Free electrons cancel the field completely"], noteAmber: "Board 2024 asked the dielectric constant of a metal." },
        ],
      },
      practiceSet: [
        { prompt: "A field of 600 V/m is applied across a slab of dielectric constant 3. What is the field inside the slab?", answer: "200 V/m" },
        { prompt: "What is the dielectric strength of air?", answer: "About 3 × 10⁶ V/m" },
        { prompt: "Does the field inside a dielectric become zero?", answer: "No. It is reduced K times." },
      ],
      pyqExampleId: "7a9221f3-340f-4331-8326-012cf6707f96",
      traps: [
        {
          title: "Dielectric treated like a conductor",
          body: "A conductor makes the field inside ZERO; a dielectric only DECREASES it, to E₀/K.",
        },
        {
          title: "Power of ten in ε₀",
          body: "ε₀ = 8.85 × 10⁻¹² F/m. The options with 10⁻¹¹, 10¹¹ and 10¹² are there to trap a guess.",
        },
      ],
    },
  ],
};

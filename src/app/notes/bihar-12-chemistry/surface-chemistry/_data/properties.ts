import type { SubtopicNote } from "@/app/notes/_types";

export const BH_CH_SC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Colloidal Solutions",
  title: "Properties of Colloids: Brownian Movement and Coagulation",
  oneLineDefinition:
    "Colloidal particles move in a random zig-zag (Brownian movement), scatter light (Tyndall effect) and carry a charge; added electrolyte coagulates a sol, and by the Hardy-Schulze rule an ion of higher charge opposite to the sol's coagulates it more strongly.",
  whyItMatters:
    "3 questions: one each from 2024, 2025 and 2026. Brownian movement is a short answer in both 2024 and 2026, and a 2025 MCQ asks which electrolyte is least effective in coagulating ferric hydroxide sol.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhcsc-brownian",
      name: "Brownian movement and the Tyndall effect",
      intuition:
        "A colloidal particle is small enough to be knocked about by the medium's molecules, which hit it more on one side than the other at each instant. So it never stops jiggling, and that jiggling keeps it from settling.",
      definition:
        "- **Brownian movement:** continuous, random zig-zag motion of colloidal particles, first seen by Robert Brown in pollen grains in water.\n" +
        "- **Cause:** unequal bombardment by the molecules of the dispersion medium.\n" +
        "- Faster for smaller particles and less viscous media.\n" +
        "- **Importance:** keeps the particles from settling, so it helps keep the sol stable.\n" +
        "- **Tyndall effect:** colloidal particles scatter a beam of light, making its path visible; true solutions do not.",
      table: {
        columns: ["Property", "What is seen", "Cause"],
        rows: [
          { cells: ["Brownian movement", "Zig-zag motion", "Unequal hits by medium molecules"] },
          { cells: ["Tyndall effect", "Visible light path", "Scattering by particles"] },
          { cells: ["Electrophoresis", "Particles move to an electrode", "Charge on the particles"] },
        ],
      },
      practiceSet: [
        { prompt: "Who first observed Brownian movement?", answer: "Robert Brown, in pollen grains in water" },
        { prompt: "Does Brownian movement get faster or slower in a more viscous medium?", answer: "Slower" },
        { prompt: "Which property makes the path of light through a sol visible?", answer: "The Tyndall effect" },
      ],
      pyqExampleId: "8e8ea40b-5698-4fff-ae05-dc4f50ef1854",
      traps: [
        {
          title: "Brownian movement caused by the particles' own charge",
          body: "The cause is the unequal bombardment by molecules of the MEDIUM, not repulsion between charged particles.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhcsc-coagulation",
      name: "Coagulation and the Hardy-Schulze rule",
      intuition:
        "A sol is stable because all its particles carry the same charge and repel. Ions of the opposite charge cancel it; the more charge each ion carries, the fewer are needed, so the stronger the coagulation.",
      definition:
        "- **Coagulation:** settling of a sol as a precipitate when its charge is neutralised.\n" +
        "- **Positive sols:** Fe(OH)₃, Al(OH)₃; coagulated by ANIONS.\n" +
        "- **Negative sols:** As₂S₃, gold, silver; coagulated by CATIONS.\n" +
        "- **Hardy-Schulze rule:** the greater the charge on the coagulating ion, the greater its power.\n" +
        "- For a positive sol: [Fe(CN)₆]⁴⁻ > PO₄³⁻ > SO₄²⁻ > Cl⁻. For a negative sol: Al³⁺ > Ba²⁺ > Na⁺.",
      table: {
        columns: ["Sol", "Charge", "Best coagulating ion"],
        rows: [
          { cells: ["Fe(OH)₃", "Positive", "[Fe(CN)₆]⁴⁻ (high-charge anion)"] },
          { cells: ["As₂S₃", "Negative", "Al³⁺ (high-charge cation)"] },
        ],
      },
      practiceSet: [
        { prompt: "Which coagulates As₂S₃ sol best: NaCl, BaCl₂ or AlCl₃?", answer: "AlCl₃: Al³⁺ has the highest charge" },
        { prompt: "Is ferric hydroxide sol positive or negative?", answer: "Positive" },
        { prompt: "Which ion of Na₂SO₄ coagulates a positive sol?", answer: "The sulphate ion, SO₄²⁻" },
      ],
      pyqExampleId: "9559e365-c0ed-43a4-a895-5de8aec2a4fe",
      traps: [
        {
          title: "Using the cation's charge for a positive sol",
          body: "A positive sol is coagulated by the ANION. All four potassium salts share K⁺, so compare their anions.",
        },
        {
          title: "Most effective for least effective",
          body: "The ion with the SMALLEST charge is least effective: for Fe(OH)₃ sol that is Br⁻, so KBr.",
        },
      ],
    },
  ],
};

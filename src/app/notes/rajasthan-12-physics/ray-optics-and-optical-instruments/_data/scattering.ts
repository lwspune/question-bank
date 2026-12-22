import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_PH_RO_SCATTERING_NOTE: SubtopicNote = {
  subtopicName: "Scattering of Light",
  title: "Scattering of Light and the Blue Sky",
  oneLineDefinition:
    "Scattering is the throwing of light in all directions by tiny particles in its path; for particles much smaller than the wavelength the scattered intensity goes as 1/λ⁴, so blue is scattered far more than red.",
  whyItMatters:
    "1 question, a short answer in the 2020 paper, which was set on the old RBSE syllabus: what is meant by scattering of light. The present NCERT book has no section on scattering, and the 2023, 2025 and 2026 papers did not ask it, so learn the definition and Rayleigh's law and move on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjpro-scattering",
      name: "Scattering and Rayleigh's law",
      intuition:
        "Sunlight passing through air keeps meeting molecules far smaller than its wavelength. Each one catches a little light and sends it off in every direction. Short waves are thrown about much more than long ones, so blue light reaches your eye from all over the sky.",
      definition:
        "- **Scattering of light:** when light falls on very small particles (air molecules, fine dust), the particles absorb it and send it out again in all directions, so part of the light leaves its original path.\n" +
        "- **Rayleigh's law:** for particles much smaller than the wavelength, the intensity of scattered light \\(I \\propto \\dfrac{1}{\\lambda^4}\\).\n" +
        "- **Blue sky:** blue (short wavelength) is scattered much more than red, so the sky looks blue. Violet is scattered even more, but sunlight carries less violet and the eye is more sensitive to blue.\n" +
        "- **Reddish sun at sunrise and sunset:** sunlight crosses a much longer path of air, so most blue is scattered out of the direct beam and mainly red reaches the eye.\n" +
        "- **White clouds:** water drops are much larger than the wavelength and scatter all colours about equally.",
      formula: {
        label: "Rayleigh's law",
        latex: "I \\propto \\frac{1}{\\lambda^4}",
        symbols: [
          { symbol: "\\(I\\)", meaning: "intensity of the scattered light" },
          { symbol: "\\(\\lambda\\)", meaning: "wavelength of the light" },
        ],
      },
      authoredExample: {
        prompt: "Compare how strongly air molecules scatter blue light of wavelength 450 nm and red light of wavelength 675 nm.",
        steps: [
          "Formula: \\(\\dfrac{I_{\\text{blue}}}{I_{\\text{red}}} = \\left(\\dfrac{\\lambda_{\\text{red}}}{\\lambda_{\\text{blue}}}\\right)^4\\).",
          "Substitution: \\(\\left(\\dfrac{675}{450}\\right)^4 = (1.5)^4 \\approx 5.06\\).",
        ],
        answer: "Blue light is scattered about 5 times as strongly as red",
      },
      selfCheckExample: {
        prompt: "Why are danger signals and brake lights red?",
        steps: ["Red has the longest wavelength of visible light, so by \\(I \\propto \\dfrac{1}{\\lambda^4}\\) it is scattered least by air, fog and smoke and can be seen from farthest away."],
        answer: "Red light is scattered least, so it carries farthest",
      },
      practiceSet: [
        { prompt: "How would the sky look to an astronaut high above the atmosphere?", answer: "Dark, because there is no air there to scatter sunlight" },
        { prompt: "Write the relation between the intensity of scattered light and its wavelength for very small particles.", answer: "\\(I \\propto \\dfrac{1}{\\lambda^4}\\) (Rayleigh's law)" },
      ],
      pyqExampleId: "00fb0200-9056-4bcd-8773-320ba81601fd",
      traps: [
        {
          title: "Inverse square",
          body: "Rayleigh scattering goes as the inverse FOURTH power of wavelength, I ∝ 1/λ⁴, not 1/λ².",
        },
        {
          title: "Blue sky from dispersion",
          body: "The blue sky comes from scattering by air molecules. Dispersion (colours split by refraction) explains the rainbow, not the sky.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect and its Experimental Study",
  title: "Photoelectric Effect: What the Experiments Show",
  oneLineDefinition:
    "Light above a threshold frequency ejects electrons from a metal at once; more intense light gives more photoelectrons (more current) but not faster ones, while the maximum kinetic energy and stopping potential rise linearly with frequency.",
  whyItMatters:
    "4 questions, all MCQs, one in each year. Bihar asked the work function of sodium (2022), the principle of a photocell (2024), the effect of intensity on photocurrent (2025) and how the maximum kinetic energy depends on frequency and intensity (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpdn-pe-observations",
      name: "Effects of intensity and frequency; stopping potential",
      intuition:
        "Brighter light is more photons, not stronger ones, so it knocks out more electrons but each no faster. Bluer light is stronger photons, so each electron flies out faster; below some frequency no photon is strong enough and nothing comes out, however bright the light.",
      definition:
        "- **Threshold frequency \\(\\nu_0\\):** below it no emission, whatever the intensity. \\(\\phi_0 = h\\nu_0\\).\n" +
        "- **Intensity:** photocurrent (number of electrons per second) \\(\\propto\\) intensity; maximum KE unchanged.\n" +
        "- **Frequency:** maximum KE (and stopping potential) rises **linearly** with ν; independent of intensity.\n" +
        "- **Stopping potential \\(V_0\\):** the reverse potential that just stops the fastest electrons: \\(eV_0 = K_{max}\\).\n" +
        "- **No time lag:** emission is instantaneous.\n" +
        "- Typical work functions: caesium 2.14 eV, sodium 2.75 eV, copper 4.65 eV.\n" +
        "- **Photocell:** works on the photoelectric effect (light-operated switches, burglar alarms, light meters).",
      formula: { label: "Stopping potential", latex: "eV_0 = K_{max} = h\\nu - \\phi_0" },
      authoredExample: {
        prompt: "The stopping potential for a metal is 1.5 V. Find the maximum kinetic energy of the photoelectrons in eV and in joule.",
        steps: [
          "\\(K_{max} = eV_0 = 1.5\\) eV.",
          "\\(= 1.5 \\times 1.6 \\times 10^{-19} = 2.4 \\times 10^{-19}\\) J.",
        ],
        answer: "1.5 eV = 2.4 × 10⁻¹⁹ J",
      },
      selfCheckExample: {
        prompt: "The intensity of light on a photocell is doubled, frequency unchanged. What happens to the current and to the stopping potential?",
        steps: ["Current doubles (twice as many electrons); stopping potential is unchanged."],
        answer: "Current doubles; stopping potential unchanged",
      },
      practiceSet: [
        { prompt: "On what principle does a photocell work?", answer: "The photoelectric effect" },
        { prompt: "Does the stopping potential depend on intensity?", answer: "No. It depends only on frequency (and the metal)." },
      ],
      pyqExampleId: "a6e6854f-6f7c-48f8-a5cd-60a0c589eea3",
      traps: [
        {
          title: "Brighter light, faster electrons",
          body: "Intensity changes the NUMBER of photoelectrons, never their maximum energy.",
        },
        {
          title: "Very bright light below threshold works",
          body: "Below the threshold frequency no electron is emitted, however intense the light.",
        },
        {
          title: "K_max proportional to ν",
          body: "K_max = hν − φ₀ rises LINEARLY with ν but is not proportional to it: it is zero at ν₀, not at ν = 0.",
        },
      ],
    },
  ],
};

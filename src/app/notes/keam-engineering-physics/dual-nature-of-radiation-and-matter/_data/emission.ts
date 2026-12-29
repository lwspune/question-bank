import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_DN_EMISSION_NOTE: SubtopicNote = {
  subtopicName: "Electron Emission and Photoelectric Laws",
  title: "Electron Emission and Photoelectric Laws",
  oneLineDefinition:
    "Ways to free electrons from a metal, and what frequency and intensity each control.",
  whyItMatters:
    "8 questions, none from KEAM Pharmacy, all EASY. Intensity controls the number, frequency controls the energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepdn-ways",
      name: "Kinds of electron emission",
      intuition:
        "Free electrons are held inside a metal by its surface. They escape only if something gives them the work function.",
      definition:
        "- Thermionic: by heating.\n" +
        "- Field emission: by a very strong electric field, about \\(10^8\\ V\\,m^{-1}\\), as in a spark plug.\n" +
        "- Photoelectric: by light of high enough frequency.\n" +
        "- Secondary: by fast electrons that hit the surface.",
      formula: {
        label: "Energy needed",
        latex: "\\phi_0=h\\nu_0",
      },
      authoredExample: {
        prompt: "In which process do electrons leave a hot filament? Which process works in a phototube?",
        steps: [
          "The filament gives heat.",
          "The phototube uses light.",
        ],
        answer: "Thermionic emission, and photoelectric emission",
      },
      selfCheckExample: {
        prompt: "A sharp metal point has 2000 V across a gap of \\(10^{-5}\\) m. Is the average field strong enough for field emission?",
        steps: [
          "\\(\\dfrac{2000}{10^{-5}}=2\\times10^8\\ V\\,m^{-1}\\).",
        ],
        answer: "Yes, it is above \\(10^8\\ V\\,m^{-1}\\).",
      },
      practiceSet: [
        { prompt: "Emission by heating?", answer: "thermionic" },
        { prompt: "Emission by fast electrons?", answer: "secondary" },
        { prompt: "Least energy to free an electron?", answer: "work function" },
        { prompt: "1 eV in joules?", answer: "\\(1.6\\times10^{-19}\\)" },
      ],
      pyqExampleId: "978de8ed-fe85-4889-bc24-8294023ab65a",
      traps: [
        {
          title: "Spark plug is not a heater",
          body: "A spark plug works by its strong electric field, though it stands in a hot engine. Thermionic emission is printed as an option.",
        },
        {
          title: "Order of the field",
          body: "\\(10^5\\) and \\(10^6\\) are offered too. The accepted order for field emission is \\(10^8\\ V\\,m^{-1}\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepdn-laws",
      name: "Laws of the photoelectric effect",
      intuition:
        "One photon frees one electron. More photons give more electrons, and photons of more energy give faster electrons.",
      definition:
        "- No emission below the threshold frequency, however bright the light. The threshold differs from metal to metal.\n" +
        "- Emission starts at once.\n" +
        "- Saturation current \\(\\propto\\) intensity, and does not depend on frequency.\n" +
        "- \\(K_{max}\\) and the stopping potential rise with frequency, and do not depend on intensity.\n" +
        "- \\(K_{max}\\) against photon energy: straight line with slope 1 and intercept \\(-\\phi\\). \\(V_0\\) against \\(\\nu\\): slope \\(\\dfrac he\\).",
      visualizationSlug: "cet-photoelectric-graphs",
      formula: {
        label: "Stopping potential",
        latex: "eV_0=K_{max}=h\\nu-\\phi",
      },
      authoredExample: {
        prompt: "A lamp is moved to half its distance from a photocell. What happens to the saturation current and the stopping potential?",
        steps: [
          "The intensity is 4 times as large.",
          "The frequency is the same.",
        ],
        answer: "The current is 4 times as large; the stopping potential is unchanged.",
      },
      selfCheckExample: {
        prompt: "The slope of the graph of \\(V_0\\) against \\(\\nu\\) is found for two metals. Compare the slopes.",
        steps: [
          "The slope is \\(\\dfrac he\\).",
        ],
        answer: "They are equal.",
      },
      practiceSet: [
        { prompt: "Intensity doubled: number of electrons per second?", answer: "doubled" },
        { prompt: "Intensity doubled: greatest kinetic energy?", answer: "unchanged" },
        { prompt: "Frequency raised: stopping potential?", answer: "rises" },
        { prompt: "Bright red light below the threshold: emission?", answer: "none" },
      ],
      pyqExampleId: "368f90a0-673c-4a1c-a5c4-950cb466d4c3",
      traps: [
        {
          title: "INCORRECT in the stem",
          body: "Several of these questions ask for the false statement. Mark each option true or false, then pick the odd one.",
        },
        {
          title: "Line through the origin",
          body: "\\(K_{max}\\) is zero at the work function, not at zero photon energy. So the line does not pass through the origin.",
        },
        {
          title: "Linear, not proportional",
          body: "Doubling the frequency more than doubles the stopping potential, because \\(\\phi\\) is taken away only once.",
        },
      ],
    },
  ],
};

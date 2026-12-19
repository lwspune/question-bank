import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_AT_SPECTRA_NOTE: SubtopicNote = {
  subtopicName: "Atomic Spectra",
  title: "Emission and Absorption Spectra",
  oneLineDefinition:
    "A hot gas of atoms emits light only at certain wavelengths (a bright line spectrum), and a cool gas in front of a white source absorbs the same wavelengths (dark lines); the solar spectrum is a continuous band crossed by dark Fraunhofer lines.",
  whyItMatters:
    "1 question, a 2026 MCQ: the solar spectrum is a spectrum of dark (black) lines. Line spectra are the evidence that atoms have fixed energy levels, which the next two pages build on.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bhpat-spectra",
      name: "Kinds of spectra",
      intuition:
        "Each element is fussy about the light it gives out and takes in, always the same few colours, like a fingerprint. A glowing gas shows those colours as bright lines; a cool layer of the same gas in front of white light steals those colours and leaves dark lines.",
      definition:
        "- **Continuous spectrum:** all wavelengths, from a hot solid, liquid or dense gas (a bulb filament).\n" +
        "- **Emission line spectrum:** bright lines on a dark background, from a hot gas of separate atoms. Each element has its own set.\n" +
        "- **Absorption line spectrum:** dark lines on a continuous background, when white light passes through a cooler gas; the dark lines sit exactly where that gas's bright lines would be.\n" +
        "- **Solar spectrum:** the hot core gives a continuous spectrum; the cooler outer layers absorb certain wavelengths, leaving dark **Fraunhofer lines**.",
      table: {
        columns: ["Spectrum", "Looks like", "Source"],
        rows: [
          { cells: ["Continuous", "Unbroken band of all colours", "Hot solid or dense gas"] },
          { cells: ["Emission line", "Bright lines on a dark background", "Hot gas of atoms"] },
          { cells: ["Absorption line", "Dark lines on a bright band", "White light through a cooler gas"] },
          { cells: ["Solar", "Bright band crossed by dark lines", "Sun's core seen through its cooler outer gases"], noteAmber: "Board 2026 asked: the solar spectrum is a spectrum of dark lines." },
        ],
      },
      practiceSet: [
        { prompt: "What are Fraunhofer lines?", answer: "Dark lines in the solar spectrum, caused by absorption in the sun's cooler outer gases" },
        { prompt: "What kind of spectrum does a sodium vapour lamp give?", answer: "An emission line spectrum" },
        { prompt: "What kind of spectrum does a bulb filament give?", answer: "A continuous spectrum" },
      ],
      pyqExampleId: "cb6e81e0-fe85-4232-a647-3774f8bbe9d4",
      traps: [
        {
          title: "Solar spectrum is continuous",
          body: "The sun's light reaches us through its own cooler gases, so its spectrum is continuous CROSSED BY dark lines.",
        },
        {
          title: "Dark bands for the sun",
          body: "Atoms give sharp LINES. Bands come from molecules; the sun's absorption features are lines.",
        },
        {
          title: "Absorption lines at new wavelengths",
          body: "A gas absorbs exactly the wavelengths it would emit when hot: the dark lines match its bright lines.",
        },
      ],
    },
  ],
};

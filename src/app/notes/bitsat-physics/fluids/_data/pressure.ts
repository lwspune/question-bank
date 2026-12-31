import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_FL_PRESSURE_NOTE: SubtopicNote = {
  subtopicName: "Pressure, Flow and Bernoulli's Principle",
  title: "Pressure, Flow and Bernoulli's Principle",
  oneLineDefinition:
    "Pressure and speed in a flowing liquid, and how bodies float.",
  whyItMatters:
    "2 questions, 1 of them EASY. Continuity gives the speed, and Bernoulli gives the pressure.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpfl-bernoulli",
      name: "Continuity and Bernoulli's equation",
      intuition:
        "Water cannot pile up, so it speeds up where the pipe narrows. The extra speed comes from a drop in pressure.",
      definition:
        "- Continuity: \\(A_1v_1=A_2v_2\\).\n" +
        "- Bernoulli: \\(p+\\dfrac12\\rho v^2+\\rho gh\\) is constant along the flow.\n" +
        "- Level pipe: the height term cancels.\n" +
        "- Narrow part: faster flow and lower pressure.",
      visualizationSlug: "cet-continuity-pipe",
      formula: {
        label: "Level pipe",
        latex: "p_1+\\tfrac12\\rho v_1^2=p_2+\\tfrac12\\rho v_2^2",
      },
      authoredExample: {
        prompt: "In a level pipe the pressure is \\(p\\) where the speed is \\(v\\) and the area \\(A\\). Find the pressure where the area is \\(\\dfrac A3\\).",
        steps: [
          "Speed becomes \\(3v\\).",
          "\\(p'=p+\\dfrac12\\rho v^2-\\dfrac12\\rho(3v)^2\\).",
        ],
        answer: "\\(p-4\\rho v^2\\)",
      },
      selfCheckExample: {
        prompt: "Water moves at \\(2\\) m/s in a wide part and \\(4\\) m/s in a narrow part of a level pipe. Find the pressure drop (\\(\\rho=1000\\)).",
        steps: [
          "\\(\\dfrac12\\times1000\\times(16-4)\\).",
        ],
        answer: "\\(6000\\) Pa",
      },
      practiceSet: [
        { prompt: "Area halved. Speed?", answer: "Doubles" },
        { prompt: "Radius halved. Speed?", answer: "Four times" },
        { prompt: "Pressure where the flow is faster?", answer: "Lower" },
        { prompt: "Unit of \\(\\rho v^2\\)?", answer: "pascal" },
      ],
      pyqExampleId: "cc83f7d8-deb2-475e-a9b7-90df38b73f2f",
      traps: [
        {
          title: "Sign of the change",
          body: "Faster flow means lower pressure. A narrower section cannot raise the pressure in a level pipe.",
        },
        {
          title: "Speed not squared",
          body: "Bernoulli uses \\(v^2\\). Using \\(v\\), or the difference of speeds squared, gives a wrong multiple.",
        },
        {
          title: "Area against radius",
          body: "\\(v\\propto\\dfrac1A\\propto\\dfrac1{r^2}\\). Check which of the two is given.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpfl-floating",
      name: "Floating bodies",
      intuition:
        "A floating body pushes aside its own weight of liquid. So the fraction under water equals the ratio of densities.",
      definition:
        "- Weight \\(=\\) buoyant force.\n" +
        "- Fraction submerged \\(=\\dfrac{\\rho_{body}}{\\rho_{liquid}}\\).\n" +
        "- Water in a hole through a floating block stands at the outside water level.\n" +
        "- Height above water \\(=\\) total thickness minus submerged depth.",
      visualizationSlug: "archimedes-floating-block",
      formula: {
        label: "Submerged depth of a block",
        latex: "h_{sub}=\\dfrac{\\rho_{body}}{\\rho_{liq}}\\,H",
      },
      authoredExample: {
        prompt: "A wooden block \\(4\\) m thick, relative density \\(0.6\\), floats in a pond. A hole is bored through it. How far below the top is the water in the hole?",
        steps: [
          "Submerged: \\(0.6\\times4=2.4\\) m.",
          "Above water: \\(4-2.4\\).",
        ],
        answer: "\\(1.6\\) m",
      },
      selfCheckExample: {
        prompt: "A body floats with \\(\\dfrac34\\) of its volume in water. Find its density.",
        steps: [
          "\\(\\dfrac{\\rho}{1000}=\\dfrac34\\).",
        ],
        answer: "\\(750\\) kg/m\\(^3\\)",
      },
      practiceSet: [
        { prompt: "Relative density \\(0.5\\), thickness \\(2\\) m. Above water?", answer: "\\(1\\) m" },
        { prompt: "Buoyant force on a \\(5\\) N floating body?", answer: "\\(5\\) N" },
        { prompt: "Denser liquid: submerged depth?", answer: "Less" },
        { prompt: "Block of density \\(1200\\) in water?", answer: "Sinks" },
      ],
      pyqExampleId: "9bf328d5-6a74-45f9-8fc1-0d6672b5a888",
      traps: [
        {
          title: "Submerged or exposed",
          body: "The density ratio gives the part under water. The part above is what is left over.",
        },
        {
          title: "Rope reaches the water surface",
          body: "The water in the hole is at the lake level, not at the bottom of the block. Only the part above water needs rope.",
        },
      ],
    },
  ],
};

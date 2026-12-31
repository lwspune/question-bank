import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_DN_PHOTOELECTRIC_NOTE: SubtopicNote = {
  subtopicName: "Photoelectric Effect",
  title: "Photoelectric Effect",
  oneLineDefinition:
    "Energy of the photon, the work needed to free an electron and what is left as motion.",
  whyItMatters:
    "3 questions, 1 of them EASY and 1 HARD. Energy balance solves all of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpdn-einstein",
      name: "Einstein's photoelectric equation",
      intuition:
        "A photon gives all its energy to one electron. Some is spent getting the electron out, and the rest is its kinetic energy.",
      definition:
        "- \\(K_{max}=h\\nu-\\phi\\), with \\(\\phi=h\\nu_0\\).\n" +
        "- Stopping potential: \\(eV_0=K_{max}\\).\n" +
        "- Graph of \\(V_0\\) against \\(\\nu\\): slope \\(\\dfrac he\\), intercept on the \\(\\nu\\) axis \\(\\nu_0\\).\n" +
        "- Photon energy in eV is about \\(\\dfrac{12400}{\\lambda}\\) with \\(\\lambda\\) in Å.\n" +
        "- Electron bent in a field: \\(p=eBr\\) and \\(K=\\dfrac{p^2}{2m}\\).\n" +
        "- From an inner shell, \\(\\phi\\) is the binding energy.",
      visualizationSlug: "cet-photoelectric-threshold",
      formula: {
        label: "Energy balance",
        latex: "\\dfrac12mv_{max}^2=h(\\nu-\\nu_0)",
      },
      authoredExample: {
        prompt: "Light of frequency \\(3\\nu_0\\) and then \\(19\\nu_0\\) falls on a metal of threshold \\(\\nu_0\\). Find the ratio of the maximum speeds.",
        steps: [
          "\\(K_1=2h\\nu_0\\) and \\(K_2=18h\\nu_0\\).",
          "Speed goes as \\(\\sqrt K\\).",
        ],
        answer: "\\(1:3\\)",
      },
      selfCheckExample: {
        prompt: "A photon of \\(2\\) keV ejects an electron that moves on a circle of radius \\(1\\) cm in a field of \\(10^{-2}\\) T. Find the binding energy. Use \\(m=9.1\\times10^{-31}\\) kg.",
        steps: [
          "\\(p=eBr=1.6\\times10^{-23}\\) kg m/s.",
          "\\(K=\\dfrac{p^2}{2m}\\approx0.88\\) keV.",
          "\\(\\phi=2-0.88\\).",
        ],
        answer: "about \\(1.12\\) keV",
      },
      practiceSet: [
        { prompt: "\\(h\\nu=5\\) eV, \\(\\phi=2\\) eV. \\(V_0\\)?", answer: "\\(3\\) V" },
        { prompt: "Photon energy of \\(3100\\) Å?", answer: "\\(4\\) eV" },
        { prompt: "Slope of \\(V_0\\) against \\(\\nu\\)?", answer: "\\(h/e\\)" },
        { prompt: "\\(\\nu<\\nu_0\\). Emission?", answer: "None" },
        { prompt: "\\(\\nu\\) doubled. Does \\(K_{max}\\) double?", answer: "No, more than doubles" },
      ],
      pyqExampleId: "85078418-b550-4950-a716-2883116ca8bf",
      traps: [
        {
          title: "Speed is not proportional to frequency",
          body: "The kinetic energy follows \\(\\nu-\\nu_0\\), and speed follows its square root. Do not take the ratio of the frequencies.",
        },
        {
          title: "Forgetting the threshold",
          body: "Subtract \\(\\nu_0\\) from each frequency before you take any ratio.",
        },
        {
          title: "Slope is h by e",
          body: "The slope of a stopping potential graph is \\(h/e\\). Multiply by \\(e\\) to get \\(h\\).",
        },
        {
          title: "Graph intercept",
          body: "The line starts at \\(\\nu_0\\), not at zero. Take the change in \\(\\nu\\) from \\(\\nu_0\\), not the whole value.",
        },
        {
          title: "Field and energy check",
          body: "In a magnetic field problem, the kinetic energy of the electron must be less than the photon energy. A larger value points to a slip in a power of ten.",
        },
      ],
    },
  ],
};

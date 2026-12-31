import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_EW_EM_NOTE: SubtopicNote = {
  subtopicName: "Spectrum and Properties of Waves",
  title: "Spectrum and Properties of Waves",
  oneLineDefinition:
    "How the two fields of an electromagnetic wave are linked, and the current that exists between capacitor plates.",
  whyItMatters:
    "5 questions, 5 of them EASY. A few lines of work are enough for each.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpew-amplitude",
      name: "Size of the electric and magnetic fields",
      intuition:
        "In vacuum the two fields rise and fall together. The magnetic field is always the electric field divided by the speed of light, so it is a very small number in tesla.",
      definition:
        "- \\(E_0=cB_0\\) and also \\(E=cB\\) at every point and instant.\n" +
        "- \\(c=3\\times10^8\\) m/s.\n" +
        "- The numbers inside the sine set the frequency and wavelength, not the amplitude.\n" +
        "- \\(\\omega=ck\\).",
      visualizationSlug: "neet-em-wave-fields",
      formula: {
        label: "Field amplitudes",
        latex: "B_0=\\dfrac{E_0}{c}",
      },
      authoredExample: {
        prompt: "\\(E=30\\sin(\\omega t-kx)\\) V/m. Find the amplitude of \\(B\\).",
        steps: [
          "\\(B_0=\\dfrac{30}{3\\times10^8}\\).",
        ],
        answer: "\\(10^{-7}\\) T",
      },
      selfCheckExample: {
        prompt: "A wave has \\(B_0=2\\times10^{-7}\\) T. Find \\(E_0\\).",
        steps: [
          "\\(E_0=cB_0\\).",
        ],
        answer: "\\(60\\) V/m",
      },
      practiceSet: [
        { prompt: "\\(E=6\\) V/m at an instant. \\(B\\)?", answer: "\\(2\\times10^{-8}\\) T" },
        { prompt: "\\(\\omega=3\\times10^{10}\\) rad/s. \\(k\\)?", answer: "\\(100\\) m\\(^{-1}\\)" },
        { prompt: "Are \\(E\\) and \\(B\\) in phase in vacuum?", answer: "Yes" },
        { prompt: "\\(E_0\\) doubled. \\(B_0\\)?", answer: "Doubles" },
      ],
      pyqExampleId: "8a6dd98e-6e04-4a4a-9bb3-562c9cc1d45d",
      traps: [
        {
          title: "Multiply or divide",
          body: "\\(B\\) is \\(E/c\\), a very small number. Multiplying by \\(c\\) gives a huge and wrong value.",
        },
        {
          title: "Power of ten",
          body: "Divide the coefficient and the power of ten separately, then write it in standard form.",
        },
        {
          title: "Number inside the sine",
          body: "The coefficient of \\(t\\) is \\(\\omega\\). It does not enter the amplitude.",
        },
        {
          title: "Position and time given",
          body: "The relation \\(B=E/c\\) holds at every place and time, so the given \\(x\\) and \\(t\\) need not be used.",
        },
        {
          title: "Unit of B",
          body: "The answer is in tesla. A number with a positive power of ten cannot be the magnetic field of an ordinary wave.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpew-direction",
      name: "Direction of travel",
      intuition:
        "An electromagnetic wave is transverse. The two fields and the direction of travel are all at right angles to each other.",
      definition:
        "- Direction of travel is along \\(\\vec E\\times\\vec B\\).\n" +
        "- \\(\\vec E\\perp\\vec B\\), and both are perpendicular to the travel direction.\n" +
        "- Cyclic order: \\(\\hat i\\times\\hat j=\\hat k\\), then \\(\\hat j\\times\\hat k=\\hat i\\), then \\(\\hat k\\times\\hat i=\\hat j\\).\n" +
        "- Reversing the order gives a minus sign.",
      formula: {
        label: "Direction of the wave",
        latex: "\\hat n=\\hat E\\times\\hat B",
      },
      authoredExample: {
        prompt: "A wave travels along \\(+x\\) and \\(\\vec E\\) is along \\(\\hat j\\). Find the direction of \\(\\vec B\\).",
        steps: [
          "Need \\(\\hat j\\times\\hat b=\\hat i\\).",
          "\\(\\hat j\\times\\hat k=\\hat i\\).",
        ],
        answer: "\\(+\\hat k\\)",
      },
      selfCheckExample: {
        prompt: "A wave travels along \\(-z\\) with \\(\\vec E\\) along \\(\\hat i\\). Find the direction of \\(\\vec B\\).",
        steps: [
          "Need \\(\\hat i\\times\\hat b=-\\hat k\\).",
          "\\(\\hat i\\times\\hat j=\\hat k\\), so \\(\\hat b=-\\hat j\\).",
        ],
        answer: "\\(-\\hat j\\)",
      },
      practiceSet: [
        { prompt: "\\(\\hat j\\times\\hat k\\)?", answer: "\\(\\hat i\\)" },
        { prompt: "\\(\\hat k\\times\\hat j\\)?", answer: "\\(-\\hat i\\)" },
        { prompt: "Can \\(\\vec E\\) point along the travel direction?", answer: "No" },
        { prompt: "Angle between \\(\\vec E\\) and \\(\\vec B\\)?", answer: "\\(90^\\circ\\)" },
      ],
      pyqExampleId: "0e1b9e44-c177-441a-8c93-d0bf5e41cbc6",
      traps: [
        {
          title: "Field along the travel axis",
          body: "Neither field may point along the direction of travel. Reject such an option at once.",
        },
        {
          title: "Order of the cross product",
          body: "\\(\\vec E\\times\\vec B\\) and \\(\\vec B\\times\\vec E\\) are opposite. A swapped order points the wave backwards.",
        },
        {
          title: "Negative axis",
          body: "For travel along a negative axis, the cross product must come out negative. Do not copy the pattern of the positive axis.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpew-displacement",
      name: "Displacement current",
      intuition:
        "No charge crosses the gap of a capacitor, yet the changing electric field there acts like a current. It equals the current in the wires.",
      definition:
        "- \\(I_d=\\varepsilon_0\\dfrac{d\\Phi_E}{dt}=\\varepsilon_0 A\\dfrac{dE}{dt}\\).\n" +
        "- Total \\(I_d\\) across the plates equals the charging current \\(I\\).\n" +
        "- The field is uniform, so a part of the area carries the same share of \\(I_d\\).\n" +
        "- \\(\\varepsilon_0=8.85\\times10^{-12}\\) SI units.",
      formula: {
        label: "Displacement current",
        latex: "I_d=\\varepsilon_0 A\\,\\dfrac{dE}{dt}",
      },
      authoredExample: {
        prompt: "Plates of area \\(0.02\\) m\\(^2\\) have \\(\\dfrac{dE}{dt}=5\\times10^{12}\\) V/(m s). Find \\(I_d\\).",
        steps: [
          "\\(I_d=8.85\\times10^{-12}\\times0.02\\times5\\times10^{12}\\).",
        ],
        answer: "\\(0.885\\) A",
      },
      selfCheckExample: {
        prompt: "A capacitor is charged by \\(3\\) A. Find the displacement current through a surface between the plates of one third the plate area.",
        steps: [
          "Share is in the ratio of areas.",
        ],
        answer: "\\(1\\) A",
      },
      practiceSet: [
        { prompt: "Area of a disc of radius \\(r\\)?", answer: "\\(\\pi r^2\\)" },
        { prompt: "\\(I_d\\) when \\(E\\) is constant?", answer: "Zero" },
        { prompt: "Wire current \\(2\\) A. Total \\(I_d\\)?", answer: "\\(2\\) A" },
        { prompt: "Half the plate area. Share of \\(I\\)?", answer: "\\(I/2\\)" },
      ],
      pyqExampleId: "10566562-3a7c-4fd8-aafd-ada6bf839ca9",
      traps: [
        {
          title: "Forgetting pi",
          body: "A circular plate has area \\(\\pi R^2\\). Using \\(R^2\\) alone gives about a third of the value.",
        },
        {
          title: "Radius not diameter",
          body: "Check whether the plate size given is the radius. Using the diameter makes the answer four times larger.",
        },
        {
          title: "Fraction of the area",
          body: "Through a part of the area, only that fraction of the current passes. Do not invert the fraction.",
        },
        {
          title: "Value of epsilon",
          body: "Use \\(\\varepsilon_0=8.85\\times10^{-12}\\). Mixing it with \\(k=9\\times10^9\\) gives a wrong power of ten.",
        },
      ],
    },
  ],
};

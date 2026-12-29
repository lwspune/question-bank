import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_ES_CAPACITORS_NOTE: SubtopicNote = {
  subtopicName: "Capacitors",
  title: "Capacitors",
  oneLineDefinition:
    "What a dielectric changes, how capacitors join, and the energy between the plates.",
  whyItMatters:
    "7 questions, 2 from 2023. Ask first: is the battery still connected?",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpes-dielectric",
      name: "Dielectrics in a capacitor",
      intuition:
        "The molecules of a dielectric turn a little and weaken the field between the plates. So the same charge needs less voltage. That is what a larger capacitance means.",
      definition:
        "- \\(C=\\dfrac{K\\varepsilon_0A}d\\).\n" +
        "- Battery connected: \\(V\\) fixed. \\(C\\) and \\(Q\\) and \\(U\\) all become \\(K\\) times.\n" +
        "- Battery removed: \\(Q\\) fixed. \\(C\\) becomes \\(K\\) times, \\(V\\), \\(E\\) and \\(U\\) become \\(\\dfrac1K\\).\n" +
        "- Polarisation: \\(P=\\dfrac{\\text{total dipole moment}}{\\text{volume}}\\).\n" +
        "- With \\(P=\\chi E\\), the unit of \\(\\chi\\) is \\(C^2N^{-1}m^{-2}\\).",
      formula: {
        label: "With a dielectric",
        latex: "C=\\dfrac{K\\varepsilon_0A}{d}",
      },
      authoredExample: {
        prompt: "A \\(4\\ \\mu F\\) capacitor is charged to 60 V and cut off from the battery. A slab with \\(K=3\\) fills it. Find the new voltage and energy.",
        steps: [
          "\\(V=\\dfrac{60}3=20\\) V, \\(C=12\\ \\mu F\\).",
          "\\(\\dfrac12\\times12\\times10^{-6}\\times400\\).",
        ],
        answer: "20 V and 2.4 mJ",
      },
      selfCheckExample: {
        prompt: "A capacitor stays connected to the battery while a slab with \\(K=5\\) is put in. What happens to the charge?",
        steps: [
          "\\(Q=CV\\) with fixed \\(V\\).",
        ],
        answer: "5 times",
      },
      practiceSet: [
        { prompt: "Plate distance doubled: C?", answer: "Half" },
        { prompt: "Battery removed, plates pulled apart: V?", answer: "Rises" },
        { prompt: "Battery connected, slab put in: energy?", answer: "K times" },
        { prompt: "K of a metal slab?", answer: "Infinite" },
      ],
      pyqExampleId: "e39534c0-232c-4e54-931f-b3973e142a9f",
      traps: [
        {
          title: "What stays fixed",
          body: "A battery fixes the voltage, an isolated capacitor keeps its charge. The 2022 and 2023 questions differ only in this point.",
        },
        {
          title: "Slab taken out",
          body: "In 2023 the slab is removed, so \\(C\\) becomes smaller: \\(C_1>C_2\\). Most book examples put a slab in.",
        },
        {
          title: "Cubic centimetre",
          body: "\\(1\\ cm^3=10^{-6}\\ m^3\\). It cancels the \\(10^{-6}\\) of the dipole moment, so \\(P=20\\) and \\(\\chi=\\dfrac{20}4=5\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-combine",
      name: "Joining capacitors",
      intuition:
        "Capacitors side by side are like one with larger plates, so they add. In a row they are like one with a larger gap, so the result is smaller than each of them.",
      definition:
        "- Parallel: \\(C=C_1+C_2\\), same voltage.\n" +
        "- Series: \\(C=\\dfrac{C_1C_2}{C_1+C_2}\\), same charge.\n" +
        "- Voltages in series are as \\(\\dfrac1C\\): the small one takes more.\n" +
        "- Balanced bridge: leave out the middle capacitor.\n" +
        "- \\(n\\) equal ones: \\(nC\\) in parallel, \\(\\dfrac Cn\\) in series.",
      formula: {
        label: "Two in series",
        latex: "C=\\dfrac{C_1C_2}{C_1+C_2}",
      },
      authoredExample: {
        prompt: "\\(6\\ \\mu F\\) is in series with a parallel pair of \\(1\\ \\mu F\\) and \\(2\\ \\mu F\\), across 90 V. Find the voltage on the \\(6\\ \\mu F\\).",
        steps: [
          "Pair \\(3\\ \\mu F\\). Voltages are as \\(\\dfrac16:\\dfrac13=1:2\\).",
        ],
        answer: "30 V",
      },
      selfCheckExample: {
        prompt: "Find \\(3\\ \\mu F\\) and \\(6\\ \\mu F\\) in series.",
        steps: [
          "\\(\\dfrac{18}9\\).",
        ],
        answer: "\\(2\\ \\mu F\\)",
      },
      practiceSet: [
        { prompt: "Three of 6 μF in series?", answer: "2 μF" },
        { prompt: "Three of 6 μF in parallel?", answer: "18 μF" },
        { prompt: "What is equal for capacitors in series?", answer: "The charge" },
        { prompt: "Smallest result from 4 μF and 12 μF?", answer: "3 μF" },
      ],
      pyqExampleId: "d52ec54a-9c7c-43f8-a15a-42c177cb9151",
      traps: [
        {
          title: "The small one takes more voltage",
          body: "\\(4\\ \\mu F\\) against \\(12\\ \\mu F\\): it gets 9 V of the 12 V and not 3 V. Both were printed.",
        },
        {
          title: "The middle one carries nothing",
          body: "In the 2023 figure both rails are at the same potential. Leave out the fifth capacitor, and two paths of \\(\\dfrac12\\ \\mu F\\) remain.",
        },
        {
          title: "Not like resistors",
          body: "Capacitors add when they are in parallel. Resistors add in series.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpes-energy",
      name: "Energy of a capacitor",
      intuition:
        "To charge a capacitor you carry charge against a voltage that grows from zero. On average you work against half of the final voltage. The energy then sits in the field between the plates.",
      definition:
        "- \\(U=\\dfrac12CV^2=\\dfrac{Q^2}{2C}=\\dfrac12QV\\).\n" +
        "- Per volume: \\(u=\\dfrac12\\varepsilon_0E^2\\), volume \\(=Ad\\).\n" +
        "- Rate: \\(\\dfrac{dU}{dt}=CV\\dfrac{dV}{dt}\\).\n" +
        "- The battery gives \\(QV\\). Half of it is stored, half becomes heat.\n" +
        "- Two capacitors joined: common \\(V=\\dfrac{C_1V_1+C_2V_2}{C_1+C_2}\\).",
      formula: {
        label: "Rate of storing energy",
        latex: "\\dfrac{dU}{dt}=CV\\dfrac{dV}{dt}",
      },
      authoredExample: {
        prompt: "\\(2\\ \\mu F\\) charged to 30 V is joined to an uncharged \\(1\\ \\mu F\\). Find the common voltage and the loss of energy.",
        steps: [
          "\\(V=\\dfrac{60}3=20\\) V.",
          "Before \\(900\\ \\mu J\\), after \\(\\dfrac12\\times3\\times400=600\\ \\mu J\\).",
        ],
        answer: "20 V and \\(300\\ \\mu J\\)",
      },
      selfCheckExample: {
        prompt: "Find the energy of \\(10\\ \\mu F\\) at 200 V.",
        steps: [
          "\\(\\dfrac12\\times10^{-5}\\times4\\times10^4\\).",
        ],
        answer: "0.2 J",
      },
      practiceSet: [
        { prompt: "Voltage doubled: energy?", answer: "4 times" },
        { prompt: "Unit of energy density?", answer: "\\(J\\,m^{-3}\\)" },
        { prompt: "Battery gives 8 J. Stored?", answer: "4 J" },
        { prompt: "Isolated capacitor, C doubled: energy?", answer: "Half" },
      ],
      pyqExampleId: "1de75c74-0dfd-4768-8fdf-eeff3fcc2b06",
      traps: [
        {
          title: "Voltage now, not of the battery",
          body: "At this moment the capacitor has 4 V, so \\(5\\times4\\times0.6=12\\ \\mu W\\). With the battery's 10 V you get \\(30\\ \\mu W\\), which was printed.",
        },
        {
          title: "Per volume or in total",
          body: "\\(\\dfrac12\\varepsilon_0E^2\\) is the energy of one cubic metre. The question asks for the capacitor, so multiply by \\(Ad\\).",
        },
      ],
    },
  ],
};

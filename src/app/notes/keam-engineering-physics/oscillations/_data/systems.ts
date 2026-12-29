import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_OS_SYSTEMS_NOTE: SubtopicNote = {
  subtopicName: "Springs and Pendulums",
  title: "Springs and Pendulums",
  oneLineDefinition:
    "Period of a mass on springs and of a simple pendulum.",
  whyItMatters:
    "7 questions: 3 from KEAM Pharmacy and 4 from KEAM Engineering (all EASY). The period never depends on the amplitude.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepos-spring",
      name: "Mass on a spring",
      intuition:
        "A stiff spring pulls back strongly and makes the motion quick. A large mass makes it slow.",
      definition:
        "- \\(T=2\\pi\\sqrt{\\dfrac mk}\\), the same for a level and a hanging spring.\n" +
        "- Series: \\(\\dfrac{1}{k_s}=\\dfrac{1}{k_1}+\\dfrac{1}{k_2}\\). Parallel: \\(k_p=k_1+k_2\\).\n" +
        "- Greatest force \\(=kA=m\\omega^2A\\).\n" +
        "- A spring cut into \\(n\\) equal parts: each part has \\(nk\\).\n" +
        "- A spring cut into two pieces: \\(k\\propto\\dfrac{1}{\\text{length}}\\), so \\(\\dfrac{k_1}{k_2}=\\dfrac{l_2}{l_1}\\).",
      formula: {
        label: "Springs in series",
        latex: "T=2\\pi\\sqrt{\\dfrac{m(k_1+k_2)}{k_1k_2}}",
      },
      authoredExample: {
        prompt: "A mass \\(m\\) hangs from two springs in series, with constants \\(3k\\) and \\(6k\\). Find the period.",
        steps: [
          "\\(k_s=\\dfrac{18k^2}{9k}=2k\\).",
        ],
        answer: "\\(2\\pi\\sqrt{\\dfrac{m}{2k}}\\)",
      },
      selfCheckExample: {
        prompt: "A 2 kg block oscillates with \\(T=\\pi\\) s and amplitude 0.2 m. Find the greatest force.",
        steps: [
          "\\(\\omega=2\\), so \\(F=2\\times4\\times0.2\\).",
        ],
        answer: "1.6 N",
      },
      practiceSet: [
        { prompt: "Mass made 4 times: period?", answer: "doubled" },
        { prompt: "Springs \\(k\\) and \\(k\\) in parallel?", answer: "\\(2k\\)" },
        { prompt: "Springs \\(k\\) and \\(k\\) in series?", answer: "\\(\\dfrac k2\\)" },
        { prompt: "Amplitude doubled: period?", answer: "unchanged" },
      ],
      pyqExampleId: "f7526fe6-8c47-4898-a660-2e9788ece8c8",
      traps: [
        {
          title: "Series is softer",
          body: "Two springs in series have a smaller constant than each one alone. If your value is larger, you used the parallel rule.",
        },
        {
          title: "Constant is below the mass",
          body: "\\(\\dfrac mk\\) stands under the root. A small \\(k\\) gives a long period, so turn the fraction over with care.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepos-pendulum",
      name: "Simple pendulum",
      intuition:
        "Both the restoring force and the inertia grow with the mass, so the mass cancels. Only the length and gravity remain.",
      definition:
        "- \\(T=2\\pi\\sqrt{\\dfrac lg}\\) for small angles.\n" +
        "- \\(T\\propto\\sqrt l\\) and \\(T\\propto\\dfrac{1}{\\sqrt g}\\).\n" +
        "- It does not depend on the mass, the amplitude (if small) or the energy.\n" +
        "- Lift accelerating up: \\(g+a\\), so \\(T\\) falls. Free fall: no oscillation.",
      visualizationSlug: "osc-pendulum-restoring-force",
      formula: {
        label: "Pendulum",
        latex: "T=2\\pi\\sqrt{\\dfrac lg}",
      },
      authoredExample: {
        prompt: "A pendulum has a period of 3 s. Its length is made \\(\\dfrac{16}{9}\\) of the first length. Find the new period.",
        steps: [
          "\\(3\\times\\sqrt{\\dfrac{16}{9}}\\).",
        ],
        answer: "4 s",
      },
      selfCheckExample: {
        prompt: "A pendulum of period 2 s is taken to a planet where gravity is 4 times as large. Find its period.",
        steps: [
          "\\(T\\propto\\dfrac{1}{\\sqrt g}\\).",
        ],
        answer: "1 s",
      },
      practiceSet: [
        { prompt: "Length made 9 times: period?", answer: "3 times" },
        { prompt: "Heavier bob: period?", answer: "unchanged" },
        { prompt: "Period of a seconds pendulum?", answer: "2 s" },
        { prompt: "On the moon: period?", answer: "longer" },
      ],
      pyqExampleId: "c55c7b64-f1ad-4842-af7c-caa7c1882fb8",
      traps: [
        {
          title: "Root of the length",
          body: "A quarter of the length gives half of the period, not a quarter.",
        },
        {
          title: "Length includes the bob",
          body: "Measure to the centre of the bob. A change in the bob's mass alone changes nothing.",
        },
        {
          title: "Seconds pendulum",
          body: "Its period is 2 s, because it takes one second for each side.",
        },
      ],
    },
  ],
};

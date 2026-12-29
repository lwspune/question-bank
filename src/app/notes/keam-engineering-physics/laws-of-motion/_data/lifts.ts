import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_LM_LIFTS_NOTE: SubtopicNote = {
  subtopicName: "Lifts and Ropes",
  title: "Lifts and Ropes",
  oneLineDefinition:
    "The reading of a scale and the tension of a rope when the body accelerates up or down.",
  whyItMatters:
    "7 questions: 1 from KEAM Pharmacy and 6 from KEAM Engineering (all EASY). Only the acceleration matters, not the velocity.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "keplm-lift",
      name: "Apparent weight in a lift",
      intuition:
        "A scale shows the push between the body and the floor. This push must be larger than the weight to give an acceleration upwards.",
      definition:
        "- Acceleration up: \\(N=m(g+a)\\). Down: \\(N=m(g-a)\\).\n" +
        "- Constant velocity, up or down: \\(N=mg\\).\n" +
        "- Free fall, \\(a=g\\): \\(N=0\\).\n" +
        "- The tension of a string holding the body follows the same rules.",
      formula: {
        label: "Lift",
        latex: "N=m(g\\pm a)",
      },
      authoredExample: {
        prompt: "With what acceleration must a lift go down so that a man's scale shows \\(\\dfrac45\\) of his weight?",
        steps: [
          "\\(m(g-a)=\\dfrac45mg\\).",
        ],
        answer: "\\(\\dfrac g5\\)",
      },
      selfCheckExample: {
        prompt: "A block hangs from the ceiling of a lift that accelerates up at \\(1.2\\text{ m s}^{-2}\\). The tension is 55 N (\\(g=9.8\\)). Find the mass.",
        steps: [
          "\\(T=m(9.8+1.2)=11m\\).",
        ],
        answer: "5 kg",
      },
      practiceSet: [
        { prompt: "60 kg, up with \\(a=2\\), \\(g=10\\): reading?", answer: "720 N" },
        { prompt: "60 kg, down with \\(a=2\\), \\(g=10\\): reading?", answer: "480 N" },
        { prompt: "Lift moving up at constant speed: reading?", answer: "the true weight" },
        { prompt: "Cable breaks: reading?", answer: "zero" },
      ],
      pyqExampleId: "82e1dd4b-f39b-4b8a-befa-2077612bcbfb",
      traps: [
        {
          title: "Moving down does not mean lighter",
          body: "At uniform velocity the weight is unchanged. The lift must accelerate downwards for a loss of weight.",
        },
        {
          title: "The part that is left",
          body: "If the floor feels \\(\\dfrac{1}4\\) of the weight, the acceleration is the missing part, \\(g\\left(1-\\dfrac1n\\right)\\). The option with only \\(\\dfrac gn\\) is a trap.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "keplm-rope",
      name: "Climbing a rope",
      intuition:
        "The rope pulls the climber up and the weight pulls down. The difference gives the acceleration.",
      definition:
        "- Uniform speed, up or down: \\(T=mg\\).\n" +
        "- Accelerating up: \\(T=m(g+a)\\). Sliding down with acceleration \\(a\\): \\(T=m(g-a)\\).\n" +
        "- Rope limit \\(T_{max}\\): greatest upward acceleration \\(a=\\dfrac{T_{max}}{m}-g\\).",
      formula: {
        label: "Limit of the rope",
        latex: "a_{max}=\\dfrac{T_{max}}{m}-g",
      },
      authoredExample: {
        prompt: "A rope can hold 480 N. Find the greatest acceleration with which a 40 kg boy can climb it (\\(g=10\\)).",
        steps: [
          "\\(\\dfrac{480}{40}-10\\).",
        ],
        answer: "\\(2\\text{ m s}^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A rope can hold 450 N. A 50 kg man slides down it (\\(g=10\\)). What is his least acceleration?",
        steps: [
          "\\(50(10-a)\\le450\\), so \\(a\\ge1\\).",
        ],
        answer: "\\(1\\text{ m s}^{-2}\\)",
      },
      practiceSet: [
        { prompt: "Man at rest on a rope: tension?", answer: "his weight" },
        { prompt: "30 kg climbing with \\(a=2\\), \\(g=10\\)?", answer: "360 N" },
        { prompt: "30 kg sliding with \\(a=2\\), \\(g=10\\)?", answer: "240 N" },
        { prompt: "Climbing faster, but steadily: tension?", answer: "unchanged" },
      ],
      pyqExampleId: "f3c366f8-07ac-4e4c-aae1-68a68540775c",
      traps: [
        {
          title: "Velocity inside the formula",
          body: "\\(m(g+v)\\) does not even have the right dimensions. Speed never enters the tension.",
        },
        {
          title: "Least or greatest",
          body: "A strong enough rope sets a greatest acceleration for climbing and a least acceleration for sliding. One KEAM stem said \"minimum\" for climbing, although it is a maximum.",
        },
      ],
    },
  ],
};

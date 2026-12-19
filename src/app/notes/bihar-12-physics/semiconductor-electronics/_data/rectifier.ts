import type { SubtopicNote } from "@/app/notes/_types";

export const BH_PH_SE_RECTIFIER_NOTE: SubtopicNote = {
  subtopicName: "Application of Junction Diode as a Rectifier",
  title: "The p-n Junction Diode as a Rectifier",
  oneLineDefinition:
    "A p-n junction conducts in forward bias and almost not in reverse bias, so it turns ac into dc: a half-wave rectifier passes one half of each cycle (output frequency = input frequency), a full-wave rectifier both halves (output frequency = twice the input).",
  whyItMatters:
    "3 questions, all MCQs: what a p-n diode is used as (2024), the output frequency of a full-wave rectifier on 50 Hz (2024) and of a half-wave rectifier on 50 Hz (2026).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhpse-rectifier",
      name: "Junction, bias and rectification",
      intuition:
        "A diode is a one-way valve for current. Feed it ac and it lets through only the pushes in one direction. One diode keeps half the cycle; two diodes and a centre-tapped transformer flip the other half round so that every half cycle comes out the same way.",
      definition:
        "- **p-n junction:** electrons and holes diffuse across and recombine, leaving a **depletion layer** with a **barrier potential** (about 0.7 V for Si, 0.3 V for Ge).\n" +
        "- **Forward bias** (p to +): barrier lowered, large current, low resistance. **Reverse bias** (p to −): barrier raised, tiny current, very high resistance.\n" +
        "- **Half-wave rectifier:** one diode; conducts on one half cycle. Output frequency = input frequency (50 Hz in, 50 Hz out).\n" +
        "- **Full-wave rectifier:** two diodes with a centre-tapped transformer; each conducts on alternate halves. Output frequency = **2 ×** input (50 Hz in, 100 Hz out).\n" +
        "- A capacitor filter smooths the pulsating output.",
      formula: { label: "Output ripple frequency", latex: "f_{half} = f_{in}, \\qquad f_{full} = 2 f_{in}" },
      authoredExample: {
        prompt: "A 60 Hz supply feeds a half-wave rectifier and a full-wave rectifier. Find the output frequency of each.",
        steps: ["Half-wave: 60 Hz. Full-wave: \\(2 \\times 60 = 120\\) Hz."],
        answer: "60 Hz; 120 Hz",
      },
      selfCheckExample: {
        prompt: "In which bias does a p-n junction offer low resistance?",
        steps: ["Forward bias: the barrier is lowered and current flows easily."],
        answer: "Forward bias",
      },
      practiceSet: [
        { prompt: "For what is a p-n junction diode mainly used?", answer: "As a rectifier" },
        { prompt: "How many diodes does a centre-tap full-wave rectifier use?", answer: "Two" },
        { prompt: "What is the depletion layer?", answer: "The region near the junction left with no free charge carriers" },
      ],
      pyqExampleId: "461589ad-4cac-46db-9f4c-c95341ec11f9",
      traps: [
        {
          title: "Half-wave halves the frequency",
          body: "A half-wave rectifier gives one pulse per input cycle, so its output frequency EQUALS the input frequency.",
        },
        {
          title: "Diode as an amplifier",
          body: "A diode cannot amplify; it rectifies. Amplification needs a transistor.",
        },
      ],
    },
  ],
};

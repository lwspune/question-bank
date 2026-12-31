import type { SubtopicNote } from "@/app/notes/_types";

export const BITP_WA_TRAVELLING_NOTE: SubtopicNote = {
  subtopicName: "Wave Equation, Speed and the Doppler Effect",
  title: "Wave Equation, Speed and the Doppler Effect",
  oneLineDefinition:
    "How fast a wave runs along a string, and how motion changes the frequency heard.",
  whyItMatters:
    "3 questions, 1 of them EASY. Speed comes from the medium, frequency from the source and the motion.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitpwa-speed",
      name: "Speed of a wave on a string",
      intuition:
        "A tighter string snaps back faster, and a heavier one responds slower. So the speed grows with tension and falls with mass per unit length.",
      definition:
        "- \\(v=\\sqrt{\\dfrac{T}{\\mu}}\\).\n" +
        "- For a wire of the same material: \\(\\mu=\\rho\\,\\dfrac{\\pi d^2}{4}\\), so \\(v\\propto\\dfrac{\\sqrt T}{d}\\).\n" +
        "- A movable light pulley is held by two parts of one string, so the load below it has twice that tension.\n" +
        "- Frequency has no effect on the speed.",
      formula: {
        label: "Speed on a string",
        latex: "v=\\sqrt{\\dfrac{T}{\\mu}}",
      },
      authoredExample: {
        prompt: "Wire A has three times the diameter of wire B (same material) and nine times the tension. Compare the speeds.",
        steps: [
          "\\(\\mu_A=9\\mu_B\\), \\(T_A=9T_B\\).",
        ],
        answer: "\\(v_A=v_B\\)",
      },
      selfCheckExample: {
        prompt: "\\(T=100\\) N and \\(\\mu=0.01\\) kg/m. Find \\(v\\).",
        steps: [
          "\\(\\sqrt{10^4}\\).",
        ],
        answer: "\\(100\\) m/s",
      },
      practiceSet: [
        { prompt: "Tension becomes 4 times. Speed?", answer: "Doubles" },
        { prompt: "Diameter doubled, same tension. Speed?", answer: "Halves" },
        { prompt: "A pulley hangs on two parts each at tension \\(T\\). Load tension?", answer: "\\(2T\\)" },
        { prompt: "\\(\\mu\\) four times, same \\(T\\). Speed?", answer: "Half" },
      ],
      pyqExampleId: "ce42ba6a-d1a7-463d-b4e2-550e4f3cb554",
      traps: [
        {
          title: "Diameter used as mass per length",
          body: "\\(\\mu\\) goes as \\(d^2\\), not as \\(d\\).",
        },
        {
          title: "Forgetting the square root",
          body: "Speed goes as the square root of tension over mass per length.",
        },
        {
          title: "Equal tension assumed",
          body: "In a pulley arrangement the hanging part may carry a different tension. Draw the forces.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitpwa-doppler",
      name: "Doppler effect and echoes from a moving target",
      intuition:
        "A source moving forward squeezes the waves ahead of it, and an observer moving into them meets more of them. A reflecting target receives, then sends again.",
      definition:
        "- \\(f'=f\\,\\dfrac{v\\pm v_o}{v\\mp v_s}\\).\n" +
        "- Observer towards source: numerator \\(+\\). Source towards observer: denominator \\(-\\).\n" +
        "- Echo: first find what the target receives, then treat the target as a source.\n" +
        "- Velocities are along the line joining them.",
      visualizationSlug: "cet-doppler-wavefronts",
      formula: {
        label: "General Doppler formula",
        latex: "f'=f\\,\\dfrac{v\\pm v_o}{v\\mp v_s}",
      },
      authoredExample: {
        prompt: "A car at 20 m/s drives towards a wall sounding 640 Hz. The speed of sound is 340 m/s. What does the driver hear in the echo?",
        steps: [
          "Wall receives \\(640\\cdot\\dfrac{340}{320}=680\\).",
          "Driver moves in: \\(680\\cdot\\dfrac{360}{340}\\).",
        ],
        answer: "\\(720\\) Hz",
      },
      selfCheckExample: {
        prompt: "A 320 Hz source approaches a listener at 20 m/s; \\(v=340\\) m/s. Frequency heard?",
        steps: [
          "\\(320\\cdot\\dfrac{340}{320}\\).",
        ],
        answer: "\\(340\\) Hz",
      },
      practiceSet: [
        { prompt: "Source moving away: frequency?", answer: "Falls" },
        { prompt: "Both move together at the same velocity. Change?", answer: "None" },
        { prompt: "Observer moves at \\(v\\) away from a still source. Frequency?", answer: "\\(0\\)" },
        { prompt: "Echo from a still wall, source still. Shift?", answer: "None" },
      ],
      pyqExampleId: "a3a95bf8-bee4-4b11-a528-b9ad34ac9e39",
      traps: [
        {
          title: "Signs from habit",
          body: "Decide each sign by asking whether that motion raises or lowers the pitch.",
        },
        {
          title: "Only one shift for an echo",
          body: "A reflected signal is shifted twice: once on arrival and once on the return.",
        },
        {
          title: "Target moving away",
          body: "A target running from the source receives a lower frequency than an approaching one would.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_OS_SHM_NOTE: SubtopicNote = {
  subtopicName: "Simple Harmonic Motion",
  title: "Simple Harmonic Motion",
  oneLineDefinition:
    "Reading the equation of motion, the values at special points, the energy, and what damping changes.",
  whyItMatters:
    "5 questions, one a year. Compare the equation given with the standard form.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpos-motion",
      name: "Displacement, velocity and acceleration",
      intuition:
        "Watch a swing. It is fastest at the lowest point and stands still for a moment at each end. The force that brings it back is greatest at the ends and zero in the middle.",
      definition:
        "- \\(x=A\\sin(\\omega t+\\phi)\\) and \\(\\omega=\\dfrac{2\\pi}T\\).\n" +
        "- \\(v=\\omega\\sqrt{A^2-x^2}\\), \\(v_{max}=A\\omega\\) at the middle.\n" +
        "- \\(a=-\\omega^2x\\), \\(a_{max}=A\\omega^2\\) at the ends.\n" +
        "- Spring: \\(T=2\\pi\\sqrt{\\dfrac mk}\\). Pendulum: \\(T=2\\pi\\sqrt{\\dfrac lg}\\).",
      visualizationSlug: "cet-shm-reference-circle",
      formula: {
        label: "Greatest speed",
        latex: "v_{max}=A\\omega",
      },
      authoredExample: {
        prompt: "\\(x=0.05\\cos(40t+\\dfrac\\pi6)\\) in SI units. Find the amplitude, the greatest speed and the greatest acceleration.",
        steps: [
          "\\(A=0.05\\) m and \\(\\omega=40\\) rad/s.",
          "\\(A\\omega=2\\) and \\(A\\omega^2=80\\).",
        ],
        answer: "0.05 m, 2 m/s, \\(80\\ m\\,s^{-2}\\)",
      },
      selfCheckExample: {
        prompt: "A particle in SHM has \\(A=5\\) cm and \\(\\omega=2\\) rad/s. Find its speed at \\(x=3\\) cm.",
        steps: [
          "\\(2\\sqrt{25-9}\\).",
        ],
        answer: "8 cm/s",
      },
      practiceSet: [
        { prompt: "Speed at the ends?", answer: "Zero" },
        { prompt: "Acceleration in the middle?", answer: "Zero" },
        { prompt: "ω = 4π rad/s: period?", answer: "0.5 s" },
        { prompt: "Mass on a spring made 4 times: T?", answer: "Doubled" },
      ],
      pyqExampleId: "43de839a-bd17-489e-a2f6-7f4e90db0e3a",
      traps: [
        {
          title: "The phase does not matter",
          body: "\\(\\dfrac\\pi4\\) only says where the motion starts. Amplitude and greatest speed come from 3 and \\(2\\pi\\).",
        },
        {
          title: "Find the number with t",
          body: "\\(\\omega\\) is the whole factor of \\(t\\), here \\(2\\pi\\). So \\(v_{max}=3\\times2\\pi=6\\pi\\). Taking 2 or \\(\\pi\\) alone gives other values.",
        },
        {
          title: "Opposite, not together",
          body: "Velocity and acceleration are never greatest at the same place. When one is at its maximum, the other is zero.",
        },
        {
          title: "Mean position",
          body: "\"Mean position\" is the middle, \\(x=0\\). The first option describes the ends.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpos-energy",
      name: "Energy in SHM",
      intuition:
        "The energy goes back and forth between motion and stretch. Their sum is the same everywhere. So it is enough to know the energy at one place, for example in the middle.",
      definition:
        "- \\(U=\\dfrac12kx^2\\), \\(K=\\dfrac12k(A^2-x^2)\\).\n" +
        "- \\(E=\\dfrac12kA^2=\\dfrac12m\\omega^2A^2\\), constant.\n" +
        "- \\(K=U\\) at \\(x=\\pm\\dfrac A{\\sqrt2}\\).\n" +
        "- \\(K_{max}=E\\) in the middle. \\(U_{max}=E\\) at the ends.\n" +
        "- \\(K\\) and \\(U\\) go through two cycles in one period.",
      visualizationSlug: "jee-shm-energy-graphs",
      formula: {
        label: "Total energy",
        latex: "E=\\dfrac12m\\omega^2A^2",
      },
      authoredExample: {
        prompt: "At what displacement is the kinetic energy 3 times the potential energy?",
        steps: [
          "\\(U=\\dfrac E4\\), so \\(x^2=\\dfrac{A^2}4\\).",
        ],
        answer: "\\(x=\\pm\\dfrac A2\\)",
      },
      selfCheckExample: {
        prompt: "A 0.5 kg body has \\(\\omega=20\\) rad/s and \\(A=0.1\\) m. Find its total energy.",
        steps: [
          "\\(\\dfrac12\\times0.5\\times400\\times0.01\\).",
        ],
        answer: "1 J",
      },
      practiceSet: [
        { prompt: "Amplitude doubled: energy?", answer: "4 times" },
        { prompt: "Kinetic energy at the ends?", answer: "Zero" },
        { prompt: "Part of E that is kinetic at x = A/2?", answer: "3/4" },
        { prompt: "Frequency of motion 5 Hz: frequency of K?", answer: "10 Hz" },
      ],
      pyqExampleId: "92b81d17-f6da-4036-8d76-ef0ab62999b1",
      traps: [
        {
          title: "Where the curves cross",
          body: "In the 2025 figure \\(x_0\\) is the crossing point of \\(K\\) and \\(U\\), so the two are equal there. Do not read it as the end of the motion.",
        },
        {
          title: "Half the energy is not half the way",
          body: "\\(\\dfrac A2\\) was printed. There \\(U\\) is only \\(\\dfrac14\\) of \\(E\\). For one half you need \\(x^2=\\dfrac{A^2}2\\).",
        },
        {
          title: "Outside the motion",
          body: "\\(2A\\) and \\(\\sqrt2A\\) are larger than the amplitude. The particle never gets there.",
        },
        {
          title: "Centimetres to metres",
          body: "6.0 cm is 0.06 m, and it is squared. \\(\\dfrac12\\times10^4\\times0.0036=18\\) J.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpos-damped",
      name: "Damped oscillations",
      intuition:
        "Air and friction take a little energy at every swing. So the swings get smaller and smaller. Each one is a fixed part of the one before, and that is what \\(e^{-\\ldots}\\) describes.",
      definition:
        "- Damping force: \\(-bv\\).\n" +
        "- \\(x=Ae^{-bt/2m}\\cos(\\omega't+\\phi)\\).\n" +
        "- \\(\\omega'=\\sqrt{\\dfrac km-\\dfrac{b^2}{4m^2}}\\), a little less than \\(\\omega\\).\n" +
        "- Energy: \\(E=\\dfrac12kA^2e^{-bt/m}\\), twice as fast as the amplitude.\n" +
        "- Resonance: driving frequency \\(=\\) natural frequency.",
      formula: {
        label: "Amplitude with damping",
        latex: "A(t)=Ae^{-bt/2m}",
      },
      authoredExample: {
        prompt: "The amplitude of a damped pendulum falls to one half in 10 s. What part of the first energy is left after 20 s?",
        steps: [
          "The amplitude is \\(\\dfrac14\\) after 20 s.",
          "\\(E\\propto A^2\\).",
        ],
        answer: "\\(\\dfrac1{16}\\)",
      },
      selfCheckExample: {
        prompt: "The amplitude is \\(\\dfrac13\\) of the first value. What part of the energy is left?",
        steps: [
          "\\(\\left(\\dfrac13\\right)^2\\).",
        ],
        answer: "\\(\\dfrac19\\)",
      },
      practiceSet: [
        { prompt: "b = 0: motion?", answer: "Simple harmonic" },
        { prompt: "With damping: period longer or shorter?", answer: "A little longer" },
        { prompt: "Unit of b?", answer: "kg/s" },
        { prompt: "What decides the frequency of a forced oscillation?", answer: "The driving force" },
      ],
      pyqExampleId: "9b3c877a-3547-401f-914a-61309715532c",
      traps: [
        {
          title: "The frequency changes a little",
          body: "\\(\\omega'\\) under the root has a minus sign: damping slows the motion. This expression was one of the three right ones.",
        },
        {
          title: "Time is missing",
          body: "Option A in 2023 had \\(e^{-b/m}\\) without \\(t\\). Such an amplitude would never change, so it cannot describe damping.",
        },
        {
          title: "2m or m",
          body: "The amplitude has \\(\\dfrac{bt}{2m}\\) and the energy has \\(\\dfrac{bt}m\\), because energy goes with the square of the amplitude.",
        },
        {
          title: "Find the incorrect one",
          body: "Three expressions were right. Check first whether each exponent contains \\(t\\). It takes a few seconds.",
        },
      ],
    },
  ],
};

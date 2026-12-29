import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_GR_ORBITS_NOTE: SubtopicNote = {
  subtopicName: "Planets and Satellites",
  title: "Planets and Satellites",
  oneLineDefinition:
    "Kepler's laws, what stays constant in an orbit, and the energy of a satellite.",
  whyItMatters:
    "3 questions, all EASY, two from 2025. Angular momentum is the key to planets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpgr-kepler",
      name: "Kepler's laws and angular momentum",
      intuition:
        "The Sun pulls a planet straight towards itself, so it can never give the planet a twist. That keeps the angular momentum fixed. A planet that comes nearer must therefore move faster.",
      definition:
        "- First law: the orbit is an ellipse with the Sun at one focus.\n" +
        "- Second law: equal areas in equal times, \\(\\dfrac{dA}{dt}=\\dfrac{L}{2m}\\).\n" +
        "- Third law: \\(T^2\\propto a^3\\).\n" +
        "- Perihelion is the nearest point, aphelion the farthest.\n" +
        "- \\(r_pv_p=r_av_a\\).",
      visualizationSlug: "grav-kepler-orbit",
      formula: {
        label: "Nearest and farthest point",
        latex: "r_pv_p=r_av_a",
      },
      authoredExample: {
        prompt: "The farthest distance of a comet from the Sun is 6 times the nearest one. Its greatest speed is 42 km/s. Find its smallest speed.",
        steps: [
          "\\(v_a=v_p\\dfrac{r_p}{r_a}=\\dfrac{42}6\\).",
        ],
        answer: "7 km/s",
      },
      selfCheckExample: {
        prompt: "A planet is 4 times as far from the Sun as the Earth. Find its period in years.",
        steps: [
          "\\(T^2=4^3=64\\).",
        ],
        answer: "8 years",
      },
      practiceSet: [
        { prompt: "Orbit 9 times as large: period?", answer: "27 times" },
        { prompt: "Is the speed constant on an ellipse?", answer: "No" },
        { prompt: "Torque of the Sun's pull about the Sun?", answer: "Zero" },
        { prompt: "Which law follows from constant L?", answer: "The second" },
      ],
      pyqExampleId: "b0c8f797-6a88-49a0-b005-6bff4842c33a",
      traps: [
        {
          title: "Momentum is not angular momentum",
          body: "Linear momentum changes all the time, because the direction and the speed of the planet change. Two options began with it.",
        },
        {
          title: "Near means fast",
          body: "\\(r_p<r_a\\) goes with \\(v_p>v_a\\). The product \\(rv\\) stays the same, so \\(L_p=L_a\\).",
        },
        {
          title: "Only the total energy is constant",
          body: "Kinetic and potential energy each change on an ellipse. Their sum does not.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpgr-satellite",
      name: "Energy of a satellite",
      intuition:
        "A satellite is tied to the Earth. You must add energy to free it. That is why its total energy is negative, and it comes nearer to zero as the orbit grows.",
      definition:
        "- Orbit radius: \\(r=R+h\\).\n" +
        "- \\(v_o=\\sqrt{\\dfrac{GM}r}\\) and \\(T=2\\pi\\sqrt{\\dfrac{r^3}{GM}}\\).\n" +
        "- \\(K=\\dfrac{GMm}{2r}\\), \\(U=-\\dfrac{GMm}r\\), \\(E=-\\dfrac{GMm}{2r}\\).\n" +
        "- So \\(K=-E\\) and \\(U=2E\\).\n" +
        "- Escape speed: \\(v_e=\\sqrt{\\dfrac{2GM}R}=\\sqrt{2gR}\\).",
      formula: {
        label: "Total energy in orbit",
        latex: "E=-\\dfrac{GMm}{2(R+h)}",
      },
      authoredExample: {
        prompt: "A satellite has a kinetic energy of \\(3\\times10^9\\) J. Find its potential and total energy, and the energy needed to free it.",
        steps: [
          "\\(U=-2K\\) and \\(E=-K\\).",
        ],
        answer: "\\(-6\\times10^9\\) J, \\(-3\\times10^9\\) J, and \\(3\\times10^9\\) J to free it",
      },
      selfCheckExample: {
        prompt: "The radius of an orbit is made 4 times as large. What happens to the speed?",
        steps: [
          "\\(v\\propto\\dfrac1{\\sqrt r}\\).",
        ],
        answer: "It becomes half",
      },
      practiceSet: [
        { prompt: "U = −8 MJ. E?", answer: "−4 MJ" },
        { prompt: "Orbit 4 times as large: period?", answer: "8 times" },
        { prompt: "Does the escape speed depend on the mass of the body?", answer: "No" },
        { prompt: "Larger orbit: E larger or smaller?", answer: "Larger (nearer zero)" },
      ],
      pyqExampleId: "afbc6398-61c3-496c-ba25-882c4435e032",
      traps: [
        {
          title: "Keep the minus sign",
          body: "\\(\\dfrac1{R+h}\\) without the minus was printed too. A satellite in orbit always has negative total energy.",
        },
        {
          title: "No square",
          body: "The force goes with \\(\\dfrac1{r^2}\\), but the energy goes with \\(\\dfrac1r\\). Two options had the square.",
        },
      ],
    },
  ],
};

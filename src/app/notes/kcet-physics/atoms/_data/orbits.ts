import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_AT_ORBITS_NOTE: SubtopicNote = {
  subtopicName: "Nucleus and Bohr Orbits",
  title: "Nucleus and Bohr Orbits",
  oneLineDefinition:
    "What alpha particles told us about the atom, and the allowed orbits of the electron.",
  whyItMatters:
    "8 questions, 3 from 2022. Find the power of n, then put in the numbers.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpat-rutherford",
      name: "Alpha particle scattering",
      intuition:
        "Throw a ball up a hill. A faster ball gets higher. In the same way a faster alpha particle gets nearer to the nucleus before it is pushed back. If it is not aimed at the centre, it only bends a little.",
      definition:
        "- Most particles go straight through: the atom is mostly empty.\n" +
        "- A few come back: a small, heavy, positive nucleus.\n" +
        "- Head-on: \\(\\dfrac12mv^2=\\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{2Ze^2}{d}\\).\n" +
        "- So \\(d\\propto\\dfrac{Z}{K}\\propto\\dfrac1{v^2}\\).\n" +
        "- Impact parameter \\(b\\): small \\(b\\), large angle. \\(b=0\\) gives \\(180^\\circ\\).",
      formula: {
        label: "Closest approach",
        latex: "d=\\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{2Ze^2}{K}",
      },
      authoredExample: {
        prompt: "An alpha particle of 5 MeV comes within \\(d\\) of a nucleus. How near does one of 8 MeV come to the same nucleus?",
        steps: [
          "\\(d\\propto\\dfrac1K\\).",
        ],
        answer: "\\(\\dfrac58d\\)",
      },
      selfCheckExample: {
        prompt: "Alpha particles of the same energy fly head-on at gold (\\(Z=79\\)) and at copper (\\(Z=29\\)). Which one lets them come nearer?",
        steps: [
          "\\(d\\propto Z\\).",
        ],
        answer: "Copper",
      },
      practiceSet: [
        { prompt: "Scattering angle for b = 0?", answer: "180°" },
        { prompt: "K doubled: d?", answer: "Half" },
        { prompt: "Why was the foil so thin?", answer: "For a single scattering" },
        { prompt: "Size of a nucleus?", answer: "About \\(10^{-15}\\) m" },
      ],
      pyqExampleId: "e7909d5b-2ff1-40e1-8044-fff721a3299e",
      traps: [
        {
          title: "Speed is squared",
          body: "Twice the speed means 4 times the kinetic energy. So \\(\\dfrac d4\\), not \\(\\dfrac d2\\), although \\(\\dfrac d2\\) was printed.",
        },
        {
          title: "Larger distance, smaller angle",
          body: "A large impact parameter means that the particle passes far away. It is pushed less, so the angle decreases.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpat-bohr",
      name: "Bohr's orbits",
      intuition:
        "A guitar string can sound only in certain ways. An electron can stay only in certain orbits. Bohr's rule picks those where the angular momentum is a whole number of \\(\\dfrac h{2\\pi}\\).",
      definition:
        "- Second postulate: \\(mvr=\\dfrac{nh}{2\\pi}\\).\n" +
        "- \\(r_n=0.53\\,\\dfrac{n^2}{Z}\\) in ångström.\n" +
        "- \\(v\\propto\\dfrac Zn\\). Period \\(T\\propto\\dfrac{n^3}{Z^2}\\).\n" +
        "- Area of the orbit \\(\\propto n^4\\).\n" +
        "- First excited state: \\(n=2\\).\n" +
        "- In orbit the electron gives out no energy.",
      formula: {
        label: "Radius of an orbit",
        latex: "r_n=n^2r_1",
      },
      authoredExample: {
        prompt: "Compare the areas and the radii of the orbits \\(n=3\\) and \\(n=1\\).",
        steps: [
          "Radii \\(3^2:1\\).",
          "Areas \\(3^4:1\\).",
        ],
        answer: "Radii 9 : 1, areas 81 : 1",
      },
      selfCheckExample: {
        prompt: "An electron has an angular momentum of \\(\\dfrac{2h}\\pi\\). In which orbit is it?",
        steps: [
          "\\(\\dfrac{nh}{2\\pi}=\\dfrac{4h}{2\\pi}\\).",
        ],
        answer: "n = 4",
      },
      practiceSet: [
        { prompt: "Radius of the 5th orbit in units of r₁?", answer: "25" },
        { prompt: "Speed for n = 2 compared with n = 1?", answer: "Half" },
        { prompt: "n of the second excited state?", answer: "3" },
        { prompt: "Radius of the first orbit of He⁺, in units of r₁?", answer: "1/2" },
      ],
      pyqExampleId: "cb1e58c7-698a-4129-b85c-50ca364d3a45",
      traps: [
        {
          title: "First excited is n = 2",
          body: "The ground state is \\(n=1\\). So the area ratio is \\(2^4:1=16:1\\). If you stop at the radius, you choose \\(4:1\\).",
        },
        {
          title: "Order of the ratio",
          body: "\\(1:16\\) and \\(16:1\\) were both printed. The larger orbit is named first, so the larger number comes first.",
        },
        {
          title: "Ratio of radii, then the root",
          body: "\\(\\dfrac{2.12}{0.53}=4\\) is \\(n^2\\), so \\(n=2\\). The option \\(n=4\\) waits for those who forget the root.",
        },
        {
          title: "The Earth as an electron",
          body: "\\(n=\\dfrac{2\\pi mvr}{h}\\) is huge, about \\(10^{74}\\). Add the powers: \\(24+4+11+34=73\\), and the factor in front gives one more. Only one option has \\(10^{74}\\).",
        },
        {
          title: "Angular momentum",
          body: "The second postulate is about \\(mvr\\). Energy levels follow from it, but the postulate does not name energy.",
        },
      ],
    },
  ],
};

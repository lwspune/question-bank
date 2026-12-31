import type { SubtopicNote } from "@/app/notes/_types";

export const BITC_SA_BOHR_NOTE: SubtopicNote = {
  subtopicName: "Bohr Model and Orbitals",
  title: "Bohr Model and Orbitals",
  oneLineDefinition:
    "The hydrogen energy levels, Bohr's ideas and the nodes in an orbital.",
  whyItMatters:
    "5 questions, 5 of them EASY. Each is settled by n and l.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bitcsa-postulate",
      name: "Bohr's postulates",
      intuition:
        "Bohr pictured the electron on fixed circular paths, each with its own fixed energy.",
      definition:
        "- Electrons move in **fixed orbits** without losing energy.\n" +
        "- Angular momentum is **quantised**: \\(mvr=\\dfrac{nh}{2\\pi}\\).\n" +
        "- Energy is emitted or absorbed only when the electron **jumps** between orbits.\n" +
        "- The orbit nearest the nucleus has the **lowest** energy.\n" +
        "- **Not Bohr's**: the uncertainty principle (Heisenberg), wave nature (de Broglie), orbital shapes (quantum mechanics).",
      visualizationSlug: "atom-bohr-shells",
      formula: {
        label: "Energy and radius of a hydrogen orbit",
        latex: "\\begin{aligned}E_n&=-\\dfrac{13.6}{n^2}\\ \\text{eV}\\\\r_n&=0.529\\,n^2\\ \\text{Å}\\end{aligned}",
      },
      authoredExample: {
        prompt: "Find the angular momentum of an electron in the third Bohr orbit.",
        steps: [
          "\\(mvr=nh/2\\pi\\) with \\(n=3\\).",
        ],
        answer: "\\(\\dfrac{3h}{2\\pi}\\)",
      },
      selfCheckExample: {
        prompt: "By what factor does the radius grow from the first to the third orbit of hydrogen?",
        steps: [
          "Radius goes as \\(n^2\\).",
        ],
        answer: "9 times",
      },
      practiceSet: [
        { prompt: "Energy of the first orbit of hydrogen?", answer: "\\(-13.6\\) eV" },
        { prompt: "Which orbit has the lowest energy?", answer: "\\(n=1\\)" },
        { prompt: "Does an electron in a fixed orbit radiate?", answer: "no" },
        { prompt: "Radius of the first orbit?", answer: "0.529 Å" },
      ],
      pyqExampleId: "0f63c42c-7b39-40bc-bf22-93d75191b37e",
      traps: [
        {
          title: "Right science, wrong scientist",
          body: "A true statement need not be part of Bohr's model. Check who gave the idea.",
        },
        {
          title: "Exact path",
          body: "Bohr assumes a definite orbit and speed. An idea that forbids knowing both cannot belong to his model.",
        },
        {
          title: "Negative energy",
          body: "A more negative value means lower energy. The first orbit is the lowest one.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcsa-degen",
      name: "Energy levels and degeneracy in hydrogen",
      intuition:
        "With only one electron there is no shielding, so energy depends on \\(n\\) alone. All orbitals of one shell are equal.",
      definition:
        "- \\(E_n=-R_H/n^2\\).\n" +
        "- In hydrogen (and ions with one electron) \\(3s=3p=3d\\).\n" +
        "- **Degeneracy** = number of orbitals with the same energy \\(=n^2\\).\n" +
        "- A shell has subshells \\(l=0\\) to \\(n-1\\), with \\(2l+1\\) orbitals each.\n" +
        "- In many electron atoms the order is \\(s<p<d\\) within a shell.",
      formula: {
        label: "Orbitals in one shell",
        latex: "\\sum_{l=0}^{n-1}(2l+1)=n^2",
      },
      authoredExample: {
        prompt: "Find the degeneracy of the hydrogen level with energy \\(-R_H/25\\).",
        steps: [
          "\\(n^2=25\\), so \\(n=5\\).",
          "Degeneracy \\(=n^2\\).",
        ],
        answer: "25",
      },
      selfCheckExample: {
        prompt: "In hydrogen, is \\(2s\\) lower than \\(2p\\)?",
        steps: [
          "Both have \\(n=2\\).",
        ],
        answer: "No, they are equal",
      },
      practiceSet: [
        { prompt: "Degeneracy of \\(n=2\\) in hydrogen?", answer: "4" },
        { prompt: "Orbitals in a d subshell?", answer: "5" },
        { prompt: "Which is lower in potassium, \\(3p\\) or \\(3d\\)?", answer: "\\(3p\\)" },
        { prompt: "Energy of hydrogen \\(n=2\\) in terms of \\(R_H\\)?", answer: "\\(-R_H/4\\)" },
      ],
      pyqExampleId: "be90a97c-1143-4379-915b-13c1a9f4d12a",
      traps: [
        {
          title: "Counting electrons",
          body: "Degeneracy counts orbitals, not electrons. Do not multiply by 2 unless spin is asked for.",
        },
        {
          title: "Many electron order",
          body: "The order \\(s<p<d\\) holds only when there is more than one electron.",
        },
        {
          title: "Skipping a subshell",
          body: "Add every subshell from \\(s\\) up to \\(l=n-1\\). Leaving out one gives a wrong count.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "bitcsa-nodes",
      name: "Radial nodes",
      intuition:
        "A node is a place where the chance of finding the electron is zero. Spheres of this kind are radial nodes.",
      definition:
        "- **Radial nodes** \\(=n-l-1\\).\n" +
        "- **Angular nodes** \\(=l\\).\n" +
        "- **Total nodes** \\(=n-1\\).\n" +
        "- \\(l\\): s is 0, p is 1, d is 2, f is 3.",
      visualizationSlug: "jee-radial-probability",
      formula: {
        label: "Node counts",
        latex: "\\text{radial}=n-l-1,\\quad\\text{angular}=l",
      },
      authoredExample: {
        prompt: "Find the radial and angular nodes of a \\(5d\\) orbital.",
        steps: [
          "\\(n=5\\), \\(l=2\\).",
          "Radial \\(=5-2-1\\).",
        ],
        answer: "2 radial and 2 angular",
      },
      selfCheckExample: {
        prompt: "Which orbital has 3 radial nodes and no angular node?",
        steps: [
          "\\(l=0\\) gives s.",
          "\\(n-1=3\\), so \\(n=4\\).",
        ],
        answer: "\\(4s\\)",
      },
      practiceSet: [
        { prompt: "Radial nodes of \\(1s\\)?", answer: "0" },
        { prompt: "Radial nodes of \\(3s\\)?", answer: "2" },
        { prompt: "Angular nodes of a \\(p\\) orbital?", answer: "1" },
        { prompt: "Total nodes of \\(4d\\)?", answer: "3" },
      ],
      pyqExampleId: "cb0bb12c-260a-46ca-9259-4f0f7e4a441e",
      traps: [
        {
          title: "Total for radial",
          body: "\\(n-1\\) is the total. Take away \\(l\\) to get the radial part.",
        },
        {
          title: "Order of the pair",
          body: "When two orbitals are asked, give the answers in the same order as the orbitals.",
        },
        {
          title: "Letter values",
          body: "Remember s, p, d and f stand for \\(l=0,1,2,3\\). A wrong \\(l\\) spoils the count.",
        },
      ],
    },
  ],
};

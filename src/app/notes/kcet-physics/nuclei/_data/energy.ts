import type { SubtopicNote } from "@/app/notes/_types";

export const KCP_NU_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Nuclear Structure and Energy",
  title: "Nuclear Structure and Energy",
  oneLineDefinition:
    "Kinds of nuclei, their size, the force that holds them, and the energy set free.",
  whyItMatters:
    "6 questions, 2 from 2022, 2 from 2024 and 2 from 2025. Count particles first, then energy.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kcpnu-structure",
      name: "Nuclear size, force and kinds of nuclei",
      intuition:
        "Nucleons are packed like marbles in a bag. Twice as many marbles need twice the volume. So the volume grows with \\(A\\), the radius only with its cube root, and the density is the same for all.",
      definition:
        "- \\(R=R_0A^{1/3}\\), \\(R_0=1.2\\times10^{-15}\\) m.\n" +
        "- Density of nuclear matter: about \\(2.3\\times10^{17}\\ kg\\,m^{-3}\\), the same for all.\n" +
        "- Isotopes: same \\(Z\\). Isobars: same \\(A\\). Isotones: same \\(N=A-Z\\).\n" +
        "- Nuclear force: very strong, short range, the same for p-p, n-n and p-n.\n" +
        "- It attracts beyond 0.8 fm and repels below. Potential energy is lowest at 0.8 fm.",
      formula: {
        label: "Radius of a nucleus",
        latex: "R=R_0A^{1/3}",
      },
      authoredExample: {
        prompt: "Compare the radii, volumes and densities of nuclei with \\(A=216\\) and \\(A=8\\).",
        steps: [
          "Radii \\(6:2\\).",
          "Volumes \\(216:8\\).",
        ],
        answer: "3 : 1, 27 : 1 and 1 : 1",
      },
      selfCheckExample: {
        prompt: "Are \\(^{14}_6C\\) and \\(^{16}_8O\\) isotopes, isobars or isotones?",
        steps: [
          "\\(N=8\\) in both.",
        ],
        answer: "Isotones",
      },
      practiceSet: [
        { prompt: "A = 64: radius in units of R₀?", answer: "4" },
        { prompt: "Neutrons in uranium 238 (Z = 92)?", answer: "146" },
        { prompt: "Does the nuclear force act on electrons?", answer: "No" },
        { prompt: "Nuclear force at 10 fm?", answer: "Practically zero" },
      ],
      pyqExampleId: "c959db33-92f0-4e0d-b4ef-fd29b78404a2",
      traps: [
        {
          title: "Volume over surface is R over 3",
          body: "\\(\\dfrac{\\dfrac43\\pi R^3}{4\\pi R^2}=\\dfrac R3\\). \\(R=3\\times1.2\\) fm, so the answer is 1.2 fm. Do not stop at 3.6.",
        },
        {
          title: "The word always",
          body: "The nuclear force repels at very small distances. Otherwise a nucleus would fall into itself.",
        },
        {
          title: "The letter tells",
          body: "isotoPe: same proton number. isobAr: same \\(A\\). isotoNe: same neutron number. Subtract to find \\(N\\): \\(18-8=10\\) and \\(19-9=10\\).",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kcpnu-binding",
      name: "Binding energy, mass and fission",
      intuition:
        "A nucleus weighs less than its parts. The missing mass was given out as energy when it formed. If the parts can be joined more tightly than before, energy is set free again.",
      definition:
        "- \\(\\Delta m=Zm_p+(A-Z)m_n-M\\).\n" +
        "- \\(B=\\Delta m\\times931.5\\) MeV, with \\(\\Delta m\\) in u.\n" +
        "- Reaction: \\(Q=\\) (binding energy after) \\(-\\) (binding energy before).\n" +
        "- \\(E=mc^2\\): 1 g gives \\(9\\times10^{13}\\) J.\n" +
        "- \\(\\dfrac BA\\) is largest near iron, about 8.8 MeV. Fission and fusion both move towards it.",
      visualizationSlug: "jee-binding-energy-curve",
      formula: {
        label: "Energy set free",
        latex: "Q=\\sum B_{after}-\\sum B_{before}",
      },
      authoredExample: {
        prompt: "Two nuclei with a binding energy of 2.2 MeV each join to one with 28.3 MeV. Find the energy set free.",
        steps: [
          "\\(28.3-4.4\\).",
        ],
        answer: "23.9 MeV",
      },
      selfCheckExample: {
        prompt: "A plant turns 2 g of mass into energy. How many joules are these?",
        steps: [
          "\\(2\\times10^{-3}\\times9\\times10^{16}\\).",
        ],
        answer: "\\(1.8\\times10^{14}\\) J",
      },
      practiceSet: [
        { prompt: "Mass defect 0.02 u: energy?", answer: "About 18.6 MeV" },
        { prompt: "B = 160 MeV, A = 20: per nucleon?", answer: "8 MeV" },
        { prompt: "Binding energy of a free neutron?", answer: "Zero" },
        { prompt: "Reaction in the Sun?", answer: "Fusion" },
      ],
      pyqExampleId: "1859c901-b662-408a-bcac-532c7c3c98af",
      traps: [
        {
          title: "Share between three",
          body: "\\(Q=180\\) MeV was printed as an option. The question asks for each neutron, so divide by 3.",
        },
        {
          title: "Kilograms and grams",
          body: "\\(4\\times10^{-5}\\) kg is 0.04 g. The hour has 3600 s, and \\(c^2=9\\times10^{16}\\).",
        },
        {
          title: "Atomic masses with electrons",
          body: "14.00307 u is the mass of the atom. Use the hydrogen atom, 1.00783 u, for the protons, and the electrons cancel.",
        },
      ],
    },
  ],
};

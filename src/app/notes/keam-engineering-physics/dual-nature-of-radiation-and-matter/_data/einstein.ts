import type { SubtopicNote } from "@/app/notes/_types";

export const KEP_DN_EINSTEIN_NOTE: SubtopicNote = {
  subtopicName: "Einstein's Photoelectric Equation",
  title: "Einstein's Photoelectric Equation",
  oneLineDefinition:
    "Work function and threshold, and equations for two different lights.",
  whyItMatters:
    "14 questions: 5 from KEAM Pharmacy and 9 from KEAM Engineering (6 from 2026). Write one equation for each light, then subtract.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kepdn-threshold",
      name: "Work function and threshold wavelength",
      intuition:
        "At the threshold the photon has just enough energy to free the electron, and nothing is left for motion.",
      definition:
        "- \\(\\phi=h\\nu_0=\\dfrac{hc}{\\lambda_0}\\).\n" +
        "- \\(\\phi\\propto\\dfrac{1}{\\lambda_0}\\): a large work function means a short threshold wavelength.\n" +
        "- Quick form: \\(\\lambda_0=\\dfrac{1240}{\\phi}\\) nm with \\(\\phi\\) in eV.\n" +
        "- Emission needs \\(\\lambda\\le\\lambda_0\\).",
      visualizationSlug: "cet-photoelectric-threshold",
      formula: {
        label: "Threshold",
        latex: "\\phi=\\dfrac{hc}{\\lambda_0}",
      },
      authoredExample: {
        prompt: "Find the threshold wavelength of a metal with \\(\\phi=2.48\\) eV.",
        steps: [
          "\\(\\dfrac{1240}{2.48}\\).",
        ],
        answer: "500 nm",
      },
      selfCheckExample: {
        prompt: "Find the work function in joules for a threshold wavelength of 4000 Å (\\(h=6.6\\times10^{-34}\\)).",
        steps: [
          "\\(\\dfrac{6.6\\times10^{-34}\\times3\\times10^8}{4\\times10^{-7}}\\).",
        ],
        answer: "\\(4.95\\times10^{-19}\\) J",
      },
      practiceSet: [
        { prompt: "φ doubled: threshold wavelength?", answer: "halved" },
        { prompt: "Threshold frequencies 2:5: work functions?", answer: "\\(2:5\\)" },
        { prompt: "Threshold wavelengths 2:5: work functions?", answer: "\\(5:2\\)" },
        { prompt: "Threshold 400 nm, light of 500 nm: emission?", answer: "no" },
      ],
      pyqExampleId: "002e91d9-68d4-4a7b-b284-5c4a22f83db0",
      traps: [
        {
          title: "Electron volt to joule",
          body: "With \\(h\\) in J s, change \\(\\phi\\) to joule first. Without \\(1.6\\times10^{-19}\\) the answer has no sense.",
        },
        {
          title: "Inverse ratio",
          body: "Work functions are in the inverse ratio of the threshold wavelengths. The same order is an option too.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kepdn-equation",
      name: "Using Einstein's equation",
      intuition:
        "The photon pays the work function first, and the electron keeps the rest. This is conservation of energy for one photon.",
      definition:
        "- \\(K_{max}=h\\nu-\\phi\\).\n" +
        "- Same light on two metals: \\(\\phi_A-\\phi_B=e(V_B-V_A)\\).\n" +
        "- Energy of the photon raised by \\(x\\%\\): subtract the two equations to get \\(h\\nu\\).\n" +
        "- \\(\\lambda\\) and \\(\\dfrac\\lambda k\\) with energies \\(E\\) and \\(mE\\): \\(\\phi=\\dfrac{(m-k)hc}{(m-1)\\lambda}\\).",
      formula: {
        label: "Einstein's equation",
        latex: "K_{max}=h\\nu-\\phi",
      },
      authoredExample: {
        prompt: "The photon energy is raised by \\(20\\%\\), and \\(K_{max}\\) grows from 0.4 eV to 0.9 eV. Find the work function.",
        steps: [
          "\\(0.2E=0.5\\), so \\(E=2.5\\) eV.",
          "\\(\\phi=2.5-0.4\\).",
        ],
        answer: "2.1 eV",
      },
      selfCheckExample: {
        prompt: "Light of \\(\\lambda\\) and \\(\\dfrac\\lambda2\\) gives electrons with \\(E\\) and \\(3E\\). Find the work function.",
        steps: [
          "\\(\\dfrac{hc}{\\lambda}=\\phi+E\\) and \\(\\dfrac{2hc}{\\lambda}=\\phi+3E\\).",
          "3 times the first minus the second: \\(\\dfrac{hc}{\\lambda}=2\\phi\\).",
        ],
        answer: "\\(\\dfrac{hc}{2\\lambda}\\)",
      },
      practiceSet: [
        { prompt: "Photon 5 eV, φ = 3 eV: stopping potential?", answer: "2 V" },
        { prompt: "Same light: V₀ = 1 V for A and 3 V for B: which has the larger φ?", answer: "A, by 2 eV" },
        { prompt: "Photon 4 eV, Kmax 1.5 eV: φ?", answer: "2.5 eV" },
        { prompt: "Photon energy equal to φ: Kmax?", answer: "zero" },
      ],
      pyqExampleId: "ed771b92-5942-4cb6-8de4-509d77fc9758",
      traps: [
        {
          title: "Photon energy or work function",
          body: "The subtraction gives \\(h\\nu\\). Take away the kinetic energy to reach \\(\\phi\\). The photon energy is also printed.",
        },
        {
          title: "Do not scale the kinetic energy",
          body: "If the photon energy rises by \\(10\\%\\), the kinetic energy rises by much more than \\(10\\%\\).",
        },
        {
          title: "Volt or electron volt",
          body: "A work function is an energy, so its unit is eV. An option with the unit V is wrong whatever the number.",
        },
      ],
    },
  ],
};

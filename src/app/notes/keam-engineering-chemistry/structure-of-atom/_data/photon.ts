import type { SubtopicNote } from "@/app/notes/_types";

export const KEC_SA_PHOTON_NOTE: SubtopicNote = {
  subtopicName: "Radiation and Photoelectric Effect",
  title: "Radiation and Photoelectric Effect",
  oneLineDefinition:
    "Energy and number of photons, wavelength and frequency, and electrons set free by light.",
  whyItMatters:
    "13 questions: 4 from KEAM Pharmacy and 9 from KEAM Engineering (6 from 2026). One formula, E = hc/λ, answers most of them.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "kecsa-energy",
      name: "Photon energy and number of photons",
      intuition:
        "Light carries energy in packets called photons. The shorter the wavelength, the larger each packet.",
      definition:
        "- \\(c=\\nu\\lambda\\) and \\(E=h\\nu=\\dfrac{hc}{\\lambda}\\).\n" +
        "- A lamp of power \\(P\\) gives \\(\\dfrac{P}{E}\\) photons per second.\n" +
        "- 1 W \\(=\\) 1 J/s, \\(1\\text{ nm}=10^{-9}\\) m, \\(1\\text{ Å}=10^{-10}\\) m.\n" +
        "- **Wave nature** explains diffraction and interference.\n" +
        "- **Particle nature** explains black-body radiation, the photoelectric effect and line spectra.\n" +
        "- Wave number \\(\\bar\\nu=\\dfrac1\\lambda\\), usually in \\(\\mathrm{cm^{-1}}\\).",
      visualizationSlug: "imat-em-spectrum",
      formula: {
        label: "Photons per second",
        latex: "N=\\dfrac{P\\lambda}{hc}",
      },
      authoredExample: {
        prompt: "A 100 W lamp emits light with photons of \\(4\\times10^{-19}\\) J. How many photons leave in one second?",
        steps: [
          "\\(\\dfrac{100}{4\\times10^{-19}}\\).",
        ],
        answer: "\\(2.5\\times10^{20}\\)",
      },
      selfCheckExample: {
        prompt: "A station broadcasts at 1000 kHz. Find the wavelength.",
        steps: [
          "\\(\\dfrac{3\\times10^8}{10^6}\\).",
        ],
        answer: "300 m",
      },
      practiceSet: [
        { prompt: "Wavelength doubled: photon energy?", answer: "halved" },
        { prompt: "\\(\\lambda=300\\) nm: frequency?", answer: "\\(10^{15}\\) Hz" },
        { prompt: "Phenomenon that shows the wave nature of light?", answer: "diffraction or interference" },
        { prompt: "kHz in Hz?", answer: "\\(10^3\\)" },
      ],
      pyqExampleId: "0f5cc4eb-6518-4f56-a397-bd8cf0d2ff88",
      traps: [
        {
          title: "Unit of the wavelength",
          body: "Change nm or Å into metres before you use \\(hc\\). A slip changes only the power of ten, and such options are printed.",
        },
        {
          title: "Inverse relation",
          body: "Longer waves have photons with less energy. For a lamp of fixed power this means more photons.",
        },
        {
          title: "Which effect proves what",
          body: "The photoelectric effect needs particles of light. Diffraction needs waves. Both stand in the same list of options.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsa-photoelectric",
      name: "Photoelectric effect and work function",
      intuition:
        "One photon frees one electron. If its energy is below the work function nothing comes out, however bright the light is.",
      definition:
        "- Work function \\(W_0=h\\nu_0=\\dfrac{hc}{\\lambda_0}\\).\n" +
        "- \\(h\\nu=W_0+\\dfrac12mv^2\\).\n" +
        "- No time lag. The number of electrons grows with the intensity, their energy with the frequency.\n" +
        "- Lowest work functions: alkali metals, with K below Na below Li.\n" +
        "- Among common metals Cu (4.8 eV) is above Ag (4.3 eV) and Mg (3.7 eV).",
      visualizationSlug: "cet-photoelectric-threshold",
      formula: {
        label: "Longest useful wavelength",
        latex: "\\lambda_0=\\dfrac{hc}{W_0}",
      },
      authoredExample: {
        prompt: "A metal has \\(W_0=4.0\\times10^{-19}\\) J. Find its threshold wavelength. Take \\(hc=2.0\\times10^{-25}\\) J m.",
        steps: [
          "\\(\\dfrac{2.0\\times10^{-25}}{4.0\\times10^{-19}}=5\\times10^{-7}\\) m.",
        ],
        answer: "500 nm",
      },
      selfCheckExample: {
        prompt: "Light with photons of \\(5\\times10^{-19}\\) J falls on a metal of work function \\(3\\times10^{-19}\\) J. Find the largest kinetic energy.",
        steps: [
          "Subtract.",
        ],
        answer: "\\(2\\times10^{-19}\\) J",
      },
      practiceSet: [
        { prompt: "Intensity doubled: energy of each electron?", answer: "unchanged" },
        { prompt: "Metal with the lowest work function among Li, Na, K?", answer: "K" },
        { prompt: "Below the threshold frequency, very bright light: electrons?", answer: "none" },
        { prompt: "Longer wavelength of the light used: kinetic energy?", answer: "smaller" },
      ],
      pyqExampleId: "8b734b7d-8aa1-4414-b753-b2f71c6a7eb5",
      traps: [
        {
          title: "Positive power of ten",
          body: "A work function in joule is about \\(10^{-19}\\). Options with \\(10^{19}\\) are printed beside it.",
        },
        {
          title: "Frequency or wavelength",
          body: "Kinetic energy rises with frequency and falls with wavelength. A true-looking statement may use the wrong word.",
        },
        {
          title: "Cu and Ag",
          body: "Copper, not silver, has the highest work function in KEAM's list of six metals.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "kecsa-canal",
      name: "Canal rays, isotopes and isobars",
      intuition:
        "Cathode rays are always electrons. Canal rays are what is left of the gas atoms after they lose electrons, so they change with the gas.",
      definition:
        "- Canal rays carry positive charge. Their mass and their charge to mass ratio depend on the gas in the tube.\n" +
        "- In electric and magnetic fields they bend in the direction opposite to cathode rays.\n" +
        "- The lightest ones come from hydrogen and are protons.\n" +
        "- Cathode rays: electrons, the same for every gas and every electrode.\n" +
        "- Isotopes: same atomic number. Isobars: same mass number, as in \\(\\mathrm{^{14}_6C}\\) and \\(\\mathrm{^{14}_7N}\\).",
      formula: {
        label: "Mass number",
        latex: "A=Z+N",
      },
      authoredExample: {
        prompt: "Are \\(\\mathrm{^{40}_{18}Ar}\\) and \\(\\mathrm{^{40}_{20}Ca}\\) isotopes or isobars?",
        steps: [
          "Mass numbers are equal, atomic numbers differ.",
        ],
        answer: "Isobars",
      },
      selfCheckExample: {
        prompt: "Does the charge to mass ratio of cathode rays depend on the gas?",
        steps: [
          "They are electrons in every case.",
        ],
        answer: "No",
      },
      practiceSet: [
        { prompt: "Canal rays from hydrogen are?", answer: "protons" },
        { prompt: "Atoms with the same atomic number?", answer: "isotopes" },
        { prompt: "Neutrons in carbon-14?", answer: "8" },
        { prompt: "Charge of canal rays?", answer: "positive" },
      ],
      pyqExampleId: "8976d794-3a8c-4386-bb12-e0680be20b02",
      traps: [
        {
          title: "Two kinds of rays",
          body: "The statement that the ratio does not depend on the gas is true for cathode rays and false for canal rays.",
        },
        {
          title: "Isotope or isobar",
          body: "Isobars belong to different elements. They share only the mass number.",
        },
      ],
    },
  ],
};

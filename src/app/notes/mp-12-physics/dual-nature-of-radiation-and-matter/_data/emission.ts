import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_DN_EMISSION_NOTE: SubtopicNote = {
  subtopicName: "Electron Emission",
  title: "Electron Emission, Cathode Rays and the First Discoveries",
  oneLineDefinition:
    "A free electron leaves a metal only when it is given at least the work function φ₀, by heat (thermionic), a very strong field (field emission) or light (photoelectric); cathode rays are fast electrons, with specific charge e/m = 1.76 × 10¹¹ C/kg.",
  whyItMatters:
    "3 questions, all one-mark objective parts: one from 2025 and two from 2026. MP asked, as a true or false, whether heating can free electrons from a metal (2026), the specific charge of the electron as an MCQ (2026), and who discovered the photoelectric effect (2025, Hertz).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mppdn-exit",
      name: "Work function and the three ways out of a metal",
      intuition:
        "Inside a metal the free electrons move about easily, but at the surface they are pulled back. If one tries to leave, the metal is left a little positive and tugs it home. So an electron needs a minimum gift of energy to get out, and there are three ways to give it.",
      definition:
        "- **Work function φ₀:** the minimum energy an electron needs to escape from the surface of a metal. It depends on the metal and on the state of its surface.\n" +
        "- It is usually measured in **electron volt (eV)**: the energy an electron gains when accelerated through a potential difference of 1 V. \\(1\\ \\text{eV} = 1.6 \\times 10^{-19}\\) J.\n" +
        "- **Thermionic emission:** heating the metal gives the free electrons enough thermal energy to come out.\n" +
        "- **Field emission:** a very strong electric field (about \\(10^8\\) V/m) pulls electrons out, as in a spark plug.\n" +
        "- **Photoelectric emission:** light of suitable frequency falls on the metal and electrons come out. These are called photoelectrons.",
      formula: {
        label: "Converting energy between eV and joule",
        latex: "1\\ \\text{eV} = 1.6 \\times 10^{-19}\\ \\text{J}, \\qquad E(\\text{J}) = E(\\text{eV}) \\times 1.6 \\times 10^{-19}",
        symbols: [
          { symbol: "\\(\\phi_0\\)", meaning: "work function of the metal" },
          { symbol: "\\(\\text{eV}\\)", meaning: "electron volt, a unit of energy" },
        ],
      },
      authoredExample: {
        prompt: "The work function of a metal is 3.2 eV. Express it in joule.",
        steps: [
          "Given: \\(\\phi_0 = 3.2\\) eV, \\(1\\ \\text{eV} = 1.6 \\times 10^{-19}\\) J.",
          "Formula: \\(\\phi_0(\\text{J}) = \\phi_0(\\text{eV}) \\times 1.6 \\times 10^{-19}\\).",
          "Substitution: \\(\\phi_0 = 3.2 \\times 1.6 \\times 10^{-19}\\).",
          "Answer: \\(\\phi_0 = 5.12 \\times 10^{-19}\\) J.",
        ],
        answer: "5.12 × 10⁻¹⁹ J",
      },
      selfCheckExample: {
        prompt: "An electron needs \\(3.6 \\times 10^{-19}\\) J to leave a metal surface. Write this work function in eV.",
        steps: [
          "\\(\\phi_0 = \\dfrac{3.6 \\times 10^{-19}}{1.6 \\times 10^{-19}}\\) eV.",
          "\\(\\phi_0 = 2.25\\) eV.",
        ],
        answer: "2.25 eV",
      },
      practiceSet: [
        { prompt: "Name the emission that takes place in a spark plug.", answer: "Field emission (a very strong electric field pulls the electrons out)" },
        { prompt: "What are the electrons emitted by light from a metal surface called?", answer: "Photoelectrons" },
        { prompt: "Fill in the blank: one electron volt is the energy gained by an electron accelerated through a potential difference of ________.", answer: "1 volt" },
      ],
      pyqExampleId: "9e992a0d-a3e6-48fb-8e3c-2e65114c0a51",
      traps: [
        {
          title: "Calling heating photoelectric emission",
          body: "Heat gives thermionic emission, light gives photoelectric emission, and a very strong field gives field emission. A true or false item may swap the names, so read which energy source it names.",
        },
        {
          title: "Work function the same for every metal",
          body: "φ₀ depends on the metal and on the nature of its surface. Different metals need different minimum energies.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mppdn-milestones",
      name: "Cathode rays, e/m and who discovered what",
      intuition:
        "This chapter sits on a few famous experiments at the end of the 19th century. MP asks them as one-mark MCQs and blanks, so learn each discovery with its discoverer and one number or year.",
      definition:
        "- **Cathode rays** are streams of fast-moving **electrons** from the cathode of a discharge tube at very low pressure.\n" +
        "- **Specific charge** of a particle is its charge per unit mass, \\(\\dfrac{e}{m}\\), in C/kg.\n" +
        "- J. J. Thomson found the speed and the specific charge of cathode-ray particles by applying electric and magnetic fields at right angles across the tube.\n" +
        "- The photoelectric effect was **discovered** by Hertz and **explained** by Einstein: keep the two apart.",
      table: {
        columns: ["Discovery", "Who and when", "What to remember"],
        rows: [
          {
            cells: ["Cathode rays", "William Crookes, 1870", "In 1879 he suggested they are streams of fast negative particles"],
          },
          {
            cells: ["Specific charge of cathode-ray particles", "J. J. Thomson, using crossed electric and magnetic fields", "\\(e/m = 1.76 \\times 10^{11}\\) C/kg; speeds 0.1 to 0.2 times the speed of light"],
          },
          {
            cells: ["X-rays", "Roentgen, 1895", "Found in experiments on discharge through gases"],
          },
          {
            cells: ["The electron", "J. J. Thomson, 1897", "A milestone in understanding the structure of the atom"],
          },
          {
            cells: ["Photoelectric effect", "Heinrich Hertz, 1887", "Ultraviolet light on the emitter made the sparks across his detector loop stronger"],
            pyqExampleId: "32ebe85e-0203-4f55-bb67-c459666d5c6c",
            noteAmber: "Board 2025 asked who discovered the photoelectric effect: Hertz, not Einstein or Thomson.",
          },
          {
            cells: ["Photocurrent studied in detail", "Wilhelm Hallwachs and Philipp Lenard, 1886 to 1902", "A negatively charged zinc plate lost its charge under ultraviolet light"],
          },
          {
            cells: ["Light quanta (photons)", "Albert Einstein, 1905", "Explained the photoelectric effect"],
          },
        ],
        caption: "Specific charge is a big number because a tiny charge is divided by a far tinier mass.",
      },
      selfCheckExample: {
        prompt: "Who first measured the speed and the specific charge of cathode-ray particles, and with what arrangement?",
        steps: ["J. J. Thomson, by applying electric and magnetic fields perpendicular to each other across the discharge tube."],
        answer: "J. J. Thomson, with crossed electric and magnetic fields",
      },
      practiceSet: [
        { prompt: "What particles make up cathode rays?", answer: "Electrons (fast-moving negatively charged particles)" },
        { prompt: "Who discovered the electron, and in which year?", answer: "J. J. Thomson, in 1897" },
        { prompt: "Write the unit of specific charge.", answer: "C/kg (coulomb per kilogram)" },
      ],
      pyqExampleId: "fc2b0cfe-7e87-4098-ba70-8b25dcf47604",
      traps: [
        {
          title: "A negative power of ten for e/m",
          body: "The specific charge of an electron is a LARGE number (a positive power of ten). An option with a negative power has divided the mass by the charge, or copied the charge itself.",
        },
        {
          title: "Discovered by Einstein",
          body: "Hertz discovered the photoelectric effect in 1887. Einstein explained it in 1905 with light quanta. An MCQ that offers both wants the one the stem asks for.",
        },
      ],
    },
  ],
};

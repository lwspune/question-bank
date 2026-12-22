import type { SubtopicNote } from "@/app/notes/_types";

export const MP_PH_NU_RADIOACTIVITY_NOTE: SubtopicNote = {
  subtopicName: "Radioactivity",
  title: "Radioactivity: Alpha, Beta and Gamma Decay",
  oneLineDefinition:
    "Radioactivity, discovered by Becquerel in 1896, is the decay of an unstable nucleus; three kinds occur in nature: alpha decay gives out a helium nucleus, beta decay an electron or a positron, and gamma decay a high-energy photon.",
  whyItMatters:
    "1 question, a 2026 true or false item: are low energy photons given out in gamma decay? The present NCERT book keeps only a short section here: who discovered radioactivity and the three kinds of decay. The decay law and half-life are no longer in it. Learn what each decay gives out, in exact words.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mppnu-decays",
      name: "The three kinds of radioactive decay",
      intuition:
        "An unstable nucleus settles down by throwing something out. It may throw out a whole helium nucleus, a light charged particle, or just a packet of energy. The thing thrown out tells you which decay it is.",
      definition:
        "- **Discovery:** A. H. **Becquerel, 1896**, by accident. Uranium-potassium sulphate wrapped in black paper blackened a photographic plate through the paper and a sheet of silver.\n" +
        "- Radioactivity is a **nuclear** event: an unstable nucleus decays.\n" +
        "- **Alpha (α) decay:** a helium nucleus \\({}^{4}_{2}\\text{He}\\) is given out, so the nucleus loses 2 protons and 2 neutrons.\n" +
        "- **Beta (β) decay:** electrons or positrons are given out. A positron has the same mass as an electron and the opposite charge.\n" +
        "- **Gamma (γ) decay:** **high-energy photons**, hundreds of keV or more, are given out. A photon has no charge and no mass number, so A and Z stay the same.",
      table: {
        columns: ["Decay", "What is given out", "What it is"],
        rows: [
          { cells: ["Alpha (α)", "An alpha particle", "A helium nucleus, ⁴₂He: 2 protons and 2 neutrons"] },
          { cells: ["Beta (β)", "A beta particle", "An electron, or a positron (same mass as an electron, opposite charge)"] },
          {
            cells: ["Gamma (γ)", "A photon", "Electromagnetic radiation of HIGH energy, hundreds of keV or more"],
            noteAmber: "Board 2026 asked, true or false, whether gamma decay gives out low energy photons.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "True or false: an alpha particle is the nucleus of a hydrogen atom.",
        steps: ["An alpha particle is a helium nucleus, two protons and two neutrons; a hydrogen nucleus is a single proton."],
        answer: "False",
      },
      practiceSet: [
        { prompt: "Who discovered radioactivity, and in which year?", answer: "A. H. Becquerel, in 1896" },
        { prompt: "Name the three kinds of radioactive decay that occur in nature.", answer: "Alpha decay, beta decay and gamma decay" },
        { prompt: "What is a positron?", answer: "A particle with the same mass as an electron and a charge exactly opposite to it" },
        { prompt: "Fill in the blank: radioactivity is a ______ phenomenon in which an unstable nucleus decays.", answer: "nuclear" },
      ],
      pyqExampleId: "4147d295-58fc-4c30-9794-870951f10ed7",
      traps: [
        {
          title: "Gamma photons of low energy",
          body: "Gamma decay gives out HIGH-energy photons, hundreds of keV or more. When a true or false item says low, write False and give the reason.",
        },
        {
          title: "Beta particles are only electrons",
          body: "Beta decay can give out electrons OR positrons. Name both in a definition.",
        },
        {
          title: "Radioactivity from the electrons",
          body: "It comes from the NUCLEUS, not from the electrons around it.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_EC_BATTERIES_NOTE: SubtopicNote = {
  subtopicName: "Batteries",
  title: "Batteries: The Mercury Cell and the Nickel-Cadmium Cell",
  oneLineDefinition:
    "A battery is a galvanic cell made light and compact with a steady voltage; a primary cell such as the dry cell or mercury cell is used once, while a secondary cell such as the lead storage battery or nickel-cadmium cell can be recharged.",
  whyItMatters:
    "3 questions, one each in 2020, 2025 and 2026: the anode reaction of the cadmium-nickel storage cell (2020, the paper on the old syllabus), a labelled diagram of the nickel-cadmium cell (2025) and the name of the anode in the mercury cell (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcec-primary",
      name: "Primary cells: the dry cell and the mercury cell",
      intuition:
        "A primary cell is like a matchstick: its reaction runs once, and when the reactants are used up the cell is dead. You cannot push the reaction back by charging it.",
      definition:
        "- **Primary cell:** the reaction occurs only once; after use the cell cannot be recharged.\n" +
        "- **Dry cell (Leclanché cell):** a zinc container is the anode; a carbon (graphite) rod surrounded by powdered MnO₂ and carbon is the cathode; a moist paste of NH₄Cl and ZnCl₂ fills the space between. About 1.5 V.\n" +
        "- **Mercury cell**, for low-current devices such as hearing aids and watches: the anode is **zinc-mercury amalgam, Zn(Hg)**; the cathode is a paste of HgO and carbon; the electrolyte is a paste of KOH and ZnO.\n" +
        "- Anode: \\(\\text{Zn(Hg)} + 2\\text{OH}^- \\rightarrow \\text{ZnO(s)} + \\text{H}_2\\text{O} + 2e^-\\). Cathode: \\(\\text{HgO} + \\text{H}_2\\text{O} + 2e^- \\rightarrow \\text{Hg(l)} + 2\\text{OH}^-\\).\n" +
        "- Overall: \\(\\text{Zn(Hg)} + \\text{HgO(s)} \\rightarrow \\text{ZnO(s)} + \\text{Hg(l)}\\). The potential stays near 1.35 V for the whole life of the cell, because no ion in solution changes its concentration.",
      table: {
        columns: ["Point", "Dry cell", "Mercury cell"],
        rows: [
          {
            cells: ["Anode", "Zinc container", "Zinc-mercury amalgam, Zn(Hg)"],
            noteAmber: "Board 2026 asked the name of the mercury cell's anode.",
            pyqExampleId: "19484447-85be-4dc3-bec7-0d1e9ea9281f",
          },
          { cells: ["Cathode", "Graphite rod in MnO₂ and carbon", "Paste of HgO and carbon"] },
          { cells: ["Electrolyte", "Moist paste of NH₄Cl and ZnCl₂", "Paste of KOH and ZnO"] },
          { cells: ["Voltage", "About 1.5 V", "About 1.35 V, steady through its life"] },
          { cells: ["Used in", "Transistors and clocks", "Hearing aids and watches"] },
        ],
      },
      practiceSet: [
        { prompt: "Why does the mercury cell give a steady voltage?", answer: "Its overall reaction has no ion in solution whose concentration changes" },
        { prompt: "Name the oxidising agent in the mercury cell.", answer: "Mercury(II) oxide, HgO" },
        { prompt: "Is a dry cell a primary or a secondary cell?", answer: "Primary: it cannot be recharged" },
      ],
      pyqExampleId: "19484447-85be-4dc3-bec7-0d1e9ea9281f",
      traps: [
        {
          title: "Writing plain zinc",
          body: "The mercury cell's anode is the zinc-mercury AMALGAM. Write \"zinc-mercury amalgam, Zn(Hg)\"; \"zinc\" alone may lose the mark.",
        },
        {
          title: "Graphite as the anode of a dry cell",
          body: "In the dry cell the zinc container is the anode and the graphite rod is the cathode. The metal that is used up is always the anode.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjcec-secondary",
      name: "Secondary cells: the lead storage battery and the nickel-cadmium cell",
      intuition:
        "A secondary cell is like a spring you can wind again: running it pushes the reaction one way, and sending a current through it backwards pushes the reaction back, ready for the next use.",
      definition:
        "- **Secondary cell:** after use it is recharged by passing a current through it in the opposite direction, so it can be discharged and charged many times.\n" +
        "- **Lead storage battery** (cars and inverters): lead anode, a grid of lead packed with PbO₂ as cathode, and about 38% H₂SO₄ as electrolyte. On discharge: \\(\\text{Pb(s)} + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\rightarrow 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O(l)}\\). Charging reverses it.\n" +
        "- **Nickel-cadmium cell:** cadmium is the negative plate (anode) and the nickel compound Ni(OH)₃ is held in the positive plate (cathode). The plates are rolled up in a jelly roll arrangement, kept apart by a separator soaked in moist NaOH or KOH. It lasts longer than the lead storage cell but costs more to make.\n" +
        "- Overall reaction on discharge: \\(\\text{Cd(s)} + 2\\text{Ni(OH)}_3(s) \\rightarrow \\text{CdO(s)} + 2\\text{Ni(OH)}_2(s) + \\text{H}_2\\text{O(l)}\\).\n" +
        "- **Anode reaction** (asked in 2020 on the old syllabus; the present NCERT book gives only the overall reaction): cadmium is oxidised in the alkali, \\(\\text{Cd(s)} + 2\\text{OH}^-(aq) \\rightarrow \\text{Cd(OH)}_2(s) + 2e^-\\). Some books write the product as CdO and H₂O, as in the overall reaction; either form is right as long as atoms, charge and electrons balance.\n" +
        "- **Labelled diagram:** the rolled layers in a sealed case, labelled positive plate, separator soaked in alkali, negative plate (cadmium), and the positive and negative terminals.",
      table: {
        columns: ["Point", "Lead storage battery", "Nickel-cadmium cell"],
        rows: [
          {
            cells: ["Anode (negative plate)", "Lead", "Cadmium"],
            noteAmber: "Board 2020 asked the anode reaction of this cell.",
            pyqExampleId: "658e70ee-de0c-4ec9-a4ce-35805e0176b9",
          },
          { cells: ["Cathode (positive plate)", "Lead grid packed with PbO₂", "Plate holding Ni(OH)₃"] },
          { cells: ["Electrolyte", "About 38% sulphuric acid", "Moist NaOH or KOH in the separator"] },
          {
            cells: ["Build", "Plates standing in the acid", "Jelly roll of plates and separator in a sealed case"],
            noteAmber: "Board 2025 asked a labelled diagram of the nickel-cadmium cell.",
          },
          { cells: ["Life and cost", "Shorter life, cheaper", "Longer life, costlier to make"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the electrolyte of the lead storage battery?", answer: "About 38% sulphuric acid" },
        { prompt: "What does the PbSO₄ on the plates turn into when a lead storage battery is charged?", answer: "Pb at the anode and PbO₂ at the cathode" },
        { prompt: "Give one advantage and one drawback of the nickel-cadmium cell compared with the lead storage cell.", answer: "It lasts longer; it costs more to make" },
      ],
      pyqExampleId: "658e70ee-de0c-4ec9-a4ce-35805e0176b9",
      traps: [
        {
          title: "Calling the nickel-cadmium cell primary",
          body: "The nickel-cadmium cell is rechargeable, so it is a SECONDARY cell, like the lead storage battery.",
        },
        {
          title: "Electrons on the wrong side",
          body: "At the anode cadmium is OXIDISED, so the electrons are a product: \\(\\ldots \\rightarrow \\text{Cd(OH)}_2 + 2e^-\\). An anode equation with electrons on the left is a reduction and earns nothing.",
        },
        {
          title: "A diagram with no labels",
          body: "In \"draw a labelled diagram\", the labels carry the marks: positive plate, negative plate, separator with alkali and the terminals.",
        },
      ],
    },
  ],
};

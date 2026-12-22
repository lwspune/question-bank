import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_CH_SC_PROPERTIES_NOTE: SubtopicNote = {
  subtopicName: "Properties of Colloidal Solutions",
  title: "Properties of Sols: Lyophilic, Lyophobic, Tyndall and Electrophoresis",
  oneLineDefinition:
    "Lyophilic sols form easily and are stable and reversible, lyophobic sols need special methods and settle with a little electrolyte; sols scatter light (Tyndall effect), jiggle (Brownian movement), carry a charge that moves them in a field (electrophoresis) and can be coagulated.",
  whyItMatters:
    "1 question, the passage question of the 2020 Rajasthan Board paper on the old syllabus, in three parts: two differences between lyophilic and lyophobic colloids, the meaning of electrophoresis, and what a light beam does in a sol. Each part wants a short, exact answer.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjcsc-sol-behaviour",
      name: "Lyophilic against lyophobic, and how sols behave",
      intuition:
        "A lyophilic sol is like sugar in tea: the particles love the liquid, wrap themselves in it and stay spread out on their own. A lyophobic sol is like a crowd held apart only because everyone carries the same charge. Take that charge away with a pinch of salt and the crowd clumps and falls.",
      definition:
        "- **Lyophilic** (liquid loving) sols: gum, gelatine, starch, rubber. Made by simply mixing with the medium; if the medium is removed, adding it back remakes the sol, so they are **reversible** and quite stable.\n" +
        "- **Lyophobic** (liquid hating) sols: metals such as gold and silver, and metal sulphides such as arsenious sulphide. Made only by special methods; **irreversible**; a small amount of electrolyte coagulates them.\n" +
        "- **Tyndall effect:** a beam of light passed through a sol is scattered by the particles, so its path shows up as a bright cone when seen at right angles. It needs particles not much smaller than the wavelength of light and a large difference in refractive index between the particles and the medium. A true solution shows no such path.\n" +
        "- **Brownian movement:** the ceaseless zig-zag motion of colloid particles, caused by unequal bumps from the molecules of the medium. It helps keep the particles from settling.\n" +
        "- **Electrophoresis:** the movement of colloid particles towards one electrode when an electric potential is applied across the sol. Positive sols such as ferric hydroxide move to the cathode; negative sols such as arsenious sulphide, gold or starch move to the anode.\n" +
        "- **Coagulation:** the settling of a sol when its charge is neutralised. By the **Hardy-Schulze rule**, the higher the charge on the ion opposite to the sol's charge, the stronger its coagulating power: for a negative sol \\(\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^{+}\\).",
      table: {
        columns: ["Point", "Lyophilic sol", "Lyophobic sol"],
        rows: [
          { cells: ["How it is made", "Direct mixing with the medium", "Special methods only"], pyqExampleId: "6087deec-1cb4-4dac-a65e-73d0956d8516", noteAmber: "Rajasthan Board 2020 asked for two differences in its passage question." },
          { cells: ["Reversible?", "Yes, the sol re-forms when the medium is added back", "No"] },
          { cells: ["Stability", "Quite stable, the particles are covered by the medium", "Unstable, coagulated by a little electrolyte"] },
          { cells: ["Examples", "Gum, gelatine, starch", "Gold, silver, arsenious sulphide"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Two beakers look equally clear: one holds a dilute starch sol and the other a solution of common salt. How can you tell them apart in the laboratory, and why does it work?",
        steps: [
          "Pass a narrow beam of light through each beaker and look from the side.",
          "In the starch sol the particles are large enough to scatter light, so the beam's path glows as a bright cone: the Tyndall effect.",
          "In the salt solution the ions are far too small to scatter light, so no path is seen.",
        ],
        answer: "The beaker that shows the lit path of the beam holds the starch sol; the one that shows none holds the salt solution.",
      },
      practiceSet: [
        { prompt: "In electrophoresis, towards which electrode does a ferric hydroxide sol move?", answer: "Towards the cathode, because its particles are positive" },
        { prompt: "Which ion coagulates a negative arsenious sulphide sol best: Na⁺, Ba²⁺ or Al³⁺?", answer: "Al³⁺, the ion with the highest positive charge" },
        { prompt: "What causes Brownian movement in a sol?", answer: "Unequal bumps on the particles from the molecules of the dispersion medium" },
      ],
      pyqExampleId: "6087deec-1cb4-4dac-a65e-73d0956d8516",
      traps: [
        {
          title: "Swapping the two kinds",
          body: "Lyophilic sols are the stable, reversible ones. It is the lyophobic sol that a little electrolyte coagulates.",
        },
        {
          title: "Tyndall effect in a true solution",
          body: "The particles of a true solution are too small to scatter light. Only a colloid shows the beam's path.",
        },
        {
          title: "Electrophoresis without the electrode",
          body: "Say which way the particles go. State the charge first: positive sols travel to the cathode, negative sols to the anode.",
        },
      ],
    },
  ],
};

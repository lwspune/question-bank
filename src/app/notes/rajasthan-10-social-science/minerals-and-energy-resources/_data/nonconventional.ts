import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_ME_NONCONVENTIONAL_NOTE: SubtopicNote = {
  subtopicName: "Non-conventional Sources of Energy",
  title: "Non-conventional Sources of Energy",
  oneLineDefinition:
    "Non-conventional energy comes from the sun, wind, tides, the earth's heat, biogas and atoms, and saving energy counts as much as making it.",
  whyItMatters:
    "2 questions. The 2025 paper asked, for 3 marks as an OR, the difference between natural gas and biogas. The 2026 paper asked, for 2 marks, how to conserve energy, built on the line \"Energy Conservation is Energy Production\".",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxme-new-sources",
      name: "Non-conventional sources and where India uses them",
      intuition:
        "Coal, oil and gas will run out, their prices keep rising and they dirty the air. India has plenty of sunshine, wind, water and farm waste, so it is building energy from these instead. Learn each source with how it works and one place.",
      definition:
        "- India depends more and more on coal, oil and gas. Rising prices, possible shortages and pollution make renewable sources urgent.\n" +
        "- **Natural gas and biogas are not the same.** Natural gas is a fossil fuel found with petroleum: conventional and non-renewable. Biogas is made from rotting organic waste: non-conventional and renewable.\n" +
        "- Biogas burns more efficiently than kerosene, dung cake and charcoal. Plants using cattle dung are called **gobar gas plants**; they give the farmer energy and better manure, and save trees.\n" +
        "- The book counts **atomic energy** among the non-conventional sources.",
      table: {
        columns: ["Source", "How it gives energy", "Where in India"],
        rows: [
          {
            cells: [
              "Nuclear (atomic)",
              "Changing the structure of atoms releases heat, which makes electricity",
              "Uranium and thorium in Jharkhand and the Aravalli ranges of Rajasthan; thorium in the monazite sands of Kerala",
            ],
          },
          { cells: ["Solar", "Photovoltaic cells turn sunlight straight into electricity", "Spreading fast in rural and remote areas"] },
          {
            cells: [
              "Wind",
              "Wind turns the blades of wind mills",
              "Largest cluster from Nagarcoil to Madurai (Tamil Nadu); Jaisalmer in Rajasthan is well known",
            ],
          },
          {
            cells: [
              "Biogas",
              "Shrubs, farm waste and animal and human waste rot and give gas",
              "Villages, in municipal, cooperative and family plants",
            ],
            noteAmber: "Board 2025 asked how biogas differs from natural gas: give source, renewable or not, and use.",
          },
          {
            cells: [
              "Tidal",
              "Floodgate dams trap high tide water, which runs back to the sea through a turbine",
              "Gulf of Khambhat, Gulf of Kuchchh (Gujarat) and the Sunderban delta (West Bengal)",
            ],
          },
          {
            cells: [
              "Geothermal",
              "Underground water heated by hot rocks rises as steam and drives turbines",
              "Experimental projects in the Parvati valley near Manikarn (Himachal Pradesh) and the Puga valley (Ladakh)",
            ],
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why are gobar gas plants useful to a farmer?",
        steps: [
          "They give gas for cooking and lighting at home.",
          "The leftover dung is better manure than ash from burnt dung cakes.",
          "Less firewood and dung cake is burnt, so trees and manure are saved.",
        ],
        answer: "They give the farmer energy and better manure at the same time.",
      },
      practiceSet: [
        { prompt: "Where are India's two experimental geothermal projects?", answer: "The Parvati valley near Manikarn (Himachal Pradesh) and the Puga valley (Ladakh)" },
        { prompt: "Which sands of Kerala are rich in thorium?", answer: "Monazite sands" },
        { prompt: "Name a place in Rajasthan known for using wind energy.", answer: "Jaisalmer" },
      ],
      pyqExampleId: "e6f0b30a-1e40-4df6-bca7-304f38228fce",
      traps: [
        {
          title: "Atomic energy as conventional",
          body: "The book lists atomic energy with solar, wind, tidal, geothermal and biogas as non-conventional sources.",
        },
        {
          title: "Biogas only from cow dung",
          body: "Biogas also comes from shrubs, farm waste and human waste. Cattle dung plants are just one kind, called gobar gas plants.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtxme-saving-energy",
      name: "Energy saved is energy produced",
      intuition:
        "If you switch off a fan nobody is using, that electricity stays in the grid for someone else. No new coal had to be burnt for it. So every unit you save works like a unit made by a power plant.",
      definition:
        "- Energy is a basic need of every sector: farming, industry, transport, trade and homes. Its use has kept rising since Independence.\n" +
        "- So India needs a **sustainable path** of energy development.\n" +
        "- Its **twin planks** are energy conservation and greater use of renewable sources.\n" +
        "- India is among the least energy efficient countries, so careful use matters.\n" +
        "- What a citizen can do: take public transport instead of a private vehicle, switch off electricity when not in use, use power-saving devices, and use non-conventional energy.",
      formula: {
        label: "The twin planks of sustainable energy",
        latex: "\\text{sustainable energy} = \\text{energy conservation} + \\text{more renewable energy}",
      },
      authoredExample: {
        prompt: "Why does India need a sustainable path of energy development?",
        steps: [
          "Every sector of the economy needs energy, so energy is basic to development.",
          "Since Independence, development plans have used more and more energy, and use keeps rising.",
          "Most of it comes from fossil fuels, which are limited, costly and polluting.",
          "So India must save energy and use more renewable sources: the two planks of sustainable energy.",
        ],
        answer: "Energy use keeps rising while fossil fuels are limited, so India must both conserve energy and turn to renewable sources.",
      },
      selfCheckExample: {
        prompt: "Name the twin planks of sustainable energy.",
        steps: ["One plank is promoting energy conservation.", "The other is using more renewable energy sources."],
        answer: "Energy conservation and increased use of renewable energy.",
      },
      practiceSet: [
        { prompt: "Give one way a family can cut its use of petrol.", answer: "Use public transport instead of a private vehicle." },
        { prompt: "How is India placed in energy efficiency, according to the book?", answer: "It is one of the least energy efficient countries in the world." },
        { prompt: "Give one step at school that saves electricity.", answer: "Switch off lights and fans when a room is empty." },
      ],
      pyqExampleId: "9711206d-07dc-4dff-a5b9-0bf273cf14f5",
      traps: [
        {
          title: "Only switching off lights",
          body: "A 2-mark answer needs more than one step: public transport, switching off, power-saving devices and non-conventional energy.",
        },
        {
          title: "Renewables alone are enough",
          body: "Sustainable energy stands on two planks: saving energy AND more renewable energy. Name both.",
        },
      ],
    },
  ],
};

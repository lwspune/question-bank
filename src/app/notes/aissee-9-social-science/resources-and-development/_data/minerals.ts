import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_RD_MINERALS_NOTE: SubtopicNote = {
  subtopicName: "Minerals and Power",
  title: "Minerals and Power",
  oneLineDefinition:
    "Minerals are natural substances with a fixed make-up that are dug, drilled or quarried out of the earth, a few countries and states lead in each one, and power comes from conventional sources like coal and firewood or non-conventional ones like the sun and wind.",
  whyItMatters:
    "Ten questions are on this page, the most of any page in the chapter. Four are on what minerals are and how they are taken out (drilling, shaft mining), three on who produces which mineral (mica, thorium, bauxite), and three on power (hydroelectricity, fossil fuels and conventional energy).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9rdmi-minerals",
      name: "Minerals and how they are mined",
      intuition:
        "A mineral near the surface can be scraped out like digging a pit; one deep down needs a vertical tunnel; oil and gas, which are liquid and gas, need a deep well. The depth and the form of the mineral decide the method.",
      definition:
        "- A **mineral** is a naturally occurring substance with a **definite chemical composition**. Minerals are formed by natural processes.\n" +
        "- Minerals are **non-renewable** (they get used up) and **unevenly distributed** over the earth.\n" +
        "- **Metallic minerals** contain metal: iron ore, manganese, bauxite (aluminium), copper, lead, gold.\n" +
        "- **Non-metallic minerals** contain no metal: **mica**, limestone, gypsum.\n" +
        "- Taking minerals out of the earth is **mining**.",
      table: {
        columns: ["Method", "Used when"],
        rows: [
          { cells: ["Open-cast mining", "Minerals lie at shallow depth; the surface layer is removed"] },
          { cells: ["Shaft mining", "Minerals lie deep; deep bores called shafts are dug"] },
          { cells: ["Drilling", "Petroleum and natural gas lie deep; deep wells are bored"] },
          { cells: ["Quarrying", "Minerals lie near the surface and are simply dug out"] },
        ],
      },
      selfCheckExample: {
        prompt: "Coal lies very deep under the ground in a mine. Vertical tunnels are dug down to reach it. What is this method called?",
        steps: ["Deep bores dug down to reach minerals at great depth are shafts, so this is shaft mining."],
        answer: "Shaft mining",
      },
      practiceSet: [
        { prompt: "Is bauxite a metallic or a non-metallic mineral?", answer: "Metallic (it gives aluminium)" },
        { prompt: "Name the mining method in which the surface layer is removed to reach minerals at shallow depth.", answer: "Open-cast mining" },
        { prompt: "Are minerals renewable or non-renewable?", answer: "Non-renewable" },
        { prompt: "Name a non-metallic mineral.", answer: "Mica (or limestone, or gypsum)" },
      ],
      pyqExampleId: "20374133-3c3a-43e1-aeff-8ebbe2dd4e24",
      traps: [
        {
          title: "Minerals run out",
          body: "Minerals take millions of years to form, so they are exhaustible, never inexhaustible.",
        },
        {
          title: "Minerals are unevenly spread",
          body: "Some regions have rich deposits and others have almost none. Mineral distribution is uneven.",
        },
        {
          title: "Oil is drilled, not quarried",
          body: "Petroleum and natural gas come out through deep drilled wells. Quarrying is for minerals near the surface, such as stone.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdmi-where",
      name: "Who produces which mineral",
      intuition:
        "Each mineral has a few famous homes. Learn the mineral with its leading country and with the Indian states that have it.",
      definition:
        "- **India** is the leading producer and exporter of **sheet mica**. Mica is found in Jharkhand, Andhra Pradesh and Rajasthan.\n" +
        "- **Australia** is the largest producer of **bauxite**, the ore of aluminium.\n" +
        "- The **monazite sands of Kerala** are rich in **thorium**, an atomic mineral used for nuclear power.\n" +
        "- **Uranium** is mined at **Jaduguda** in Jharkhand.\n" +
        "- India's **iron ore** comes mainly from Jharkhand, Odisha, Chhattisgarh and Karnataka.",
      table: {
        columns: ["Mineral", "Leading producer or source"],
        rows: [
          { cells: ["Sheet mica", "India"] },
          { cells: ["Bauxite", "Australia"] },
          { cells: ["Thorium", "Monazite sands of Kerala"] },
          { cells: ["Uranium", "Jaduguda, Jharkhand"] },
          { cells: ["Iron ore (India)", "Jharkhand, Odisha, Chhattisgarh, Karnataka"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which atomic mineral is mined at Jaduguda in Jharkhand?",
        steps: ["Jaduguda is India's uranium mine."],
        answer: "Uranium",
      },
      practiceSet: [
        { prompt: "Which country is the leading producer and exporter of sheet mica?", answer: "India" },
        { prompt: "Which metal is got from bauxite?", answer: "Aluminium" },
        { prompt: "Which atomic mineral is found in the monazite sands of Kerala?", answer: "Thorium" },
        { prompt: "Name two Indian states with large iron ore deposits.", answer: "Jharkhand and Odisha (or Chhattisgarh, Karnataka)" },
      ],
      pyqExampleId: "9a2e2a3d-57fd-45d1-9031-d1d26a34848e",
      traps: [
        {
          title: "Thorium in Kerala, uranium in Jharkhand",
          body: "The monazite sands of Kerala give thorium. Uranium comes from Jaduguda in Jharkhand.",
        },
        {
          title: "India leads in mica, not bauxite",
          body: "India is the leading producer of sheet mica. The largest producer of bauxite is Australia.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9rdmi-power",
      name: "Power resources",
      intuition:
        "Power sources people have used for a long time, like firewood and coal, are conventional. Newer sources such as the sun, wind and biogas are non-conventional, and most of them are clean and renewable.",
      definition:
        "- **Conventional sources** have been in common use for a long time: **firewood**, **fossil fuels** (coal, petroleum, natural gas) and **hydel power**.\n" +
        "- **Non-conventional sources**: **solar energy**, **wind energy**, **biogas**, nuclear power, geothermal energy and tidal energy.\n" +
        "- Burning fossil fuels releases **carbon dioxide**, which traps heat and causes **global warming**.\n" +
        "- **Hydel power** is electricity from fast flowing water. **Norway** was the first country in the world to develop hydroelectricity.\n" +
        "- **Biogas** is made from organic waste such as dung and kitchen waste.",
      table: {
        columns: ["Source", "Conventional or non-conventional"],
        rows: [
          { cells: ["Firewood", "Conventional"] },
          { cells: ["Coal, petroleum, natural gas", "Conventional"] },
          { cells: ["Hydel power", "Conventional"] },
          { cells: ["Solar energy", "Non-conventional"] },
          { cells: ["Wind energy", "Non-conventional"] },
          { cells: ["Biogas", "Non-conventional"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is wind energy a conventional or a non-conventional source of energy?",
        steps: ["Wind power came into wide use only recently, so it is non-conventional."],
        answer: "Non-conventional",
      },
      practiceSet: [
        { prompt: "Which country was the first in the world to develop hydroelectricity?", answer: "Norway" },
        { prompt: "Which gas released by burning coal and petrol causes global warming?", answer: "Carbon dioxide" },
        { prompt: "From what is biogas made?", answer: "Organic waste such as dung and kitchen waste" },
        { prompt: "Name the electricity made from fast flowing water.", answer: "Hydel power (hydroelectricity)" },
      ],
      pyqExampleId: "7989d980-b80d-4a33-a50d-776b1b2c8460",
      traps: [
        {
          title: "Biogas is non-conventional",
          body: "Biogas, solar and wind energy are non-conventional. Firewood is the old, conventional fuel.",
        },
        {
          title: "Burning fuel uses oxygen",
          body: "Burning fossil fuels uses up oxygen and gives out carbon dioxide. It adds to global warming; it does not reduce it.",
        },
      ],
    },
  ],
};

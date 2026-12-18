import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S1_MT_ORES_NOTE: SubtopicNote = {
  subtopicName: "Basic Terms and Concentration of Ores",
  title: "Minerals, Ores, Gangue and Concentration of Ores",
  oneLineDefinition:
    "Metallurgy is the science and technology of extracting metals from ores and purifying them; its first stage, concentration, separates the gangue from the ore by gravitation, magnetic separation, froth floatation or leaching.",
  whyItMatters:
    "15 questions, five of them from board papers. The board asked the Wilfley table method (2020) and the terms metallurgy, ores and gangue (2022, 2024). The textbook adds minerals, matching ores with metals, the ball mill, pine oil in froth floatation, and the diagrams of the magnetic, froth floatation and hydraulic methods.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ss1-mt-terms",
      name: "Metallurgy, minerals, ores and gangue",
      intuition:
        "Most metals are too reactive to lie around pure, so they hide in rocks as compounds. Metallurgy is the whole journey from that rock to a pure, useful metal.",
      definition:
        "- Most metals, being reactive, occur in a **combined state** as oxides, carbonates, sulphides and nitrates. The most unreactive metals, like silver, gold and platinum, generally occur **free**.\n" +
        "- Ores are taken from mines, and the gangue is usually separated at the site itself. The metal is then extracted in pure form and further purified. This entire process is called metallurgy.\n" +
        "- Pure metal is obtained in stages: **1. concentration of ores**, **2. extraction of metals**, **3. refining of metals**.\n" +
        "- **Concentration of ores:** separating gangue from the ore, so that the concentration of the compound of the desired metal increases. The method chosen depends on the physical properties of the ore and the gangue, the reactivity of the metal, the facilities available and pollution.",
      table: {
        columns: ["Term", "Meaning (in the book's words)", "Example"],
        rows: [
          {
            cells: ["Metallurgy", "The science and technology regarding the extraction of metals from ores and their purification for use", "Getting aluminium from bauxite"],
            noteAmber: "Board 2022 and 2024 both asked metallurgy, ores and gangue together.",
            pyqExampleId: "fc85dd32-bdaa-40c6-953b-a2f1f12871bf",
          },
          {
            cells: ["Minerals", "The compounds of metals that occur in nature along with impurities", "Compounds such as oxides, carbonates and sulphides"],
            pyqExampleId: "b66104aa-cfcb-47fc-8534-d924aa0d7040",
          },
          { cells: ["Ores", "The minerals from which the metal can be separated economically", "Bauxite (aluminium)"] },
          { cells: ["Gangue", "Impurities such as soil, sand and rocky substances present in ores along with the metal compounds", "Sand and silica in bauxite"] },
          {
            cells: ["Ore and metal pairs", "Bauxite of aluminium, cassiterite of tin, cinnabar of mercury", "Zinc blende (ZnS) of zinc, copper pyrite (CuFeS₂) of copper"],
            pyqExampleId: "f65d570d-5051-4d9f-b9c4-5785c7ec9021",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Is every mineral an ore? Explain.",
        steps: [
          "A mineral is any natural compound of a metal with impurities.",
          "An ore is a mineral from which the metal can be separated economically.",
        ],
        answer: "No; only those minerals that give the metal economically are ores",
      },
      practiceSet: [
        { prompt: "Name the three stages by which pure metal is obtained from an ore.", answer: "Concentration of ores, extraction of metals, refining of metals" },
        { prompt: "Which metals generally occur in the free state?", answer: "The most unreactive metals, such as silver, gold and platinum" },
        { prompt: "Name the ore of tin.", answer: "Cassiterite" },
      ],
      pyqExampleId: "fc85dd32-bdaa-40c6-953b-a2f1f12871bf",
      traps: [
        {
          title: "Ore without 'economically'",
          body: "An ore is a mineral from which the metal is separated economically. Leaving out that word makes it the definition of a mineral.",
        },
        {
          title: "Gangue as the useful part",
          body: "Gangue is the impurity (soil, sand, rock) that concentration removes. The useful part is the metal compound.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-gravity",
      name: "Gravitation and magnetic separation",
      intuition:
        "Shake a mix of sand and iron filings in running water and the light sand washes away; pass it near a magnet and the filings jump out. Concentration uses exactly these two tricks: weight and magnetism.",
      definition:
        "- **Separation based on gravitation:** heavy ore particles are separated from light gangue particles. Two methods: **i. Wilfley table method** and **ii. hydraulic separation method**.\n" +
        "- **Wilfley table:** narrow, thin wooden riffles fixed on an inclined surface, kept vibrating. Powdered ore (from a **ball mill**) is poured on with a stream of water from the upper side. Light gangue is carried away with the water; heavier particles rich in mineral are blocked by the riffles and collect in the slits between them.\n" +
        "- **Hydraulic separation:** a tank tapering at the bottom, with a water outlet at the top and inlet below. Finely ground ore is released in it and a forceful jet of water enters from the lower side. Light gangue flows out at the top; heavy ore collects at the bottom. Particles of the same size are separated by their weight with the help of water.\n" +
        "- **Magnetic separation:** an electromagnetic machine with a nonmagnetic roller, a magnetic roller and a nonmagnetic conveyor belt (leather or brass). Nonmagnetic particles are carried farther and fall away from the magnetic roller; magnetic particles stick to it and fall near it.",
      table: {
        columns: ["Method", "Based on", "Labels for the diagram"],
        rows: [
          { cells: ["Wilfley table", "Gravitation (heavy ore, light gangue)", "Powdered ore, water, vibrating table, slits, gangue, concentrated ore"] },
          {
            cells: ["Hydraulic separation", "Gravitation, with a jet of water from below", "Powdered ore, ore suspension, water, gangue, concentrated ore"],
            pyqExampleId: "8b0ba419-388a-4809-b4d3-5110a2a82f94",
          },
          {
            cells: ["Magnetic separation", "Magnetic nature of the ingredients", "Powdered ore, nonmagnetic roller, magnetic roller, conveyor belt, collectors, magnetic and nonmagnetic ingredients"],
            noteAmber: "Cassiterite: nonmagnetic stannic oxide (SnO₂) is separated from magnetic ferrous tungstate (FeWO₄) this way.",
            pyqExampleId: "97121302-02a9-4f64-84f5-dd98729e09a2",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In magnetic separation, into which collector does the stannic oxide of cassiterite fall, and why?",
        steps: [
          "Stannic oxide is the nonmagnetic ingredient.",
          "It is not attracted by the magnetic roller, so it is carried farther along the belt.",
        ],
        answer: "Into the collector away from the magnetic roller, because it is nonmagnetic",
      },
      practiceSet: [
        { prompt: "Name the device used for grinding an ore.", answer: "Ball mill" },
        { prompt: "In hydraulic separation, where does the gangue leave the tank?", answer: "Through the outlet on the upper side, along with the water" },
        { prompt: "What is the conveyor belt of a magnetic separator made of?", answer: "A nonmagnetic material, leather or brass" },
      ],
      pyqExampleId: "8b0ba419-388a-4809-b4d3-5110a2a82f94",
      traps: [
        {
          title: "Mixing up the two gravitation methods",
          body: "The Wilfley table uses a vibrating inclined table with riffles and a stream of water from above; hydraulic separation uses a tapering tank with a jet of water from below. The book lists both under separation based on gravitation.",
        },
        {
          title: "An unlabelled separation diagram",
          body: "Each diagram question carries marks for its labels: name the ore, the gangue, the water or rollers, and where the concentrated ore collects.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss1-mt-froth",
      name: "Froth floatation and leaching",
      intuition:
        "Oil clings to metal sulphide grains but not to sand. Whip oil, water and air into a foam and the sulphide grains ride up with the bubbles while the sand sinks.",
      definition:
        "- **Froth floatation** is based on two opposite properties: metal sulphide particles are **hydrophobic** and get wetted mainly by **oil**, while gangue particles are **hydrophilic** and get wetted by **water**.\n" +
        "- Finely ground ore is put into a big tank of water. A vegetable oil such as **pine oil** or eucalyptus oil is added for the formation of froth. Pressurised **air** is blown through, and an **agitator** rotating in the centre stirs it. Oil, water and air bubbles form a foam that rises and floats.\n" +
        "- Sulphide ore particles float with the foam because they get wetted by the oil; the gangue settles. Used for **zinc blende (ZnS)** and **copper pyrite (CuFeS₂)**.\n" +
        "- **Leaching:** the ore is soaked in a certain solution for a long time. The ore dissolves due to a specific chemical reaction; the gangue does not react and is separated. It is the first step in extracting **aluminium, gold and silver**: bauxite is soaked in aqueous NaOH or Na₂CO₃, which dissolves its alumina.",
      table: {
        columns: ["Point", "Froth floatation", "Leaching"],
        rows: [
          {
            cells: ["Works by", "Hydrophobic sulphide particles wetted by oil, hydrophilic gangue by water", "A chemical reaction dissolves the ore; the gangue does not dissolve"],
            pyqExampleId: "61b1e0ac-6b35-41c7-a16d-a960a7f0ddd8",
          },
          { cells: ["What is added", "Pine oil or eucalyptus oil, pressurised air, an agitator", "Aqueous NaOH or Na₂CO₃ (for bauxite)"] },
          {
            cells: ["Ores", "Zinc blende, copper pyrite", "Bauxite; also the first step for gold and silver"],
            pyqExampleId: "7ccf86f5-ef2c-4d57-ab12-08f3f60297ea",
          },
        ],
      },
      selfCheckExample: {
        prompt: "In froth floatation of zinc blende, why do the ore particles rise while the sand sinks?",
        steps: [
          "Zinc blende is a sulphide; its particles are hydrophobic and get wetted by the oil.",
          "The oil-wetted particles float up with the foam, while hydrophilic sand stays wetted by water and settles.",
        ],
        answer: "The sulphide particles are wetted by oil and rise with the froth; the gangue is wetted by water and sinks",
      },
      practiceSet: [
        { prompt: "Name two ores concentrated by froth floatation.", answer: "Zinc blende (ZnS) and copper pyrite (CuFeS₂)" },
        { prompt: "What is the use of the agitator in froth floatation?", answer: "It stirs the mixture so that oil, water and air bubbles form a foam" },
        { prompt: "Which three metals have leaching as the first step of extraction?", answer: "Aluminium, gold and silver" },
      ],
      pyqExampleId: "61b1e0ac-6b35-41c7-a16d-a960a7f0ddd8",
      traps: [
        {
          title: "Hydrophobic and hydrophilic reversed",
          body: "The ore (sulphide) is hydrophobic and wetted by oil; the gangue is hydrophilic and wetted by water. Reversing them reverses the whole method.",
        },
      ],
    },
  ],
};

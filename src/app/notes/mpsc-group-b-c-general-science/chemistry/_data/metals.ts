import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_CH_METALS_NOTE: SubtopicNote = {
  subtopicName: "Metals, Ores and Alloys",
  title: "Metals, Ores and Alloys",
  oneLineDefinition:
    "Which ore gives which metal, the formulas of the common ores, what brass, bronze and German silver are made of, and which metals conduct best or cannot be won from water.",
  whyItMatters:
    "Seventeen questions in the bank, the biggest Chemistry page, and six of them ask what an alloy is made of. Learn the ore table and the alloy table below.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscgchme-ores",
      name: "Ores and the metals they give",
      intuition:
        "Each common metal has one or two ores the exam names, and most of the questions only ask you to pair them.",
      definition:
        "- **Aluminium**: **bauxite** is the principal ore (प्रमुख खनिज); **cryolite** \\(\\text{Na}_3\\text{AlF}_6\\) is used in its extraction. Aluminium is about **7 to 8%** of the Earth's crust.\n" +
        "- **Iron**: **haematite** \\(\\text{Fe}_2\\text{O}_3\\), **magnetite** \\(\\text{Fe}_3\\text{O}_4\\), **limonite** FeO(OH), siderite \\(\\text{FeCO}_3\\).\n" +
        "- **Copper**: **malachite** \\(\\text{CuCO}_3\\cdot\\text{Cu(OH)}_2\\). **Zinc**: sphalerite ZnS.\n" +
        "- **Pyrite** looks like gold and is called **fool's gold**.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Principal ore of aluminium", "Bauxite"], pyqExampleId: "27d52505-58c8-47c2-8455-acea27cf2025" },
          { cells: ["Important ore of aluminium: halite, cryolite, pyrolusite, chalcocite", "Cryolite"], pyqExampleId: "9564d8a0-f3f6-4158-aa1a-9dd99097d2e1" },
          { cells: ["Aluminium in the Earth's crust", "7 to 8%"], pyqExampleId: "95e4ced9-6beb-4979-91e8-9d34ce0f953b" },
          { cells: ["Metal from haematite", "Iron"], pyqExampleId: "8a89b1b2-888a-43c7-bcfd-b798947f07df" },
          { cells: ["Malachite is an ore of", "Copper"], pyqExampleId: "eb5db496-64e0-452a-bc7b-d2ed9d48d8ba" },
          { cells: ["Formula of limonite", "FeO(OH)"], pyqExampleId: "7b38289c-85f2-4ebb-8091-265217848404" },
          { cells: ["Cryolite, magnetite, malachite, sphalerite", "\\(\\text{Na}_3\\text{AlF}_6\\), \\(\\text{Fe}_3\\text{O}_4\\), \\(\\text{CuCO}_3\\cdot\\text{Cu(OH)}_2\\), ZnS"], pyqExampleId: "4fabd76c-909d-4b8d-a965-603d9fa60762" },
          { cells: ["Fool's gold", "Pyrite"], pyqExampleId: "9a2ef8e0-6108-484b-a5c6-9e4a231fa6a4" },
        ],
      },
      pyqExampleId: "4fabd76c-909d-4b8d-a965-603d9fa60762",
      selfCheckExample: {
        prompt: "Which iron ore has the formula \\(\\text{Fe}_2\\text{O}_3\\)?",
        steps: ["Magnetite is \\(\\text{Fe}_3\\text{O}_4\\) and limonite FeO(OH).", "\\(\\text{Fe}_2\\text{O}_3\\) is haematite."],
        answer: "Haematite.",
      },
      practiceSet: [
        { prompt: "Which metal does malachite give?", answer: "Copper" },
        { prompt: "What is the principal ore of aluminium?", answer: "Bauxite" },
      ],
      traps: [
        {
          title: "Magnetite is \\(\\text{Fe}_3\\text{O}_4\\)",
          body: "The match lists both \\(\\text{Fe}_3\\text{O}_4\\) and \\(\\text{Fe}_2\\text{O}_3\\). **Magnetite** is \\(\\text{Fe}_3\\text{O}_4\\); \\(\\text{Fe}_2\\text{O}_3\\) is haematite.",
        },
        {
          title: "Sphalerite is ZnS, not \\(\\text{ZnCO}_3\\)",
          body: "Both zinc compounds appear in the list. **Sphalerite** (zinc blende) is the sulphide **ZnS**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchme-alloys",
      name: "Alloys",
      intuition:
        "Copper is the base of the alloys the exam asks about; what is added to it gives the name.",
      definition:
        "- **Brass**: copper and **zinc**. **Bronze**: copper and **tin**.\n" +
        "- **German silver**: copper, zinc and **nickel**; it contains no silver.\n" +
        "- An **amalgam** always contains **mercury**.\n" +
        "- **Aluminium alloys** have a high strength-to-weight ratio, so they are used in aircraft and cars.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Brass", "Copper and zinc"], pyqExampleId: "fe6b4e90-3868-434c-9f4e-eedf8ae3931f" },
          { cells: ["Bronze (Cu with)", "Sn, tin"], pyqExampleId: "1ddd3acc-f99f-4a09-81b3-26c7a2554f61" },
          { cells: ["Bronze is a combination of", "Copper and tin"], pyqExampleId: "34b0105d-bac7-4d0a-b974-a23d07a6d6af" },
          { cells: ["German silver contains", "Cu, Zn, Ni"], pyqExampleId: "6ccbd614-a34e-426e-aac5-8e61e195927a" },
          { cells: ["German silver is an alloy of", "Cu, Ni, Zn"], pyqExampleId: "741a7076-2afa-4930-a86e-f817424f3244" },
          { cells: ["An amalgam must contain", "Mercury"], pyqExampleId: "94d5663b-76ee-46f2-928d-fdba66b339f0" },
          { cells: ["Alloy for aircraft and cars", "Light aluminium"], pyqExampleId: "1e715813-5954-4898-89af-7cc8f489bc5b" },
        ],
      },
      pyqExampleId: "6ccbd614-a34e-426e-aac5-8e61e195927a",
      selfCheckExample: {
        prompt: "A statue is cast from copper and tin. What alloy is it?",
        steps: ["Copper with zinc is brass.", "Copper with tin is bronze."],
        answer: "Bronze.",
      },
      practiceSet: [
        { prompt: "What does brass contain besides copper?", answer: "Zinc" },
        { prompt: "Which metal is always in an amalgam?", answer: "Mercury" },
      ],
      traps: [
        {
          title: "German silver has no silver",
          body: "Options slip **Ag** into German silver. Its third metal is **nickel**: Cu, Zn, Ni.",
        },
        {
          title: "Brass and bronze swap",
          body: "**Zinc** makes brass and **tin** makes bronze. The wrong option in each question is the other alloy's pair.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscgchme-properties",
      name: "Conductivity and reactivity",
      intuition:
        "Silver carries current best of all metals, and a metal high in the reactivity series grabs water before it can be laid down from it.",
      definition:
        "- Electrical conductivity rises **Al < Cu < Ag**; silver is the best conductor.\n" +
        "- **Potassium** reacts with water, so it **cannot be won from an aqueous solution** of its salt; Cu, Ag and Au can.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Conductivity in increasing order", "Al, Cu, Ag"], pyqExampleId: "2c2028a1-1182-4d36-aba6-66298c14ef24" },
          { cells: ["Metal not extracted from an aqueous solution", "K"], pyqExampleId: "39258c51-7fa9-4f3f-9357-a518db62107a" },
        ],
      },
      pyqExampleId: "2c2028a1-1182-4d36-aba6-66298c14ef24",
      selfCheckExample: {
        prompt: "Can sodium be laid down from an aqueous solution of sodium chloride?",
        steps: ["Sodium, like potassium, reacts with water.", "Water is reduced instead, so no sodium is laid down."],
        answer: "No.",
      },
      practiceSet: [{ prompt: "Which conducts electricity best: aluminium, copper or silver?", answer: "Silver" }],
      traps: [
        {
          title: "Increasing means silver last",
          body: "The question asks for **increasing** order, so the best conductor goes **last**: Al, Cu, Ag. The option Ag, Cu, Al is the decreasing order.",
        },
        {
          title: "The reactive one is the answer",
          body: "Cu, Ag and Au **are** deposited from solution. The one that **cannot** be is the most reactive: **potassium**.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_PG_HORMONES_NOTE: SubtopicNote = {
  subtopicName: "Growth Hormones",
  title: "Growth Hormones: Auxin, Gibberellin, Cytokinin, Ethylene and ABA",
  oneLineDefinition:
    "The five plant hormones, growth promoters (auxin, gibberellin, cytokinin) and inhibitors (ethylene, abscisic acid), their discovery, effects and uses.",
  whyItMatters:
    "Ten questions, five from the board: cytokinin, ethylene, the full form of IAA and the inhibitory hormone (all 2024), and examples of promoters and inhibitors (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbpg-auxin",
      name: "Plant hormones and auxin",
      intuition:
        "Hormones are tiny chemical messages made in one part of the plant that change growth somewhere else. Auxin, made at the shoot tip, was the first one found.",
      definition:
        "**Plant hormones** are organic substances produced naturally in plants that affect growth or other functions at a site away from where they are made, active in very small amounts (Thimann and Pincus, 1948).\n" +
        "- **Growth promoters:** auxins, gibberellins (GA), cytokinins (CK).\n" +
        "- **Growth inhibitors:** ethylene and abscisic acid (ABA).\n\n" +
        "**Discovery of auxin:** Darwin (canary grass coleoptile bends to light), Boysen-Jensen (stimulus passes through gelatin), Paal (tip placed to one side causes bending in the dark), **F. W. Went (1928)** isolated it in agar blocks from *Avena* tips and named it **auxin**.\n\n" +
        "**Auxin:** the commonest natural auxin is **IAA (indole-3-acetic acid)**, made from **tryptophan** in growing tips; it shows **polar (basipetal)** transport. Synthetic auxins: **IBA, NAA, 2,4-D**.\n" +
        "- Main effect: **cell elongation (enlargement)**; causes **apical dominance**.\n" +
        "- Promotes rooting of cuttings and lateral roots; used for callus in tissue culture.\n" +
        "- **2,4-D** is a herbicide that kills dicot weeds and spares monocot crops.\n" +
        "- Induces **parthenocarpy** (seedless fruits); prevents premature fruit drop; NAA and 2,4-D induce flowering in litchi and pineapple.",
      table: {
        columns: ["Group", "Hormones"],
        rows: [
          { cells: ["Growth promoters", "Auxin, gibberellin, cytokinin"], pyqExampleId: "4b5362ec-0c33-4eb3-baa3-f48185661943" },
          { cells: ["Growth inhibitors", "Ethylene, abscisic acid"] },
          { cells: ["Commonest natural auxin", "IAA, indole-3-acetic acid"], pyqExampleId: "59d852c9-0804-433f-917e-425baa1982fc" },
          { cells: ["Synthetic auxins", "IBA, NAA, 2,4-D"] },
        ],
      },
      pyqExampleId: "d39edb83-c06f-466d-b1aa-070926824095",
      selfCheckExample: {
        prompt: "A gardener pinches off the shoot tip of a plant and it becomes bushy. Which hormone's effect was removed?",
        steps: ["The shoot tip makes auxin.", "Auxin from the tip suppresses the lateral buds (apical dominance)."],
        answer: "Auxin; removing the tip ends apical dominance.",
      },
      practiceSet: [
        { prompt: "Give the full form of IAA.", answer: "Indole-3-acetic acid" },
        { prompt: "Who isolated and named auxin?", answer: "F. W. Went" },
        { prompt: "Which synthetic auxin is used as a weedicide?", answer: "2,4-D" },
      ],
      traps: [
        {
          title: "2,4-D spares monocots",
          body: "2,4-D kills **dicot weeds** in a **monocot** crop such as wheat. It is not a general weedkiller.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-ga-cytokinin",
      name: "Gibberellins and cytokinins",
      intuition:
        "Gibberellin makes stems stretch, turning a dwarf plant tall. Cytokinin makes cells divide and keeps leaves green for longer.",
      definition:
        "**Gibberellins:** first found by **Kurosawa (1926)** in rice plants infected by the fungus *Gibberella fujikuroi* (**bakanae**, foolish seedling disease); isolated by Yabuta and Sumiki (1938). **GA3 (gibberellic acid)** is the commonest. Non-polar transport.\n" +
        "- **Stem elongation**: a genetic dwarf becomes phenotypically tall.\n" +
        "- **Bolting** in rosette plants (cabbage, beet): internodes elongate just before flowering.\n" +
        "- Breaks bud and seed dormancy; makes **amylase** in germinating cereal seeds.\n" +
        "- Parthenocarpy in tomato, apple and pear; larger grapes and longer bunches; flowering in long day plants; can **replace vernalization**.\n\n" +
        "**Cytokinins:** **kinetin** was discovered by **Skoog and Miller (1954)** in tobacco callus culture with degraded herring sperm DNA; the first natural cytokinin, **zeatin**, came from unripe maize grains.\n" +
        "- Promote **cell division** and enlargement.\n" +
        "- A **high cytokinin to auxin** ratio gives shoots; a **low** ratio gives roots.\n" +
        "- Promote lateral buds and **reverse apical dominance**.\n" +
        "- **Delay senescence** (Richmond and Lang, 1957); break seed dormancy.",
      table: {
        columns: ["Hormone", "Key effects"],
        rows: [
          { cells: ["Gibberellin", "Stem elongation, bolting, amylase in seeds, replaces vernalization"], pyqExampleId: "d52309a9-be2f-4504-b0cc-924aa0557d6a" },
          { cells: ["Cytokinin", "Cell division, shoots from callus, delays senescence"] },
        ],
      },
      pyqExampleId: "31444c4f-e38a-453b-b1fe-b2d94314284e",
      selfCheckExample: {
        prompt: "In tissue culture, a callus forms many shoots but no roots. Which hormone ratio is high?",
        steps: ["A high cytokinin to auxin ratio gives shoots."],
        answer: "The cytokinin to auxin ratio is high.",
      },
      practiceSet: [
        { prompt: "What is the role of gibberellin in rosette plants?", answer: "It causes bolting (internode elongation before flowering)" },
        { prompt: "Name the first natural cytokinin.", answer: "Zeatin" },
      ],
      traps: [
        {
          title: "Cytokinin reverses what auxin does",
          body: "**Auxin** keeps lateral buds asleep (apical dominance); **cytokinin** wakes them up.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbpg-ethylene-aba",
      name: "Ethylene and abscisic acid",
      intuition:
        "Ethylene, a gas, ripens fruit. Abscisic acid is the plant's stress signal: it closes stomata, drops leaves and puts buds to sleep.",
      definition:
        "**Ethylene:** the only **gaseous** hormone; ethephon (ethrel) releases it. Denny (1924) found it ripens fruit.\n" +
        "- **Ripens fruits** (banana, apple, mango): used for **artificial ripening**.\n" +
        "- Promotes **abscission** and **senescence**; breaks bud and seed dormancy; starts lateral roots.\n" +
        "- Causes apical dominance and **inhibits flowering** (except in **pineapple**); epinasty (drooping); **degreening** of banana and citrus.\n\n" +
        "**Abscisic acid (ABA):** the natural **growth inhibitor**, named from abscisin (Addicott, cotton bolls) and dormin (Wareing, *Acer* buds).\n" +
        "- Promotes **abscission** (leaf fall) and induces **dormancy** in buds and seeds.\n" +
        "- Speeds senescence; inhibits cell division and elongation.\n" +
        "- Causes K⁺ to leave guard cells, **closing stomata**: an **antitranspirant**.\n" +
        "- The **stress hormone**: helps plants bear adverse conditions.\n" +
        "- Inhibits flowering in long day plants, stimulates it in short day plants.",
      table: {
        columns: ["Hormone", "Remember it for"],
        rows: [
          { cells: ["Ethylene", "Fruit ripening, the only gaseous hormone"], pyqExampleId: "fa43789f-d520-43d5-a9cc-9e3554b5cba7" },
          { cells: ["ABA", "Inhibitor: leaf fall and dormancy"], pyqExampleId: "4bbec419-23af-4808-9eec-97fb0cddd944" },
          { cells: ["ABA", "Stress hormone, closes stomata"], pyqExampleId: "930d6f47-9abc-4bab-a757-c681aac31d08" },
          { cells: ["ABA", "The growth inhibitor"], pyqExampleId: "f301ac3d-d4ea-4d39-bee2-ebeab4e18e41" },
        ],
      },
      pyqExampleId: "98a28586-d27d-4434-b4cc-4c7993516517",
      selfCheckExample: {
        prompt: "Green bananas are kept in a closed room with a ripe one and ripen quickly. Why?",
        steps: ["Ripe fruit gives off ethylene gas.", "Ethylene ripens the other fruits."],
        answer: "Ethylene from the ripe banana speeds ripening.",
      },
      practiceSet: [
        { prompt: "Which is the plant stress hormone?", answer: "Abscisic acid" },
        { prompt: "Which hormone is used to ripen bananas artificially?", answer: "Ethylene" },
        { prompt: "Abscisic acid controls ...", answer: "Leaf fall and dormancy" },
      ],
      traps: [
        {
          title: "Pineapple is the exception",
          body: "Ethylene **inhibits** flowering in most plants but **promotes** it in **pineapple**.",
        },
      ],
    },
  ],
};

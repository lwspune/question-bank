import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RA_EMBRYONIC_NOTE: SubtopicNote = {
  subtopicName: "Embryonic Development",
  title: "Embryonic Development: Cleavage, Blastocyst, Implantation and Gastrulation",
  oneLineDefinition:
    "From zygote to three germ layers: cleavage to the morula, the blastocyst with its trophoblast and inner cell mass, implantation, and gastrulation.",
  whyItMatters:
    "Seven questions. The 2024 board paper asked the cells of Rauber; the exercise asks cleavage to morula, the blastula, blastula against gastrula, zygote against embryo, and the day of implantation.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbra-cleavage",
      name: "Cleavage and the morula",
      intuition:
        "The zygote splits again and again without growing, like cutting a cake into smaller and smaller slices. After four days it is a tiny ball of cells that looks like a mulberry.",
      definition:
        "**Cleavage** is the early **mitotic** division of the zygote. There is **no growth** between divisions, so the cells, the **blastomeres**, get smaller each time and divide faster.\n\n" +
        "- Human cleavage is **holoblastic** (whole zygote divides), **radial** and **indeterminate**.\n" +
        "- 1st cleavage: **meridional**, about **30 hours** after fertilization, giving two unequal blastomeres.\n" +
        "- 2nd: also longitudinal, at right angles to the first. 3rd: **horizontal**, giving the 8-cell stage.\n" +
        "- By the end of **day 4**, a solid ball of **16 to 32 cells**, the **morula** (mulberry-like), enters the uterus.\n" +
        "- The zona pellucida is kept, so size does not change from zygote to morula.\n\n" +
        "A **zygote** is the single diploid cell from fertilization; an **embryo** is the multicellular stage formed from it by mitosis.",
      table: {
        columns: ["Stage", "Cells", "Time after fertilization"],
        rows: [
          { cells: ["Zygote", "1", "0"], pyqExampleId: "64f623b0-4583-4743-b450-02868ea79437" },
          { cells: ["2-cell", "2", "About 30 hours"] },
          { cells: ["8-cell", "8", "After the 3rd cleavage"] },
          { cells: ["Morula", "16 to 32", "End of day 4"] },
        ],
      },
      pyqExampleId: "243d1ab3-9e6b-44be-99c8-6478b153a5eb",
      selfCheckExample: {
        prompt: "A zygote and the morula formed from it are about the same size. Why?",
        steps: ["Cleavage has no growth phase, so blastomeres shrink with each division.", "The zona pellucida stays around the embryo."],
        answer: "Cleavage divides without growth inside the zona pellucida, so total size stays the same.",
      },
      practiceSet: [
        { prompt: "What are the cells formed by cleavage called?", answer: "Blastomeres" },
        { prompt: "Why is human cleavage called holoblastic?", answer: "The whole zygote divides" },
        { prompt: "Which cleavage gives the 8-cell stage?", answer: "The 3rd (horizontal) cleavage" },
      ],
      traps: [
        {
          title: "Morula is solid, blastula is hollow",
          body: "The **morula** is a **solid** ball of 16 to 32 cells. The **blastocyst** that follows has a fluid-filled cavity.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-blastocyst",
      name: "Blastocyst and implantation",
      intuition:
        "The ball of cells hollows out. Its outer skin will only feed and anchor the embryo; a small knob of cells inside is the baby. On day 7 the outer skin sticks to the uterus and burrows in.",
      definition:
        "**Blastulation** forms the hollow **blastocyst** (the human blastula) from the morula. It floats in the uterus 2 to 4 days, doubling from 0.15 to 0.30 mm.\n\n" +
        "- **Trophoblast:** the outer flat cells; they absorb glycogen-rich uterine milk and form **no part of the embryo** proper (they form the chorion and help form the placenta).\n" +
        "- **Inner cell mass (embryoblast):** gives the embryo proper; attached to the trophoblast on **one side** only.\n" +
        "- **Cells of Rauber:** the trophoblast cells in contact with the inner cell mass (embryonal knob).\n" +
        "- **Blastocoel:** the fluid-filled cavity.\n" +
        "- Polarity: **embryonal end** (inner cell mass) and **abembryonal end**.\n" +
        "- The **zona pellucida** prevents implantation at an abnormal site, and ruptures once the blastocyst is in the uterus.\n\n" +
        "**Implantation:** begins on **day 7** and is complete by **day 10**, usually in the **fundus**. The trophoblast forms the outer **syncytiotrophoblast** (invades the endometrium with lytic enzymes) and inner **cytotrophoblast**.",
      table: {
        columns: ["Part", "Fate or role"],
        rows: [
          { cells: ["Trophoblast", "Nutrition; chorion and placenta"], pyqExampleId: "252c9bd6-8333-4f0a-9ef1-ad2b61a277fd" },
          { cells: ["Inner cell mass", "Embryo proper"] },
          { cells: ["Cells of Rauber", "Trophoblast cells touching the inner cell mass"] },
          { cells: ["Implantation", "Day 7 to 10, in the fundus"], pyqExampleId: "be4dd025-676d-443f-8a8a-185094e8ff30" },
          { cells: ["Attachment of embryo to uterine wall", "Implantation"], pyqExampleId: "90d17067-5e1e-46c0-8f96-93432472b170" },
        ],
      },
      pyqExampleId: "1da9045c-bcf0-4f4a-bb29-951449165766",
      selfCheckExample: {
        prompt: "Which part of the blastocyst would you remove to stop the embryo itself from forming?",
        steps: ["The trophoblast only feeds and anchors.", "The embryo proper develops from the embryoblast."],
        answer: "The inner cell mass (embryoblast).",
      },
      practiceSet: [
        { prompt: "What are the cells of Rauber?", answer: "Trophoblast cells in contact with the inner cell mass" },
        { prompt: "When does implantation begin?", answer: "About 7 days after fertilization" },
        { prompt: "Name the two layers formed by the trophoblast at implantation.", answer: "Syncytiotrophoblast and cytotrophoblast" },
      ],
      traps: [
        {
          title: "Implantation is about a week, not a month",
          body: "Implantation begins **about 7 days** after fertilization and ends by day 10. Options of 3 weeks or 30 days are wrong.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbra-gastrulation",
      name: "Gastrulation and the germ layers",
      intuition:
        "The inner cell mass sorts itself into three sheets, like a three-layer sandwich. Every organ of the body later grows from one of these three layers.",
      definition:
        "**Gastrulation** forms the **gastrula**: cleavage slows, and two events dominate, **differentiation** into germ layers and **morphogenetic movements**.\n\n" +
        "- About **day 8**, the **hypoblast** (primitive endoderm) forms the **endoderm**, the first layer, which lines the **yolk sac**.\n" +
        "- The **epiblast** forms the ectoderm and encloses the **amniotic cavity**; the amnion surrounds and protects the embryo. Together they make a **bilaminar** disc.\n" +
        "- About **day 15**, the **primitive streak** forms, and **mesoderm** spreads between them: a **trilaminar** disc. The **blastopore** becomes the future anus.\n\n" +
        "**Fate:** ectoderm gives skin epidermis, hair, nails, the lens and the **entire nervous system**; mesoderm gives muscles, connective tissue, the heart, blood, kidneys and gonads; endoderm gives the lining of the gut, the lungs, liver, pancreas and thyroid.",
      table: {
        columns: ["Basis", "Blastula (blastocyst)", "Gastrula"],
        rows: [
          { cells: ["Structure", "Hollow ball: trophoblast, inner cell mass, blastocoel", "Embryonic disc with germ layers"] },
          { cells: ["Germ layers", "None", "Ectoderm, mesoderm, endoderm"] },
          { cells: ["Main events", "Formation of the cavity", "Differentiation and cell movements"] },
        ],
      },
      pyqExampleId: "a331b460-b649-4d7d-a6a1-083af9902134",
      selfCheckExample: {
        prompt: "From which germ layer do the brain and the epidermis both develop?",
        steps: ["The entire nervous system comes from ectoderm.", "The epidermis of the skin also comes from ectoderm."],
        answer: "Ectoderm.",
      },
      practiceSet: [
        { prompt: "Which germ layer forms first?", answer: "Endoderm" },
        { prompt: "What is the blastopore's future fate?", answer: "It becomes the anus" },
        { prompt: "Heart and blood develop from which germ layer?", answer: "Mesoderm" },
      ],
      traps: [
        {
          title: "Bilaminar first, trilaminar later",
          body: "Around day 8 the disc has **two** layers (epiblast and hypoblast). The **mesoderm** arrives only around day 15, through the primitive streak.",
        },
      ],
    },
  ],
};

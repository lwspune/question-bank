import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RL_EMBRYONIC_NOTE: SubtopicNote = {
  subtopicName: "Embryonic Development",
  title: "Embryonic Development: Cleavage, Blastocyst, Implantation and Germ Layers",
  oneLineDefinition:
    "The planes and pace of human cleavage, the morula and blastocyst, how the trophoblast implants, the order of events in gastrulation, and which organs come from which germ layer.",
  whyItMatters:
    "12 questions: one from 2025 (9 April Shift I) and eleven from 2026, five of them MODERATE. The shifts ask how cleavage differs from mitosis and which cleavage is horizontal, the cells of Rauber and the layer that invades the endometrium, the order of hypoblast, amnion and primitive streak, and which organs are mesodermal or endodermal.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrl-cleavage",
      name: "Cleavage and the morula",
      intuition:
        "Cleavage is a zygote cutting itself into smaller and smaller pieces without ever eating in between. The ball stays the same size, so every new cell is half the last one, and smaller cells divide faster.",
      definition:
        "**Cleavage** is the early **mitotic** division of the zygote into a hollow, many-celled blastula; its cells are **blastomeres**.\n" +
        "- There is **no growth phase** between cleavages, so blastomeres get **smaller** with each division.\n" +
        "- As size falls the metabolic rate rises, so later cleavages are **faster** than earlier ones; this needs rapid DNA replication and much oxygen.\n" +
        "- Human cleavage is **holoblastic** (the whole zygote divides), **radial** and **indeterminate**.\n\n" +
        "**Planes:**\n" +
        "- **1st:** **meridional** (longitudinal), about 30 hours after fertilization; two blastomeres, one slightly larger.\n" +
        "- **2nd:** also **longitudinal**, at right angles to the first.\n" +
        "- **3rd:** **horizontal** (equatorial), giving the 8-cell stage.\n\n" +
        "**Morula:** by the end of day 4, a solid ball of **16 to 32 cells** like a mulberry, with small clear outer cells and a larger inner cell mass. The zona pellucida stays on, so there is no change in size from zygote to morula. It enters the uterus by the end of day 4.",
      table: {
        columns: ["Cleavage", "Plane", "Result"],
        rows: [
          { cells: ["First", "Meridional (longitudinal)", "2 cells"] },
          { cells: ["Second", "Longitudinal, at right angles to the first", "4 cells"] },
          { cells: ["Third", "Horizontal (equatorial)", "8 cells"] },
          { cells: ["Repeated cleavages", "Mixed", "Morula of 16 to 32 cells by day 4"] },
        ],
      },
      pyqExampleId: "4136ad9f-7efb-43e4-a35a-8278d2e9d417",
      selfCheckExample: {
        prompt: "A zygote 0.1 mm across divides four times in two days, yet the embryo is still about 0.1 mm across. Give two reasons the embryo has not grown.",
        steps: [
          "Cleavage divisions have no growth phase between them, so each blastomere is about half the size of its parent cell.",
          "The zona pellucida is still around the embryo until the morula stage, which keeps the overall size the same.",
        ],
        answer: "No growth phase between cleavages, and the zona pellucida still encloses the embryo.",
      },
      practiceSet: [
        { prompt: "Why are the later cleavages faster than the earlier ones?", answer: "The blastomeres are smaller, so their metabolic rate is higher" },
        { prompt: "What is the solid 16 to 32 celled stage called?", answer: "The morula" },
        { prompt: "What is meant by holoblastic cleavage?", answer: "The whole zygote divides" },
        { prompt: "By the end of which day does the morula enter the uterus?", answer: "The end of day 4" },
      ],
      traps: [
        {
          title: "Cleavage has division, just no growth",
          body: "Both the nucleus and the cytoplasm divide in cleavage. What is missing is the **growth phase** between divisions; options saying there is no nuclear or no cytoplasmic division are false.",
        },
        {
          title: "Only the third is horizontal",
          body: "The first two cleavages are both longitudinal (the second at right angles). A statement calling the **second** cleavage horizontal is the false one.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-blastocyst",
      name: "Blastocyst and implantation",
      intuition:
        "The morula takes in fluid and becomes a hollow ball with a lump of cells on one side. The ball's sticky outer cells grip the uterine wall and dig in, while the lump inside becomes the baby.",
      definition:
        "**Blastocyst:** the morula takes in fluid and forms a hollow **blastocyst** that floats in the uterus for 2 to 4 days. Its outer flat cells are the **trophoblast** (they absorb the glycogen rich uterine milk); the inner larger cells are the **inner cell mass (embryoblast)**, which forms the embryo. The trophoblast cells in contact with the embryonal knob are the **cells of Rauber**. The blastocyst grows from 0.15 to 0.30 mm and is **fully formed by the end of day 7**; the zona pellucida then ruptures.\n\n" +
        "**Implantation** begins on about **day 7** after fertilization, usually at the **fundus**:\n" +
        "- The trophoblast against the embryonal knob divides fast into two layers.\n" +
        "- **Syncytiotrophoblast:** outer, a syncytium (one mass with many nuclei); its processes **invade the endometrium**, and lytic enzymes make a burrow.\n" +
        "- **Cytotrophoblast:** inner, cells keep their boundaries.\n" +
        "- **By the end of day 10** the whole embryo is deeply embedded in the endometrium.",
      table: {
        columns: ["Part", "What it is", "Fate or job"],
        rows: [
          { cells: ["Trophoblast", "Outer flat cells", "Absorbs nutrition; forms syncytio and cytotrophoblast"] },
          { cells: ["Inner cell mass", "Embryoblast", "Forms the embryo proper"] },
          { cells: ["Cells of Rauber", "Trophoblast touching the embryonal knob", "Mark the embryonal end"], pyqExampleId: "612ea2da-dde3-4874-8c35-b8c194322088" },
          { cells: ["Syncytiotrophoblast", "Outer multinucleate layer", "Invades the endometrium"] },
          { cells: ["Cytotrophoblast", "Inner layer with cell boundaries", "Stays as the inner wall"] },
        ],
      },
      pyqExampleId: "c1c2af86-6db9-48eb-baef-8156dd6db803",
      selfCheckExample: {
        prompt: "In a section of an implanting embryo, the outer layer of the trophoblast shows many nuclei with no cell boundaries and sends finger-like processes into the uterine lining. Name this layer and the layer just inside it.",
        steps: [
          "A layer of protoplasm with many nuclei and no boundaries is a syncytium: the syncytiotrophoblast.",
          "It is the layer whose processes invade the endometrium.",
          "Inside it lies the layer whose cells keep their boundaries, the cytotrophoblast.",
        ],
        answer: "Syncytiotrophoblast outside; cytotrophoblast inside.",
      },
      practiceSet: [
        { prompt: "Which part of the blastocyst forms the embryo proper?", answer: "The inner cell mass (embryoblast)" },
        { prompt: "On about which day after fertilization does implantation begin?", answer: "Day 7" },
        { prompt: "In which region of the uterus does the embryo usually implant?", answer: "The fundus" },
        { prompt: "What does the zona pellucida prevent until the blastocyst reaches the uterus?", answer: "Implantation at an abnormal site" },
      ],
      traps: [
        {
          title: "The syncytium does the invading",
          body: "The **outer syncytiotrophoblast** invades the endometrium. The cytotrophoblast is the inner layer, and the inner cell mass forms the embryo; neither digs in.",
        },
        {
          title: "Rauber is trophoblast, not embryoblast",
          body: "The cells of Rauber are **trophoblast** cells touching the embryonal knob. The embryonal knob itself is the embryoblast.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-gastrulation",
      name: "Gastrulation and the order of early events",
      intuition:
        "Once the embryo is dug in, the inner cell mass sorts itself into layers: first a lower sheet, then an upper sheet with a fluid space above it, and finally a groove through which a middle layer pours in.",
      definition:
        "Gastrulation turns the blastocyst into a **gastrula** with three germ layers, by **differentiation** of cells and **morphogenetic movements**. Divisions slow down.\n\n" +
        "**Order of events:**\n" +
        "- **Trophoblast differentiates** into cytotrophoblast and syncytiotrophoblast during implantation (from day 7).\n" +
        "- About **day 8**, cells at the free end of the inner cell mass form the **hypoblast** (primitive endoderm), the **first** layer to differentiate. It grows into the blastocoel and forms the **yolk sac**. The cells next to the cells of Rauber are the **epiblast** (primary ectoderm). Together they make the **bilaminar embryonal disc**.\n" +
        "- Epiblast cells enclose the **amniotic cavity**; amniogenic cells of its roof form the **amnion**.\n" +
        "- About **day 15**, the **primitive streak** appears, with the primitive groove. From it the epiblast forms the **mesoderm** between ectoderm and endoderm, giving a **trilaminar** disc. The blastopore is the future anus.\n\n" +
        "Then come histogenesis and organogenesis.",
      table: {
        columns: ["Order", "Event", "Time"],
        rows: [
          { cells: ["1", "Cytotrophoblast and syncytiotrophoblast form", "From day 7"] },
          { cells: ["2", "Hypoblast and epiblast; yolk sac from hypoblast", "About day 8"], pyqExampleId: "00ffa455-1709-48ee-94fd-4a4641694349" },
          { cells: ["3", "Amniotic cavity and amnion", "After the hypoblast"] },
          { cells: ["4", "Primitive streak; mesoderm from epiblast", "About day 15"] },
        ],
      },
      pyqExampleId: "179d35e0-63c3-4d7e-9f02-a99c634df2bc",
      selfCheckExample: {
        prompt: "Two embryos are examined. One has a flat disc of two layers above a yolk sac, with an amniotic cavity forming. The other has a groove on its disc and a third layer spreading between the two. Which embryo is older, and what is the groove?",
        steps: [
          "The two-layered disc (hypoblast and epiblast) with the amnion forming is the earlier stage.",
          "The third layer, mesoderm, appears from the primitive streak at about day 15.",
          "The groove on the disc is the primitive groove of the primitive streak.",
        ],
        answer: "The second embryo is older; the groove is the primitive groove of the primitive streak.",
      },
      practiceSet: [
        { prompt: "Which germ layer is the first to differentiate?", answer: "The endoderm (hypoblast)" },
        { prompt: "Which layer forms the yolk sac?", answer: "The hypoblast (primitive endoderm)" },
        { prompt: "What does the blastopore become?", answer: "The anus" },
        { prompt: "Which cells form the amnion?", answer: "The amniogenic cells of the roof of the amniotic cavity" },
      ],
      traps: [
        {
          title: "Hypoblast makes the yolk sac",
          body: "The yolk sac comes from the **hypoblast** growing into the blastocoel. A statement giving the yolk sac to the **epiblast** is false; the epiblast forms the ectoderm and, through the primitive streak, the mesoderm.",
        },
        {
          title: "The primitive streak comes last",
          body: "In a sequence, the primitive streak (about day 15) follows the trophoblast layers, the hypoblast and epiblast, and the amnion. An option that starts with it is out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrl-germ-layers",
      name: "Fate of the three germ layers",
      intuition:
        "Sort organs by where they sit in the body plan: the outer skin and the nervous system from the outer layer, the lining of the gut and its glands from the inner layer, and everything that moves, pumps or holds the body up from the middle layer.",
      definition:
        "- **Ectoderm:** epidermis, hair, nails, sweat, salivary, mammary, lacrimal and sebaceous glands; cornea, **lens**, **retina**, conjunctiva; nasal epithelium; enamel of teeth; internal and external ear; adrenal medulla; anterior and posterior pituitary; pineal; the **entire nervous system**; and the **iris and ciliary muscles** of the eye.\n" +
        "- **Mesoderm:** **all other muscles**, connective tissue, dermis, adrenal cortex, **heart**, **blood**, blood and lymph vessels, middle ear, dentine, urinary and reproductive ducts, **gonads**, **kidneys**, sclera and choroid.\n" +
        "- **Endoderm:** epithelium of the midgut, glands of stomach and intestine, tongue, tonsils, lungs, trachea, bronchi, larynx, urinary bladder, **vagina**, **liver**, **pancreas**, thyroid, parathyroid, thymus, Eustachian tube, lining of the urethra and of the middle ear.",
      table: {
        columns: ["Organ", "Germ layer"],
        rows: [
          { cells: ["Muscles (most), blood, heart, kidneys, gonads", "Mesoderm"] },
          { cells: ["Iris and ciliary muscles", "Ectoderm"], pyqExampleId: "d8a97240-4d45-428e-acf7-9fc938966dda" },
          { cells: ["Liver, pancreas, lungs, thyroid, vagina", "Endoderm"], pyqExampleId: "19c3d84d-c0f8-4d59-aa63-7435da15159f" },
          { cells: ["Lens, retina, nervous system, enamel", "Ectoderm"] },
        ],
      },
      pyqExampleId: "4e165a9a-71bb-4a50-94d9-21a071fedec2",
      selfCheckExample: {
        prompt: "From the list thyroid, sclera, enamel and dentine, sort each into its germ layer.",
        steps: [
          "The thyroid is a gland of the gut tube: endoderm.",
          "The sclera of the eye and the dentine of the teeth are mesodermal.",
          "The enamel of the teeth is ectodermal.",
        ],
        answer: "Thyroid: endoderm; sclera and dentine: mesoderm; enamel: ectoderm.",
      },
      practiceSet: [
        { prompt: "From which germ layer does the adrenal cortex develop?", answer: "Mesoderm" },
        { prompt: "From which germ layer does the adrenal medulla develop?", answer: "Ectoderm" },
        { prompt: "From which germ layer do the lungs develop?", answer: "Endoderm" },
        { prompt: "From which germ layer does the entire nervous system develop?", answer: "Ectoderm" },
      ],
      traps: [
        {
          title: "One wrong item spoils a list",
          body: "In a which-list question, every item must fit. Liver, pancreas and vagina are endodermal; lens and retina are ectodermal. One of them is enough to rule an option out.",
        },
        {
          title: "Muscles of the eye's iris are the exception",
          body: "Mesoderm forms **all** muscles **except** the iris and ciliary muscles, which come from ectoderm. Tongue muscles and the diaphragm are mesodermal.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_GE_PE_LUMBERING_NOTE: SubtopicNote = {
  subtopicName: "Lumbering",
  title: "Lumbering: Forest Types and Where Timber Is Cut",
  oneLineDefinition:
    "Why commercial lumbering thrives in coniferous forests and fails in equatorial ones, and where on the world map lumbering is carried on.",
  whyItMatters:
    "Eighteen questions, five from board papers: a choice on commercial lumbering (2024), the reason for Canada's lumbering (2024), an assertion and reason on hardwood (2025), equatorial against temperate lumbering (2025) and Canada on the map (2026).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscgpe-forest-lumbering",
      name: "Forest types and lumbering",
      intuition:
        "A logger wants one kind of tree, standing together, soft enough to cut and easy to haul out. The coniferous forest gives all four; the equatorial forest gives none.",
      definition:
        "Lumbering is one of the most important activities in the forest, and it depends on the **type of forest**.\n\n" +
        "- **Equatorial evergreen forests** (Amazon basin, Congo basin, west coast of Africa, South East Asia, Papua New Guinea): **dense**, evergreen, **hardwood**, **many species in a small area**, difficult to reach, inhospitable climate. Transport is hard, methods are traditional, insects and reptiles cause problems, and hardwood is **less in demand** than softwood. **Commercial lumbering cannot be done.**\n" +
        "- **Tropical deciduous (monsoon) forests**: **not dense**, with many bushes at the base. Being near farmland and densely populated regions, they have been cleared for **agriculture** on a large scale.\n" +
        "- **Temperate coniferous forests**: **one species** of tree in an area, and the trees grow **tall**. So lumbering in the world is mostly practised in the **coniferous regions**.\n\n" +
        "Wood is now used on a very large scale, so the world's forest cover is **falling drastically**, and environmental hazards follow.",
      table: {
        columns: ["Basis", "Equatorial evergreen", "Temperate coniferous"],
        rows: [
          { cells: ["Wood", "Hardwood", "Softwood"], pyqExampleId: "b5e8464a-2046-4092-8ce7-85217c6a3c3a" },
          { cells: ["Species in an area", "Many", "One"] },
          { cells: ["Reaching the trees", "Difficult: dense forest, hostile climate", "Easier: tall trees in pure stands"] },
          { cells: ["Lumbering", "Not commercial", "Most of the world's lumbering"], pyqExampleId: "3f6653b0-2c15-44d7-a7c4-166ee3293b0c" },
        ],
      },
      pyqExampleId: "bbaf4b1e-3f64-44cf-8620-3cc2ff3e5acd",
      selfCheckExample: {
        prompt: "Why have tropical deciduous forests been cleared on a large scale?",
        steps: ["Look at what lies around these forests."],
        answer: "They lie near farmland and densely populated regions, so they were cut down for agriculture.",
      },
      practiceSet: [
        { prompt: "Which wood is in greater demand: hardwood or softwood?", answer: "Softwood" },
        { prompt: "Name two regions of equatorial evergreen forest.", answer: "Any two of the Amazon basin, the Congo basin, the west coast of Africa, South East Asia and Papua New Guinea" },
        { prompt: "What happens to the environment as wood use rises?", answer: "Forest cover falls drastically and environmental hazards occur" },
      ],
      traps: [
        {
          title: "Many species is a weakness",
          body: "A rich mix of species makes an equatorial forest **unprofitable** to log: the cutter wants **one species** together, which only the coniferous forest gives.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscgpe-lumbering-regions",
      name: "Where lumbering is carried on",
      intuition:
        "On the world map the lumbering symbols crowd into a broad northern belt of conifers, with scattered patches in the tropics.",
      definition:
        "Lumbering is found mainly in the **higher middle and high latitudes** of the Northern Hemisphere, the belt of **coniferous forests**: **Canada**, northern Europe and the far north of Asia.\n\n" +
        "- **Canada** lies in the great coniferous belt, with vast forests of **softwood**, so lumbering there is on a large scale.\n" +
        "- In the **monsoon region**, lumbering is carried on in South and South East Asia.\n" +
        "- The **islands of South East Asia** show lumbering in their equatorial forests.\n" +
        "- In **Australia** it is found along the wetter coastal margins.\n" +
        "- **Northern Africa** has none, because the **Sahara** desert has no forest.",
      table: {
        columns: ["Region", "Lumbering", "Reason"],
        rows: [
          { cells: ["Canada", "Large scale, commercial", "Vast coniferous softwood forests"], pyqExampleId: "b38c90a8-b726-4ee3-b874-79ae8b64a151" },
          { cells: ["Far north of Asia", "Large scale", "Coniferous forest belt"], pyqExampleId: "bf47abac-6399-426f-9e3d-08f42e19d403" },
          { cells: ["Northern Africa", "None", "Sahara desert, no forest"], pyqExampleId: "faa29f96-c374-4813-bcc3-5bbd29abed6e" },
        ],
      },
      pyqExampleId: "accc7f96-6978-489e-b747-115f6e8d97a3",
      selfCheckExample: {
        prompt: "Which primary activity does the map show in the islands of South East Asia?",
        steps: ["These islands are covered by equatorial forest."],
        answer: "Lumbering.",
      },
      practiceSet: [
        { prompt: "In which latitudes is lumbering mainly found?", answer: "The higher middle and high latitudes of the Northern Hemisphere" },
        { prompt: "In which part of Australia is lumbering carried on?", answer: "Along the wetter coastal margins" },
        { prompt: "Name the forest belt that carries most of the world's lumbering.", answer: "The coniferous forest belt" },
      ],
      traps: [
        {
          title: "Latitude decides the forest",
          body: "Link lumbering to latitude **through the forest type**: high latitudes carry coniferous softwood forests, which is why lumbering crowds there.",
        },
      ],
    },
  ],
};

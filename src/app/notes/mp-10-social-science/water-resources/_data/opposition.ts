import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_WR_OPPOSITION_NOTE: SubtopicNote = {
  subtopicName: "Opposition to Multi-purpose Projects",
  title: "Why Multi-purpose Projects Face Opposition",
  oneLineDefinition:
    "Big dams bring water, power and flood control, but they also harm rivers and river life, drown land, can cause floods and diseases, and lead to large scale displacement and loss of livelihood.",
  whyItMatters:
    "1 question: the 2023 MCQ, taken from the book's own exercise, asked which statement is NOT an argument in favour of multi-purpose river projects. The same exercise asks you to compare their advantages and disadvantages in about 30 words, so learn both sides in points.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxwr-for-against",
      name: "Arguments for and against multi-purpose projects",
      intuition:
        "In recent years large dams have come under great scrutiny and opposition. Each benefit has a cost: the same wall that stores water for fields also blocks fish, traps silt and drowns forests and farms.",
      definition:
        "- **For:** the many uses of the stored water (irrigation, electricity, water supply, flood control, recreation, inland navigation, fish breeding).\n" +
        "- **Against, for the river:** damming changes the river's natural flow, so sediment flow is poor, too much sediment settles at the bottom of the reservoir, stream beds become rockier and aquatic life loses its habitat.\n" +
        "- **Against, for the land:** reservoirs on floodplains submerge vegetation and soil; flood plains lose silt, a natural fertiliser; a shift to water-intensive and commercial crops has caused salinisation of the soil.\n" +
        "- **Against, for people:** large scale displacement and loss of livelihood; induced earthquakes, water-borne diseases, pests and pollution from excessive use of water.\n" +
        "- **Disputes between states:** Karnataka and Andhra Pradesh objected to Maharashtra diverting more water at Koyna, which is the Krishna-Godavari dispute.",
      table: {
        columns: ["For (advantages)", "Against (disadvantages)"],
        rows: [
          { cells: ["Brings water to areas that suffer from water scarcity", "Poor sediment flow, too much sediment in the reservoir, rockier stream beds and poorer habitats for aquatic life"] },
          { cells: ["Regulates water flow and so helps to control floods", "Fragments rivers, so aquatic fauna find it hard to migrate, especially for spawning"] },
          { cells: ["Generates electricity for industries and homes", "Reservoirs on floodplains submerge vegetation and soil, which decompose over time"] },
          { cells: ["Supplies water for domestic and industrial use", "Sediment in reservoirs has triggered floods, and big dams mostly failed to control floods in excessive rainfall"] },
          { cells: ["Gives recreation, inland navigation and fish breeding", "Flood plains are deprived of silt, a natural fertiliser, adding to land degradation"] },
          { cells: ["Irrigation can make drought-prone areas drought proof", "Water-intensive and commercial crops have led to salinisation of the soil"] },
          {
            cells: ["Joins farming and the village economy with industry and city growth", "Large scale displacement and loss of livelihood; induced earthquakes, water-borne diseases, pests and pollution"],
            noteAmber: "Board 2023 asked which statement is not in favour of these projects.",
          },
        ],
      },
      practiceSet: [
        { prompt: "Why do dams make it hard for fish and other aquatic fauna to breed?", answer: "Dams fragment rivers, so aquatic fauna cannot migrate easily for spawning" },
        { prompt: "How have dams built to control floods ended up causing floods?", answer: "Sediment collected in the reservoirs triggered floods" },
        { prompt: "Which two states objected to Maharashtra diverting more water at Koyna?", answer: "Karnataka and Andhra Pradesh" },
      ],
      pyqExampleId: "c2b6211e-8d30-4d15-912d-6a1c12282ecb",
      traps: [
        {
          title: "Missing the word NOT",
          body: "When an MCQ asks which statement is NOT in favour, three options are benefits and one is a cost. Read every option as for or against before you choose.",
        },
        {
          title: "Saying big dams always stop floods",
          body: "The book says dams built to control floods have triggered floods because of sedimentation, and mostly failed to control floods during excessive rainfall.",
        },
        {
          title: "Treating silt as waste",
          body: "Silt is a natural fertiliser. When dams hold it back, the flood plains are deprived of it, and that adds to land degradation.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mtxwr-compare",
      name: "Writing a compare answer on multi-purpose projects",
      intuition:
        "A compare answer is a balance with two pans. Put an equal number of points in each pan, use the book's key words, and the examiner can give a mark for each point.",
      definition:
        "- **Step 1:** one line saying what a multi-purpose project is.\n" +
        "- **Step 2:** under the heading Advantages, two or three points from the book.\n" +
        "- **Step 3:** under the heading Disadvantages, the same number of points.\n" +
        "- **Step 4:** name one project as an example where it fits, such as Bhakra Nangal for power and irrigation.\n" +
        "- **Step 5:** one closing line that weighs both sides.",
      authoredExample: {
        prompt: "In about 30 words, compare the advantages and disadvantages of multi-purpose river projects.",
        steps: [
          "A multi-purpose project uses the water stored by a dam for many uses at once.",
          "Advantages: irrigation for dry areas, hydroelectricity, and flood control (Bhakra Nangal gives power and irrigation).",
          "Disadvantages: poor sediment flow and loss of aquatic habitat, submergence of land, and displacement of local people.",
          "So these projects help development but harm rivers, land and people.",
        ],
        answer: "Benefits: irrigation, power, flood control. Costs: harm to river life, drowned land, displaced people",
      },
      practiceSet: [
        { prompt: "Give two problems that a big reservoir causes for the land around it.", answer: "It submerges vegetation and soil; flood plains are deprived of silt" },
        { prompt: "What has the shift to water-intensive crops done to the soil in irrigated areas?", answer: "It has caused salinisation of the soil" },
        { prompt: "Name the river basin in which the Hirakud project joins water conservation with flood control.", answer: "The Mahanadi basin" },
      ],
      traps: [
        {
          title: "Writing one side only",
          body: "Compare means both sides. An answer listing only advantages, or only problems, loses half its marks however good the points are.",
        },
        {
          title: "Points with no key words",
          body: "Write the book's words: sedimentation, aquatic life, submerge, displacement, salinisation. Vague lines such as \"dams are bad for nature\" earn little.",
        },
      ],
    },
  ],
};

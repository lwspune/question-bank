import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_RD_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Resources and Land Use",
  title: "Land Resources and Land Use",
  oneLineDefinition:
    "Land is a limited natural resource, and how India uses it depends on both physical and human factors.",
  whyItMatters:
    "4 questions. The 2026 papers asked three one-mark MCQs: what current fallow is, which land use category has increased, and which factors decide land use. The NCERT exercise asks the pattern and why forest has not grown much.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxrd-land-categories",
      name: "The land use categories",
      intuition:
        "Think of a farmer's holding: a patch of trees, a house and road, some grazing ground, a field resting this year and fields under crop. The government's land records sort the whole country in the same way.",
      definition:
        "- **Forests.**\n" +
        "- **Not available for cultivation:** barren and waste land, and land under buildings, roads and factories.\n" +
        "- **Other uncultivated land:** permanent pastures, tree groves and culturable waste (uncultivated for more than 5 agricultural years).\n" +
        "- **Current fallow:** not cultivated for one agricultural year or less.\n" +
        "- **Fallow other than current:** not cultivated for the past 1 to 5 agricultural years.\n" +
        "- **Net sown area:** land actually sown and harvested. **Gross cropped area** adds the area sown more than once.",
      formula: {
        label: "Sorting by years uncultivated",
        latex: "\\text{current fallow} \\rightarrow \\text{older fallow} \\rightarrow \\text{culturable waste}",
      },
      authoredExample: {
        prompt: "A village sows crops on 240 hectares, and 90 of these hectares are sown a second time in the same year. Find the gross cropped area.",
        steps: [
          "Net sown area is 240 hectares.",
          "Gross cropped area = net sown area + area sown more than once.",
          "Gross cropped area = 240 + 90 = 330 hectares.",
        ],
        answer: "330 hectares",
      },
      selfCheckExample: {
        prompt: "Under which category would a factory site be recorded?",
        steps: ["A factory is a non-agricultural use of land.", "Such land is counted as not available for cultivation."],
        answer: "Land not available for cultivation (put to non-agricultural uses)",
      },
      practiceSet: [
        { prompt: "What is land under crops counted once a year called?", answer: "Net sown area" },
        { prompt: "Name the category that includes permanent pastures.", answer: "Other uncultivated land (excluding fallow land)" },
      ],
      pyqExampleId: "55824ac5-598c-48c1-b3f1-78bcbc65ba87",
      traps: [
        {
          title: "Current fallow and other fallow mixed up",
          body: "Current fallow is one year or less. More than one year and up to five is fallow other than current fallow.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxrd-land-pattern",
      name: "India's land use pattern and its causes",
      intuition:
        "Land on a flat, rainy plain with many people is used very differently from a cold mountain slope. Nature sets the limits and people choose within them.",
      definition:
        "- India's total area is **3.28 million sq km**; land use figures cover only about **93 per cent**.\n" +
        "- **Physical factors:** topography, climate, soil types.\n" +
        "- **Human factors:** population density, technology, culture and traditions.\n" +
        "- **Net sown area** is over 80 per cent in Punjab and Haryana and under 10 per cent in Arunachal Pradesh, Mizoram, Manipur and the Andaman and Nicobar Islands.\n" +
        "- **Forest** has risen only a little since 1960-61 and stays far below the **33 per cent** aimed at in the National Forest Policy (1952). Permanent pasture has shrunk.\n" +
        "- **Why little rise:** forest land has been cleared for farms, mining, industry, roads and settlements.\n" +
        "- **Relief shares:** plains 43 per cent, mountains 30 per cent, plateaus 27 per cent.",
      formula: {
        label: "What shapes land use",
        latex: "\\text{land use} = \\text{physical factors} + \\text{human factors}",
      },
      authoredExample: {
        prompt: "Why is the forest area of India a matter of concern? Answer in three points.",
        steps: [
          "It is far lower than the 33 per cent of the area set by the National Forest Policy of 1952.",
          "That level is needed to keep the ecological balance.",
          "Millions of people living on forest fringes depend on forests for their livelihood.",
        ],
        answer: "Forest cover is well under 33 per cent, which threatens ecological balance and livelihoods.",
      },
      selfCheckExample: {
        prompt: "Name two states where net sown area is more than 80 per cent of the total area.",
        steps: ["The book names Punjab and Haryana."],
        answer: "Punjab and Haryana",
      },
      practiceSet: [
        { prompt: "Which relief feature covers the largest share of India's land?", answer: "Plains" },
        { prompt: "Why are land use figures not available for the whole country?", answer: "Most north-eastern states except Assam have not reported fully, and parts of Jammu and Kashmir occupied by Pakistan and China are not surveyed." },
      ],
      pyqExampleId: "b149de2e-662e-44a4-ac5c-0dd7ea02f77d",
      traps: [
        {
          title: "Giving only physical factors",
          body: "Land use depends on physical and human factors together. Give at least one of each.",
        },
      ],
    },
  ],
};

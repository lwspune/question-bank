import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_HE_ECONOMIC_NOTE: SubtopicNote = {
  subtopicName: "Farming, Industry and Energy",
  title: "Farming, Industry and Energy",
  oneLineDefinition:
    "The local names for shifting cultivation in India and abroad, intensive subsistence farming, tea, sugar and cotton mills, Weber's location theory, and renewable energy.",
  whyItMatters:
    "Fourteen questions in the bank, three of them matching shifting cultivation to its local names. The rest each test one fact about a crop, an industry or a fuel.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsheec-farming",
      name: "Shifting cultivation and farming types",
      intuition:
        "Slash-and-burn farming goes by a different name in every region, and the papers match the name to the place.",
      definition:
        "- India: **Jhum** (Assam and the north-east), **Podu** (Andhra Pradesh), **Ponam** (Kerala), **Dahiya** (Chhattisgarh).\n" +
        "- Abroad: **Milpa** (Central America), **Roca** (Brazil), **Ladang** (Indonesia), **Masole** (Congo and Central Africa), **Ray** (Vietnam).\n" +
        "- **Intensive subsistence** farming: intensive cultivation, livestock as a side business and the highest yield per hectare, on **small** farms.\n" +
        "- Tea: the **China** plant has **small** leaves, the **Assam** plant **large** leaves.",
      table: {
        columns: ["Name or type", "Where or what"],
        rows: [
          { cells: ["Jhum; Podu", "Assam; Andhra Pradesh"], pyqExampleId: "271948dd-e847-4776-ba91-4395439a63f1" },
          { cells: ["Ponam; Dahiya", "Kerala; Chhattisgarh"], pyqExampleId: "271948dd-e847-4776-ba91-4395439a63f1" },
          { cells: ["Milpa; Roca; Ladang", "Central America; Brazil; Indonesia"], pyqExampleId: "68e4a134-5c1f-4e6e-bd62-e101c4c8e92c" },
          { cells: ["Masole; Ray", "Congo and Central Africa; Vietnam"], pyqExampleId: "7cd0a897-800d-4c97-b418-3a7f9f8f7956" },
          { cells: ["Not intensive subsistence farming", "A vast farm"], pyqExampleId: "7e68ca88-9b16-4307-9f8f-48aa66353c9b" },
          { cells: ["Large-leaved China tea; small-leaved Assam tea", "Neither correct"], pyqExampleId: "58322892-3dc2-43ab-818e-89e1e8db85fd" },
        ],
      },
      pyqExampleId: "68e4a134-5c1f-4e6e-bd62-e101c4c8e92c",
      selfCheckExample: {
        prompt: "What is shifting cultivation called in Brazil?",
        steps: ["Central America calls it Milpa.", "Brazil's name is Roca."],
        answer: "Roca.",
      },
      practiceSet: [
        { prompt: "What is shifting cultivation called in Indonesia?", answer: "Ladang" },
        { prompt: "In which state is Podu practised?", answer: "Andhra Pradesh" },
      ],
      traps: [
        {
          title: "Roca is Brazil, Milpa is Central America",
          body: "Options swap these two. **Milpa** belongs to Central America and Mexico; **Roca** to Brazil.",
        },
        {
          title: "The leaf sizes are reversed",
          body: "The statements give China tea large leaves and Assam tea small. It is the other way round, so **neither** is correct.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsheec-industry",
      name: "Industry and energy",
      intuition:
        "An industry question asks what one process includes or what one theory stresses; an energy question asks which source is renewable or carbon-free.",
      definition:
        "- About **10%** of the weight of sugarcane becomes sugar.\n" +
        "- A cotton mill **spins, weaves and designs**. **Ginning** (separating the seed) is done at gins near the cotton fields, not in the mill.\n" +
        "- **Alfred Weber**: **transport cost** decides where an industry is located.\n" +
        "- **Geothermal** energy is renewable and uses **no carbon**; coal, oil, natural gas, wood and biogas all burn carbon.",
      table: {
        columns: ["Question", "Answer"],
        rows: [
          { cells: ["Share of cane weight that becomes sugar", "About 10%"], pyqExampleId: "4a988eec-cde4-4627-adf2-c5877bf2ea66" },
          { cells: ["Not done in a cotton mill", "Ginning"], pyqExampleId: "0a32d6df-e328-4df1-a651-fbb463aef871" },
          { cells: ["Weber's pivotal factor", "Transport cost"], pyqExampleId: "c13164ef-fd9b-4736-a45f-44e203577d2e" },
          { cells: ["Renewable energy resource", "Geothermal"], pyqExampleId: "14dd5bcd-e606-49df-9674-5bbb4c164743" },
          { cells: ["No carbon: wood, biogas, geothermal, coal", "Only geothermal"], pyqExampleId: "78a5bf2d-23a2-41ae-a262-98f1d3f87ceb" },
        ],
      },
      pyqExampleId: "c13164ef-fd9b-4736-a45f-44e203577d2e",
      selfCheckExample: {
        prompt: "Which of coal, natural gas and geothermal energy is renewable?",
        steps: ["Coal and natural gas are fossil fuels that took millions of years to form.", "The Earth's inner heat keeps renewing itself."],
        answer: "Geothermal energy.",
      },
      practiceSet: [
        { prompt: "In Weber's theory, which cost decides an industry's location?", answer: "Transport cost" },
        { prompt: "What share of cane's weight becomes sugar?", answer: "About 10%" },
      ],
      traps: [
        {
          title: "Ginning is not a mill process",
          body: "Spinning, weaving and designing happen in the mill. **Ginning** happens earlier, near the fields.",
        },
        {
          title: "Biogas burns carbon",
          body: "Biogas is renewable, but it is methane, so it burns carbon. Only **geothermal** energy uses none.",
        },
      ],
    },
  ],
};

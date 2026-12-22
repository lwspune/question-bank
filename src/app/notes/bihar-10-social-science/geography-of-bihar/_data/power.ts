import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GB_POWER_NOTE: SubtopicNote = {
  subtopicName: "Power and Mineral Resources of Bihar",
  title: "Power and Mineral Resources of Bihar",
  oneLineDefinition:
    "Most of Bihar's electricity comes from coal-based thermal plants such as Barauni, Kahalgaon, Kanti, Barh and Nabinagar; small hydel projects are run by a state corporation set up in 1982, and few minerals remain since Jharkhand was formed in 2000.",
  whyItMatters:
    "2 questions, both from the 2026 paper: a short answer asking the names of four thermal power plants, and an MCQ on the year the Bihar State Hydroelectric Power Corporation was formed. Learn each plant with its district.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgb-power-plants",
      name: "Power plants and minerals of Bihar",
      intuition:
        "A power plant needs fuel or falling water. Bihar has coal plants, fed with coal brought by rail, along the Ganga, and only small hydel stations, because its plains have few high falls of water.",
      definition:
        "- **Thermal power** (from burning coal) gives most of Bihar's electricity. The main plants are **Barauni** (Begusarai), **Kahalgaon** (Bhagalpur), **Kanti** (Muzaffarpur), **Barh** (Patna) and **Nabinagar** (Aurangabad).\n" +
        "- **Hydroelectric power:** the **Bihar State Hydroelectric Power Corporation** was formed in **1982** to build and run hydel projects. Its stations are small ones on canals and rivers, such as those of the Sone and Kosi canal systems.\n" +
        "- **Minerals:** when **Jharkhand** was carved out of Bihar in **2000**, most of the mineral belt (coal, iron ore, mica, copper) went with it.\n" +
        "- What remains is small: **limestone** in Rohtas and Kaimur, **pyrite** at Amjhor in Rohtas, and some **mica** in Nawada and Jamui.",
      table: {
        columns: ["Thermal power plant", "District"],
        rows: [
          {
            cells: ["Barauni", "Begusarai"],
            noteAmber: "Board 2026 asked for the names of four thermal power plants: write four plants, each with its district.",
          },
          { cells: ["Kahalgaon", "Bhagalpur"] },
          { cells: ["Kanti", "Muzaffarpur"] },
          { cells: ["Barh", "Patna"] },
          { cells: ["Nabinagar", "Aurangabad"] },
        ],
      },
      practiceSet: [
        { prompt: "In which district is the Kahalgaon thermal power plant?", answer: "Bhagalpur" },
        { prompt: "Which new state, formed in 2000, took most of Bihar's minerals?", answer: "Jharkhand" },
        { prompt: "Name one mineral still found in Rohtas.", answer: "Limestone, or pyrite at Amjhor" },
      ],
      pyqExampleId: "df3ab2db-f597-4676-8af5-5a5e57c76fc8",
      traps: [
        {
          title: "Naming hydel projects as thermal plants",
          body: "A thermal plant burns coal. Kosi and Sone canal stations are hydel. In a list of thermal plants write Barauni, Kahalgaon, Kanti, Barh or Nabinagar.",
        },
        {
          title: "Writing plant names without places",
          body: "A plant name alone can be mixed up. Add the district, such as Kanti in Muzaffarpur, so the answer shows you know where it is.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_BC_ACT_NOTE: SubtopicNote = {
  subtopicName: "Biological Diversity Act 2002",
  title: "Biological Diversity Act 2002: What It Covers and Who Runs It",
  oneLineDefinition:
    "India's 2002 law, passed under the Convention on Biological Diversity, that defines biological resources, controls who may use them and sets up a national, state and local authority.",
  whyItMatters:
    "1 question, from the 21 April 2026 Shift I paper: the INCORRECT statement about the Act. The trap was its definition, which leaves out value added products and human genetic material, so learn what the Act includes and what it excludes.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbbc-bd-act",
      name: "The Biological Diversity Act, 2002",
      intuition:
        "Think of the Act as a gatekeeper for India's living wealth. Anyone who wants to use an Indian plant, animal or microbe for trade or research must first get a pass, and the gatekeeper has three offices: one for the country, one in each state and one in each locality.",
      definition:
        "- India took part in the **Earth Summit at Rio de Janeiro** and is a party to the **Convention on Biological Diversity (CBD, 1992)**.\n" +
        "- The government passed the **Biological Diversity Act (BD Act) in 2002**, in compliance with the CBD, as a framework for sustainable management and conservation of the country's natural resources.\n" +
        "- **It includes:** plants, animals and microorganisms, their parts, their genetic material and by-products.\n" +
        "- **It excludes:** **value added products** and **human genetic material**.\n" +
        "- **Main aims:** to regulate access to Indian biological resources, and the scientific cataloguing of traditional knowledge about ethnobiological materials.\n" +
        "- **Three tiers:** the **National Biodiversity Authority (NBA)**, the **State Biodiversity Boards (SBBs)** and the **Biodiversity Management Committees (BMCs)** at the local level approve any use of a biological resource for commerce or research.\n" +
        "- Foreigners, NRIs and Indian citizens and institutions must all seek the **NBA's permission** before using a local resource. The NBA has the **powers of a civil court**; using a resource without approval can bring jail and a fine of up to **10 lakh rupees**.",
      table: {
        columns: ["Point", "What the Act says"],
        rows: [
          { cells: ["Year and basis", "2002, in compliance with the CBD of 1992"] },
          { cells: ["Included", "Plants, animals, microorganisms, their parts, genetic material and by-products"] },
          { cells: ["Excluded", "Value added products and human genetic material"] },
          { cells: ["Aims", "Regulate access to biological resources; catalogue traditional knowledge"] },
          { cells: ["Three tiers", "NBA (national), SBBs (state), BMCs (local)"] },
          { cells: ["Penalty", "Jail and a fine of up to 10 lakh rupees"] },
        ],
      },
      pyqExampleId: "42bc72d9-07cd-4cf7-8870-591c86fb104c",
      selfCheckExample: {
        prompt: "A foreign drug company wants to collect a medicinal herb from a village in Maharashtra for research. Whose permission does the Act require first, and which body works at the village level?",
        steps: [
          "The Act makes it mandatory for foreigners, NRIs and Indian citizens alike to seek permission from the NBA.",
          "At the local level, the Biodiversity Management Committee is the body of the three-tier system.",
        ],
        answer: "The National Biodiversity Authority must give permission; the Biodiversity Management Committee is the local body.",
      },
      practiceSet: [
        { prompt: "With which international convention was the BD Act passed in compliance?", answer: "The Convention on Biological Diversity (CBD, 1992)" },
        { prompt: "What are the three tiers set up under the Act?", answer: "NBA at the national level, SBBs at the state level and BMCs at the local level" },
        { prompt: "What powers does the National Biodiversity Authority have?", answer: "The powers of a civil court" },
        { prompt: "What is the largest fine for using a resource without NBA approval?", answer: "Up to 10 lakh rupees, with jail" },
      ],
      traps: [
        {
          title: "Excludes, not includes",
          body: "A statement that the Act **includes** value added products and human genetic material is the incorrect one. These are the two things the Act **leaves out**.",
        },
        {
          title: "Indians need permission too",
          body: "An option saying only foreigners need the NBA's approval is wrong. **Foreigners, NRIs and Indian citizens and institutions** all need it.",
        },
      ],
    },
  ],
};

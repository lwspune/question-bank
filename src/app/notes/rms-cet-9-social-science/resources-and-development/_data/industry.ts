import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_RD_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Minerals, Industry and People",
  title: "Minerals, Industry and People",
  oneLineDefinition:
    "Minerals and power sources lie where the rocks and rivers allow, industries grow where raw material, labour, power, transport and markets meet, and a country's people are its human resource.",
  whyItMatters:
    "Ten of the chapter's 18 questions are on this page: four on minerals and power (mica, the Canadian Shield, a nuclear plant, a match-the-pairs), four on industries (what decides their location, TISCO, Bengaluru, agro-based industry) and two on population and rural jobs.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9rdin-minerals",
      name: "Minerals and power resources",
      intuition:
        "Minerals sit in particular kinds of rock, so they cluster: the oldest, hardest rocks of the world are where gold, iron and uranium are found. Power comes either from fuels we burn and cannot replace, or from sources like the sun and wind that never run out.",
      definition:
        "- **Metallic** minerals: iron, **manganese**, copper, bauxite, gold. **Non-metallic**: mica, limestone, salt.\n" +
        "- **Mica**: India is the leading producer of **sheet mica** (Jharkhand, Andhra Pradesh, Rajasthan); used in electrical goods.\n" +
        "- Old shield rocks are mineral-rich: the **Canadian Shield** has gold, nickel, copper and uranium.\n" +
        "- **Conventional** power: coal (**thermal power**), petroleum (**black gold**), natural gas, hydel. **Non-conventional**: **solar**, wind, tidal, geothermal, biogas, nuclear.\n" +
        "- **Nuclear power stations**: Tarapur (Maharashtra), Rawatbhata (Rajasthan), **Kakrapar (Gujarat)**, Narora (Uttar Pradesh), Kalpakkam and Kudankulam (Tamil Nadu), Kaiga (Karnataka).",
      table: {
        columns: ["Nuclear power station", "State"],
        rows: [
          { cells: ["Tarapur", "Maharashtra"] },
          { cells: ["Rawatbhata", "Rajasthan"] },
          { cells: ["Narora", "Uttar Pradesh"] },
          { cells: ["Kalpakkam, Kudankulam", "Tamil Nadu"] },
          { cells: ["Kaiga", "Karnataka"] },
        ],
      },
      selfCheckExample: {
        prompt: "Is the power from a dam a conventional or a non-conventional source?",
        steps: ["Hydel power has been in large-scale use for a century."],
        answer: "Conventional",
      },
      practiceSet: [
        { prompt: "Which fuel is called black gold?", answer: "Petroleum" },
        { prompt: "Is bauxite a metallic or a non-metallic mineral?", answer: "Metallic (it gives aluminium)" },
        { prompt: "In which state is Tarapur nuclear power station?", answer: "Maharashtra" },
        { prompt: "Name a non-conventional source of energy.", answer: "Solar (or wind) energy" },
      ],
      pyqExampleId: "44738544-9766-4901-b3cf-1c8e9c9d51ac",
      traps: [
        {
          title: "Coal is not black gold",
          body: "Coal is black and valuable, but the nickname belongs to another fuel. Match each fuel to its own name before a match-the-pairs.",
        },
        {
          title: "Nuclear stations by state",
          body: "Several stations sit in western states with similar names. Learn the table as pairs, not as a list of names.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9rdin-industries",
      name: "Industries and human resources",
      intuition:
        "A factory goes where it is cheapest to bring everything together: the raw material, the workers, power, roads or ports, and buyers. A country's people, when educated and healthy, are a resource too, and the shape of its population pyramid shows how many children and how many old people it has.",
      definition:
        "- **Factors of location**: raw material, land, water, labour, power, capital, **transport** and markets.\n" +
        "- **Agro-based** industries use farm produce (cotton textiles, sugar, food processing); they grow when farming improves. Others are mineral-based, marine-based, forest-based.\n" +
        "- **TISCO**: **Tata Iron and Steel Company**, Jamshedpur (Jharkhand), set up **1907**, steel from **1912**.\n" +
        "- **Bengaluru** is the **Silicon Valley of India** for its **information technology** companies. **Osaka** is the Manchester of Japan (textiles).\n" +
        "- A **population pyramid** with a **wide base** shows a **high birth rate** (many children); a narrow top, few old people.\n" +
        "- Rural self-employment: the **Swarnajayanti Gram Swarozgar Yojana** began on **1 April 1999**.",
      table: {
        columns: ["Industry", "Raw material", "Kind"],
        rows: [
          { cells: ["Cotton textiles", "Cotton", "Agro-based"] },
          { cells: ["Iron and steel", "Iron ore, coal, limestone", "Mineral-based"] },
          { cells: ["Paper", "Wood, bamboo", "Forest-based"] },
          { cells: ["Fish canning", "Fish", "Marine-based"] },
        ],
      },
      selfCheckExample: {
        prompt: "A country's pyramid is narrow at the base and wide near the top. What does it tell you?",
        steps: ["The base is the youngest group; the top the oldest."],
        answer: "Few births and many old people (an ageing population)",
      },
      practiceSet: [
        { prompt: "In which city is TISCO?", answer: "Jamshedpur" },
        { prompt: "Is the sugar industry agro-based or mineral-based?", answer: "Agro-based" },
        { prompt: "Name three things that decide where a factory is set up.", answer: "Raw material, labour, transport (also power, markets)" },
        { prompt: "Which industry is Bengaluru best known for?", answer: "Information technology" },
      ],
      pyqExampleId: "8e129c09-ea1a-4e27-bda6-df1c5daf278e",
      traps: [
        {
          title: "Two Manchesters",
          body: "Ahmedabad is called the Manchester of India for its cotton mills, and a Japanese city carries the same nickname. Read which country the question names.",
        },
        {
          title: "Reading an Assertion and a Reason",
          body: "First check each statement alone. Then ask whether the Reason, if true, makes the Assertion happen; two true facts on the same topic need not explain each other.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_XNI_INDUSTRY_NOTE: SubtopicNote = {
  subtopicName: "Industrial Policy and Reforms",
  title: "Industrial Policy and Reforms",
  oneLineDefinition:
    "India's industrial policies from 1948 to 1991, the crisis that forced the reforms, the words of the reform years, and the manufacturing schemes that came after.",
  whyItMatters:
    "Seven questions in the bank, six of them from the 2025 shifts. Two ask about the early policies and the 1991 crisis, two about the reform years (outsourcing and the small-industry committee), and three about later schemes: manufacturing zones, the textiles mission and the incentive schemes. The chapter's only two questions marked hard are both in that last group, and both turn on one number, so learn the numbers in the schemes table exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslxniid-policies",
      name: "Industrial policies from 1948 to 1991",
      intuition:
        "After independence the State took the lead in heavy industry and kept private firms on a licence. Each new policy moved the line between what the State would run and what private firms could do, until the crisis of 1991 swept most of the licences away.",
      definition:
        "- **Industrial Policy Resolution, 1948**: a mixed economy, with industries split into **four** categories.\n" +
        "- **Industries (Development and Regulation) Act, 1951**: brought in **industrial licensing**.\n" +
        "- **Industrial Policy Resolution, 1956**: split industries into **three** schedules. **Schedule A**: **17** industries for the State alone. **Schedule B**: **12** industries where the State would set up new units and private firms could join. **Schedule C**: all the rest, left to the private sector. It followed the socialist pattern of society of the Second Five Year Plan and is called the economic constitution of India.\n" +
        "- **Industrial Policy Statement, 1977**: stressed small and cottage industries; District Industries Centres followed in 1978.\n" +
        "- **Industrial Policy Statement, 1980**.\n" +
        "- **New Industrial Policy, 24 July 1991**: licensing ended for all but **18** industries, and the industries reserved for the public sector fell from 17 to **8** (today only atomic energy and railway operations).\n\n" +
        "**The 1991 crisis**: India could not pay for its imports. Its foreign exchange reserves fell to a level **not sufficient for even a fortnight** of imports. The government pledged gold abroad and borrowed about **$7 billion** from the **World Bank** and the **IMF**, and the reforms of liberalisation, privatisation and globalisation followed (Prime Minister P. V. Narasimha Rao, Finance Minister Manmohan Singh).",
      table: {
        columns: ["Policy", "Year", "Remember"],
        rows: [
          { cells: ["Industrial Policy Resolution", "1948", "Four categories, mixed economy"] },
          { cells: ["Industries (Development and Regulation) Act", "1951", "Industrial licensing"] },
          { cells: ["Industrial Policy Resolution", "1956", "Three schedules: A 17, B 12, C the rest"] },
          { cells: ["Industrial Policy Statement", "1977", "Small and cottage industries"] },
          { cells: ["New Industrial Policy", "1991", "Licensing for 18 industries only; 8 kept for the public sector"] },
        ],
      },
      pyqExampleId: "2101132f-0c72-4593-80c8-fd69828db022",
      selfCheckExample: {
        prompt: "How many industries did the 1956 Industrial Policy Resolution keep for the State alone, and in which schedule?",
        steps: ["Schedule A listed the industries only the State could run.", "It held 17 industries; Schedule B held 12."],
        answer: "17 industries, in Schedule A",
      },
      practiceSet: [
        { prompt: "Which policy is called the economic constitution of India?", answer: "The Industrial Policy Resolution of 1956" },
        { prompt: "Into how many categories did the 1948 resolution divide industries?", answer: "Four" },
        { prompt: "Which Act of 1951 brought in industrial licensing?", answer: "The Industries (Development and Regulation) Act" },
        { prompt: "From which two bodies did India borrow about $7 billion in 1991?", answer: "The World Bank and the IMF" },
        { prompt: "To how many industries did the 1991 policy cut the list reserved for the public sector?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Four categories in 1948, three in 1956",
          body: "The 1948 resolution had **four** categories. The 1956 resolution, the one SSC asks most, had **three** schedules (A, B and C).",
        },
        {
          title: "Schedule A had 17, Schedule B had 12",
          body: "The State alone ran the **17** industries of Schedule A. The **12** of Schedule B were open to private firms beside the State.",
        },
        {
          title: "A fortnight, not a month",
          body: "In 1991 the reserves were not enough to pay for even **a fortnight** of imports, about two weeks. Options of twenty, thirty or fifty days are decoys.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniid-reforms",
      name: "Words and committees of the reform years",
      intuition:
        "The 1991 reforms are taught as three words, liberalisation, privatisation and globalisation. Around them sit a few more terms SSC defines in one line, and one committee that opened up small industry.",
      definition:
        "- **Liberalisation**: removing controls, such as licences and fixed prices, so firms decide for themselves.\n" +
        "- **Privatisation**: handing ownership or control from the government to private firms. Selling part of the government's shares in a public sector company is **disinvestment**.\n" +
        "- **Globalisation**: joining a country's economy with the world economy through trade, investment and technology.\n" +
        "- **Outsourcing**: a company **hires a regular service from an outside source** that it used to provide itself (accounts, call centres, maintenance). India's call centres grew on outsourcing from abroad.\n" +
        "- **Subsidy**: government help that lowers a price. **Cross-subsidy**: charging some users more so that others can pay less.\n\n" +
        "**Small industry**: many items could be made only by small-scale units (reservation). The **Abid Hussain Committee** on small enterprises reported in **1997** and recommended ending that reservation (**dereservation**) along with other reforms. The **MSMED Act** followed in **2006**.\n\n" +
        "**Public sector**: the strongest public sector companies were named **Navratnas** in **1997**, with more freedom to invest.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Liberalisation", "Removing licences and controls"] },
          { cells: ["Privatisation", "Moving ownership or control to private firms"] },
          { cells: ["Disinvestment", "Government selling its shares in a public sector company"] },
          { cells: ["Globalisation", "Joining the national economy with the world economy"] },
          { cells: ["Outsourcing", "Hiring from outside a service once done in-house"], pyqExampleId: "9471fa30-adad-4b19-a9b8-b6b2982795e9" },
          { cells: ["Dereservation", "Ending the list of items only small units may make"] },
        ],
      },
      pyqExampleId: "2604278e-ef5f-4cc3-b3bf-828cdbda3902",
      selfCheckExample: {
        prompt: "A hospital stops running its own laundry and pays a private firm to wash its linen every week. Which reform-era term describes this?",
        steps: ["The service was done inside the hospital before.", "It is now bought regularly from an outside source."],
        answer: "Outsourcing",
      },
      practiceSet: [
        { prompt: "What does the G in LPG stand for?", answer: "Globalisation" },
        { prompt: "What is the government's sale of part of its shares in a public sector company called?", answer: "Disinvestment" },
        { prompt: "What did the 1997 committee on small enterprises recommend for items reserved for small units?", answer: "Dereservation, ending the reservation" },
        { prompt: "In which year were public sector companies first named Navratnas?", answer: "1997" },
        { prompt: "What is charging some users more so that others can pay less called?", answer: "Cross-subsidy" },
      ],
      traps: [
        {
          title: "Outsourcing is not globalisation",
          body: "Globalisation is the whole economy joining the world market. **Outsourcing** is one firm buying a service from outside that it used to do itself.",
        },
        {
          title: "Abid Hussain, not Tandon, for small enterprises",
          body: "The **Abid Hussain Committee** (1997) was on small enterprises. The P. L. Tandon committee of the 1970s was on bank credit to industry.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslxniid-schemes",
      name: "Manufacturing zones and schemes after 2010",
      intuition:
        "From 2011 the government tried to grow factories with special zones, missions for one industry, and cash rewards for extra output. SSC asks each scheme's one number: an area, a share, a period or a count of sectors.",
      definition:
        "- **Special Economic Zones**: the **SEZ Act, 2005**.\n" +
        "- **National Manufacturing Policy, 2011**: aimed to raise manufacturing to **25%** of GDP and create **100 million** jobs. It set up **National Investment and Manufacturing Zones** (NIMZs): a **minimum area of 5,000 hectares**, **at least 30%** of the land for manufacturing units, run by a **special purpose vehicle**, with the **state government** providing water, power connectivity and other infrastructure.\n" +
        "- **Make in India**: launched on **25 September 2014**.\n" +
        "- **Production Linked Incentive (PLI) schemes**: from 2020, a cash incentive on extra sales of goods made in India, now in **14 sectors** (mobile phones and electronics, pharmaceuticals, medical devices, automobiles, textiles, food products, solar modules, batteries, white goods, specialty steel, drones and others) with an outlay of about ₹1.97 lakh crore.\n" +
        "- **National Technical Textiles Mission** (Ministry of Textiles): approved in **2020** with an outlay of **₹1,480 crore**, first for 2020-21 to 2023-24 and then extended, so its period is now **2020-21 to 2025-26**.\n" +
        "- **PM MITRA**: **seven** mega textile parks, announced in 2021.",
      table: {
        columns: ["Scheme", "Year", "Number to remember"],
        rows: [
          { cells: ["SEZ Act", "2005", "Zones for export production"] },
          { cells: ["National Manufacturing Policy (NIMZs)", "2011", "Zone of at least 5,000 hectares, 30% for manufacturing"], pyqExampleId: "f795ac81-e20d-45d1-865f-239411807faf" },
          { cells: ["Make in India", "2014", "Launched 25 September"] },
          { cells: ["PLI schemes", "2020", "14 sectors"], pyqExampleId: "cc6cb997-5d7e-4a88-a37c-0b5a5ed80d1b" },
          { cells: ["National Technical Textiles Mission", "2020", "₹1,480 crore, 2020-21 to 2025-26"] },
          { cells: ["PM MITRA", "2021", "Seven textile parks"] },
        ],
      },
      pyqExampleId: "51c0e2f2-d2a3-41d3-b0aa-e08f98312499",
      selfCheckExample: {
        prompt: "Under the National Manufacturing Policy of 2011, what is the smallest area an investment and manufacturing zone may cover?",
        steps: ["The policy fixed a minimum size so each zone could hold a full industrial township.", "That minimum is 5,000 hectares."],
        answer: "5,000 hectares",
      },
      practiceSet: [
        { prompt: "What share of GDP did the National Manufacturing Policy of 2011 aim for manufacturing?", answer: "25%" },
        { prompt: "Who provides water and power connectivity to a National Investment and Manufacturing Zone?", answer: "The state government" },
        { prompt: "In which year was Make in India launched?", answer: "2014" },
        { prompt: "How many mega textile parks does PM MITRA plan?", answer: "Seven" },
        { prompt: "Which Act of 2005 governs Special Economic Zones?", answer: "The SEZ Act" },
      ],
      traps: [
        {
          title: "5,000 hectares, not 10,000",
          body: "An NIMZ needs at least **5,000 hectares**. A statement that it needs 10,000 is the one that is not a feature.",
        },
        {
          title: "The textiles mission was extended",
          body: "The National Technical Textiles Mission began for 2020-21 to 2023-24 and now runs to **2025-26**. An option ending in 2024-25 or starting in 2022-23 is a decoy.",
        },
        {
          title: "PLI covers 14 sectors",
          body: "The incentive schemes cover **14** sectors. Eleven, twenty-one and twenty-five are printed decoys.",
        },
      ],
    },
  ],
};

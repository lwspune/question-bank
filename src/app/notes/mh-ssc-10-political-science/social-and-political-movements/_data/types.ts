import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_PS_SM_TYPES_NOTE: SubtopicNote = {
  subtopicName: "Types of Movements",
  title: "Types of Movements: Tribal, Farmers, Labour, Women, Environment and Consumer",
  oneLineDefinition:
    "The book describes six important movements in India: the tribal, farmers', labour, women's, environment and consumer movements, and calls the issue-based movements after 1980 neo-social movements.",
  whyItMatters:
    "Fifteen questions, eleven of them from board papers, spread over every movement: the women's movement's reforms (2020), the farmers' main demand (2020) and the Green Revolution (2024), the tribes and their regions (2022, 2025, 2026), the consumer movement as a true or false (2022, 2024), the water revolution (2022), workers' movements (2025) and the functions of the environment movement (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "sspsm-types-overview",
      name: "Important movements in India at a glance",
      intuition:
        "Problems can arise in any part of society, so movements arise everywhere: in forests, on farms, in factories, at home, around nature and in the market. Each movement is named after the people or the issue it fights for.",
      definition:
        "Problems need not arise only in the social sphere; they can come from **any section of society**.\n" +
        "- In India, especially in **Maharashtra**, many **social reform movements** were started and society began to modernise.\n" +
        "- **Our struggle for independence was also a social movement.**\n" +
        "- **Political and economic movements** focus on issues like protecting the **rights of citizens**, the **right to vote**, **minimum wages** and **economic security**. The **Swadeshi movement** is an important economic movement.\n\n" +
        "**Important movements in India:** the tribal movement, the farmers' movement, the labour movement, the women's movement, the environment movements and the consumer movement. The tribal and farmers' movements have their own pages; the table below is the quick revision line for each.",
      table: {
        columns: ["Movement", "Key fact to remember"],
        rows: [
          { cells: ["Tribal", "Kolam (Chota Nagpur), Gond (Orissa), Koli, Bhilla, Ramoshi (Maharashtra), Santhal, Munda (Bihar)"], pyqExampleId: "03bb07e9-cbd9-44b2-80f1-919c3621d6db", noteAmber: "Board 2026 asked a concept map of tribes by region; 2022 and 2025 asked the Gond and the Santhal and Munda as MCQs." },
          { cells: ["Farmers'", "Main demand: the right price for agricultural products"], pyqExampleId: "a1cadaf0-782d-403c-a65b-6e68ce35bdc4", noteAmber: "Board 2020 asked this as an MCQ." },
          { cells: ["Green Revolution", "Initiated to increase agricultural production and become self-sufficient in food grains"], pyqExampleId: "75ad2346-7f9e-41e8-a601-9d029aef72f4", noteAmber: "Board 2024 asked this as an MCQ." },
          { cells: ["Labour", "First workers' organisation in 1920: the All India Trade Union Congress"] },
          { cells: ["Women's", "Reformers ended Sati and child marriages; won widow remarriage, women's education, right to vote"] },
          { cells: ["Environment", "Bio-diversity, water sources, forests, green belt, river pollution, chemicals"] },
          { cells: ["Consumer", "Emerged after the Consumer Protection Act of 1986"] },
        ],
      },
      pyqExampleId: "03bb07e9-cbd9-44b2-80f1-919c3621d6db",
      selfCheckExample: {
        prompt: "Name the six important movements in India that the book describes.",
        steps: [
          "The book lists them under \"Important movements in India\".",
          "They are the tribal, farmers', labour, women's, environment and consumer movements.",
        ],
        answer: "Tribal, farmers', labour, women's, environment and consumer movements.",
      },
      practiceSet: [
        { prompt: "Name an important economic movement in India.", answer: "The Swadeshi movement" },
        { prompt: "Name two issues that are the focus of political and economic movements.", answer: "Any two: protecting the rights of citizens, the right to vote, minimum wages, economic security" },
        { prompt: "What kind of movement was India's struggle for independence, according to the book?", answer: "A social movement" },
      ],
      traps: [
        {
          title: "Rows from other pages are asked here too",
          body: "The board mixes the tribal and farmers' questions in with the other movements. Revise the tribe and region pairs and the farmers' main demand together with this page, not apart from it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-labour-women",
      name: "The labour movement and the women's movement",
      intuition:
        "Factories created workers, and workers needed a voice; unjust customs held women back, and reformers fought them. Each movement then changed shape after independence.",
      definition:
        "**Labour movement:**\n" +
        "- It emerged in the background of **industrialisation**. The **textile industry** and **railway companies** were set up in India in the **latter half of the nineteenth century**.\n" +
        "- In **1899** railway workers went on **strike** for their demands.\n" +
        "- The **first organisation** for resolving workers' issues was set up in **1920**: the **All India Trade Union Congress**.\n" +
        "- After independence it worked more effectively, and in the **1960s and 1970s** it organised several agitations. **From the 1980s** it started getting **disintegrated**, and **globalisation** has affected it greatly.\n" +
        "- Workers' problems today: unstable employment, contract labour, financial insecurity, absence of legal protection, unlimited working hours, insecurity at the workplace and health hazards.\n\n" +
        "**Women's movement:**\n" +
        "- **Before independence**, **progressive men** initiated it. It aimed at **eliminating injustice** against women, **ending their exploitation**, helping them lead a **respectful life** and **participate actively in social life**.\n" +
        "- **Ishwarchandra Vidyasagar, Raja Rammohan Roy, Mahatma Jyotirao Phule, Savitribai Phule, Maharshee Dhondo Keshav Karve, Pandita Ramabai and Ramabai Ranade** took the initiative in **ending Sati and child marriages**. **Widow remarriage, women's education and the right to vote for women** became possible because of their work.\n" +
        "- **After independence** the Constitution gave women **equal rights** in all fields, yet they were not treated equally in several fields. The movement now aimed at the **freedom of women** and demanded that women be **treated as human beings**.\n" +
        "- Later, women took part in movements against **corruption, caste discrimination and religious extremism**, which made them aware of injustice against themselves. The women's movement in India is **not homogeneous**. It takes up **women's health, social security, financial independence and empowerment**. Its challenge today: **equal education** for women and a **status and prestige as human beings**.",
      table: {
        columns: ["Movement", "Point", "What the book says"],
        rows: [
          { cells: ["Labour", "Background", "Industrialisation: textile industry and railway companies in the latter half of the nineteenth century"] },
          { cells: ["Labour", "First strike and first organisation", "Railway workers' strike in 1899; All India Trade Union Congress in 1920"], pyqExampleId: "933f5259-b4f6-4157-bb6b-a2f545aac4fa" },
          { cells: ["Labour", "After independence", "More effective; agitations in the 1960s and 1970s; disintegrating from the 1980s; hit by globalisation"], pyqExampleId: "8089c110-923c-405a-8775-83f09a7fb5ef", noteAmber: "Board 2025 asked to explain the concept of workers' movements." },
          { cells: ["Women's", "Reforms before independence", "Ending Sati and child marriages; widow remarriage, women's education, right to vote for women"], pyqExampleId: "71e1df3f-5b44-4a3b-83b2-0d14cf775181", noteAmber: "Board 2020 asked which reforms the pre-independence women's movement fought for." },
          { cells: ["Women's", "After independence", "Aimed at the freedom of women; women to be treated as human beings"] },
          { cells: ["Women's", "Issues today", "Women's health, social security, financial independence, empowerment"] },
        ],
      },
      pyqExampleId: "71e1df3f-5b44-4a3b-83b2-0d14cf775181",
      selfCheckExample: {
        prompt: "In which year did railway workers go on strike, and in which year was the first workers' organisation set up? Name the organisation.",
        steps: [
          "Railway workers went on strike for their demands in 1899.",
          "The first organisation for resolving workers' issues came in 1920: the All India Trade Union Congress.",
        ],
        answer: "The strike was in 1899; the All India Trade Union Congress was set up in 1920.",
      },
      practiceSet: [
        { prompt: "From which decade did the labour movement start getting disintegrated?", answer: "The 1980s" },
        { prompt: "Name three problems workers in India face today.", answer: "Any three: unstable employment, contract labour, financial insecurity, no legal protection, unlimited working hours, insecurity at the workplace, health hazards" },
        { prompt: "Who initiated the women's movement before independence?", answer: "Progressive men in India" },
        { prompt: "Name two issues the women's movement takes up today.", answer: "Any two: women's health, social security, financial independence, empowerment" },
      ],
      traps: [
        {
          title: "Before independence or after",
          body: "The pre-independence reforms are **ending Sati and child marriages, widow remarriage, women's education and the right to vote**. Health, social security and financial independence are today's issues. Mixing the two periods loses marks.",
        },
        {
          title: "1899 is a strike, 1920 is the organisation",
          body: "The railway workers' **strike** was in **1899**. The **All India Trade Union Congress**, the first workers' organisation, came in **1920**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-environment",
      name: "Environment movements and the water revolution",
      intuition:
        "Polluted air and rivers cross every border, so environment movements work both inside a country and across countries. Dr Rajendra Singh shows what one person's movement can do for water.",
      definition:
        "**Environmental degradation** is a serious problem at the **national and international level**.\n" +
        "- At the international level several movements work to **stop the deterioration of the environment**, and there is **significant international cooperation** in this field.\n" +
        "- In India many movements work on different aspects of the environment. They take up issues like **protection of bio-diversity**, protecting **different sources of water**, **protection of forests**, the **green belt**, **pollution of rivers**, and the **use of chemicals and their ill effects**.\n\n" +
        "**Water revolution: Dr Rajendra Singh**\n" +
        "- Known as the **Waterman of India**, he brought a **water revolution in Rajasthan**.\n" +
        "- He became famous for building **thousands of Johad** and **revived rivers** in the desert of Rajasthan.\n" +
        "- His organisation, **Tarun Bharat Sangh**, built **eleven thousand Johad** in hundreds of villages.\n" +
        "- All over India he started a campaign for **water conservation, revival of rivers, forest conservation and wild life conservation**.\n" +
        "- His social movement has been active for **31 years**. He won the **Stockholm Water Prize**, known as the **Nobel Prize for water**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["The problem", "Environmental degradation, at national and international level"] },
          { cells: ["Issues taken up in India", "Bio-diversity, sources of water, forests, green belt, pollution of rivers, chemicals and their ill effects"], pyqExampleId: "031d2908-3cb2-43a7-b652-9c887b1ee684", noteAmber: "Board 2025 asked to explain the functions of the environmental movement." },
          { cells: ["International level", "Several movements and significant international cooperation"] },
          { cells: ["Water revolution", "Dr Rajendra Singh, Waterman of India, in Rajasthan: Johads, revived rivers, Tarun Bharat Sangh"], pyqExampleId: "e9dfc9cc-8cc9-4bfa-87d0-9a2c7548e9fd", noteAmber: "Board 2022 asked to explain the concept of water revolution." },
          { cells: ["Award", "Stockholm Water Prize, the Nobel Prize for water"] },
        ],
      },
      pyqExampleId: "031d2908-3cb2-43a7-b652-9c887b1ee684",
      selfCheckExample: {
        prompt: "Who is called the Waterman of India, and what did his organisation build?",
        steps: [
          "Dr Rajendra Singh is known as the Waterman of India.",
          "His organisation, Tarun Bharat Sangh, built eleven thousand Johad in hundreds of villages of Rajasthan.",
        ],
        answer: "Dr Rajendra Singh; his Tarun Bharat Sangh built eleven thousand Johad.",
      },
      practiceSet: [
        { prompt: "In which state did Dr Rajendra Singh bring a water revolution?", answer: "Rajasthan" },
        { prompt: "Which award is known as the Nobel Prize for water?", answer: "The Stockholm Water Prize" },
        { prompt: "At what two levels is environmental degradation a serious problem?", answer: "National and international" },
      ],
      traps: [
        {
          title: "Use the book's example for water revolution",
          body: "For \"explain the concept: water revolution\", write about **Dr Rajendra Singh** in **Rajasthan**: thousands of Johads, rivers revived in the desert, **Tarun Bharat Sangh**, and his national campaign for water conservation.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "sspsm-consumer",
      name: "The consumer movement and neo-social movements",
      intuition:
        "Everyone buys something every day, so everyone is a consumer. When goods are adulterated or weighed short, the consumer movement steps in.",
      definition:
        "**Consumer movement:**\n" +
        "- It **emerged in India after the Consumer Protection Act came into existence in 1986**.\n" +
        "- It has a **broad objective**: it believes that **each member of society is a consumer**.\n" +
        "- Because of the changing social and economic system, consumers face problems such as **adulteration**, **increased cost of items** and **frauds in weights and measures**.\n" +
        "- The consumer movement works to **protect consumers from such frauds**.\n\n" +
        "**Neo-social movements:**\n" +
        "- The movements **after 1980** are called **neo-social movements**, because their nature is different from the earlier movements.\n" +
        "- They are **issue-based**: they try to organise issue-based mass movements.\n" +
        "- Movements **increase the participation of people in public life**.",
      table: {
        columns: ["Point", "What the book says"],
        rows: [
          { cells: ["When it emerged", "After the Consumer Protection Act came into existence in 1986"], pyqExampleId: "a4ce070b-4807-483a-85b2-f1c99c5eb977", noteAmber: "Board 2022 and 2024 asked \"consumer movement came into existence\" as a true or false (True)." },
          { cells: ["Belief", "Each member of society is a consumer"] },
          { cells: ["Problems of consumers", "Adulteration, increased cost of items, frauds in weights and measures"] },
          { cells: ["Work", "Protects consumers from such frauds"] },
          { cells: ["Neo-social movements", "Movements after 1980; issue-based mass movements"] },
        ],
      },
      pyqExampleId: "5daae069-9a81-4a1d-a262-a5ef43964f20",
      selfCheckExample: {
        prompt: "A shopkeeper mixes small stones into rice and weighs it short. Which consumer problems are these, and which movement works against them?",
        steps: [
          "Mixing stones into food is adulteration; weighing short is a fraud in weights and measures.",
          "The consumer movement works to protect consumers from such frauds.",
        ],
        answer: "Adulteration and fraud in weights and measures; the consumer movement.",
      },
      practiceSet: [
        { prompt: "What are the movements after 1980 called?", answer: "Neo-social movements" },
        { prompt: "Why are neo-social movements different from earlier movements?", answer: "They are issue-based: they organise issue-based mass movements" },
        { prompt: "Whom does the consumer movement consider a consumer?", answer: "Each member of society" },
      ],
      traps: [
        {
          title: "The reason is the Act and the frauds",
          body: "\"Consumer movement came into existence\" is **True**. The reason: it emerged after the **Consumer Protection Act of 1986**, because consumers faced adulteration, rising prices and frauds in weights and measures.",
        },
        {
          title: "Neo-social means after 1980",
          body: "Only the movements **after 1980** are neo-social movements, and the book's mark of them is that they are **issue-based**. Calling the pre-independence reform movements neo-social is wrong.",
        },
      ],
    },
  ],
};

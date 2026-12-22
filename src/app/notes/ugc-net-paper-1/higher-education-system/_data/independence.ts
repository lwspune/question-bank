import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_INDEPENDENCE_NOTE: SubtopicNote = {
  subtopicName: "Higher education after independence",
  title: "Higher education after independence",
  oneLineDefinition:
    "The commissions that reshaped higher education after 1947, the Five Year Plans that funded it, and the national councils and institutes set up along the way.",
  whyItMatters:
    "15 questions, from twelve of the 20 shifts. Eight are on commissions and committees: the Radhakrishnan Commission's degree length and main recommendations, the chairs of four bodies, the Kothari Commission's 6 per cent and its link between universities and research organisations, the Kunzru committee on the medium of instruction, and the teacher-education recommendations of 1976. Four tie a step to its Five Year Plan, and three ask about national institutions: the research councils in order of founding, Ambedkar's colleges, and the upgrading of Regional Engineering Colleges.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhein-commissions",
      name: "Commissions and committees after 1947",
      intuition:
        "Pair each commission with its chair and its one headline idea: Radhakrishnan, the three-year degree; Kothari, 6 per cent and 10+2+3.",
      definition:
        "- **University Education Commission** (1948 to 1949), chaired by **S. Radhakrishnan**: a **three-year** first degree after twelve years of school; **rural universities**; postgraduate study and research in agriculture, commerce, law, science and technology; attention to **students' welfare**; a University Grants Commission on the British model; English to give way to Indian languages as the medium of instruction.\n" +
        "- **Secondary Education Commission** (1952 to 1953): chaired by A. Lakshmanaswami Mudaliar.\n" +
        "- **Committee on Higher Education for Rural Areas** (1954): chaired by K. L. Shrimali; it led to rural institutes of higher education.\n" +
        "- **Sanskrit Commission** (1956 to 1957): chaired by the linguist **Suniti Kumar Chatterji**.\n" +
        "- **Education Commission** (Kothari Commission, 1964 to 1966), chaired by **D. S. Kothari**: spending on education to rise to **6 per cent of national income**; the 10+2+3 pattern; autonomous colleges; close links between universities and national laboratories and other **research organisations**. Its report opens: \"The destiny of India is now being shaped in her classrooms.\"\n" +
        "- The University Grants Commission began in 1953 and became a statutory body under the UGC Act of 1956. National policies on education followed in 1968 and 1986.",
      table: {
        columns: ["Body", "Chair", "Headline idea"],
        rows: [
          {
            cells: ["University Education Commission (1948 to 1949)", "S. Radhakrishnan", "Three-year degree; rural universities"],
            pyqExampleId: "0c8c976f-bb6f-4f55-b8b3-e1377dd82eb2",
            noteAmber: "29 August 2024, Shift 1: a three-year bachelor's degree.",
          },
          { cells: ["Secondary Education Commission (1952 to 1953)", "A. L. Mudaliar", "Reform of secondary education"] },
          { cells: ["Committee on Higher Education for Rural Areas (1954)", "K. L. Shrimali", "Rural institutes of higher education"] },
          {
            cells: ["Sanskrit Commission (1956 to 1957)", "Suniti Kumar Chatterji", "The state of Sanskrit education"],
            pyqExampleId: "1f234b2a-c24c-4e80-97a6-bc144d2b3376",
            noteAmber: "22 August 2024, Shift 2.",
          },
          {
            cells: ["Education Commission (1964 to 1966)", "D. S. Kothari", "6 per cent of national income; 10+2+3"],
            pyqExampleId: "77508290-22eb-41b8-bbc4-da03587b2cbc",
            noteAmber: "29 August 2024, Shift 1: printed as 1963-64; the share is 6 percent.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "Which commission's report begins \"The destiny of India is now being shaped in her classrooms\", and what school structure did it propose?",
        steps: [
          "The line opens the report of the Education Commission of 1964 to 1966, chaired by D. S. Kothari.",
          "That commission proposed the 10+2+3 pattern.",
        ],
        answer: "The Kothari Commission; 10+2+3",
      },
      practiceSet: [
        { prompt: "Who chaired the Secondary Education Commission of 1952 to 1953?", answer: "A. Lakshmanaswami Mudaliar" },
        { prompt: "In which year did the UGC become a statutory body?", answer: "1956, under the UGC Act" },
        { prompt: "What did the Radhakrishnan Commission want for the medium of instruction?", answer: "English to give way to Indian languages as soon as practicable" },
        { prompt: "Which commission recommended links between universities and national laboratories?", answer: "The Kothari Commission (1964 to 1966)" },
      ],
      pyqExampleId: "3ce79d35-9bd8-4c96-ba4f-47b598730a06",
      traps: [
        {
          title: "Radhakrishnan did not want English everywhere",
          body: "An option that makes English the medium at all levels is the opposite of the commission's advice. It also did not ask to move urban universities to villages; it asked for new rural universities.",
        },
        {
          title: "Kothari's figure is 6 per cent",
          body: "Not 3, 7 or 9. The same 6 per cent target returns in the 1968 policy and in NEP 2020.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ugnhein-plans",
      name: "Placing a step in its Five Year Plan",
      intuition:
        "Know the plan windows by heart, find the year of the step, and read off the plan. Check that the year does not fall in a gap between plans.",
      definition:
        "- **Plan windows:** First 1951 to 1956; Second 1956 to 1961; Third 1961 to 1966; annual plans 1966 to 1969 (the plan holiday); Fourth 1969 to 1974; Fifth 1974 to 1979; Sixth 1980 to 1985; Seventh 1985 to 1990; annual plans 1990 to 1992; Eighth 1992 to 1997; Ninth 1997 to 2002; Tenth 2002 to 2007; Eleventh 2007 to 2012; Twelfth 2012 to 2017, the last.\n" +
        "- **The method:** take the year the thing was set up (not when it first admitted students or got a building), find the window it falls in, and check it is not a gap year.\n" +
        "- **Landmarks:** the UGC began in the **First Plan** (1953). The **Eleventh Plan** set out a large central push for higher education, including **14 world-class universities**, stronger science-based education and research, and support for state universities and colleges not yet covered by central aid.\n" +
        "- In 2015 NITI Aayog replaced the Planning Commission, and no Thirteenth Plan followed.",
      authoredExample: {
        prompt:
          "An institute was established in 2004 and admitted its first students in 2008. During which plan was it set up?",
        options: ["Ninth Plan", "Tenth Plan", "Eleventh Plan", "Annual plans"],
        steps: [
          "\"Set up\" means the year of establishment, 2004; the first admission in 2008 does not decide it.",
          "2004 falls in the window 2002 to 2007.",
          "That window is the Tenth Plan, and 2004 is not a gap year.",
        ],
        answer: "Tenth Plan",
      },
      selfCheckExample: {
        prompt: "A step in education policy was taken in 1967. Which plan was running?",
        steps: [
          "The Third Plan ended in 1966 and the Fourth began in 1969.",
          "1967 falls in the gap between them.",
        ],
        answer: "No Five Year Plan: it was the period of annual plans (the plan holiday)",
      },
      practiceSet: [
        { prompt: "Which years did the Eighth Plan cover?", answer: "1992 to 1997" },
        { prompt: "Was a Five Year Plan running in 1991?", answer: "No. 1990 to 1992 were annual plans." },
        { prompt: "Which was the last Five Year Plan?", answer: "The Twelfth (2012 to 2017)" },
        { prompt: "An event took place in 2010. Which plan was running?", answer: "The Eleventh (2007 to 2012)" },
      ],
      pyqExampleId: "50aa2af3-7bd0-461f-a67e-898218e768b0",
      traps: [
        {
          title: "Set up is not first batch",
          body: "When a question asks when an institution was set up, use its year of establishment. The year it first admitted students can fall in the next plan.",
        },
        {
          title: "The plan holidays",
          body: "1966 to 1969 and 1990 to 1992 had annual plans, not Five Year Plans. A year in those gaps belongs to no numbered plan.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhein-institutions",
      name: "National councils and institutes after 1947",
      intuition:
        "The research councils came one after another in the 1960s and 1970s; learn them as a sequence.",
      definition:
        "- **Indian Institute of Advanced Study**, Shimla (1965): a residential centre for advanced research, in the former Viceregal Lodge.\n" +
        "- **Research councils:** Indian Council of Social Science Research (**ICSSR**, 1969), Indian Council of Historical Research (**ICHR**, 1972), Indian Council of Philosophical Research (**ICPR**, 1977).\n" +
        "- **National Council of Rural Institutes** (NCRI, 1995): promotes rural higher education on Gandhian lines.\n" +
        "- **National Institutes of Technology:** the Regional Engineering Colleges were upgraded and renamed NITs, with deemed university status, from 2002, after the review committee chaired by **R. A. Mashelkar**.\n" +
        "- **B. R. Ambedkar** founded the People's Education Society in 1945, which set up **Siddharth College**, Mumbai (1946) and **Milind College**, Aurangabad (1950).",
      table: {
        columns: ["Institution", "Founded", "Note"],
        rows: [
          { cells: ["Indian Institute of Advanced Study, Shimla", "1965", "Advanced research centre"] },
          { cells: ["ICSSR", "1969", "Social science research"] },
          { cells: ["ICHR", "1972", "Historical research"] },
          { cells: ["ICPR", "1977", "Philosophical research"] },
          { cells: ["NCRI", "1995", "Rural higher education"] },
          {
            cells: ["National Institutes of Technology", "From 2002", "Former Regional Engineering Colleges"],
            pyqExampleId: "fb3d827e-bbb9-4871-b098-cca1e890335f",
            noteAmber: "27 August 2024, Shift 1: the Mashelkar Committee's recommendation.",
          },
          {
            cells: ["Siddharth College, Mumbai", "1946", "People's Education Society (Ambedkar)"],
            pyqExampleId: "b1c2e492-94c3-47f9-af9e-2937fcecc39d",
            noteAmber: "21 August 2024, Shift 1: with Milind College and Khalsa College, Mumbai.",
          },
          { cells: ["Milind College, Aurangabad", "1950", "People's Education Society (Ambedkar)"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "B. R. Ambedkar founded the People's Education Society in 1945. Name the two colleges it set up and their cities.",
        steps: [
          "The first, in 1946, was in Mumbai: Siddharth College.",
          "The second, in 1950, was in Aurangabad: Milind College.",
        ],
        answer: "Siddharth College, Mumbai and Milind College, Aurangabad",
      },
      practiceSet: [
        { prompt: "What were the NITs called before 2002?", answer: "Regional Engineering Colleges" },
        { prompt: "Who chaired the committee that recommended making them NITs?", answer: "R. A. Mashelkar" },
        { prompt: "In which city is the Indian Institute of Advanced Study?", answer: "Shimla" },
        { prompt: "Which council funds research in philosophy?", answer: "The Indian Council of Philosophical Research (ICPR)" },
      ],
      pyqExampleId: "bc614a5e-7a0b-4272-b320-34cd4cd9d4ca",
      traps: [
        {
          title: "Social science, then history, then philosophy",
          body: "The councils came in that order: ICSSR, ICHR, ICPR. IIAS Shimla is older than all three, and NCRI is far younger.",
        },
        {
          title: "NIT is not a new college",
          body: "The NITs did not start from scratch; they are the old Regional Engineering Colleges, upgraded and renamed.",
        },
      ],
    },
  ],
};

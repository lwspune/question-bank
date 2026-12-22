import type { SubtopicNote } from "@/app/notes/_types";

export const UGN_HE_POLICIES_NOTE: SubtopicNote = {
  subtopicName: "Policies, governance and administration",
  title: "Policies, governance and administration",
  oneLineDefinition:
    "NEP 2020 and its credit framework, the bodies that regulate, fund and accredit higher education, the Constitution's education articles, the foreign-campus rules, and the Knowledge Commission's plan.",
  whyItMatters:
    "31 questions, from sixteen of the 20 shifts, the largest page of the chapter. Eleven are on NEP 2020 alone: the four verticals of HECI, multidisciplinary universities and knowledge hubs, the teacher at the centre, the global citizen, Indian Sign Language, humanities with STEM and the new degrees it names. Others ask for NCrF credit levels and the APAAR student ID, the roles of NAAC, ICSSR and other councils, deemed universities, the education articles of the Constitution, the UGC's rules for foreign campuses, and the Knowledge Commission's targets.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ugnhepo-nep",
      name: "NEP 2020 and higher education",
      intuition:
        "NEP 2020 wants fewer, larger, multidisciplinary institutions, one light regulator, and learners who are rooted in India and at home in the world.",
      definition:
        "- The **National Education Policy 2020**, drafted by a committee under K. Kasturirangan, replaced the National Policy on Education of 1986.\n" +
        "- **Vision:** education rooted in Indian values that makes every learner a **truly global citizen**. The **teacher must be at the centre** of the fundamental reforms.\n" +
        "- **Quality** rests on **curriculum, pedagogy and continuous assessment**.\n" +
        "- **Structure:** end the fragmentation of higher education. Move to large **multidisciplinary universities, colleges and HEI clusters (knowledge hubs)** of 3,000 or more students, with at least one large multidisciplinary institution in or near every district by 2030. The **affiliating system is phased out over 15 years**: every college grows into an **autonomous degree-granting college** or becomes part of a university.\n" +
        "- **Learning:** holistic, multidisciplinary education with **rigorous specialisation** in chosen fields; the humanities and arts **integrated with STEM**; a gross enrolment ratio of **50 per cent by 2035**.\n" +
        "- **Regulation:** one **Higher Education Commission of India (HECI)** with four verticals: **NHERC** (regulation), **NAC** (accreditation), **HEGC** (funding) and **GEC** (standard setting).\n" +
        "- **Language and culture:** **Indian Sign Language** to be standardised across the country; new programmes and degrees in Translation and Interpretation, Art and Museum Administration, Archaeology, Artefact Conservation, Graphic Design and Web Design.\n" +
        "- **Funding:** public spending on education to reach **6 per cent of GDP**.",
      table: {
        columns: ["Idea", "What NEP 2020 says"],
        rows: [
          { cells: ["HECI", "Four verticals: NHERC, NAC, HEGC, GEC"] },
          {
            cells: ["The teacher", "At the centre of the fundamental reforms"],
            pyqExampleId: "58ea2281-c688-4014-a0cc-e08bfd780e74",
            noteAmber: "29 August 2024, Shift 2.",
          },
          {
            cells: ["Institutions", "Large multidisciplinary universities and HEI clusters, not single-stream ones"],
            pyqExampleId: "ec5e6a70-c03b-4a57-ab64-df30fdec344c",
            noteAmber: "4 September 2024, Shift 2.",
          },
          { cells: ["Affiliation", "Phased out in 15 years; colleges become autonomous"] },
          {
            cells: ["Humanities", "Integrated with science, technology, engineering and mathematics"],
            pyqExampleId: "d5a648a1-c84c-415f-b414-36009a452119",
            noteAmber: "21 August 2024, Shift 1.",
          },
          {
            cells: ["New degrees", "Art and Museum Administration, Graphic Design, Web Design and others"],
            pyqExampleId: "047094d2-4c9e-4ef7-8deb-e54dba7ec729",
            noteAmber: "4 September 2024, Shift 1: Logic and Development Communication are not in the list.",
          },
          {
            cells: ["Indian Sign Language", "To be standardised across the country"],
            pyqExampleId: "507e5a6f-d704-4dda-947a-c11671a0654b",
            noteAmber: "27 August 2024, Shift 1.",
          },
          { cells: ["Quality", "Curriculum, pedagogy and continuous assessment"] },
          { cells: ["Enrolment", "A gross enrolment ratio of 50 per cent by 2035"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A district has only small single-subject colleges of a few hundred students each. What does NEP 2020 want in their place, and how large?",
        steps: [
          "NEP 2020 ends single-stream fragmentation and moves to multidisciplinary institutions or clusters.",
          "Each should have 3,000 or more students, with at least one such institution in or near every district.",
        ],
        answer: "A large multidisciplinary institution or HEI cluster of 3,000 or more students",
      },
      practiceSet: [
        { prompt: "Over how many years does NEP 2020 phase out the affiliating system?", answer: "15 years" },
        { prompt: "What gross enrolment ratio does NEP 2020 aim for, and by when?", answer: "50 per cent by 2035" },
        { prompt: "What share of GDP does NEP 2020 want for public spending on education?", answer: "6 per cent" },
        { prompt: "Which three things does NEP 2020 tie the quality of education to?", answer: "Curriculum, pedagogy and continuous assessment" },
      ],
      pyqExampleId: "b8bfb10a-53eb-4301-93b1-fada384cbbcc",
      traps: [
        {
          title: "Specialisation is not the enemy",
          body: "NEP 2020 wants holistic education with rigorous specialisation in a chosen field. What it rejects is science-only learning, fragmented research and walls between the humanities and the sciences.",
        },
        {
          title: "No Open Learning Council",
          body: "HECI has exactly four verticals: NHERC, NAC, HEGC and GEC. Any fifth council in the list is a distractor.",
        },
        {
          title: "Knowledge hubs, not corporate clusters",
          body: "NEP 2020 speaks of HEI clusters and knowledge hubs. Corporate clusters, online universities and fragmented universities are not its aims.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhepo-credits",
      name: "Credit levels and the student ID",
      intuition:
        "Each completed year of study lifts a student half a level on the credit framework, from level 4 at Class 12 to level 8 at the Ph.D.",
      definition:
        "- The **National Credit Framework (NCrF)** puts school, higher and vocational education on one scale of **credit levels**. Class 12 ends at level 4; each year of undergraduate study adds half a level.\n" +
        "- The **Academic Bank of Credits (ABC)** stores the credits a student earns, so that she can leave and re-enter a programme (multiple entry and exit).\n" +
        "- **APAAR** (**Automated Permanent Academic Account Registry**) is a lifelong student ID, promoted as **\"One Nation, One Student ID\"**. It is linked to the ABC and DigiLocker. It is not Aadhaar, PAN or a voter ID.",
      table: {
        columns: ["Qualification", "NCrF level"],
        rows: [
          { cells: ["Class 12", "4"] },
          { cells: ["One-year undergraduate certificate", "4.5"] },
          { cells: ["Two-year undergraduate diploma", "5"] },
          { cells: ["Three-year bachelor's degree", "5.5"] },
          { cells: ["Four-year bachelor's degree (honours or research)", "6"] },
          { cells: ["Master's degree", "6.5 to 7"] },
          {
            cells: ["Ph.D.", "8"],
            pyqExampleId: "4c4afa00-0d75-488d-bb9e-fb1d99e930fc",
            noteAmber: "23 August 2024, Shift 1.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A student leaves a four-year undergraduate programme after two years with a diploma. At which NCrF level does she leave?",
        steps: [
          "Class 12 is level 4.",
          "Each undergraduate year adds half a level: two years give 4 + 0.5 + 0.5 = 5.",
        ],
        answer: "Level 5",
      },
      practiceSet: [
        { prompt: "What does APAAR stand for?", answer: "Automated Permanent Academic Account Registry" },
        { prompt: "Which NCrF level does a four-year honours degree reach?", answer: "Level 6" },
        { prompt: "Where are a student's credits stored so she can leave and re-enter a programme?", answer: "The Academic Bank of Credits (ABC)" },
        { prompt: "At which NCrF level does Class 12 end?", answer: "Level 4" },
      ],
      pyqExampleId: "e42910ac-2eb1-48ae-ad38-76e03bda374d",
      traps: [
        {
          title: "Three years is 5.5, four years is 6",
          body: "The three-year bachelor's degree and the four-year honours degree sit half a level apart. Count the years from level 4 before choosing.",
        },
        {
          title: "APAAR is not Aadhaar",
          body: "Aadhaar, PAN and the voter ID are general identity documents. The one-nation student ID is APAAR.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhepo-bodies",
      name: "Regulators, research councils and institutions",
      intuition:
        "Ask of each body: does it give grants, set standards, accredit, or fund research? And is it public or private?",
      definition:
        "- **UGC** (began 1953, statutory under the UGC Act 1956): grants and standards for universities. Under **Section 3** of that Act the Centre, on the UGC's advice, may declare an institution **deemed to be a university**.\n" +
        "- **AICTE** (1945; statutory in 1987) for technical education; **NCTE** (1973; statutory under an Act of 1993) for teacher education. The **Bar Council of India** (Advocates Act, 1961) regulates legal education and opposed bringing it under the proposed **NCHER**.\n" +
        "- The National Policy on Education 1986 named the **UGC, the AICTE, the ICAR and the Indian Medical Council** as the bodies to shape the national system at the higher level.\n" +
        "- **NAAC** (1994, Bengaluru) assesses and accredits institutions. Its **five core values**: contributing to national development, fostering global competencies among students, inculcating a value system among students, promoting the use of technology, and the quest for excellence.\n" +
        "- **ICSSR** (1969) promotes social science research through fellowships and scholarships and by funding research journals and institutions. **ICAR**, **ICHR** and **ICMR** are public funders of agricultural, historical and medical research; the Tata Trusts and the Population Foundation of India are private.\n" +
        "- Under the **Department of Higher Education**: IIAS Shimla, NIEPA (New Delhi) and the Rashtriya Sanskrit Vidyapeetha, Tirupati. **NIFT** is under the Ministry of Textiles and the **National Institute of Design** under the Ministry of Commerce and Industry.",
      table: {
        columns: ["Body", "Set up", "Role"],
        rows: [
          {
            cells: ["UGC", "1953; statutory 1956", "Grants and standards for universities"],
            pyqExampleId: "2b4090d6-8a80-49cb-bed6-e1f8f0d2fdcf",
            noteAmber: "3 September 2024, Shift 1: NPE 1986 named the UGC, AICTE and ICAR, not UNESCO or UNDP.",
          },
          { cells: ["AICTE", "1945; statutory 1987", "Technical education"] },
          { cells: ["NAAC", "1994, Bengaluru", "Assessment and accreditation"] },
          {
            cells: ["ICSSR", "1969", "Promotes social science research; fellowships and grants to journals"],
            pyqExampleId: "0d87fc4e-c984-409d-acd7-493f6ce3b20c",
            noteAmber: "2 September 2024, Shift 2.",
          },
          {
            cells: ["ICAR, ICHR, ICMR", "Government councils", "Public funding for research"],
            pyqExampleId: "d979f054-04ed-4190-b8ea-15205811f411",
            noteAmber: "27 August 2024, Shift 2: Tata Trusts and the Population Foundation of India are not public.",
          },
          {
            cells: ["Deemed-to-be university", "Section 3, UGC Act 1956", "Status given by the Centre on the UGC's advice"],
            pyqExampleId: "32a2bf54-34ca-4522-8ed4-1bf26d6dd968",
            noteAmber: "2 September 2024, Shift 1: Gandhigram Rural Institute is deemed; Nagaland University and Guru Ghasidas are central.",
          },
          {
            cells: ["IIAS, NIEPA, Rashtriya Sanskrit Vidyapeetha", "Department of Higher Education", "NIFT and NID belong to other ministries"],
            pyqExampleId: "4fbfcedc-8834-4b89-bfb8-e564d9f9e6f7",
            noteAmber: "27 August 2024, Shift 1.",
          },
          {
            cells: ["Bar Council of India", "Advocates Act, 1961", "Regulates legal education; opposed NCHER"],
            pyqExampleId: "07979c39-5d5f-4a65-aecc-43409ccb5f26",
            noteAmber: "28 August 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A university wants to know which body will accredit it and which will give it grants. Name both.",
        steps: [
          "Assessment and accreditation of institutions is NAAC's work.",
          "Grants and standards for universities come from the UGC.",
        ],
        answer: "NAAC accredits; the UGC gives grants",
      },
      practiceSet: [
        { prompt: "Which section of the UGC Act lets the Centre declare an institution deemed to be a university?", answer: "Section 3" },
        { prompt: "Under which ministry does NIFT come?", answer: "The Ministry of Textiles" },
        { prompt: "In which city is NAAC based?", answer: "Bengaluru" },
        { prompt: "In which year did the AICTE become a statutory body?", answer: "1987" },
      ],
      pyqExampleId: "d05db966-5ed0-40aa-ae18-c8df653c31fc",
      traps: [
        {
          title: "Private trusts are not public funders",
          body: "ICAR, ICHR and ICMR are government councils. The Tata Trusts and the Population Foundation of India fund research too, but they are private.",
        },
        {
          title: "NAAC's values are about quality",
          body: "Religious education, total privatisation and national protocols are not NAAC core values. Global competencies, technology and the quest for excellence are.",
        },
        {
          title: "International bodies have no role",
          body: "UNESCO and UNDP were given no part in shaping India's national system under NPE 1986; the national bodies were.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhepo-legal",
      name: "The Constitution and the foreign-campus rules",
      intuition:
        "Each education article protects one group or one right; learn the number with the group.",
      definition:
        "- **Article 15(3):** special provisions for women and children, the basis for women's education. Article 15 sits in Part III, Fundamental Rights.\n" +
        "- **Article 21A** (86th Amendment, 2002): free and compulsory education for children of 6 to 14.\n" +
        "- **Article 28:** no religious instruction in institutions wholly maintained by the State (secular education).\n" +
        "- **Article 29:** protects the language, script and culture of minorities; no citizen may be denied admission to a state-aided institution on grounds of religion, race, caste or language. **Article 30:** minorities may set up and run educational institutions of their choice.\n" +
        "- **Article 45:** early childhood care and education up to six years. **Article 46:** the educational and economic interests of Scheduled Castes, Scheduled Tribes and weaker sections. **Article 350A:** instruction in the mother tongue at the primary stage.\n" +
        "- The **42nd Amendment** (1976) moved education from the State List to the **Concurrent List**.\n" +
        "- **Foreign campuses:** under the UGC regulations of 2023, a foreign university may set up a campus in India if it ranks in the **top 500 overall**, or in the **top 500 in a subject**, or has **outstanding expertise in a particular area**. **Deakin University** of Australia was the first to open a campus in GIFT City, Gujarat.",
      table: {
        columns: ["Provision", "What it says"],
        rows: [
          { cells: ["Article 15(3)", "Special provisions for women and children"] },
          { cells: ["Article 21A", "Free and compulsory education from 6 to 14"] },
          { cells: ["Article 28", "No religious instruction in wholly State-run institutions"] },
          { cells: ["Article 29", "Minorities' language, script and culture; no denial of admission"] },
          { cells: ["Article 30", "Minorities may set up and run educational institutions"] },
          { cells: ["Article 45", "Early childhood care and education up to six"] },
          { cells: ["Article 46", "Educational interests of SCs, STs and weaker sections"] },
          { cells: ["Article 350A", "Mother tongue at the primary stage"] },
          { cells: ["42nd Amendment (1976)", "Education moved to the Concurrent List"] },
          {
            cells: ["UGC foreign-campus rules (2023)", "Top 500 overall, top 500 in a subject, or outstanding expertise"],
            pyqExampleId: "eb342746-47ee-4357-b1b6-9cb11a4157f8",
            noteAmber: "21 August 2024, Shift 2: no rule on factory investment or an all-Indian staff.",
          },
          {
            cells: ["GIFT City, Gujarat", "Deakin University, the first foreign campus there"],
            pyqExampleId: "ab1ad7fb-bf73-40ab-b1ab-979fd7dbfbcd",
            noteAmber: "4 September 2024, Shift 2.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A minority community wants to open and run its own college. Which Article protects this right?",
        steps: [
          "Article 29 protects culture and admission; it does not speak of setting up institutions.",
          "The right to establish and administer institutions is in Article 30.",
        ],
        answer: "Article 30",
      },
      practiceSet: [
        { prompt: "Which Article provides for instruction in the mother tongue at the primary stage?", answer: "Article 350A" },
        { prompt: "Which amendment moved education to the Concurrent List, and when?", answer: "The 42nd Amendment, 1976" },
        { prompt: "Which Article covers early childhood care and education up to six years?", answer: "Article 45" },
        { prompt: "Which Article protects the educational interests of Scheduled Castes and Scheduled Tribes?", answer: "Article 46" },
      ],
      pyqExampleId: "796ea6fd-6d4e-4801-a0bc-b570ecd9cd4d",
      traps: [
        {
          title: "Article 29 or Article 30",
          body: "Article 29 protects a minority's culture and bars denial of admission; Article 30 gives the right to set up institutions. Read which of the two the item describes.",
        },
        {
          title: "Expertise also qualifies",
          body: "A foreign university need not be in the top 500 if it has outstanding expertise in a particular area. Investment in industry and an all-Indian staff are not conditions.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ugnhepo-nkc",
      name: "The National Knowledge Commission and other reports",
      intuition:
        "The Knowledge Commission asked for many more universities, fifty new model ones without affiliated colleges, and one independent regulator.",
      definition:
        "- The **National Knowledge Commission** (2005 to 2009), chaired by **Sam Pitroda**, advised the Prime Minister.\n" +
        "- For higher education it recommended a gross enrolment ratio of **at least 15 per cent by 2015**, about **1,500 universities** across the country, up to **50 National Universities** as models of excellence, and an **Independent Regulatory Authority for Higher Education (IRAHE)**.\n" +
        "- It criticised the **affiliating system**, so its national universities were to be **unitary**, without affiliated colleges, but publicly funded, with teaching departments and links to industry.\n" +
        "- The **Yash Pal Committee** (2009) proposed one overarching regulator, the **National Commission for Higher Education and Research (NCHER)**, in place of bodies such as the UGC, AICTE and NCTE.\n" +
        "- Match items often mix eras: the **Council of Education** (Bengal) sought a university in Bengal; the **Hunter Commission** (1882) favoured grants-in-aid for colleges and gradual withdrawal of the government from running them; the **Kothari Commission** (1964 to 1966) sought better teaching at university level.",
      table: {
        columns: ["Body", "Recommendation the papers ask"],
        rows: [
          {
            cells: ["National Knowledge Commission", "Gross enrolment ratio of at least 15 per cent by 2015"],
            pyqExampleId: "18c46162-ca4f-41f7-a35f-721669bb2f73",
            noteAmber: "2 September 2024, Shift 2.",
          },
          { cells: ["National Knowledge Commission", "About 1,500 universities; 50 National Universities"] },
          { cells: ["National Knowledge Commission", "An independent regulator, IRAHE"] },
          { cells: ["Yash Pal Committee (2009)", "One overarching regulator, NCHER"] },
          {
            cells: ["Council of Education, Bengal", "A university in Bengal"],
            pyqExampleId: "93d9b969-01c0-4455-9cd9-4a84719b104b",
            noteAmber: "28 August 2024, Shift 1: matched with the Knowledge Commission, Hunter and Kothari.",
          },
          { cells: ["Hunter Commission (1882)", "Grants-in-aid for colleges"] },
          { cells: ["Kothari Commission (1964 to 1966)", "Better teaching at university level"] },
        ],
      },
      selfCheckExample: {
        prompt: "Who chaired the National Knowledge Commission, and to whom did it report?",
        steps: [
          "The commission of 2005 to 2009 was chaired by Sam Pitroda.",
          "It was set up as an advisory body to the Prime Minister.",
        ],
        answer: "Sam Pitroda; the Prime Minister",
      },
      practiceSet: [
        { prompt: "Which committee of 2009 proposed one overarching regulator for higher education?", answer: "The Yash Pal Committee" },
        { prompt: "What was that overarching regulator to be called?", answer: "The National Commission for Higher Education and Research (NCHER)" },
        { prompt: "What regulator did the Knowledge Commission propose?", answer: "The Independent Regulatory Authority for Higher Education (IRAHE)" },
        { prompt: "About how many universities did the Knowledge Commission want India to have?", answer: "About 1,500" },
      ],
      pyqExampleId: "33421aa6-0db4-4ac1-b2b0-61295d2f83f6",
      traps: [
        {
          title: "15 by 2015, 50 by 2035",
          body: "A 15 per cent enrolment ratio by 2015 is the Knowledge Commission's target. A 50 per cent ratio by 2035 is NEP 2020's. Do not swap them.",
        },
        {
          title: "Unitary, not unfunded",
          body: "The national universities were to have no affiliated colleges. They were still to have public funding, teaching departments and links with industry.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FE_PRACTISED_NOTE: SubtopicNote = {
  subtopicName: "How is Federalism Practised",
  title: "Federalism in Practice: Linguistic States, Language Policy and Centre-State Ties",
  oneLineDefinition:
    "Good constitutional rules were not enough: democratic politics made Indian federalism work through linguistic states, a careful language policy and changing Centre-State ties.",
  whyItMatters:
    "16 questions. Fifteen came from board papers: three in 2023, five in 2024, five in 2025 and two in 2026. The board asked about linguistic states, the Eighth Schedule and scheduled languages, the 2011 Census figures and how the Constitution accommodates diversity, many of them as parts of source based sets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfe-linguistic-states",
      name: "Linguistic states: the first test",
      intuition:
        "People wanted to live in a state that spoke their tongue. Some leaders feared the country would break apart. It did the opposite.",
      definition:
        "- **First major test** for democratic politics: making states on the basis of language.\n" +
        "- Leaders including Gandhiji had promised new provinces based on language once freedom came. The report of the **States Reorganisation Commission** was put into effect on **1 November 1956**.\n" +
        "- Boundaries were redrawn so that people speaking one language could live in one state. Some states, such as **Nagaland, Uttarakhand and Jharkhand**, were made for differences of culture, ethnicity or geography.\n" +
        "- **Fear:** national leaders thought it could break the country, and the Central Government held back for a while.\n" +
        "- **Result:** the country became more united and administration became easier.",
      formula: {
        label: "Cause and effect",
        latex: "\\text{Demand for language states} \\rightarrow \\text{Fear of break up} \\rightarrow \\text{States made} \\rightarrow \\text{More unity, easier rule}",
      },
      authoredExample: {
        prompt: "How can being loyal to a language state and loyal to India go together? Explain with one example. (3 marks)",
        steps: [
          "A person can feel at home in a state that works in their language.",
          "That respect removes a cause of grievance against the nation.",
          "Example: one can be Tamil and Indian at the same time, without conflict between the two.",
        ],
        answer: "A state in one's own language builds trust in the country, so both loyalties strengthen each other",
      },
      pyqExampleId: "3055dcb1-1cd0-434a-ae91-65181cca7b06",
      selfCheckExample: {
        prompt: "Were all new states made on the basis of language? Give one example to support your reply.",
        steps: [
          "Most changes followed language, but not all.",
          "Jharkhand is one made on other differences.",
        ],
        answer: "No. States such as Nagaland, Uttarakhand and Jharkhand reflect culture, ethnicity or geography",
      },
      practiceSet: [
        { prompt: "On which date was the report of the States Reorganisation Commission implemented?", answer: "1 November 1956" },
        { prompt: "Who feared that language states would break up the country?", answer: "Some national leaders" },
        { prompt: "Besides unity, what else became easier with language states?", answer: "Administration" },
      ],
      traps: [
        {
          title: "Saying language states weakened federalism",
          body: "A statement that they weakened the federal structure is false. They have made the country more united.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfe-language-policy",
      name: "Language policy and the Eighth Schedule",
      intuition:
        "India chose to make room for many languages and to push none. Keep the figures and the names of scheduled languages ready.",
      definition:
        "- **No national language:** the Constitution gave that status to no language. **Hindi** was identified as the official language.\n" +
        "- **Scheduled Languages:** 22 languages listed in the Eighth Schedule. The rest are non-Scheduled.\n" +
        "- **Exams:** a candidate for Central Government posts may take the exam in any Scheduled Language.\n" +
        "- **English:** its official use was to end in 1965, but non-Hindi states wanted it to stay (the movement turned violent in Tamil Nadu), so it continues along with Hindi.\n" +
        "- **States** have their own official languages. Promoting Hindi does not mean imposing it.\n" +
        "- Languages borrow words and stories from each other and many people know more than one, which helps tie the country together.",
      table: {
        columns: ["Item", "Figure or fact", "Note"],
        rows: [
          { cells: ["Census of 2011", "More than 1300 mother tongues", "Grouped under major languages"] },
          { cells: ["Major languages after grouping", "121", "Bhojpuri, Magadhi and Rajasthani counted under Hindi"] },
          { cells: ["Scheduled Languages", "22", "Includes Odia, Nepali and Tamil"], pyqExampleId: "428ec857-090d-451f-b69f-0c61eed519c5", noteAmber: "Board 2024 and 2025 asked which language is scheduled." },
          { cells: ["Hindi as mother tongue", "About 44 per cent in 2011", "The policy passage rounds it to about 40"] },
          { cells: ["English as mother tongue", "0.02 per cent", "Another 11 per cent knew it as a second or third language"] },
        ],
        caption: "Bhojpuri, Magadhi, Rajasthani, Haryanvi and Garhwali are not Scheduled Languages.",
      },
      pyqExampleId: "a046595a-9516-4d59-98b2-ed8c9bfff367",
      selfCheckExample: {
        prompt: "Sri Lanka gave one language the top place. Name two things India did differently.",
        steps: [
          "India gave no language national status.",
          "It recognised other languages in the Eighth Schedule and let states use their own.",
        ],
        answer: "No national language, and protection for many languages including state official languages",
      },
      practiceSet: [
        { prompt: "What is the official language of the Union?", answer: "Hindi, with English continuing alongside it" },
        { prompt: "Which state saw a violent movement over keeping English?", answer: "Tamil Nadu" },
        { prompt: "What are languages not listed in the Eighth Schedule called?", answer: "Non-Scheduled Languages" },
        { prompt: "Is Hindi the national language of India?", answer: "No. No language has that status" },
      ],
      traps: [
        {
          title: "Calling Hindi the national language",
          body: "Hindi is the official language. The Constitution named no national language.",
        },
        {
          title: "Mixing up major languages and Scheduled Languages",
          body: "Major languages are the Census grouping of mother tongues. Scheduled Languages are only those in the Eighth Schedule, a much smaller set.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-diversity",
      name: "Accommodating social diversity",
      intuition:
        "A question on diversity wants three headings: language, religion and weaker sections. Give one constitutional step under each.",
      definition:
        "- **Language:** no national language, 22 Scheduled Languages, linguistic states.\n" +
        "- **Religion:** India has no official religion; people may follow any faith.\n" +
        "- **Weaker sections:** seats are reserved in elected bodies, which gives them a share in power.\n" +
        "- **Positions on the language policy:** you may support that accommodation strengthened unity, using the Sri Lanka contrast, or give a reasoned case for another view. Always add an argument **and** an example.",
      formula: {
        label: "Three headings",
        latex: "\\text{Language} + \\text{Religion} + \\text{Weaker sections} \\rightarrow \\text{Unity with diversity}",
      },
      authoredExample: {
        prompt: "\"The flexibility of Indian leaders over language saved the country from trouble.\" Justify with two points. (3 marks)",
        steps: [
          "When non-Hindi states asked for English to continue after 1965, the Central Government agreed.",
          "Promotion of Hindi was not turned into forcing it on states that speak other languages.",
          "So no large group felt that another was ruling it through language, unlike in Sri Lanka.",
        ],
        answer: "Listening to demands and not imposing Hindi kept the country together",
      },
      pyqExampleId: "076dceef-8477-4f17-a22f-9c3037413f5d",
      selfCheckExample: {
        prompt: "What did India do instead of making one religion official?",
        steps: [
          "No religion was given official status.",
          "Citizens are free to practise the faith they choose.",
        ],
        answer: "It gave no religion official status and left everyone free to follow any faith",
      },
      practiceSet: [
        { prompt: "Which arrangement keeps seats in elected bodies for weaker sections?", answer: "Reservation of seats" },
        { prompt: "What did India's policy on Hindi avoid doing to non-Hindi states?", answer: "Imposing Hindi on them" },
      ],
      traps: [
        {
          title: "A position without an example",
          body: "The textbook question asks for both an argument and an example. An opinion alone earns little.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-centre-state",
      name: "Centre-State relations after 1990",
      intuition:
        "Rules on paper work only as well as the parties that run them. Coalitions and a court ruling made the states stronger.",
      definition:
        "- For a long time the **same party** ruled at the Centre and in most states, and states did not use their rights as autonomous units.\n" +
        "- Where a rival party ruled a state, the Centre often **misused the Constitution** to dismiss it, which went against the spirit of federalism.\n" +
        "- **After 1990:** regional parties rose, and **coalition governments** began at the Centre because no single party had a clear majority in the Lok Sabha.\n" +
        "- A major **Supreme Court judgement** made arbitrary dismissal of state governments hard.\n" +
        "- Federal power sharing is now more effective than in the early years.",
      formula: {
        label: "The shift",
        latex: "\\text{One party everywhere} \\rightarrow \\text{Regional parties and coalitions} \\rightarrow \\text{Stronger states}",
      },
      authoredExample: {
        prompt: "Why did coalition governments at the Centre help the states? Explain. (2 marks)",
        steps: [
          "No single national party had a majority, so it needed regional partners.",
          "Partners had to be listened to, which built respect for the autonomy of state governments.",
        ],
        answer: "National parties needed regional allies, so state interests were respected",
      },
      selfCheckExample: {
        prompt: "What did the Supreme Court judgement change about state governments?",
        steps: [
          "Earlier the Centre could dismiss rival state governments often.",
          "The judgement made such arbitrary dismissal difficult.",
        ],
        answer: "It became hard for the Centre to dismiss state governments arbitrarily",
      },
      practiceSet: [
        { prompt: "What is a government formed by at least two parties together called?", answer: "A coalition government" },
        { prompt: "Around which year did regional parties begin to rise strongly, according to the book?", answer: "After 1990" },
      ],
      traps: [
        {
          title: "Saying coalitions weaken federalism",
          body: "The book says the coalition era strengthened power sharing with states.",
        },
      ],
    },
  ],
};

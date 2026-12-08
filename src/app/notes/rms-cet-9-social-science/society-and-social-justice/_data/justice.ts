import type { SubtopicNote } from "@/app/notes/_types";

export const RMS9_SJ_JUSTICE_NOTE: SubtopicNote = {
  subtopicName: "Society and Justice",
  title: "Society and Social Justice",
  oneLineDefinition:
    "Secularism keeps religion and the State apart, marginalised groups are those pushed to the edge of society, and laws and public schemes exist to give them protection and basic facilities.",
  whyItMatters:
    "All five questions of the chapter are on this page: three on secularism and marginalisation, and two on a law for women and a scheme for rural facilities.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rms9sjju-secularism",
      name: "Secularism and marginalisation",
      intuition:
        "A secular State is like a referee with no team: it does not favour or run any religion, and it steps in only to protect people, including from cruelty done in religion's name. Marginalised groups are those standing at the edge of the field, with less say and fewer chances, and the Constitution has rights meant to pull them back in.",
      definition:
        "- **Secularism** in India: the **separation of religion from the State**. The State does not favour any religion, has no official religion, and keeps a principled distance from all.\n" +
        "- The State may still step in to stop practices that harm people (such as untouchability), and it respects religious customs that harm no one: a **Sikh** wearing a **turban (pugri)**, for example.\n" +
        "- **Marginalisation**: being pushed to the **edge (margin)** of society, with less power, money and opportunity. Groups often marginalised: **Adivasis**, **Dalits**, religious minorities.\n" +
        "- Protection: Fundamental Rights, reservations, and laws such as the **SC and ST (Prevention of Atrocities) Act, 1989**.",
      table: {
        columns: ["Word", "Meaning"],
        rows: [
          { cells: ["Secular", "Not favouring any religion"] },
          { cells: ["Minority", "A community small in number compared with the rest"] },
          { cells: ["Adivasi", "Original inhabitant; tribal people"] },
          { cells: ["Dalit", "Broken: the name used for groups once called untouchable"] },
        ],
      },
      selfCheckExample: {
        prompt: "A government school holds a daily prayer of one religion. Is that in keeping with secularism?",
        steps: ["A State institution must not promote one religion."],
        answer: "No; a State school cannot favour one religion",
      },
      practiceSet: [
        { prompt: "What does the word Adivasi mean?", answer: "Original inhabitant" },
        { prompt: "Which 1989 law protects Dalits and Adivasis from violence?", answer: "SC and ST (Prevention of Atrocities) Act" },
        { prompt: "Does Indian secularism stop the State from banning untouchability?", answer: "No; the State can act against harmful practices" },
        { prompt: "What does marginal mean?", answer: "At the edge, away from the centre" },
      ],
      pyqExampleId: "9172bb0b-4732-4a9f-b535-0ef067043328",
      traps: [
        {
          title: "Respecting all against endorsing all",
          body: "Not favouring any religion is different from supporting every religion. Read the verb in each option carefully.",
        },
        {
          title: "Secular is not anti-religious",
          body: "A secular State does not ban religion or stop people praying; it only keeps the State's power separate from it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rms9sjju-laws",
      name: "Laws and public facilities",
      intuition:
        "Rights on paper need two things to be real: a law that can be enforced, and facilities like roads, water and electricity that everyone can reach. A law has two dates worth knowing, the day Parliament passed it and the day it came into force.",
      definition:
        "- **Protection of Women from Domestic Violence Act**: passed in **2005**, came **into effect in 2006**; covers physical, emotional, sexual and economic abuse at home.\n" +
        "- **Hindu Succession (Amendment) Act, 2005**: daughters get an equal share in family property.\n" +
        "- **Public facilities**: water, sanitation, electricity, public transport, schools and hospitals; the government must provide them because they serve everyone.\n" +
        "- **Bharat Nirman (2005)**: a plan to build **rural infrastructure**: roads, irrigation, houses, drinking water, electricity and telephones. **MGNREGA (2005)**: 100 days of paid work a year for rural households.",
      table: {
        columns: ["Law or scheme", "For"],
        rows: [
          { cells: ["Right to Information Act, 2005", "Getting information from government offices"] },
          { cells: ["MGNREGA, 2005", "100 days of rural paid work"] },
          { cells: ["Right to Education Act, 2009", "Free schooling, 6 to 14 years"] },
          { cells: ["Child Labour Act, 1986", "Banning work by young children"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must the government, not private companies alone, supply drinking water?",
        steps: ["Water is a basic need, and a company sells only to those who can pay."],
        answer: "It is a public facility that every person must get, rich or poor",
      },
      practiceSet: [
        { prompt: "How many days of work does MGNREGA promise each rural household?", answer: "100" },
        { prompt: "Which 2005 law lets a citizen ask a government office for information?", answer: "Right to Information Act" },
        { prompt: "Name two public facilities.", answer: "Water and electricity (also schools, hospitals, transport)" },
        { prompt: "Which law gave daughters an equal share in family property?", answer: "Hindu Succession (Amendment) Act, 2005" },
      ],
      pyqExampleId: "3cf861b1-6f03-48e5-bc90-eacfb64c16dc",
      traps: [
        {
          title: "Passed against came into force",
          body: "A law is passed on one date and enforced on another, sometimes a year later. Read which of the two the question asks for.",
        },
        {
          title: "Schemes with similar names",
          body: "Several schemes launched in 2005 sound alike. Tie each to one word: work, information, building.",
        },
      ],
    },
  ],
};

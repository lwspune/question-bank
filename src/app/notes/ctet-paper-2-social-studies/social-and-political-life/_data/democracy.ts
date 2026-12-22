import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_DEMOCRACY_NOTE: SubtopicNote = {
  subtopicName: "Democracy",
  title: "Democracy",
  oneLineDefinition:
    "In a democracy the people rule through representatives they elect at regular elections, the government must answer to them, and every person is equal before the law.",
  whyItMatters:
    "10 questions, from seven of the eight Paper II papers, the August 2023 paper to the 1 March 2026 paper. The papers ask what limits a government's power, why elections come at fixed intervals, what representative democracy means, what is not a feature of democratic government, what equality before law means, and the struggles (Mandela, the mid-day meal) that made equality real.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspde-elements",
      name: "Key elements of democratic government",
      intuition:
        "In a democracy the government is like a hired captain: the team chooses it, can question it, and can replace it at the next election.",
      definition:
        "- **Representative democracy:** people do not take every decision themselves. They use their **franchise** (the right to vote) to elect **representatives**, so the people take part **indirectly**.\n" +
        "- **Universal adult franchise:** every adult citizen has one vote, whatever their caste, religion, gender, wealth or education.\n" +
        "- **Regular elections** after a fixed term are the main **limit on the government's power**: a government that does not serve the people can be voted out. They keep the government **accountable**, give every party a fresh and equal chance, and open up public debate.\n" +
        "- A democratic government must **explain and defend its actions** to the people. No one, not even the Prime Minister, has **absolute power**.\n" +
        "- Democracy also needs **participation** beyond voting (protests, petitions, the media), a way of **resolving conflicts** peacefully, and **equality and justice**.\n" +
        "- An **alert and vigilant public** keeps a democracy strong.\n" +
        "- India has **single citizenship**, not dual citizenship.\n" +
        "- **Electronic Voting Machines** were used across the country from the 2004 general elections. Using them saved about **1,50,000 trees** that would have been cut to make paper for ballot papers.",
      table: {
        columns: ["Statement", "Feature of democracy?"],
        rows: [
          {
            cells: ["Elections at fixed intervals keep the government accountable, give parties an equal chance and encourage debate", "Yes (not a mere custom)"],
            pyqExampleId: "652b52f8-e6b7-4569-9fd9-1b366ca150ba",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["People exercise their franchise to elect representatives", "Yes"],
            pyqExampleId: "cea67d3d-d49a-4396-9e3f-7a42c1d0e344",
            noteAmber: "Paper II, 8 February 2026.",
          },
          {
            cells: ["The Prime Minister has absolute power", "No"],
            pyqExampleId: "368f49d3-e484-4cb2-8fb6-10336b95002e",
            noteAmber: "Paper II, 7 February 2026: indirect participation and a government that explains itself ARE features.",
          },
          {
            cells: ["An alert and vigilant public is needed", "Yes: it builds a strong democracy, not a monarchy or autocracy"],
            pyqExampleId: "9d1ad104-76f1-4452-8ba7-38302965b907",
            noteAmber: "Paper II, January 2024.",
          },
          {
            cells: ["EVMs save about 1,50,000 trees each general election", "Yes, the benefit the textbook names"],
            pyqExampleId: "dcce490d-6e06-4f08-8942-eb3e9539bf7a",
            noteAmber: "Paper II, 1 March 2026.",
          },
          { cells: ["Democracy makes every citizen wealthy", "No: it promises equality and freedom, not wealth"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a village of 900 voters, the voters choose one person to speak for them in the state assembly instead of all travelling there themselves. What kind of democracy is this?",
        steps: [
          "The voters do not take the decisions themselves; they choose someone to act for them.",
          "Choosing representatives by vote is representative democracy, where people take part indirectly.",
        ],
        answer: "Representative democracy: the people take part indirectly through their vote",
      },
      practiceSet: [
        { prompt: "What does franchise mean?", answer: "The right to vote." },
        { prompt: "Does India give its people dual citizenship?", answer: "No. India has single citizenship." },
        { prompt: "Must a democratic government explain its actions to the people?", answer: "Yes. It must explain and defend them." },
        { prompt: "From which general elections were EVMs used across India?", answer: "The 2004 general elections." },
      ],
      pyqExampleId: "23ffb745-bb17-41d6-9b67-e49cd2668845",
      traps: [
        {
          title: "Indirect participation is of the people",
          body: "In representative democracy it is the PEOPLE who take part indirectly, through their vote. 'Indirect participation of the representatives' misplaces who does what.",
        },
        {
          title: "Pressure groups are not the final check",
          body: "Pressure groups, many parties and protests influence a government, but the regular election is what limits its power, because it can be voted out.",
        },
        {
          title: "Fixed elections are a rule, not a custom",
          body: "An option calling elections at fixed intervals a customary practice is wrong; the Constitution requires them for accountability.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspde-equality",
      name: "Equality before law and struggles for equality",
      intuition:
        "Equality before law means the same rulebook for the rich and the poor, but it does not by itself wipe out the inequality people still face.",
      definition:
        "- **All persons are equal before the law:** everyone, whatever their status, must obey the same laws, and the law cannot discriminate on grounds of **race, religion, caste or gender**. This supports fair opportunities and a life of dignity.\n" +
        "- It does **not** mean inequality has **ceased to exist**; people still face it in daily life.\n" +
        "- Governments work for equality through **laws** and **schemes**. The **mid-day meal scheme** gives children a cooked meal in government schools: children of all castes **eat together**, in many places **Dalit women are employed as cooks**, and more poor children **enrol and stay** in school. This reduces caste prejudice and promotes social justice.\n" +
        "- **Struggles for equality:** in South Africa, **apartheid** separated people by race. **Nelson Mandela** fought it and spent **28 years** in prison.",
      table: {
        columns: ["Claim", "True or false"],
        rows: [
          {
            cells: ["The mid-day meal makes all castes eat together, employs Dalit cooks, raises enrolment and cuts dropouts", "True: all four explain its effect on caste prejudice"],
            pyqExampleId: "27c39291-f14c-491b-99c3-9c2d479a027a",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Mandela was imprisoned for opposing apartheid and racial segregation", "True"],
            pyqExampleId: "a8191d42-be99-4d04-9007-054b19f37482",
            noteAmber: "Paper II, 14 December 2024.",
          },
          { cells: ["Equality before law means inequality no longer exists", "False"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A rich factory owner and a poor farm worker are both caught driving without a licence. What does equality before law say about their punishment?",
        steps: [
          "Both must obey the same law, whatever their wealth.",
          "So the law treats them alike; status gives no exemption.",
        ],
        answer: "The same law applies to both: neither can be treated differently because of status",
      },
      practiceSet: [
        { prompt: "Which scheme gives children a cooked meal in government schools?", answer: "The mid-day meal scheme." },
        { prompt: "Name one way the mid-day meal reduces caste prejudice.", answer: "Children of all castes eat together, or Dalit women are employed as cooks." },
        { prompt: "What was apartheid?", answer: "The system of racial segregation and discrimination in South Africa." },
        { prompt: "For how many years was Nelson Mandela imprisoned?", answer: "28 years." },
      ],
      pyqExampleId: "d120a896-abe7-4e5b-a013-6b1b469f4aa6",
      traps: [
        {
          title: "Equal in law is not equal in life",
          body: "Equality before law is a promise the law keeps; the statement that inequalities have ceased to exist is always the false one.",
        },
        {
          title: "Apartheid, not a king",
          body: "South Africa had no monarchy to oppose. Mandela's struggle was against racial segregation.",
        },
      ],
    },
  ],
};

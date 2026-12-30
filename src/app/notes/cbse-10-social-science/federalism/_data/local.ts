import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_FE_LOCAL_NOTE: SubtopicNote = {
  subtopicName: "Decentralisation in India",
  title: "Decentralisation: Panchayats, Municipalities and the 1992 Amendment",
  oneLineDefinition:
    "Decentralisation means taking power from the Central and State governments and giving it to local government.",
  whyItMatters:
    "32 questions, the biggest page of the chapter. Thirty came from board papers: seven in 2023, nine in 2024, ten in 2025 and four in 2026. The board asked why local government is needed, what the 1992 amendment changed, how rural and urban bodies are built, and what local government has achieved, often through source based sets.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxfe-why-local",
      name: "Why a third tier is needed",
      intuition:
        "The people living on a street know its problems better than an office far away. Let them decide.",
      definition:
        "- **Decentralisation:** power moves from Central and State governments to **local government**.\n" +
        "- India is vast. Some states are as large as countries of Europe and very diverse inside, so two tiers are not enough.\n" +
        "- **Local problems are best settled locally:** people know them, know where money should go and how to manage things.\n" +
        "- At this level people can **take part directly**, building a habit of democratic participation.\n" +
        "- It is the best way to realise **local self government**.\n" +
        "- **Before 1992:** panchayats and municipalities existed but were directly under state governments, elections were irregular, and they had no powers or money of their own.",
      formula: {
        label: "Reasons chain",
        latex: "\\text{Vast and diverse country} \\rightarrow \\text{Local problems} \\rightarrow \\text{Local decisions} \\rightarrow \\text{Participation}",
      },
      authoredExample: {
        prompt: "A village is flooded every monsoon because a small drain is blocked. Use this case to argue for local government. (3 marks)",
        steps: [
          "The villagers know where the water collects and when.",
          "A local body can spend money on the drain without waiting for a distant office.",
          "The villagers can take part in the decision and watch the work, which builds the habit of participation.",
        ],
        answer: "Local people know the problem best, act faster and take part directly",
      },
      pyqExampleId: "7201ac49-84b3-437c-93e8-9b3f7111bfe4",
      selfCheckExample: {
        prompt: "Name two weaknesses of local government before 1992.",
        steps: [
          "Elections were not held regularly.",
          "The bodies had no powers or resources of their own and were under state governments.",
        ],
        answer: "Irregular elections, and no powers or money of their own",
      },
      practiceSet: [
        { prompt: "What is power moving from higher governments to local bodies called?", answer: "Decentralisation" },
        { prompt: "Which principle of democracy does local government realise best?", answer: "Local self government" },
        { prompt: "What habit does direct participation in local decisions build?", answer: "A habit of democratic participation" },
      ],
      traps: [
        {
          title: "Saying power moves from local to state",
          body: "Decentralisation goes downwards: from Central and State governments to local bodies.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-1992",
      name: "What the 1992 amendment did",
      intuition:
        "Five words bring back all five changes: elections, reservation, women, commission, sharing.",
      definition:
        "- **Regular elections** to local bodies became compulsory.\n" +
        "- **Seats and posts of heads** are reserved for Scheduled Castes, Scheduled Tribes and Other Backward Classes.\n" +
        "- At least **one third** of all positions are reserved for **women**.\n" +
        "- An independent **State Election Commission** in each state conducts panchayat and municipal elections.\n" +
        "- State governments must **share some powers and revenue** with local bodies. How much varies from state to state.",
      formula: {
        label: "Five changes",
        latex: "\\text{Elections} \\mid \\text{Reservation} \\mid \\text{Women (at least one third)} \\mid \\text{State Election Commission} \\mid \\text{Sharing}",
      },
      authoredExample: {
        prompt: "A town council of 30 members is elected. What is the least number of seats that must go to women? (1 mark)",
        steps: [
          "At least one third of all positions are reserved for women.",
          "One third of 30 is 10.",
        ],
        answer: "10 seats",
      },
      pyqExampleId: "12b07150-aa27-484f-9c6e-ace140aef449",
      selfCheckExample: {
        prompt: "Who runs the elections of a panchayat, and is this body tied to the state government's wishes?",
        steps: [
          "A State Election Commission in each state conducts them.",
          "It is set up as an independent institution.",
        ],
        answer: "The State Election Commission, which is an independent body",
      },
      practiceSet: [
        { prompt: "In which year was the third tier made stronger by amending the Constitution?", answer: "1992" },
        { prompt: "What fraction of local body positions, at the least, is reserved for women?", answer: "One third" },
        { prompt: "Name the two things state governments must share with local bodies.", answer: "Some powers and revenue" },
      ],
      traps: [
        {
          title: "Writing two thirds for women",
          body: "The reservation for women is at least one third. An option saying two thirds is wrong.",
        },
        {
          title: "Using the Election Commission of India",
          body: "Panchayat and municipal elections are conducted by the State Election Commission.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxfe-structure",
      name: "Rural and urban local bodies",
      intuition:
        "Villages climb from gram panchayat to samiti to zilla parishad. Towns have a municipality and big cities a corporation.",
      definition:
        "- **Panchayati raj** is the popular name of rural local government.\n" +
        "- A **gram panchayat** is a council of ward members (**panch**) and a president (**sarpanch**), directly elected by all adults of the ward or village. It is the decision making body of the village and works under the overall supervision of the **gram sabha**.\n" +
        "- The gram sabha is all the voters of the village. It must meet at least twice or thrice a year to approve the annual budget and review the panchayat's work.",
      table: {
        columns: ["Body", "Area", "Head or members"],
        rows: [
          { cells: ["Gram panchayat", "A village or group of villages", "Sarpanch and panch"] },
          { cells: ["Panchayat samiti (block or mandal)", "A group of gram panchayats", "Elected by the panchayat members of the area"] },
          { cells: ["Zilla parishad", "All samitis in a district", "Chairperson; MPs, MLAs and officials are also members"] },
          { cells: ["Municipality", "Town", "Municipal chairperson"] },
          { cells: ["Municipal corporation", "Big city", "Mayor"], pyqExampleId: "76fd0058-809d-4fbe-a9dd-2b1d245df10f", noteAmber: "Board 2025 asked how a corporation differs from a municipality." },
        ],
      },
      pyqExampleId: "c3647b17-3e54-4434-b5e9-898245ad8aee",
      selfCheckExample: {
        prompt: "A town grows into a very large city. What kind of body would govern it, and who would be its political head?",
        steps: [
          "Big cities are made into municipal corporations.",
          "The head of a corporation is called the mayor.",
        ],
        answer: "A municipal corporation headed by a mayor",
      },
      practiceSet: [
        { prompt: "Who is the political head of a zilla parishad?", answer: "The chairperson of the zilla parishad" },
        { prompt: "Which body approves the annual budget of the gram panchayat?", answer: "The gram sabha" },
        { prompt: "What are members of a gram panchayat often called?", answer: "Panch" },
        { prompt: "Of the Prime Minister, Governor, Mayor and Sarpanch, who heads a gram panchayat?", answer: "Sarpanch" },
      ],
      traps: [
        {
          title: "Saying the Election Commission selects the panch and sarpanch",
          body: "They are directly elected by the adults of the ward or village.",
        },
        {
          title: "Making a municipal chairperson head of a block",
          body: "A municipal chairperson heads a municipality in a town. The panchayat samiti is a rural body.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxfe-gains",
      name: "Achievements and gaps of local government",
      intuition:
        "A fair answer gives both sides: what has deepened democracy, and what still holds local bodies back.",
      definition:
        "- **Largest experiment:** there are about 36 lakh elected representatives in panchayats and municipalities.\n" +
        "- **Gains:** constitutional status has **deepened democracy** and increased **women's representation and voice**.\n" +
        "- **Gaps:** gram sabhas do not meet regularly, most state governments have not transferred significant powers, and resources are not adequate.\n" +
        "- **Participatory experiments:** in **Porto Alegre** (Brazil) about 20,000 people a year help draw up the city budget. In some areas of **Kerala** ordinary people have helped plan local development.",
      formula: {
        label: "Balanced answer",
        latex: "\\text{Gains} \\ (\\text{democracy, women}) \\; + \\; \\text{Gaps} \\ (\\text{meetings, powers, money})",
      },
      authoredExample: {
        prompt: "\"India is still far from real self government.\" Explain with three points. (3 marks)",
        steps: [
          "Gram sabhas do not meet as often as they should.",
          "Most states have passed little real power to local bodies.",
          "Local bodies lack adequate resources to carry out their work.",
        ],
        answer: "Irregular gram sabha meetings, little real power and too little money",
      },
      pyqExampleId: "6c9a9205-05a1-429e-bdee-cc95eec75f24",
      selfCheckExample: {
        prompt: "In Porto Alegre, buses now run to poor colonies. How did taking part in the budget bring this about?",
        steps: [
          "The city's money cannot be spent only for the colonies of rich people.",
          "People from all areas have a say when the budget is discussed.",
        ],
        answer: "Poorer residents could speak in the budget meetings, so spending reached their areas",
      },
      practiceSet: [
        { prompt: "In which country is Porto Alegre?", answer: "Brazil" },
        { prompt: "Name the Indian state where some areas tried a similar people's planning experiment.", answer: "Kerala" },
        { prompt: "What do local bodies often lack, besides powers?", answer: "Adequate resources" },
      ],
      traps: [
        {
          title: "Calling local government a complete success",
          body: "Balance the gains with the gaps: gram sabhas, powers and resources.",
        },
        {
          title: "Claiming Panchayati Raj began only in 1992",
          body: "Panchayats existed before. The amendment made them stronger and gave them constitutional backing.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_PS_GROUPS_NOTE: SubtopicNote = {
  subtopicName: "Movements and Pressure Groups",
  title: "Movements and Pressure Groups",
  oneLineDefinition:
    "A pressure group is an organisation that tries to influence government policy without seeking power itself, and a movement does the same with a looser organisation and mass participation; neither contests elections to form the government.",
  whyItMatters:
    "4 questions. Three are one-mark MCQs: the name of the 1974 struggle (2024), and in 2025 the state where the Shetkari Sanghatana began and which organisation is not a pressure group. The fourth, a 2026 written answer, asked the main aim of the Narmada Bachao Andolan.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxps-pressure",
      name: "Pressure groups and how they differ from parties",
      intuition:
        "A group of parents meets the principal to ask for a school bus. They do not want to run the school; they only want the school to decide in their favour. A pressure group stands in the same place before the government.",
      definition:
        "- **Pressure group:** an organisation of people with a common occupation, interest or opinion that tries to **influence government policies**. Unlike a party, it does **not try to control or share political power** and does not fight elections to form the government.\n" +
        "- **Sectional interest groups** speak for one section of society: workers, business people, farmers, lawyers, doctors or teachers. Trade unions and business associations are examples. Their main concern is the good of their own members.\n" +
        "- **Public interest (promotional) groups** work for the good of all, not only their members, such as a group against bonded labour. **BAMCEF** (the Backward and Minorities Community Employees Federation) is an example from India.\n" +
        "- **How they influence:** they win public support through campaigns, meetings and petitions; they hold protests and strikes; and they **lobby** the government.\n" +
        "- Many are linked to parties: in India, student organisations and trade unions are often formed by, or close to, a political party.",
      table: {
        columns: ["Organisation", "What it is"],
        rows: [
          {
            cells: ["Indian National Congress", "A political party: it contests elections to form the government"],
            pyqExampleId: "f27fb879-29fd-4108-86c3-1a2d1f736b3b",
            noteAmber: "Board 2025 asked which of four organisations is not a pressure group.",
          },
          { cells: ["All India Trade Union Congress", "A trade union of workers: a sectional pressure group"] },
          { cells: ["Akhil Bharatiya Vidyarthi Parishad", "A student organisation: a pressure group"] },
          { cells: ["Rashtriya Swayamsevak Sangh", "A cultural organisation that acts as a pressure group"] },
        ],
      },
      pyqExampleId: "f27fb879-29fd-4108-86c3-1a2d1f736b3b",
      practiceSet: [
        { prompt: "Give one difference between a pressure group and a political party.", answer: "A party fights elections to win power; a pressure group only tries to influence the government's policies" },
        { prompt: "Name two kinds of sectional interest groups.", answer: "Trade unions and business associations (or bodies of lawyers, doctors or teachers)" },
        { prompt: "What is lobbying?", answer: "Meeting and persuading those in government to decide in the group's favour" },
      ],
      traps: [
        {
          title: "A big famous body must be a pressure group",
          body: "The Indian National Congress is old and famous, but it contests elections to form the government, so it is a party. A pressure group never seeks power for itself.",
        },
        {
          title: "Pressure groups have nothing to do with parties",
          body: "They are different, but they are often linked. Many trade unions and student bodies in India are close to a party or formed by its leaders.",
        },
        {
          title: "Sectional and public interest mixed up",
          body: "A sectional group works for its own members, such as a doctors' association. A public interest group works for everyone's good, such as a group against bonded labour.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxps-movements",
      name: "Movements and the Narmada Bachao Andolan",
      intuition:
        "A school club has a president, a register and fixed meetings. A crowd of students who gather to save a playground has none of these: it grows when people care and fades when the issue ends. The first is like a pressure group. The second is like a movement.",
      definition:
        "- **Movement:** like a pressure group, it tries to influence politics without contesting elections. But it has a **loose organisation**, takes decisions in an **informal, flexible** way and depends on **mass participation**.\n" +
        "- **Issue-specific movements** seek one goal in a limited time. Nepal's movement for democracy and the **Narmada Bachao Andolan** are examples.\n" +
        "- **Generic or long-term movements** work on a wide set of goals over many years, such as the **environmental movement** and the **women's movement**.\n" +
        "- **Narmada Bachao Andolan:** led by **Medha Patkar**, it opposed the large **Sardar Sarovar dam** on the river Narmada. It fought for the people, mostly tribals and farmers, who would lose their homes and land to the dam, and asked for their proper rehabilitation. It also raised the harm that big dams do to the environment.",
      table: {
        columns: ["Point", "Issue-specific movement", "Generic movement"],
        rows: [
          {
            cells: ["Goal", "One goal", "Many related goals"],
            pyqExampleId: "577ece80-4b56-4aee-b579-e9db27e9c3ce",
            noteAmber: "Board 2026 asked the main aim of the Narmada Bachao Andolan.",
          },
          { cells: ["Time", "A limited time", "Many years"] },
          { cells: ["Example", "Narmada Bachao Andolan", "The environmental movement"] },
        ],
      },
      pyqExampleId: "577ece80-4b56-4aee-b579-e9db27e9c3ce",
      practiceSet: [
        { prompt: "Who led the Narmada Bachao Andolan?", answer: "Medha Patkar" },
        { prompt: "Name one generic movement.", answer: "The women's movement (or the environmental movement)" },
        { prompt: "Give one way a movement differs from a pressure group.", answer: "A movement has a loose organisation and depends on mass participation; a pressure group is a formal organisation" },
      ],
      traps: [
        {
          title: "The Narmada Bachao Andolan wanted the dam built",
          body: "The movement opposed the big Sardar Sarovar dam. Its aim was to protect the people the dam would displace and get them proper rehabilitation.",
        },
        {
          title: "Only the environment in the answer",
          body: "For the Narmada Bachao Andolan, write the people first: tribals and farmers losing homes and land, and their rehabilitation. Then add the harm to the environment as a second point.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxps-india",
      name: "Movements and groups the Bihar paper names",
      intuition:
        "An MCQ gives four names that sound alike, such as four revolutions. The quick way through is to tie each name to one person, one place and one aim, the way you remember a friend by face, town and habit.",
      definition:
        "- **Total Revolution (Sampoorna Kranti), 1974:** a mass struggle that began with students in **Bihar** and was led by **Jayaprakash Narayan**. It asked for a complete change in politics and society.\n" +
        "- **Shetkari Sanghatana:** a farmers' organisation of **Maharashtra**, founded by **Sharad Joshi**. It fought for fair prices for farm produce.\n" +
        "- **Narmada Bachao Andolan:** Medha Patkar, against the Sardar Sarovar dam on the Narmada.\n" +
        "- **Other revolutions to keep apart:** the Green Revolution is about grain output, and the White Revolution about milk. Neither is a political struggle.",
      table: {
        columns: ["Name", "Leader or founder", "Place", "Aim"],
        rows: [
          {
            cells: ["Total Revolution (1974)", "Jayaprakash Narayan", "Began in Bihar", "A complete change in politics and society"],
            pyqExampleId: "d775948e-3d08-4a71-a317-8f5dcc2184cd",
            noteAmber: "Board 2024 asked the name of the mass struggle of 1974.",
          },
          {
            cells: ["Shetkari Sanghatana", "Sharad Joshi", "Maharashtra", "Fair prices for farmers"],
            pyqExampleId: "8134fb75-296b-4fbc-bf67-0f2f21c144b2",
            noteAmber: "Board 2025 asked where the Shetkari Sanghatana was set up.",
          },
          { cells: ["Narmada Bachao Andolan", "Medha Patkar", "The Narmada valley", "Rights of people displaced by the dam"] },
        ],
      },
      pyqExampleId: "d775948e-3d08-4a71-a317-8f5dcc2184cd",
      practiceSet: [
        { prompt: "Who founded the Shetkari Sanghatana?", answer: "Sharad Joshi" },
        { prompt: "In which state did the 1974 student movement led by Jayaprakash Narayan begin?", answer: "Bihar" },
        { prompt: "What is the Hindi name of the Total Revolution?", answer: "Sampoorna Kranti" },
      ],
      traps: [
        {
          title: "The Green Revolution for 1974",
          body: "The Green Revolution raised grain output on farms. The political mass struggle of 1974 led by Jayaprakash Narayan was the Total Revolution.",
        },
        {
          title: "Shetkari Sanghatana in Bihar",
          body: "Shetkari is a Marathi word for farmer. The Shetkari Sanghatana is from Maharashtra, not Bihar, Uttar Pradesh or Rajasthan.",
        },
      ],
    },
  ],
};

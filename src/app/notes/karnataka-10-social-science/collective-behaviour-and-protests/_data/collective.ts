import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CB_COLLECTIVE_NOTE: SubtopicNote = {
  subtopicName: "Collective Behaviour",
  title: "Collective Behaviour: Mobs and Riots",
  oneLineDefinition:
    "Collective behaviour is the sudden, unplanned behaviour of many people who come together for a short time. A mob is such a gathering around one common interest; a riot is the violent, destructive form of mob behaviour.",
  whyItMatters:
    "3 questions, all 2-mark answers, one each year from 2023 to 2025: the nature of riots (2023, an OR choice), how riots can be controlled (2024, an OR choice) and how mobs differ from riots (2025).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxcb-mob-riot",
      name: "Mobs and riots",
      intuition:
        "A crowd gathers at a road accident. Most people just watch. Then a rumour spreads that the driver ran over a child on purpose, tempers rise, and stones fly at passing buses. In minutes a gathering has become a riot.",
      definition:
        "- **Collective behaviour:** the behaviour of a large number of people together that is sudden, unplanned and short-lived. Mobs and riots are examples.\n" +
        "- **Mob:** a temporary gathering of people at one place around a common interest, without any planning, such as people who gather at the scene of an accident. A mob need not be violent, but it can be stirred up quickly.\n" +
        "- **Riot:** the violent and destructive form of mob behaviour. Rioters damage property, attack people and create chaos.\n" +
        "- **Nature of riots:** they are violent and destructive; they happen more in towns and cities; communal clashes and clashes between groups are examples; they are set off by provoking events, rumours, uncontrolled emotion and the criminal intent of some people; they do not last long and end at some stage.",
      table: {
        columns: ["Point", "Mob", "Riot"],
        rows: [
          { cells: ["What it is", "A temporary, unplanned gathering around a common interest", "The violent, destructive form of mob behaviour"] },
          { cells: ["Violence", "Need not be violent; may stay peaceful", "Always violent"] },
          { cells: ["Result", "Little or no damage if it stays calm", "Large-scale loss of property and lives"] },
          { cells: ["Example", "People gathered at an accident scene", "A communal clash in a city"] },
        ],
        caption: "Board 2025 asked how mobs differ from riots (2 marks); Board 2023 asked the nature of riots.",
      },
      selfCheckExample: {
        prompt: "Spectators leave a cricket match peacefully, but on the way a group starts burning vehicles after a rumour. Which part of this is a mob and which a riot? Give a reason.",
        steps: [
          "The spectators gathered together without planning, around a common interest: that is a mob, and it stayed peaceful.",
          "The group burning vehicles is violent and destructive: that is a riot.",
        ],
        answer: "The peaceful gathering is a mob; the group burning vehicles is a riot, because a riot is violent and destructive",
      },
      practiceSet: [
        { prompt: "Give one example of a mob.", answer: "People who gather at the scene of an accident" },
        { prompt: "Where do riots happen more, in villages or in towns and cities?", answer: "In towns and cities" },
        { prompt: "Write two causes that set off a riot.", answer: "Provoking events and rumours (also uncontrolled emotion, criminal intent of some people)" },
      ],
      pyqExampleId: "a29485bc-e22e-47b8-abf9-49414cf0dcdf",
      traps: [
        {
          title: "Every mob is a riot",
          body: "A mob can stay peaceful, like people watching at an accident scene. It becomes a riot only when it turns violent and destructive.",
        },
        {
          title: "Riots as planned movements",
          body: "A riot is sudden and short-lived. A planned, long effort for change is a social movement, not collective behaviour.",
        },
        {
          title: "\"Differ\" answered for one side only",
          body: "When asked how mobs differ from riots, write each point for both: what a mob does, and what a riot does.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxcb-riot-control",
      name: "How riots can be controlled",
      intuition:
        "A riot feeds on anger and rumour. Cut off the rumour, bring in calm officers, and show that the law will act, and the fire has nothing left to burn.",
      definition:
        "- **Presence of mind of officials:** quick, calm decisions by officers on the spot stop a crowd from turning violent.\n" +
        "- **Police and security forces** control rioters and protect people and property.\n" +
        "- **The law** is used to punish those who take part, which keeps others from joining.\n" +
        "- **Stopping rumours:** most riots spread through false news, so rumours must be checked at once.\n" +
        "- **Peace committees** bring the groups together and restore trust.",
      authoredExample: {
        prompt: "Why is stopping rumours important in controlling riots? (2 marks)",
        steps: [
          "Point 1: rumours spread false news and anger quickly, and set off violence.",
          "Point 2: when rumours are stopped and the true facts given, people calm down and the riot does not spread.",
        ],
        answer: "Rumours feed the anger behind a riot, so stopping them keeps the violence from spreading",
      },
      selfCheckExample: {
        prompt: "After a clash between two groups in a town, which body can bring the groups together and restore trust?",
        steps: [
          "Force can stop the violence, but trust between the groups needs talks.",
          "Peace committees bring the two groups together.",
        ],
        answer: "A peace committee",
      },
      practiceSet: [
        { prompt: "Name two forces that control rioters.", answer: "The police and the security forces" },
        { prompt: "How does punishing rioters under the law help?", answer: "It keeps others from joining in, because they know the law will act" },
      ],
      pyqExampleId: "e5edf94e-236e-4417-b809-9c0e97d7bf67",
      traps: [
        {
          title: "Only force controls a riot",
          body: "Police control the violence, but rumours must also be stopped and peace committees must restore trust. Name more than force.",
        },
        {
          title: "Joining in to calm things",
          body: "In a riot the safe and right step is to keep away and inform the police, not to join the crowd.",
        },
        {
          title: "Two words for 2 marks",
          body: "\"Police, law\" is too short. Write each method as a full sentence saying how it controls the riot.",
        },
      ],
    },
  ],
};

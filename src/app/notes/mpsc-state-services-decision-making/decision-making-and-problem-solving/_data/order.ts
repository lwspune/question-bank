import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCS_DM_ORDER_NOTE: SubtopicNote = {
  subtopicName: "Law, Order and Public Safety",
  title: "Law, Order and Public Safety",
  oneLineDefinition:
    "Situations with a crowd, a threat, a nuisance or a broken rule, where you are an officer or a citizen and must keep people safe without breaking the law yourself.",
  whyItMatters:
    "MPSC gives each option its own marks (2.5, 2, 1.5, 1 or 0) and no option loses marks. In these situations the zero is almost always the option that uses force, threats or humiliation, or the one that walks away.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mpscsdmor-calm",
      name: "Calm the crowd with facts, not force",
      intuition:
        "A crowd turns violent when it believes a rumour. The best option removes the rumour at its source, so nobody has to be stopped by force.",
      definition:
        "- **Full marks:** find what the crowd fears and answer it with a fact from the person they trust, such as the arrested leader saying himself that he is safe.\n" +
        "- **Part marks:** sensible steps that do not reach the cause, such as asking local politicians to help.\n" +
        "- **Zero:** preparing to fire, or walking out and making the trouble bigger.\n" +
        "- In an exam hall, move the inquiry **outside the hall** so that the honest candidates can keep writing.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A mob with sticks and torches marches on the police station to free its arrested leader", "Get the leader himself to announce that he is safe and no complaint is lodged against him", "Keep the police ready to fire"], pyqExampleId: "5eb2eb36-0f2c-4af6-93ef-0de0341d045a" },
          { cells: ["Students argue with the supervisor after being caught using unfair means, and the head of the centre comes to inquire", "Ask the investigator to hold the inquiry outside the hall", "Walk out in protest and demand that the exam be cancelled"], pyqExampleId: "06848dfe-e2aa-47c7-a916-563b515f8f81" },
          { cells: ["An agitation of unorganised labourers is likely to damage property and trees", "With permission, help schools and colleges run student projects on the agitators' problems and on preventing damage", "Lowest here (1): only ask schools to warn students about destruction"], pyqExampleId: "f69e3d07-f1c4-4ff9-aeee-8bcb23335d6f" },
        ],
      },
      pyqExampleId: "5eb2eb36-0f2c-4af6-93ef-0de0341d045a",
      selfCheckExample: {
        prompt: "A rumour spreads that a missing child was kidnapped by a group from another village, and a crowd gathers to attack them. The police have found the child safe at a relative's house. What is the full-marks step?",
        steps: [
          "The crowd acts on a false belief.",
          "The fastest way to end it is for the crowd to see the fact for itself.",
        ],
        answer: "Bring the child, or the child's parents, before the crowd to show that the child is safe, and keep the police alert but not aggressive.",
      },
      practiceSet: [
        { prompt: "Which option is usually zero when a crowd turns aggressive?", answer: "The one that prepares to fire or use force first" },
        { prompt: "Where should an inquiry into cheating be held during an exam?", answer: "Outside the exam hall" },
      ],
      traps: [
        {
          title: "Arrest or report and wait",
          body: "Arresting the leaders, or reporting to a senior and waiting for orders, sounds firm or correct. MPSC gives these part or no marks, because the trouble keeps growing while you wait.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmor-law",
      name: "Use the law, never take it into your own hands",
      intuition:
        "When someone breaks the law, the answer is a complaint, a pressure group (दबावगट) or the proper authority. It is never a threat, a beating or blackening a face.",
      definition:
        "- **Full marks:** a police complaint, or a pressure group (दबावगट) of citizens who press for lawful action.\n" +
        "- **Part marks:** a sideways fix such as selling the shop at a lower price, or only writing articles.\n" +
        "- **Zero:** using your office to threaten, humiliating an officer, or giving up and staying away.\n" +
        "- An officer who **advises** a friend must also advise the lawful route, not his own power.",
      table: {
        columns: ["Situation", "Full marks", "Zero marks"],
        rows: [
          { cells: ["A tenant pays no rent for a year, refuses to vacate and threatens your friend; you are a police officer", "Lodge a complaint against the shopkeeper with the police", "Use your power to threaten the shopkeeper"], pyqExampleId: "55df8613-3e47-48fd-8ae5-215b0aa7b3a8" },
          { cells: ["Leaders and goons put up illegal buildings and the officer says she cannot act", "Organise pressure groups against the nexus and against officers who do not do their duty", "Blacken the officer's face"], pyqExampleId: "fabcee09-6762-4c3d-9a94-5a3d81e64f0f" },
          { cells: ["Smokers and drinkers occupy the public garden where children play", "Form a pressure group for action against them (going to the police gets 2)", "Stop taking your children there"], pyqExampleId: "df2ed8a9-b5c9-49f6-a193-7a2ca78db188" },
        ],
      },
      pyqExampleId: "55df8613-3e47-48fd-8ae5-215b0aa7b3a8",
      selfCheckExample: {
        prompt: "A shop in your lane sells gutkha to schoolchildren. Choose the full-marks step: (a) break the shop's display at night, (b) stop your child from using that lane, (c) collect parents and file a written complaint with the authorities.",
        steps: [
          "(a) takes the law into your own hands: zero.",
          "(b) walks away from the problem: zero.",
        ],
        answer: "(c) A lawful complaint backed by the people affected.",
      },
      practiceSet: [
        { prompt: "An officer is asked to advise a friend facing threats. Which route earns full marks?", answer: "A lawful complaint, not the officer's own power" },
        { prompt: "What does MPSC reward when one citizen alone cannot stop a nuisance?", answer: "A pressure group of citizens pressing for lawful action" },
      ],
      traps: [
        {
          title: "Giving up looks peaceful",
          body: "Options such as stopping going to the garden, or joining a yoga class to stop worrying, avoid any conflict. MPSC gives them zero or 1, because the problem is left for everyone else.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpscsdmor-cause",
      name: "Fix the cause, not only the symptom",
      intuition:
        "Police patrols stop the trouble only while they are there. MPSC gives full marks to the option that changes why the trouble happens.",
      definition:
        "- **Full marks:** work on the people causing the trouble, for example by drawing them into constructive work through NGOs.\n" +
        "- **Part marks:** police protection, which helps today but changes nothing.\n" +
        "- **Zero:** blaming the victims, such as telling women how to dress.",
      table: {
        columns: ["Situation", "Full marks", "Part marks", "Zero marks"],
        rows: [
          { cells: ["Many complaints of eve-teasing by idle teenagers reach the Collector", "Ask selected NGOs to involve the eve-teasers in constructive social work", "Police protection where it is worst (1)", "Tell women and girls to dress appropriately"], pyqExampleId: "2f9a943f-14b6-4379-9203-adc700fce64b" },
        ],
      },
      pyqExampleId: "2f9a943f-14b6-4379-9203-adc700fce64b",
      selfCheckExample: {
        prompt: "Boys from a slum keep breaking street lights to sell the copper wire. Which option fixes the cause?",
        steps: [
          "A night patrol stops it only while the patrol is there.",
          "The cause is idle boys and quick money from scrap.",
        ],
        answer: "Draw them into a skill or sports programme with an NGO, while the lights are repaired.",
      },
      practiceSet: [
        { prompt: "Police protection in a trouble spot usually earns what in MPSC's key?", answer: "Part marks: it treats the symptom" },
      ],
      traps: [
        {
          title: "Blaming the victim",
          body: "An option that asks the people being harmed to change their own behaviour is always zero.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_DM_COMMUNICATION_NOTE: SubtopicNote = {
  subtopicName: "Alternative Communication Systems",
  title: "Alternative Communication Systems",
  oneLineDefinition:
    "When a disaster cuts cables, topples towers and stops power, rescuers keep in touch through satellite phones, HAM radio, wireless sets, radio broadcasts and village signals, backed by satellites such as INSAT.",
  whyItMatters:
    "5 questions. Three are written answers: the alternative means of communication in a disaster (2024 and 2025) and how a communication satellite works (2026). Two are 2026 MCQs: why normal communication breaks down, and what INSAT is used for.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxdm-alt-means",
      name: "Why normal links fail and what replaces them",
      intuition:
        "After a flood or an earthquake, the people who need help most are often the ones nobody can reach. Mobile towers fall, wires snap and the power goes. Rescue then depends on systems that need no ground cables at all.",
      definition:
        "- **Why normal communication fails:** cables break, transmission towers are damaged and the power supply stops. Any one of these can cut telephone, mobile and internet links.\n" +
        "- **Alternative means:**\n" +
        "- **Satellite phones**, which talk straight to a satellite and need no tower nearby.\n" +
        "- **HAM (amateur) radio** and **wireless sets**, run on batteries by trained operators.\n" +
        "- **Radio broadcasts** and **public address systems** to give warnings to many people at once.\n" +
        "- In villages, **messengers, sirens and signals**.",
      table: {
        columns: ["Means", "Why it works in a disaster"],
        rows: [
          { cells: ["Satellite phone", "Links to a satellite, not to a ground tower"] },
          { cells: ["HAM radio and wireless sets", "Run on batteries; need no telephone line"], pyqExampleId: "cedbeccf-6e1c-42ef-b4e5-6b6881d262ed", noteAmber: "Board 2024 and 2025 both asked for the alternative means of communication." },
          { cells: ["Radio broadcast, loudspeakers", "Reach many people at once with warnings"] },
          { cells: ["Messengers, sirens, signals", "Need no power or network at all"] },
        ],
      },
      selfCheckExample: {
        prompt: "After a cyclone the mobile network of a coastal district is down. Name two ways the district officers can still send messages.",
        steps: [
          "Mobile towers need ground links and power, so they cannot be used.",
          "Satellite phones connect directly to a satellite.",
          "HAM radio and wireless sets run on batteries.",
        ],
        answer: "Satellite phones, and HAM radio or wireless sets",
      },
      practiceSet: [
        { prompt: "What is HAM radio?", answer: "Amateur radio run by trained operators, used to pass messages when other links fail" },
        { prompt: "Give two reasons why normal communication breaks down in a disaster.", answer: "Cables break and towers are damaged (also, power supply stops)" },
        { prompt: "Which simple means can warn a whole village quickly?", answer: "A siren or a public address system" },
      ],
      pyqExampleId: "c9faa3f5-b176-45e6-ace3-972a812794d0",
      traps: [
        {
          title: "Only one cause ticked",
          body: "Broken cables, damaged towers and power failure all cut communication, so 'all of these' is right in that MCQ.",
        },
        {
          title: "Mobile phones as an alternative means",
          body: "Mobile phones use the same towers that fail. Write satellite phones, HAM radio and wireless sets.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxdm-satellites",
      name: "How a communication satellite works, and INSAT",
      intuition:
        "A satellite is a mirror placed high in the sky. A signal sent up from one place bounces back down to places far away. Because nothing on the ground lies between them, a fallen tower does not matter.",
      definition:
        "- A **communication satellite** goes round the earth, usually in a **geostationary orbit** about 36,000 km above the equator. It moves at the same pace as the earth turns, so it seems to stay over one place.\n" +
        "- It **receives** signals from a ground station, **amplifies** them and **sends them back** to other stations over a wide area.\n" +
        "- So telephone, television, internet and disaster warnings reach far places even when cables and towers on the ground are broken.\n" +
        "- **INSAT (Indian National Satellite System):** used for **telecommunication**, television broadcasting, **weather forecasting** and disaster warning; its data also help in managing resources and in planning.",
      table: {
        columns: ["Step", "What the satellite does"],
        rows: [
          { cells: ["Uplink", "A ground station sends a signal up to the satellite"] },
          { cells: ["Amplify", "The satellite makes the weak signal strong"] },
          { cells: ["Downlink", "It sends the signal back down to stations over a wide area"], pyqExampleId: "b72f9094-999b-415a-974c-0b8c27555ab5", noteAmber: "Board 2026 asked how a communication satellite works: give these three steps." },
          { cells: ["INSAT uses", "Telecommunication, TV, weather forecasts, disaster warning, resource planning"], pyqExampleId: "20bbacb5-64bb-4122-93a5-953c03fca9e4", noteAmber: "Board 2026 asked what INSAT is used for: all of the options." },
        ],
      },
      selfCheckExample: {
        prompt: "Why does a geostationary satellite seem to stay still above one place?",
        steps: [
          "It goes round the earth once in the same time the earth takes to turn once.",
          "So it keeps pace with the place below it.",
        ],
        answer: "It moves round the earth at the same pace as the earth turns",
      },
      practiceSet: [
        { prompt: "What does INSAT stand for?", answer: "Indian National Satellite System" },
        { prompt: "Name two uses of INSAT.", answer: "Telecommunication and weather forecasting (also TV and disaster warning)" },
        { prompt: "What does a communication satellite do with the signal it receives?", answer: "It amplifies it and sends it back down to other stations" },
      ],
      pyqExampleId: "b72f9094-999b-415a-974c-0b8c27555ab5",
      traps: [
        {
          title: "Satellite only reflects the signal",
          body: "A communication satellite also amplifies the weak signal before sending it down. Write receive, amplify, send back.",
        },
        {
          title: "INSAT for telecommunication only",
          body: "INSAT also serves television, weather forecasting and disaster warning, so 'all of these' is the answer in that MCQ.",
        },
      ],
    },
  ],
};

import type { SubtopicNote } from "@/app/notes/_types";

export const AIS6_GA_DEFENCE_NOTE: SubtopicNote = {
  subtopicName: "Defence and Organisations",
  title: "Defence and Organisations",
  oneLineDefinition:
    "The armed forces have ranks in a fixed order, famous officers are remembered for what they led, and big organisations have full names and founding years worth knowing.",
  whyItMatters:
    "Eight questions are here: three EASY, four MODERATE and one HARD. Four are about the armed forces (Air Force ranks, the Army chief of 1971, a Navy doctor, and a passing out parade) and four about organisations and events (ISRO, the founding of the UN, the full form of SAARC, and the birth of Bangladesh).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais6gade-forces",
      name: "Ranks and famous officers",
      intuition:
        "Each service has its own names for ranks, but they line up step by step. Learn one service's ladder and match the other two to it.",
      definition:
        "- **Air Force officer ranks** from the lowest: Flying Officer, Flight Lieutenant, Squadron Leader, Wing Commander, Group Captain.\n" +
        "- **Sam Manekshaw** was the Chief of the Army Staff in the **1971** war with Pakistan, which India won. He became India's first **Field Marshal**.\n" +
        "- **Wahida Prism** is a Surgeon Lieutenant Commander in the Indian Navy. A surgeon is a **doctor**.",
      table: {
        columns: ["Army", "Navy", "Air Force"],
        rows: [
          { cells: ["Lieutenant", "Sub Lieutenant", "Flying Officer"] },
          { cells: ["Captain", "Lieutenant", "Flight Lieutenant"] },
          { cells: ["Major", "Lieutenant Commander", "Squadron Leader"] },
          { cells: ["Lieutenant Colonel", "Commander", "Wing Commander"] },
          { cells: ["Colonel", "Captain", "Group Captain"] },
        ],
        caption: "Each row is one level. The ranks get higher going down the table.",
      },
      selfCheckExample: {
        prompt: "Which Air Force rank is higher: Squadron Leader or Flight Lieutenant?",
        steps: ["The ladder goes Flying Officer, Flight Lieutenant, Squadron Leader, so Squadron Leader is one step higher."],
        answer: "Squadron Leader",
      },
      practiceSet: [
        { prompt: "Who was India's first Field Marshal?", answer: "Sam Manekshaw" },
        { prompt: "Which is the lowest officer rank in the Indian Air Force today?", answer: "Flying Officer" },
        { prompt: "Which Navy rank is at the same level as a Major in the Army?", answer: "Lieutenant Commander" },
        { prompt: "In which year did India win a war with Pakistan with Sam Manekshaw as Army chief?", answer: "1971" },
      ],
      pyqExampleId: "a621c2be-e0fa-4ba5-9578-3a1aa7f2cfdf",
      traps: [
        {
          title: "A Navy Captain is not an Army Captain",
          body: "A Captain in the Navy is at the level of a Colonel in the Army. A Captain in the Army matches a Lieutenant in the Navy.",
        },
        {
          title: "Wing Commander is above Flight Lieutenant",
          body: "Going up, the Air Force ranks are Flying Officer, Flight Lieutenant, Squadron Leader, Wing Commander, Group Captain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais6gade-bodies",
      name: "Organisations and big events",
      intuition:
        "Most organisations are known by short letters. Break the letters into words and the job is usually in the name: ISRO has Space in it.",
      definition:
        "- **ISRO**, the Indian Space Research Organisation, runs India's space programme.\n" +
        "- The **United Nations (UN)** was founded on 24 October **1945**, after the Second World War.\n" +
        "- **SAARC** is the **South Asian Association for Regional Cooperation**, a group of South Asian countries including India.\n" +
        "- East Pakistan became the free country of **Bangladesh** in **1971**.",
      table: {
        columns: ["Short name", "Full name", "Main work"],
        rows: [
          { cells: ["ISRO", "Indian Space Research Organisation", "India's space programme"] },
          { cells: ["DRDO", "Defence Research and Development Organisation", "weapons and defence research"] },
          { cells: ["NABARD", "National Bank for Agriculture and Rural Development", "loans for farming and villages"] },
          { cells: ["UN", "United Nations", "peace between countries (founded 1945)"] },
          { cells: ["SAARC", "South Asian Association for Regional Cooperation", "cooperation among South Asian countries"] },
          { cells: ["WHO", "World Health Organization", "health around the world"] },
        ],
      },
      selfCheckExample: {
        prompt: "What is the full form of ISRO?",
        steps: ["Break the letters into words: Indian Space Research Organisation."],
        answer: "Indian Space Research Organisation",
      },
      practiceSet: [
        { prompt: "In which year was the United Nations founded?", answer: "1945" },
        { prompt: "Which Indian organisation runs the space programme?", answer: "ISRO" },
        { prompt: "In which year did Bangladesh become a separate country?", answer: "1971" },
        { prompt: "Which world body looks after health around the world?", answer: "The World Health Organization (WHO)" },
      ],
      pyqExampleId: "313c2e9b-adf0-4591-b3a6-b7c8e0ab9c7b",
      traps: [
        {
          title: "South Asian, not South American",
          body: "The first two words of SAARC are South Asian. India is a member, so it cannot be South American.",
        },
        {
          title: "1945 and 1947",
          body: "The UN was founded in 1945. India became independent in 1947. Bangladesh was formed in 1971.",
        },
      ],
    },
  ],
};

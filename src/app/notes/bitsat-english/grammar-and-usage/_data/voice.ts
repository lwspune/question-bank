import type { SubtopicNote } from "@/app/notes/_types";

export const BITE_GR_VOICE_NOTE: SubtopicNote = {
  subtopicName: "Active and Passive Voice",
  title: "Active and Passive Voice",
  oneLineDefinition:
    "Moving the doer and the receiver of an action without changing the time of the action.",
  whyItMatters:
    "5 questions, 5 of them EASY. The verb form decides almost every one, so find the tense first.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "bitegr-to-passive",
      name: "Active to passive",
      intuition:
        "The receiver of the action moves to the front. The verb takes a form of \"be\" in the same tense, followed by the past participle.",
      definition:
        "- **Present**: writes becomes is written; is writing becomes is being written.\n" +
        "- **Past**: wrote becomes was written; was writing becomes was being written.\n" +
        "- **Perfect**: has written becomes has been written.\n" +
        "- **Modals**: can write becomes can be written.\n" +
        "- **Questions**: stay questions. Did they build it? becomes Was it built by them?\n" +
        "- **Duty**: it is our duty to obey rules becomes rules are to be obeyed by us.",
      table: {
        columns: ["Active","Passive"],
        rows: [
          { cells: ["She sings a song.","A song is sung by her."] },
          { cells: ["He is painting the wall.","The wall is being painted by him."] },
          { cells: ["They have sold the house.","The house has been sold by them."] },
          { cells: ["We will finish the work.","The work will be finished by us."] },
          { cells: ["Did Ravi break the chair?","Was the chair broken by Ravi?"] },
        ],
      },
      selfCheckExample: {
        prompt: "Put into the passive: \"Someone has stolen my bicycle.\"",
        steps: [
          "Present perfect: has been + past participle.",
          "The doer is unknown, so leave it out.",
        ],
        answer: "My bicycle has been stolen.",
      },
      practiceSet: [
        { prompt: "Passive: He reads the news.", answer: "The news is read by him." },
        { prompt: "Passive: They were cleaning the hall.", answer: "The hall was being cleaned by them." },
        { prompt: "Passive: You must lock the gate.", answer: "The gate must be locked by you." },
        { prompt: "Passive: Did she call Meena?", answer: "Was Meena called by her?" },
      ],
      pyqExampleId: "25410bfa-4dbd-4905-bcf0-e19a3741bc5b",
      traps: [
        {
          title: "Changed tense",
          body: "An option in the simple present may look neat, but a plan or a continuing action in the original must keep its own form in the passive.",
        },
        {
          title: "Statement for a question",
          body: "If the sentence is a question, the answer must begin like a question. A statement with a question mark at the end is wrong.",
        },
        {
          title: "Duty turned into something else",
          body: "Words such as \"may be allowed\" or \"it is suggested\" change a duty into permission or advice. Keep the force of the original.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bitegr-to-active",
      name: "Passive to active",
      intuition:
        "Find who does the action and make that the subject. Then use the plain verb in the tense shown by the form of \"be\".",
      definition:
        "- **Doer**: look after \"by\". If there is none, the sense tells you (he, she, they, someone).\n" +
        "- **Tense**: is/are done gives the present; was/were done gives the simple past.\n" +
        "- **No \"be\" left**: an active verb of this kind needs no was or were.\n" +
        "- **Agreement**: a plural doer takes a plural verb in the present.",
      table: {
        columns: ["Passive","Active"],
        rows: [
          { cells: ["The letter is posted by Asha.","Asha posts the letter."] },
          { cells: ["The match was won by our team.","Our team won the match."] },
          { cells: ["Sweets are being made by mother.","Mother is making sweets."] },
          { cells: ["The bridge has been built by them.","They have built the bridge."] },
          { cells: ["His head was lowered.","He lowered his head."] },
        ],
      },
      selfCheckExample: {
        prompt: "Put into the active: \"A stray dog was fed by the girls.\"",
        steps: [
          "Doer: the girls.",
          "Was fed is simple past.",
        ],
        answer: "The girls fed a stray dog.",
      },
      practiceSet: [
        { prompt: "Active: The cake was baked by Sima.", answer: "Sima baked the cake." },
        { prompt: "Active: Rules are made by us.", answer: "We make rules." },
        { prompt: "Active: A tree has been planted by them.", answer: "They have planted a tree." },
        { prompt: "Active: Her eyes were closed.", answer: "She closed her eyes." },
      ],
      pyqExampleId: "ac57899b-5f29-468d-a8f0-c0a87ca84631",
      traps: [
        {
          title: "Keeping the helping verb",
          body: "\"Was opens\" or \"are opens\" style choices mix a passive helper with an active verb. An active simple past has one verb word.",
        },
        {
          title: "Passive left as it is",
          body: "An option that still has \"was\" plus a past participle, even with a new doer added, is not active at all.",
        },
      ],
    },
  ],
};

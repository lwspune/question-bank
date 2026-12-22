import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_MAKING_NOTE: SubtopicNote = {
  subtopicName: "Making and Features of the Constitution",
  title: "Making and Features of the Constitution",
  oneLineDefinition:
    "The British-era Acts and the Constituent Assembly that led to the Constitution, the words of the Preamble and where its ideals came from, and the features borrowed from other countries.",
  whyItMatters:
    "Ten questions in the bank, nine of them from the June shifts and seven of them EASY. Each asks one fact: which Act did what, what a word of the Preamble means, or which country a feature came from.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcomk-history",
      name: "How the Constitution Was Made",
      intuition:
        "The Constitution did not start from nothing. Two British Acts shaped how India was governed, and then an elected Assembly wrote the text. RRB asks which Act brought which change, and which resolution became the Preamble.",
      definition:
        "- **Government of India Act, 1919**: brought **dyarchy** (power split between two sets of rulers) to the provinces.\n" +
        "- **Government of India Act, 1935**: ended dyarchy in the provinces and gave them **provincial autonomy**. It moved dyarchy to the Centre and proposed an **All-India Federation** of provinces and princely states, which never came into being.\n" +
        "- **Constituent Assembly**: first met on 9 December 1946, with **Dr Rajendra Prasad** as its President.\n" +
        "- **Objectives Resolution**: moved by **Jawaharlal Nehru** on 13 December 1946 and adopted on 22 January 1947. The **Preamble** is based on it.\n" +
        "- **Drafting Committee**: chaired by **Dr B. R. Ambedkar**.",
      table: {
        columns: ["Step", "What it gave", "Date"],
        rows: [
          { cells: ["Government of India Act, 1919", "Dyarchy in the provinces", "1919"] },
          { cells: ["Government of India Act, 1935", "Provincial autonomy, dyarchy at the Centre, a proposed federation", "1935"] },
          { cells: ["Objectives Resolution", "The ideals later written into the Preamble", "Moved 13 December 1946, adopted 22 January 1947"] },
          { cells: ["Adoption", "The Constituent Assembly adopts the Constitution", "26 November 1949"] },
          { cells: ["Commencement", "The Constitution comes into force", "26 January 1950"] },
        ],
      },
      pyqExampleId: "e71845ac-7f39-4935-9134-fb25c72b5622",
      selfCheckExample: {
        prompt: "A British-era Act ended dyarchy in the provinces and gave them autonomy. Name the Act, and say where dyarchy went next.",
        steps: [
          "Dyarchy first came to the provinces with the Act of 1919.",
          "The Government of India Act, 1935 replaced it with provincial autonomy and moved dyarchy to the Centre.",
        ],
        answer: "The Government of India Act, 1935; dyarchy moved to the Centre.",
      },
      practiceSet: [
        { prompt: "Which Act first brought dyarchy to the provinces of British India?", answer: "The Government of India Act, 1919" },
        { prompt: "Who chaired the Drafting Committee of the Constitution of India?", answer: "Dr B. R. Ambedkar" },
        { prompt: "On which date did the Constitution of India come into force?", answer: "26 January 1950" },
        { prompt: "On which date did the Constituent Assembly adopt the Objectives Resolution?", answer: "22 January 1947" },
      ],
      traps: [
        {
          title: "1919 brought dyarchy, 1935 ended it in the provinces",
          body: "An option saying the 1935 Act **provided dyarchy in the provinces** is wrong. The **1919 Act** did that; the **1935 Act** replaced it with **provincial autonomy**.",
        },
        {
          title: "Adopted is not the same as in force",
          body: "The Constitution was **adopted on 26 November 1949** (now Constitution Day) and came **into force on 26 January 1950** (Republic Day). Check which of the two a question asks.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcomk-preamble",
      name: "The Preamble: Its Words and Sources",
      intuition:
        "The Preamble is one paragraph, and RRB asks about it in three ways: what a word means, where an ideal came from, and whether the Preamble is a part of the Constitution at all.",
      definition:
        "The Preamble says what **kind of State** India is and what **objectives** it must secure.\n" +
        "- **Nature of the State**: Sovereign, Socialist, Secular, Democratic, Republic.\n" +
        "- **Objectives**: Justice (social, economic and political), Liberty, Equality and Fraternity.\n" +
        "- **Socialist, Secular and Integrity** were added by the **42nd Amendment (1976)**, the only time the Preamble has been amended.\n" +
        "- **Is it part of the Constitution?** The Berubari Union case (1960) said no. The **Kesavananda Bharati case (1973)** said yes, and that view stands.",
      table: {
        columns: ["Word or ideal", "What it means, or where it came from"],
        rows: [
          { cells: ["Sovereign", "India is independent; no outside power controls it"] },
          { cells: ["Socialist", "The State works to reduce inequality (added in 1976)"] },
          { cells: ["Secular", "The State has no religion of its own and treats all religions equally (added in 1976)"] },
          { cells: ["Republic", "The head of state is elected, not hereditary"] },
          { cells: ["Justice: social, economic and political", "Taken from the Russian Revolution of 1917"] },
          { cells: ["Liberty, Equality, Fraternity", "Taken from the French Revolution"] },
        ],
      },
      pyqExampleId: "9eb77239-1097-4e1b-891d-8db1a97c906c",
      selfCheckExample: {
        prompt: "A student says the word 'Republic' in the Preamble means India follows one religion. What does Republic really mean, and which word is about religion?",
        steps: [
          "Republic means the head of state is elected, not born into the post.",
          "The word about religion is Secular: the State treats all religions equally.",
        ],
        answer: "An elected head of state; Secular is the word about religion.",
      },
      practiceSet: [
        { prompt: "From which revolution did the Preamble take the ideals of liberty, equality and fraternity?", answer: "The French Revolution" },
        { prompt: "Which 1960 case held that the Preamble is not a part of the Constitution?", answer: "The Berubari Union case" },
        { prompt: "Which three words did the 42nd Amendment add to the Preamble?", answer: "Socialist, Secular and Integrity" },
        { prompt: "Which word in the Preamble says that no outside power controls India?", answer: "Sovereign" },
      ],
      traps: [
        {
          title: "Nature words are not objectives",
          body: "**Sovereign, socialist, secular, democratic and republic** describe what kind of State India is. The **four objectives** are **justice, liberty, equality and fraternity**.",
        },
        {
          title: "Justice is Russian, liberty is French",
          body: "The ideal of **social, economic and political justice** comes from the **Russian Revolution**. **Liberty, equality and fraternity** come from the **French Revolution**.",
        },
        {
          title: "Secular does not ban religion",
          body: "A secular State **protects every religion equally**. Citizens stay free to practise their own faith under **Article 25**, and the State favours no religion.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcomk-borrowed",
      name: "Borrowed Features and the Federal Balance",
      intuition:
        "The framers took ideas that already worked in other constitutions. RRB names a feature and asks the country, or asks which feature is unitary rather than federal.",
      definition:
        "**Where a feature came from**: the table lists the ones asked most.\n\n" +
        "**Federal or unitary?** India is a federation with a strong Centre.\n" +
        "- **Federal features**: two sets of government (Centre and States), a written Constitution that is supreme, division of powers, an independent judiciary, a Parliament of two Houses.\n" +
        "- **Unitary features**: a single **integrated judiciary**, single citizenship, a strong Centre, governors appointed by the Centre, all-India services, the emergency provisions.",
      table: {
        columns: ["Country", "Features taken"],
        rows: [
          { cells: ["United Kingdom", "Parliamentary government, single citizenship, the cabinet system, two Houses, the office of Speaker, rule of law"] },
          { cells: ["United States", "Fundamental Rights, judicial review, independence of the judiciary, impeachment of the President, the post of Vice-President"] },
          { cells: ["Canada", "A federation with a strong Centre, residuary powers with the Centre, governors appointed by the Centre"] },
          { cells: ["Ireland", "Directive Principles, nomination of members to the Rajya Sabha, the method of electing the President"] },
          { cells: ["Australia", "The Concurrent List, joint sitting of the two Houses"] },
          { cells: ["Germany (Weimar)", "Suspension of Fundamental Rights during an emergency"] },
          { cells: ["Soviet Union", "Fundamental Duties"] },
        ],
      },
      pyqExampleId: "d04b45ed-4076-4d57-af45-cccf30cb40f6",
      selfCheckExample: {
        prompt: "Which country gave India the Concurrent List, and which gave it the Fundamental Duties?",
        steps: [
          "The Concurrent List, a list both the Centre and the States can make laws on, came from Australia.",
          "The Fundamental Duties came from the Soviet Union.",
        ],
        answer: "Australia; the Soviet Union.",
      },
      practiceSet: [
        { prompt: "From which country did India take judicial review?", answer: "The United States" },
        { prompt: "From which country did India take the Directive Principles of State Policy?", answer: "Ireland" },
        { prompt: "Is a single integrated judiciary a federal or a unitary feature of the Indian Constitution?", answer: "Unitary" },
        { prompt: "Is a written Constitution that is supreme over all governments a federal or a unitary feature?", answer: "Federal" },
      ],
      traps: [
        {
          title: "Governors came from Canada, not Britain",
          body: "**Appointment of State governors by the Centre** came from **Canada**, along with residuary powers with the Centre. Britain gave the **parliamentary system**.",
        },
        {
          title: "An integrated judiciary is unitary",
          body: "One **Supreme Court** over all High Courts, enforcing both Central and State laws, is a **unitary** feature, even though an **independent** judiciary is a federal one.",
        },
      ],
    },
  ],
};

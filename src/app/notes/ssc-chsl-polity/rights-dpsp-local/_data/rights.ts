import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_PFR_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Rights",
  title: "Fundamental Rights",
  oneLineDefinition:
    "The rights in Part III of the Constitution, Articles 12 to 35: the six groups and their Articles, who may claim each one, and the five writs that enforce them.",
  whyItMatters:
    "Nine questions in the bank, eight of them from the 2024 shifts. Five ask where a right sits (a Part, an Article or a clause), two ask who a right covers or where a quota came from, and two are on the writs. Six of the nine are marked easy, so these are marks you should not drop.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslpfrri-articles",
      name: "Where each right sits in Part III",
      intuition:
        "Part III reads like a ladder of six steps, and each step owns a short run of Articles. Fix where each step starts (14, 19, 23, 25, 29, 32) and you can place almost any Article an option names, then strike out the ones from the wrong step.",
      definition:
        "The Fundamental Rights are in **Part III**, **Articles 12 to 35**. Today there are **six** groups:\n" +
        "- **Right to equality**: Articles **14 to 18**.\n" +
        "- **Right to freedom**: Articles **19 to 22** (Article **21A**, education, sits here).\n" +
        "- **Right against exploitation**: Articles **23 and 24**.\n" +
        "- **Right to freedom of religion**: Articles **25 to 28**.\n" +
        "- **Cultural and educational rights**: Articles **29 and 30**.\n" +
        "- **Right to constitutional remedies**: Article **32**.\n\n" +
        "The Constitution first had a seventh, the right to property (Article 31). The **44th Amendment (1978)** removed it, and property is now only a legal right under **Article 300A**.",
      table: {
        columns: ["Article", "What it protects", "Group"],
        rows: [
          { cells: ["12 to 35", "The whole list of Fundamental Rights (Part III)", "All six groups"], pyqExampleId: "1dac3550-edcf-4a34-b400-4a864517ea5c" },
          { cells: ["14", "Equality before the law and equal protection of the laws", "Equality"] },
          { cells: ["15", "No discrimination on religion, race, caste, sex or place of birth", "Equality"] },
          { cells: ["16", "Equal opportunity in public employment", "Equality"] },
          { cells: ["17", "Untouchability abolished", "Equality"] },
          { cells: ["18", "Titles abolished", "Equality"] },
          { cells: ["19", "Six freedoms, such as speech, assembly and movement", "Freedom"] },
          { cells: ["20", "20(1) no punishment under a later law, 20(2) no double jeopardy, 20(3) no forced self-incrimination", "Freedom"], pyqExampleId: "ea7e6423-9dc0-42a8-b8cd-0f7126191a4e" },
          { cells: ["21", "Life and personal liberty", "Freedom"] },
          { cells: ["21A", "Free and compulsory education for children aged 6 to 14 (86th Amendment, 2002)", "Freedom"], pyqExampleId: "ecf8719a-d999-4829-ba38-51b326964606" },
          { cells: ["22", "Protection against arbitrary arrest and detention", "Freedom"] },
          { cells: ["23", "Ban on human trafficking and forced labour", "Against exploitation"] },
          { cells: ["24", "No child below 14 in a factory, mine or hazardous work", "Against exploitation"] },
          { cells: ["25 to 28", "Freedom of conscience and religion, managing religious affairs, no tax to promote a religion, religious instruction", "Freedom of religion"] },
          { cells: ["29", "Any section of citizens may conserve its own language, script or culture", "Cultural and educational"], pyqExampleId: "93ecec35-40db-4424-986e-18db075093ba" },
          { cells: ["30", "Minorities may set up and run educational institutions of their choice", "Cultural and educational"], pyqExampleId: "7b372db8-9e29-4689-a111-fb98cafa798f" },
          { cells: ["32", "The right to move the Supreme Court to enforce these rights", "Constitutional remedies"] },
        ],
      },
      pyqExampleId: "93ecec35-40db-4424-986e-18db075093ba",
      selfCheckExample: {
        prompt:
          "A law passed in 2025 makes an act a crime, and the police charge a man for doing it in 2023. Which Article and clause of the Constitution protect him?",
        steps: [
          "Article 20 protects a person in respect of conviction for offences.",
          "Clause (1) bars punishment under a law that came after the act was done.",
          "Clause (2) is double jeopardy and clause (3) is self-incrimination, so neither fits here.",
        ],
        answer: "Article 20(1), which bars punishment under a criminal law made after the act.",
      },
      practiceSet: [
        { prompt: "Which Article of the Constitution abolishes untouchability?", answer: "Article 17" },
        { prompt: "Which Article bars a child below 14 from working in a factory or a mine?", answer: "Article 24" },
        { prompt: "Which clause of Article 20 protects an accused from being forced to be a witness against himself?", answer: "Article 20(3)" },
        { prompt: "Which Amendment Act inserted Article 21A, the right to education?", answer: "The 86th Amendment Act, 2002" },
        { prompt: "How many groups of Fundamental Rights does Part III have today?", answer: "Six" },
      ],
      traps: [
        {
          title: "Article 29 conserves culture, Article 30 runs schools",
          body: "**Article 29** lets any section of citizens keep its own language, script or culture. **Article 30** gives minorities the right to set up and run educational institutions. The two sit side by side, so SSC uses each as the decoy for the other.",
        },
        {
          title: "Article 20 stops at clause 3",
          body: "Article 20 has only **three** clauses: (1) no punishment under a later law, (2) no double jeopardy, (3) no forced self-incrimination. An option that names clause 4 is a decoy.",
        },
        {
          title: "Property is no longer a Fundamental Right",
          body: "The **44th Amendment (1978)** removed the right to property (Article 31) from Part III. It is now a legal right under **Article 300A**, which is why there are six groups and not seven.",
        },
        {
          title: "The education right runs from 6 to 14",
          body: "**Article 21A** covers children aged **6 to 14**, not 5 to 11 or up to 18. Care for children below 6 is a Directive Principle (Article 45), not a Fundamental Right.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpfrri-cover",
      name: "Citizens only, or every person",
      intuition:
        "Read the opening word of the Article. Where it says \"no person\" or \"all children\", a foreign national is covered too. Where it says \"any citizen\" or \"citizens\", only Indians are. Most of SSC's choices fall into place once you sort the options this way.",
      definition:
        "- **Citizens only**: Articles **15, 16, 19, 29 and 30**.\n" +
        "- **Every person, citizen or foreigner**: Articles **14, 20, 21, 21A, 22, 23, 24 and 25 to 28**. An enemy alien cannot claim the arrest safeguards of Article 22.\n\n" +
        "Reservation lives in the citizens-only Articles 15 and 16:\n" +
        "- The **103rd Amendment (2019)** added **Articles 15(6) and 16(6)**, allowing up to **10%** reservation for the **economically weaker sections (EWS)**.\n" +
        "- It followed the **Commission for Economically Backward Classes** headed by **Major General S. R. Sinho** (set up 2006, report 2010).\n" +
        "- In **November 2022** the Supreme Court upheld it in **Janhit Abhiyan v Union of India**.\n" +
        "- Do not mix it with the **Mandal Commission**, whose report led to reservation for the Other Backward Classes.",
      table: {
        columns: ["Article", "Right", "Who may claim it"],
        rows: [
          { cells: ["14", "Equality before the law", "Every person"] },
          { cells: ["15", "No discrimination by the State", "Citizens only"] },
          { cells: ["15(6) and 16(6)", "Up to 10% EWS reservation (103rd Amendment, 2019)", "Citizens only"], pyqExampleId: "5ef2a059-fc2a-42e6-9a69-2b7a8be73de8" },
          { cells: ["16", "Equal opportunity in public employment", "Citizens only"] },
          { cells: ["19", "Six freedoms such as speech and movement", "Citizens only"] },
          { cells: ["20 and 21", "Protection in conviction, life and personal liberty", "Every person"] },
          { cells: ["21A", "Free and compulsory elementary education", "Every person"], pyqExampleId: "72171327-4b16-4679-9f82-f6592fbb8bbc" },
          { cells: ["23 and 24", "Against trafficking, forced labour and child labour", "Every person"] },
          { cells: ["25 to 28", "Freedom of religion", "Every person"] },
          { cells: ["29 and 30", "Minority culture and minority institutions", "Citizens only"] },
        ],
      },
      pyqExampleId: "72171327-4b16-4679-9f82-f6592fbb8bbc",
      selfCheckExample: {
        prompt: "Can a Japanese engineer working in Pune claim the right to life and personal liberty under Article 21?",
        steps: [
          "Article 21 opens with \"No person shall be deprived of his life or personal liberty\".",
          "\"Person\" includes a foreign national, unlike \"citizen\".",
        ],
        answer: "Yes. Article 21 protects every person in India, so a foreigner may claim it.",
      },
      practiceSet: [
        { prompt: "Is the freedom of speech under Article 19 available to a foreign national living in India?", answer: "No. Article 19 is for citizens only." },
        { prompt: "Which Constitution Amendment added the 10% reservation for the economically weaker sections?", answer: "The 103rd Amendment, 2019" },
        { prompt: "Does equality before the law under Article 14 cover citizens only, or every person?", answer: "Every person" },
        { prompt: "Which Article bars the State from discriminating on grounds of religion, race, caste, sex or place of birth?", answer: "Article 15" },
        { prompt: "Which commission's report on economically backward classes was the basis for the EWS quota?", answer: "The Sinho Commission (Major General S. R. Sinho)" },
      ],
      traps: [
        {
          title: "Sinho is EWS, Mandal is OBC",
          body: "The 10% quota for the **economically weaker sections** came from the **Sinho Commission**. The **Mandal Commission** was about the Other Backward Classes, and the **Sarkaria Commission** about Centre and state relations.",
        },
        {
          title: "Article 14 for all, Article 15 for citizens",
          body: "**Equality before the law (Article 14)** covers every person, but the ban on discrimination (**Article 15**) and equal chance in public jobs (**Article 16**) are for **citizens** only.",
        },
        {
          title: "Minority rights are citizens' rights",
          body: "Articles **29 and 30** protect sections of **citizens**. A foreign national cannot claim them, even though they are about minorities.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslpfrri-writs",
      name: "Article 32 and the five writs",
      intuition:
        "A right is only as good as the way to enforce it. Article 32 lets you go straight to the Supreme Court, and the court acts through five writs. Learn each writ's Latin meaning: the meaning tells you what the writ does.",
      definition:
        "- **Article 32**, the right to constitutional remedies, is itself a Fundamental Right. Dr B. R. Ambedkar called it the heart and soul of the Constitution.\n" +
        "- Under Article 32 the **Supreme Court** issues **five** writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto.\n" +
        "- Under **Article 226** a **High Court** issues the same five writs, for Fundamental Rights and also for other legal rights, so its writ power is wider.\n" +
        "- During a national emergency the President may suspend the right to move a court for the rights named in the order (**Article 359**).",
      table: {
        columns: ["Writ", "Meaning of the word", "What it does"],
        rows: [
          { cells: ["Habeas corpus", "To have the body", "Brings a detained person before the court to test whether the detention is lawful"] },
          { cells: ["Mandamus", "We command", "Orders a public official or body to do a duty the law requires"] },
          { cells: ["Prohibition", "To forbid", "Stops a lower court or tribunal from going beyond its jurisdiction while a case is still on"] },
          { cells: ["Certiorari", "To be certified", "Quashes an order a lower court or tribunal has already passed without jurisdiction"], pyqExampleId: "df206e99-5810-4370-8c9f-48c2a2084df0" },
          { cells: ["Quo warranto", "By what authority", "Asks a person in a public office to show the right to hold it"] },
        ],
      },
      pyqExampleId: "df206e99-5810-4370-8c9f-48c2a2084df0",
      selfCheckExample: {
        prompt:
          "A woman's brother is held by the police for four days with no charge and no court order. Which writ should she ask the court for, and what does it make the police do?",
        steps: [
          "The problem is a person held without lawful reason.",
          "Habeas corpus means \"to have the body\": the court orders the detained person to be produced.",
          "The court then decides whether the detention is lawful and frees him if it is not.",
        ],
        answer: "Habeas corpus. The police must bring her brother before the court.",
      },
      practiceSet: [
        { prompt: "Which writ asks a person holding a public office to show by what right he holds it?", answer: "Quo warranto" },
        { prompt: "Which writ orders a public official to perform a duty the law requires?", answer: "Mandamus" },
        { prompt: "Under which Article can a High Court issue writs?", answer: "Article 226" },
        { prompt: "Which writ stops a lower court from hearing a case that is outside its jurisdiction?", answer: "Prohibition" },
        { prompt: "Who called Article 32 the heart and soul of the Constitution?", answer: "Dr B. R. Ambedkar" },
      ],
      traps: [
        {
          title: "Prohibition stops, certiorari undoes",
          body: "**Prohibition** is issued while a case is still pending, to stop a lower court going further. **Certiorari** is issued after the lower court has passed its order, to quash it.",
        },
        {
          title: "The High Court's writ power is wider",
          body: "The Supreme Court under **Article 32** issues writs only for Fundamental Rights. A High Court under **Article 226** may issue them for other legal rights too.",
        },
        {
          title: "Five writs, not four or six",
          body: "The Constitution names **five** writs: habeas corpus, mandamus, prohibition, certiorari and quo warranto. Both the Supreme Court and the High Courts issue the same five.",
        },
      ],
    },
  ],
};

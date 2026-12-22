import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_JUDICIARY_NOTE: SubtopicNote = {
  subtopicName: "The Judiciary",
  title: "The Judiciary",
  oneLineDefinition:
    "The courts settle disputes, review laws and enforce Fundamental Rights; they can do this without fear only because the judiciary is independent of the legislature and the executive.",
  whyItMatters:
    "9 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper; the 7 February 2026 paper set two of them. The papers ask what independence of the judiciary means and which provisions secure it, what the judiciary does (and does not do), which acts violate Article 21, the rights of an arrested person under Article 22, and the elements of a fair trial.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspju-independence",
      name: "Independence of the judiciary",
      intuition:
        "If a powerful politician could sack the judge hearing his own case, no ordinary citizen could hope for justice.",
      definition:
        "- **Independence of the judiciary** means the **legislature and the executive cannot interfere** in the work of the courts, so judges decide without fear or favour.\n" +
        "- It rests on the **separation of powers**: the three organs of government have separate powers.\n" +
        "- Provisions that secure it: judges are **appointed with very little say of the legislature**, they have a **fixed tenure** and are **very hard to remove**, and **Parliament cannot discuss the conduct of a judge** except when considering removal.\n" +
        "- Because it is independent, the judiciary can **uphold the rule of law** and **check the actions of the government**.\n" +
        "- India follows the **supremacy of the Constitution**, not the supremacy of the judiciary.",
      table: {
        columns: ["Provision or idea", "Does it secure independence?"],
        rows: [
          {
            cells: ["No role for the legislature in appointing judges; fixed tenure; no debate on judges' conduct in Parliament", "Yes"],
            pyqExampleId: "fb694417-df47-41f6-acbc-e11c85ec8739",
            noteAmber: "Paper II, August 2023.",
          },
          { cells: ["The President administers the oath to the Chief Justice", "No: it is a formality"] },
          {
            cells: ["The judiciary works under the legislature's pressure if required", "No: that is the opposite of independence"],
            pyqExampleId: "ecee02b3-ce0a-4322-9c22-9545e9d9ecd5",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["Courts uphold the rule of law without fear and check the government", "This is possible because the judiciary is independent"],
            pyqExampleId: "10247cda-4fc1-4697-8005-f6385fbed7aa",
            noteAmber: "Paper II, January 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A state minister phones a district judge and asks her to decide a land case in his cousin's favour. Which principle does this break?",
        steps: [
          "A member of the executive is trying to influence a court's decision.",
          "The courts must be free of such interference: that is the independence of the judiciary.",
        ],
        answer: "The independence of the judiciary",
      },
      practiceSet: [
        { prompt: "Can the executive interfere in a court's decision?", answer: "No." },
        { prompt: "Name one provision that keeps judges free of political pressure.", answer: "Any one: fixed tenure, difficulty of removal, appointment with little say of the legislature, no debate on their conduct in Parliament." },
        { prompt: "Does India follow the supremacy of the judiciary or of the Constitution?", answer: "The supremacy of the Constitution." },
        { prompt: "Is administering the oath to the Chief Justice a guarantee of independence?", answer: "No. It is a formality." },
      ],
      pyqExampleId: "6801269f-aca7-491f-a237-c2c64b226451",
      traps: [
        {
          title: "Independence, not supremacy or activism",
          body: "The judiciary checks the government because it is independent. 'Supremacy of the judiciary' and 'judicial activism' are distractors.",
        },
        {
          title: "Separation of powers, not federalism",
          body: "Federalism divides power between the Centre and the states. Keeping the legislature and executive out of the courts is separation of powers.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspju-roles",
      name: "What the judiciary does",
      intuition:
        "The legislature writes the rules, the executive carries them out, and the courts act as the referee who settles disputes and checks that every rule obeys the Constitution.",
      definition:
        "- **Dispute resolution:** between citizens, between citizens and the government, between two states, and between the Centre and a state.\n" +
        "- **Judicial review:** as the final interpreter of the Constitution, the judiciary can **strike down a law** that violates the basic structure of the Constitution.\n" +
        "- **Upholding the law and enforcing Fundamental Rights:** any citizen can go to the **High Court** or the **Supreme Court** if a Fundamental Right is violated.\n" +
        "- **Making laws is not its job:** that belongs to the legislature.\n" +
        "- The courts have read **Article 21** (Right to Life) widely: it includes the **right to food**, the **right to livelihood** (the case of pavement dwellers in Bombay) and the **right to safe drinking water**, and a life with **dignity**.",
      table: {
        columns: ["Act", "Does it violate Article 21?"],
        rows: [
          {
            cells: ["A factory poisons groundwater that people drink", "Yes: the right to safe water is part of the right to life"],
            pyqExampleId: "686c05b7-fd19-43a1-abe6-c4f59212c04c",
            noteAmber: "Paper II, 7 February 2026: paying below the fixed minimum wage was the other act.",
          },
          { cells: ["A State denies food to people dying of hunger while its godowns overflow", "Yes: the right to food"] },
          { cells: ["A private school charges very high fees", "No: that is a matter for other laws"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Parliament passes a law that takes away citizens' right to free speech completely. Which power of the judiciary can stop this law?",
        steps: [
          "The question is whether a law passed by Parliament agrees with the Constitution.",
          "Striking down such a law is judicial review.",
        ],
        answer: "Judicial review",
      },
      practiceSet: [
        { prompt: "Which court can a citizen approach directly if a Fundamental Right is violated?", answer: "The High Court or the Supreme Court." },
        { prompt: "Who settles a dispute between two state governments?", answer: "The judiciary." },
        { prompt: "Is making new laws a role of the judiciary?", answer: "No. It is the legislature's work." },
        { prompt: "Name two rights the courts have read into Article 21.", answer: "Any two: food, livelihood, safe drinking water, a life with dignity." },
      ],
      pyqExampleId: "7319a42c-7dca-45c8-9afa-045691b824fe",
      traps: [
        {
          title: "Courts review laws, they do not make them",
          body: "In 'role of the judiciary' items, the statement about forming new laws is the one to drop.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspju-justice",
      name: "Arrest, investigation and a fair trial",
      intuition:
        "Even a person accused of a crime keeps rights, because the system must be fair before it can be just.",
      definition:
        "- An **FIR** (First Information Report) starts police investigation of a **cognizable offence**. **Investigation** means collecting evidence: statements of witnesses, documents, material things. The police cannot detain anyone outside the procedure laid down by law, so a relative of the accused cannot simply be held.\n" +
        "- **Article 22** and criminal law give every arrested person these rights: to be **informed of the offence** for which he or she is arrested; to be **presented before a magistrate within 24 hours** of arrest; **not to be ill-treated or tortured** during arrest or in custody; confessions made in police custody **cannot be used as evidence**. A **boy under 15** and **women** cannot be called to the police station **only for questioning** (they can still be arrested).\n" +
        "- **A fair trial:** the accused gets a **copy of the FIR, the charge sheet and the evidence**; the trial is in **open court**; the accused has a **lawyer**; the **defence lawyer may cross-examine** prosecution witnesses; the accused is **presumed innocent**; the judge decides **only on the evidence** presented.\n" +
        "- Roles: the **police** investigate, the **public prosecutor** presents the State's case, the **defence lawyer** speaks for the accused, the **judge** decides.",
      table: {
        columns: ["Statement", "True or false"],
        rows: [
          {
            cells: ["The defence lawyer may not cross-examine prosecution witnesses", "False: cross-examination is part of a fair trial"],
            pyqExampleId: "ec39d1e5-d254-43e9-84f9-c79fe00a6ab1",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["Once an FIR is filed, police can detain any relative of the accused for 24 hours", "False (police investigation does collect evidence)"],
            pyqExampleId: "e69fd147-bb10-4fb7-b1cb-8dc367a4c9f4",
            noteAmber: "Paper II, 7 February 2026.",
          },
          { cells: ["The trial is held in open court", "True"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "In a theft case, the accused and his lawyer are not given a copy of the charge sheet before the trial begins. Is the trial fair, and why?",
        steps: [
          "A fair trial needs the accused to know the case against him so that he can answer it.",
          "So the accused must get a copy of the FIR, the charge sheet and the evidence; without it the trial is not fair.",
        ],
        answer: "No. The accused must be given the charge sheet and the evidence",
      },
      practiceSet: [
        { prompt: "Can a confession made in police custody be used as evidence against the accused?", answer: "No." },
        { prompt: "Who presents the State's case against the accused in court?", answer: "The public prosecutor." },
        { prompt: "What is the full form of FIR?", answer: "First Information Report." },
        { prompt: "Is the accused presumed guilty until proved innocent?", answer: "No. The accused is presumed innocent." },
      ],
      pyqExampleId: "bdbf09db-894c-4c4c-bdb1-701211fd178f",
      traps: [
        {
          title: "24 hours, not 48",
          body: "The time limit for presenting an arrested person before a magistrate is 24 hours. A 48-hour option is the trap.",
        },
        {
          title: "Questioning is not arrest",
          body: "Women and boys under 15 cannot be called to the police station only for questioning; the Constitution does not say they cannot be arrested.",
        },
      ],
    },
  ],
};

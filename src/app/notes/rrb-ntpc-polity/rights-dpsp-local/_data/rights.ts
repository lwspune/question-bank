import type { SubtopicNote } from "@/app/notes/_types";

export const RRB_PFR_RIGHTS_NOTE: SubtopicNote = {
  subtopicName: "Fundamental Rights and Duties",
  title: "Fundamental Rights and Duties",
  oneLineDefinition:
    "What Part III promises every person against the State (Articles 12 to 35), how a court enforces it by writ, and the eleven duties of Article 51A that a citizen owes in return.",
  whyItMatters:
    "Eleven questions in the bank: seven on the rights and four on the duties. Most give a right, a writ power or a duty and ask its Article, its court or the amendment that added it, so a clean table of numbers does most of the work.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrbpfrfr-articles",
      name: "The rights, Article by Article",
      intuition:
        "Part III works like a fence around the person. Each Article closes one gate the State might use: unequal treatment, a gag on speech, forced labour, a ban on worship. Learn the gates in order and the numbers stop feeling random.",
      definition:
        "- Part III runs from **Article 12** (what counts as \"the State\") to **Article 35**. A court can enforce these rights, which is what makes them fundamental.\n" +
        "- **Article 13** makes void any law that takes away or cuts down a Fundamental Right, whether the law was made **before** 1950 or **after**. This is the root of judicial review.\n" +
        "- The rights fall into **six groups**: Equality (14 to 18), Freedom (19 to 22), Against Exploitation (23, 24), Freedom of Religion (25 to 28), Cultural and Educational Rights (29, 30) and the Right to Constitutional Remedies (32).\n" +
        "- The **right to property** was dropped from Part III by the **44th Amendment (1978)**. It is now a legal right under Article 300A.",
      table: {
        columns: ["Article", "What it guarantees"],
        rows: [
          { cells: ["13", "Laws that break a Fundamental Right are void, both old laws and new ones"], pyqExampleId: "1eaf234a-1a96-4dd1-8ed3-0cdf20d04ecf" },
          { cells: ["14", "Equality before law and equal protection of the laws"] },
          { cells: ["15", "No discrimination by religion, race, caste, sex or place of birth; clause (3) allows special provisions for women and children"], pyqExampleId: "c44222b0-a789-46e3-8b15-0a74ada20368" },
          { cells: ["16", "Equal opportunity in public employment"] },
          { cells: ["17", "Untouchability abolished"] },
          { cells: ["18", "Titles abolished (military and academic distinctions allowed)"] },
          { cells: ["19", "Six freedoms: speech, peaceful assembly, associations, movement, residence, any profession or trade"] },
          { cells: ["20", "Protection in respect of conviction for offences"] },
          { cells: ["21", "Protection of life and personal liberty"] },
          { cells: ["21A", "Free and compulsory education for children of 6 to 14 years (86th Amendment, 2002)"], pyqExampleId: "346d0653-0b9d-4481-88a9-5236cbffe838" },
          { cells: ["22", "Protection against arbitrary arrest and detention"] },
          { cells: ["23", "Traffic in human beings, begar and other forced labour banned"], pyqExampleId: "194e07f9-ab3b-4f64-a7ee-bb275b73bca5" },
          { cells: ["24", "No child below 14 in a factory, mine or other hazardous work"] },
          { cells: ["25", "Freedom of conscience and to profess, practise and propagate religion"], pyqExampleId: "7e0a4d9a-bc27-4cf1-a8d0-71ca4649b4eb" },
          { cells: ["29 and 30", "Minorities may protect their language, script and culture, and run their own educational institutions"] },
        ],
      },
      pyqExampleId: "194e07f9-ab3b-4f64-a7ee-bb275b73bca5",
      selfCheckExample: {
        prompt: "An inspector finds a 12-year-old boy packing crackers in a fireworks factory. Which Article of the Constitution does this break?",
        steps: [
          "A child is being made to work, so the right is in the group Against Exploitation (Articles 23 and 24).",
          "Article 23 is about trafficking and forced labour of anyone. Article 24 is the one about children below 14 in factories and hazardous work.",
        ],
        answer: "Article 24.",
      },
      practiceSet: [
        { prompt: "Which Article of the Constitution abolishes untouchability?", answer: "Article 17" },
        { prompt: "Which Article protects life and personal liberty?", answer: "Article 21" },
        { prompt: "Which Constitutional Amendment added Article 21A, the right to education?", answer: "The 86th Amendment, 2002" },
        { prompt: "Which two Articles give minorities cultural and educational rights?", answer: "Articles 29 and 30" },
        { prompt: "Which Constitutional Amendment removed the right to property from the Fundamental Rights?", answer: "The 44th Amendment, 1978" },
      ],
      traps: [
        {
          title: "Article 23 is forced labour, Article 24 is child labour",
          body: "**Article 23** bans trafficking, begar and forced labour of any person. **Article 24** bans work by children **below 14** in factories, mines and hazardous jobs. An option that pins child labour on 23 is wrong.",
        },
        {
          title: "The right to education has three homes",
          body: "The child's **right** is **Article 21A**. The parent's **duty** is **Article 51A(k)**. **Article 45**, a Directive Principle, now covers early childhood care for children **below six**.",
        },
        {
          title: "Article 13 reaches old laws too",
          body: "**Article 13** voids an inconsistent law made **before** the Constitution (clause 1) and one made **after** it (clause 2). A statement that limits it to new laws is false.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrfr-remedies",
      name: "Writs, and limits on the rights",
      intuition:
        "A right on paper needs a door to a court. Article 32 is that door at the Supreme Court and Article 226 at a High Court, and the writs are the five kinds of order a court can pass through it.",
      definition:
        "- **Article 32** lets a person go straight to the **Supreme Court** for a Fundamental Right; it is itself a Fundamental Right. Dr B. R. Ambedkar called it the heart and soul of the Constitution.\n" +
        "- **Article 226** lets a **High Court** issue writs for Fundamental Rights **and** for any other legal right, so its writ power is wider.\n" +
        "- Parliament may give writ power to other courts (Article 32(4)), but it has not done so. A district court or Lok Adalat cannot issue a writ.\n" +
        "- **Article 33**: Parliament may restrict or take away Fundamental Rights of the **armed forces**, police and forces keeping public order.\n" +
        "- **Article 35**: only **Parliament**, not a State legislature, makes laws on certain Fundamental Rights.\n" +
        "- In a National Emergency the President may suspend the enforcement of rights (Article 359), but never of **Articles 20 and 21** (since the 44th Amendment).",
      table: {
        columns: ["Writ or Article", "What it does"],
        rows: [
          { cells: ["Article 32", "Supreme Court issues writs for Fundamental Rights"], pyqExampleId: "04479898-b7a4-4a22-89b6-030e89a8c9e2" },
          { cells: ["Article 226", "High Courts issue writs for Fundamental Rights and other legal rights"] },
          { cells: ["Habeas corpus (\"to have the body\")", "Orders a detained person to be produced before the court, to test the detention"] },
          { cells: ["Mandamus (\"we command\")", "Orders a public official or body to do a public duty it has failed to do"] },
          { cells: ["Prohibition", "Stops a lower court or tribunal from going beyond its power, while the case is still on"] },
          { cells: ["Certiorari", "Quashes an order a lower court or tribunal has already passed without power"] },
          { cells: ["Quo warranto (\"by what authority\")", "Asks a person to show his right to hold a public office"] },
          { cells: ["Article 33", "Parliament may limit the rights of the armed forces and police"], pyqExampleId: "2625ebf4-4b96-45e7-b1df-55205779fcd9" },
        ],
      },
      pyqExampleId: "04479898-b7a4-4a22-89b6-030e89a8c9e2",
      selfCheckExample: {
        prompt: "A man has been kept in a police lock-up for a week and never taken to a magistrate. His wife goes to the High Court of her State. Which writ does she ask for, and under which Article?",
        steps: [
          "She wants the court to see her husband and test whether holding him is lawful. That is habeas corpus.",
          "She is in a High Court, so the Article is 226 (it would be 32 in the Supreme Court).",
        ],
        answer: "Habeas corpus, under Article 226.",
      },
      practiceSet: [
        { prompt: "Which writ asks a person by what authority he holds a public office?", answer: "Quo warranto" },
        { prompt: "Which writ orders a public official to perform a duty he has failed to do?", answer: "Mandamus" },
        { prompt: "Under which Article does the Supreme Court issue writs for Fundamental Rights?", answer: "Article 32" },
        { prompt: "Which Article lets Parliament restrict the Fundamental Rights of members of the armed forces?", answer: "Article 33" },
        { prompt: "During a National Emergency, the enforcement of which two Articles can never be suspended?", answer: "Articles 20 and 21" },
      ],
      traps: [
        {
          title: "Prohibition stops, certiorari quashes",
          body: "**Prohibition** is issued while a case is **still pending**, to stop the lower court. **Certiorari** is issued **after** an order is passed, to cancel it. Both go to courts and tribunals, not to a private person.",
        },
        {
          title: "Only two kinds of court issue writs",
          body: "Writs come from the **Supreme Court** (Article 32) and the **High Courts** (Article 226) alone. Lok Adalats, district courts and sessions courts have no writ power.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrbpfrfr-duties",
      name: "Article 51A, clause by clause",
      intuition:
        "The rights say what the State owes you; the duties say what you owe the country. They were added late, in 1976, and they are a moral checklist rather than a rule a court can enforce on its own.",
      definition:
        "- The duties are in **Part IVA**, a single Article, **Article 51A**.\n" +
        "- The **42nd Amendment (1976)** added **ten** duties, on the advice of the **Swaran Singh Committee**. The **86th Amendment (2002)** added the eleventh, clause (k).\n" +
        "- The idea came from the Constitution of the former **USSR**.\n" +
        "- They apply to **citizens only**, and no court can enforce them directly. Parliament can give one force through a law.",
      table: {
        columns: ["Clause of 51A", "The citizen's duty"],
        rows: [
          { cells: ["(a)", "Abide by the Constitution and respect its ideals, the National Flag and the National Anthem"] },
          { cells: ["(b)", "Cherish the noble ideals of the freedom struggle"] },
          { cells: ["(c)", "Uphold the sovereignty, unity and integrity of India"] },
          { cells: ["(d)", "Defend the country and do national service when called"] },
          { cells: ["(e)", "Promote harmony and brotherhood, and give up practices that insult the dignity of women"] },
          { cells: ["(f)", "Value and preserve the rich heritage of our composite culture"] },
          { cells: ["(g)", "Protect the natural environment (forests, lakes, rivers, wildlife) and have compassion for living creatures"] },
          { cells: ["(h)", "Develop the scientific temper, humanism and the spirit of inquiry and reform"] },
          { cells: ["(i)", "Safeguard public property and give up violence"], pyqExampleId: "1b816517-f132-4955-87d5-5daee7869719" },
          { cells: ["(j)", "Strive towards excellence in every sphere of work"] },
          { cells: ["(k)", "A parent or guardian gives a child of 6 to 14 the chance of education (86th Amendment, 2002)"], pyqExampleId: "370d02ad-bcbd-41db-a92b-86804f7315ce" },
        ],
      },
      pyqExampleId: "370d02ad-bcbd-41db-a92b-86804f7315ce",
      selfCheckExample: {
        prompt: "A college student sees two classmates scratching their names into a new bus shelter and stops them. Which clause of Article 51A is she following?",
        steps: [
          "The bus shelter belongs to the public, and she is protecting it from damage.",
          "Safeguarding public property is clause (i).",
        ],
        answer: "Article 51A(i).",
      },
      practiceSet: [
        { prompt: "Which committee recommended adding Fundamental Duties to the Constitution?", answer: "The Swaran Singh Committee" },
        { prompt: "The idea of Fundamental Duties was taken from the Constitution of which country?", answer: "The former USSR" },
        { prompt: "How many Fundamental Duties does Article 51A list today?", answer: "Eleven" },
        { prompt: "Which clause of Article 51A asks citizens to develop the scientific temper?", answer: "Clause (h)" },
        { prompt: "Which clause of Article 51A asks citizens to protect forests, lakes, rivers and wildlife?", answer: "Clause (g)" },
      ],
      traps: [
        {
          title: "Ten in 1976, the eleventh in 2002",
          body: "The original Constitution had **no** duties. The **42nd Amendment (1976)** added ten and the **86th (2002)** added the duty on education. The 52nd Amendment was anti-defection and the 61st lowered the voting age; neither touched the duties.",
        },
        {
          title: "Duties bind citizens, not foreigners",
          body: "Some Fundamental Rights (Articles 14, 20, 21) protect **every person**, foreigners included. The Fundamental Duties are laid on **citizens only**.",
        },
        {
          title: "Match the duty to its theme",
          body: "Questions group the duties by theme. Composite culture (f), scientific temper (h) and excellence (j) are about culture and the mind. Public property and violence (i) is about public order, so it is the odd one in a culture list.",
        },
      ],
    },
  ],
};

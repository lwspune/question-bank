import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_CG_CONSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "The Constitution and Fundamental Rights",
  title: "The Constitution and Fundamental Rights",
  oneLineDefinition:
    "The Constitution is the supreme law of India: it sets up a democratic, federal, parliamentary government with three organs, divides law making into three lists, and gives every citizen Fundamental Rights.",
  whyItMatters:
    "Eleven questions are on this page, the most of any page in the chapter. Four ask about the Constitution's key features (federalism, democracy, the supreme law), two about the three organs and the three lists, and five about Fundamental Rights (untouchability is asked twice, once with its Article number).",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9cgco-features",
      name: "Key features of the Constitution",
      intuition:
        "A constitution is the rule book that even the government must obey. India's rule book decides who rules, how they are chosen, how power is shared, and what no government can take away from a citizen.",
      definition:
        "- The **Constitution** is the **supreme law of the land**. Parliament, the President and every other law must work within it.\n" +
        "- It was adopted on **26 November 1949** and came into force on **26 January 1950**. **Dr B. R. Ambedkar** chaired its Drafting Committee.\n" +
        "- Its key features are **federalism**, a **parliamentary form of government**, **separation of powers**, **Fundamental Rights** and **secularism**.\n" +
        "- **Democracy**: people have equal political rights, elect their rulers and hold them accountable.",
      table: {
        columns: ["Term", "Meaning"],
        rows: [
          { cells: ["Federalism", "More than one level of government (Union and states)"] },
          { cells: ["Parliamentary government", "People elect representatives who form the government"] },
          { cells: ["Separation of powers", "Legislature, executive and judiciary each do their own work"] },
          { cells: ["Secularism", "The State has no official religion and treats all religions equally"] },
          { cells: ["Democracy", "People elect their rulers and hold them accountable"] },
          { cells: ["Republic", "The head of the State is elected, not a king"] },
        ],
      },
      selfCheckExample: {
        prompt: "India does not have any official religion of the State. Which feature of the Constitution is this?",
        steps: ["A State that does not favour any religion is secular."],
        answer: "Secularism",
      },
      practiceSet: [
        { prompt: "On which date did the Constitution of India come into force?", answer: "26 January 1950" },
        { prompt: "Who chaired the Drafting Committee of the Constitution?", answer: "Dr B. R. Ambedkar" },
        { prompt: "What is a country called where the head of the State is elected and is not a king?", answer: "A republic" },
        { prompt: "India has a Union government and state governments. Which feature of the Constitution is this?", answer: "Federalism" },
      ],
      pyqExampleId: "7593969e-4e01-4c6f-93ec-f1aa9f718930",
      traps: [
        {
          title: "Republic is not the same as democracy",
          body: "A republic only means the head of the State is elected. Equal political rights, elected rulers and accountability together describe a democracy.",
        },
        {
          title: "The Constitution is above Parliament",
          body: "Parliament makes laws, but only within the Constitution. The supreme law of the land is the Constitution.",
        },
        {
          title: "Adopted in 1949, in force in 1950",
          body: "The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950, which is Republic Day.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cgco-organs",
      name: "Three organs and three lists",
      intuition:
        "One body makes the rules, another carries them out, and a third settles quarrels about them. Keeping the three apart stops any one of them from becoming too powerful.",
      definition:
        "- The government has **three organs**: the **legislature** makes laws, the **executive** carries them out, and the **judiciary** settles disputes and checks that laws follow the Constitution.\n" +
        "- Law making is divided into **three lists**.\n" +
        "- **Union List**: only the Union government makes laws (defence, foreign affairs, railways, banking).\n" +
        "- **State List**: only state governments make laws (police, agriculture, trade within the state).\n" +
        "- **Concurrent List**: **both** the Union and the states make laws (education, forests, marriage, adoption).\n" +
        "- Subjects in no list (**residuary subjects**) go to the Union.",
      table: {
        columns: ["List", "Who makes laws", "Examples"],
        rows: [
          { cells: ["Union List", "The Union government", "Defence, foreign affairs, railways"] },
          { cells: ["State List", "State governments", "Police, agriculture"] },
          { cells: ["Concurrent List", "Both", "Education, forests, marriage"] },
          { cells: ["Residuary subjects", "The Union government", "Subjects not in any list"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which organ of the government carries out the laws?",
        steps: ["The legislature makes laws and the executive carries them out."],
        answer: "The executive",
      },
      practiceSet: [
        { prompt: "Which organ of the government makes laws?", answer: "The legislature" },
        { prompt: "On which list is defence?", answer: "The Union List" },
        { prompt: "Who makes laws on residuary subjects?", answer: "The Union government" },
        { prompt: "On which list is the police?", answer: "The State List" },
      ],
      pyqExampleId: "f90555aa-3926-43e8-ada2-93ed386e4983",
      traps: [
        {
          title: "Concurrent means both",
          body: "The Concurrent List is shared: the Union and the states can both make laws on it. Education is on it.",
        },
        {
          title: "Three organs, not two",
          body: "Legislature, executive and judiciary. The judiciary is an organ of the government too.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9cgco-rights",
      name: "Fundamental Rights",
      intuition:
        "Fundamental Rights are promises that the Constitution makes to every citizen, and a court can make the government keep them. They protect people from the government and from one another.",
      definition:
        "- The Constitution gives **six Fundamental Rights**: **Right to Equality**, **Right to Freedom**, **Right against Exploitation**, **Right to Freedom of Religion**, **Cultural and Educational Rights**, and the **Right to Constitutional Remedies**.\n" +
        "- **Untouchability** is abolished by **Article 17** (part of the Right to Equality). This stops the exclusion of so-called lower castes.\n" +
        "- The **Right to Property** was removed from the Fundamental Rights in **1978**.\n" +
        "- The **Right to Information Act (2005)** lets citizens know what the government is doing.\n" +
        "- Dr Ambedkar called the Right to Constitutional Remedies the **heart and soul** of the Constitution, because it lets a citizen go to court when a right is denied.",
      table: {
        columns: ["Article", "What it says"],
        rows: [
          { cells: ["Article 14", "Equality before law"] },
          { cells: ["Article 17", "Untouchability is abolished"] },
          { cells: ["Article 19", "Freedom of speech and expression, and other freedoms"] },
          { cells: ["Article 21", "Right to life and personal liberty"] },
          { cells: ["Articles 25 to 28", "Right to Freedom of Religion"] },
          { cells: ["Article 32", "Right to Constitutional Remedies"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which Fundamental Right lets a citizen go straight to the Supreme Court when another right is denied?",
        steps: ["This is the Right to Constitutional Remedies, under Article 32."],
        answer: "The Right to Constitutional Remedies",
      },
      practiceSet: [
        { prompt: "How many Fundamental Rights does the Constitution of India give?", answer: "Six" },
        { prompt: "Which Article gives the right to life and personal liberty?", answer: "Article 21" },
        { prompt: "In which year was the Right to Property removed from the Fundamental Rights?", answer: "1978" },
        { prompt: "Which Act lets citizens ask the government for information about its work?", answer: "The Right to Information Act, 2005" },
      ],
      pyqExampleId: "4a900275-e77b-4019-af5c-92e72e6fc1e8",
      traps: [
        {
          title: "Property is no longer a Fundamental Right",
          body: "The Right to Property was removed in 1978. The right to work is not a Fundamental Right either.",
        },
        {
          title: "Article 17, not 14",
          body: "Article 14 is equality before law. Untouchability is abolished by Article 17.",
        },
        {
          title: "The Constitution bans untouchability, not religion",
          body: "Freedom of religion is a Fundamental Right. What the Constitution abolishes is the practice of untouchability.",
        },
      ],
    },
  ],
};

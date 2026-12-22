import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PCO_EMERGENCY_NOTE: SubtopicNote = {
  subtopicName: "Emergency Provisions",
  title: "Emergency Provisions",
  oneLineDefinition:
    "Part XVIII's three emergencies (National, President's Rule in a State, and Financial), what the 44th Amendment changed in them, and what happens to the Fundamental Rights while one is in force.",
  whyItMatters:
    "Ten questions in the bank, seven of them from the June shifts and seven of them EASY. They ask an Article number, a deadline for Parliament's approval, or a change made by the 44th Amendment.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupcoem-national",
      name: "The National Emergency",
      intuition:
        "Article 352 is the strongest power in the Constitution: for as long as it lasts, India works almost like a unitary State. The 44th Amendment put three locks on it after the Emergency of 1975.",
      definition:
        "- Once Parliament approves it, a National Emergency lasts **six months** and can be extended six months at a time.\n" +
        "- **Effect (Article 353)**: the Union can give directions to any State, and Parliament can make laws on State List subjects. The federal system works like a **unitary** one, **without any amendment** to the Constitution.\n" +
        "- **Speed move**: in a deadline question, the National Emergency is the odd one out at **one month**. The other two emergencies need approval within two months.",
      table: {
        columns: ["Fact", "Answer"],
        rows: [
          { cells: ["Article", "352"] },
          { cells: ["Grounds today", "War, external aggression or armed rebellion"] },
          { cells: ["Ground before 1978", "Internal disturbance (used in 1975)"] },
          { cells: ["Advice needed", "The Union Cabinet's decision, in writing (since the 44th Amendment)"] },
          { cells: ["Parliament must approve within", "One month (two months before 1978)"] },
          { cells: ["Effect", "Article 353: the Union may direct any State; Parliament may make laws on State subjects"] },
          { cells: ["Proclaimed in", "1962, 1971 and 1975"] },
        ],
      },
      pyqExampleId: "937ea15c-dacd-4054-8ce3-188286b5b0b8",
      selfCheckExample: {
        prompt: "Which Article sets out the effect of a National Emergency, under which the Union may give directions to any State?",
        steps: [
          "Article 352 proclaims the emergency.",
          "The next Article, 353, sets out what the proclamation does.",
        ],
        answer: "Article 353.",
      },
      practiceSet: [
        { prompt: "Once Parliament approves it, how long does a National Emergency last before it must be extended?", answer: "Six months" },
        { prompt: "In which years was a National Emergency proclaimed in India?", answer: "1962, 1971 and 1975" },
        { prompt: "Since the 44th Amendment, what must the President receive in writing before proclaiming a National Emergency?", answer: "The decision of the Union Cabinet" },
      ],
      traps: [
        {
          title: "Internal disturbance is no longer a ground",
          body: "The **44th Amendment (1978)** replaced internal disturbance with **armed rebellion**. An option offering internal disturbance as a ground today is wrong; it was the ground only before 1978.",
        },
        {
          title: "An emergency changes the working, not the text",
          body: "A National Emergency makes the system work as a **unitary** one **without** a constitutional amendment, and India stays a republic.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcoem-rights",
      name: "Fundamental Rights During an Emergency",
      intuition:
        "Two Articles side by side suspend rights in a National Emergency, and they work differently: one acts on its own, the other needs an order from the President. Two Articles are safe from both.",
      definition:
        "- **Article 358** works on its own: when a National Emergency is proclaimed on the ground of war or external aggression, the freedoms of **Article 19** stop limiting the State.\n" +
        "- **Article 359** needs a **Presidential order**, which names the rights whose enforcement in the courts is suspended.\n" +
        "- Since the **44th Amendment (1978)**, **Articles 20 and 21** can never be suspended.\n" +
        "- The idea of suspending Fundamental Rights in an emergency came from Germany's **Weimar Constitution**.",
      table: {
        columns: ["Article", "What it does"],
        rows: [
          { cells: ["358", "Suspends the Article 19 freedoms by itself, only for war or external aggression"] },
          { cells: ["359", "Lets the President suspend the right to move courts for enforcing Fundamental Rights"] },
          { cells: ["20 and 21", "Protection in respect of conviction, and the right to life and personal liberty: never suspended"] },
        ],
      },
      pyqExampleId: "21fc4efc-56ba-40c5-9d27-0ca07f3ec456",
      selfCheckExample: {
        prompt: "Which Article suspends the Article 19 freedoms during a National Emergency, and on which grounds only?",
        steps: [
          "The Article that acts by itself on Article 19 is 358.",
          "Since 1978 it applies only when the ground is war or external aggression, not armed rebellion.",
        ],
        answer: "Article 358; war or external aggression only.",
      },
      practiceSet: [
        { prompt: "Which two Fundamental Rights cannot be suspended even during a National Emergency?", answer: "Articles 20 and 21" },
        { prompt: "Does Article 359 suspend rights by itself, or does it need an order of the President?", answer: "It needs an order of the President" },
        { prompt: "From which constitution did India take the suspension of Fundamental Rights during an emergency?", answer: "The Weimar Constitution of Germany" },
      ],
      traps: [
        {
          title: "358 is Article 19 only",
          body: "**Article 358** suspends **Article 19** alone. The wider suspension of enforcement of the Part III rights is **Article 359**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupcoem-state",
      name: "President's Rule and the Financial Emergency",
      intuition:
        "The other two emergencies are narrower: one takes over a single State whose government has failed, the other is about money and has never been used. Both share the same two-month deadline.",
      definition:
        "- **President's Rule (Article 356)**: usually on the Governor's report. The President takes over the State government, and **Parliament** makes the State's laws (Article 357).\n" +
        "- **Article 355** is the Union's duty to protect every State against external aggression and internal disturbance, and to see that it is governed by the Constitution.\n" +
        "- **Financial Emergency (Article 360)**: the President may order cuts in salaries, including those of Supreme Court and High Court judges. It has **never** been declared.",
      table: {
        columns: ["Fact", "President's Rule", "Financial Emergency"],
        rows: [
          { cells: ["Article", "356", "360"] },
          { cells: ["When", "A State's constitutional machinery fails", "India's financial stability or credit is threatened"] },
          { cells: ["Parliament must approve within", "Two months", "Two months"] },
          { cells: ["Once approved", "Six months at a time, up to three years", "Until revoked; no fresh approval needed"] },
          { cells: ["Ever used?", "Many times", "Never"] },
        ],
      },
      pyqExampleId: "877b5f0a-4a98-4b0a-ab60-980990674e51",
      selfCheckExample: {
        prompt: "Once Parliament approves a Financial Emergency, how long can it continue?",
        steps: [
          "A National Emergency and President's Rule need fresh approval every six months.",
          "A Financial Emergency does not: it runs until the President revokes it.",
        ],
        answer: "Until it is revoked, with no repeated approval.",
      },
      practiceSet: [
        { prompt: "Who makes the laws for a State while President's Rule is in force?", answer: "Parliament" },
        { prompt: "What is the longest time President's Rule can last in a State?", answer: "Three years" },
        { prompt: "Has India ever declared a Financial Emergency?", answer: "No" },
        { prompt: "Which Article puts a duty on the Union to protect every State against external aggression?", answer: "Article 355" },
      ],
      traps: [
        {
          title: "356 is the power, 355 is the duty",
          body: "**Article 355** is the Union's **duty** to protect the States. **Article 356** is the **power** to impose President's Rule when a State's machinery fails.",
        },
        {
          title: "Two months for both 356 and 360",
          body: "Only the National Emergency has a **one-month** limit. **President's Rule** and the **Financial Emergency** both need approval within **two months**.",
        },
      ],
    },
  ],
};

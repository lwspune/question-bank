import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_PFR_PRINCIPLES_NOTE: SubtopicNote = {
  subtopicName: "Directive Principles and Fundamental Duties",
  title: "Directive Principles and Fundamental Duties",
  oneLineDefinition:
    "Part IV, Articles 36 to 51, tells the State what to aim for; Part IVA, a single Article 51A, lists what every citizen owes the country. Neither can be enforced in court.",
  whyItMatters:
    "Twenty-one questions in the bank, fourteen on the Directive Principles and seven on the Fundamental Duties, with 14 EASY and 7 MODERATE. Half the Directive questions give a duty of the State and ask its Article, and the Duties questions keep returning to one amendment and one year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rrupfrdp-nature",
      name: "What the Directive Principles Are",
      intuition:
        "Fundamental Rights mostly tell the State what it must not do to you. Directive Principles tell the State what it should do for you: jobs, fair wages, health, education. A court can enforce the first list, not the second.",
      definition:
        "- **Part IV, Articles 36 to 51**. Article 36 uses the same meaning of \"State\" as Article 12.\n" +
        "- **Article 37**: the Directive Principles **cannot be enforced by any court**, yet they are **fundamental in the governance** of the country, and the State must apply them when it makes laws.\n" +
        "- The idea was borrowed from the **Constitution of Ireland**.\n" +
        "- **Dr B.R. Ambedkar** called them a **novel feature** of the Constitution.\n" +
        "- They are the means to reach the Preamble's ideals of **justice, liberty, equality and fraternity**, and to build a **welfare state**.\n" +
        "- When a Right and a Directive seem to clash, courts use the **doctrine of harmonious construction**: read the two together so both take effect. In **Minerva Mills (1980)** the Supreme Court held that the balance between Parts III and IV is part of the basic structure.\n" +
        "- Parliament can amend the Directive Principles like most other parts of the Constitution.",
      table: {
        columns: ["Point", "Fundamental Rights", "Directive Principles"],
        rows: [
          { cells: ["Part and Articles", "Part III, 12 to 35", "Part IV, 36 to 51"] },
          { cells: ["Enforced by a court", "Yes, through Articles 32 and 226", "No, says Article 37"] },
          { cells: ["What they do", "Mostly stop the State from acting against a person", "Ask the State to act for the people"] },
          { cells: ["Democracy they build", "Political democracy", "Social and economic democracy"] },
          { cells: ["Borrowed from", "The United States Bill of Rights", "The Constitution of Ireland"] },
        ],
      },
      pyqExampleId: "641fd56d-447c-4bb9-9c9b-250154b79adb",
      selfCheckExample: {
        prompt: "From which country's Constitution did India take the idea of Directive Principles of State Policy?",
        steps: [
          "The Bill of Rights from the United States lies behind the Fundamental Rights.",
          "The idea of guiding principles for the State came from Ireland.",
        ],
        answer: "Ireland.",
      },
      practiceSet: [
        { prompt: "Which Article says that the Directive Principles cannot be enforced by any court?", answer: "Article 37" },
        { prompt: "Which Part of the Constitution holds the Directive Principles of State Policy?", answer: "Part IV" },
        { prompt: "Which court doctrine reads a Fundamental Right and a Directive Principle together so that both take effect?", answer: "The doctrine of harmonious construction" },
        { prompt: "In which case of 1980 did the Supreme Court hold that the balance between Parts III and IV is a basic feature?", answer: "Minerva Mills" },
      ],
      traps: [
        {
          title: "Non-justiciable does not mean unimportant",
          body: "**Article 37** says no court can enforce the Directive Principles, and in the same sentence calls them **fundamental in the governance** of the country. An option saying they are mere administrative rules is wrong.",
        },
        {
          title: "Novel feature, not heart and soul",
          body: "Dr Ambedkar called the Directive Principles a **novel feature**. The words **heart and soul** were for **Article 32**, the right to constitutional remedies.",
        },
        {
          title: "The Directive Principles can be amended",
          body: "They are not fixed for ever. Parliament can amend Part IV, as the 42nd and 44th Amendments did when they added to it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrdp-articles",
      name: "The Directive Articles, 38 to 51",
      intuition:
        "Each Directive Article names one goal for the State. The question gives the goal and asks the number, so learn the run in order and notice where the 42nd Amendment slipped in its A-numbered Articles.",
      definition:
        "- The **42nd Amendment (1976)** added **39A, 43A and 48A**. The **44th Amendment (1978)** added **38(2)**. The **86th Amendment (2002)** rewrote **Article 45**.\n" +
        "- A common way to sort them: **socialist** goals (38, 39, 39A, 41, 42, 43, 43A, 47), **Gandhian** goals (40 village panchayats, 43 cottage industries, 46 weaker sections, 47 prohibition, 48 cattle) and **liberal** goals (44, 45, 48, 48A, 49, 50, 51).\n" +
        "- Articles **41, 42 and 43** sit in a row: the right to work, then fair conditions at work, then a living wage.",
      table: {
        columns: ["Article", "Directs the State to"],
        rows: [
          { cells: ["38(1)", "Secure a social order for the welfare of the people, with social, economic and political justice"] },
          { cells: ["38(2)", "Reduce inequalities in income, status, facilities and opportunities"] },
          { cells: ["39", "Secure livelihood, fair sharing of resources, equal pay for equal work, care of workers and children"] },
          { cells: ["39A", "Secure equal justice and free legal aid"] },
          { cells: ["40", "Organise village panchayats"] },
          { cells: ["41", "Give the right to work, to education and to public help in old age, sickness and unemployment"] },
          { cells: ["42", "Ensure just and humane conditions of work and maternity relief"] },
          { cells: ["43", "Secure a living wage and a decent standard of life for workers; promote cottage industries"] },
          { cells: ["43A", "Give workers a share in the management of industries"] },
          { cells: ["44", "Secure a uniform civil code for citizens"] },
          { cells: ["45", "Provide early childhood care and education for children below six"] },
          { cells: ["46", "Promote the educational and economic interests of Scheduled Castes, Scheduled Tribes and weaker sections"] },
          { cells: ["47", "Raise nutrition and public health; prohibit harmful intoxicating drinks and drugs"] },
          { cells: ["48", "Organise agriculture and animal husbandry; protect cows and other cattle"] },
          { cells: ["48A", "Protect and improve the environment, forests and wildlife"] },
          { cells: ["49", "Protect monuments of national importance"] },
          { cells: ["50", "Separate the judiciary from the executive"] },
          { cells: ["51", "Promote international peace and security"] },
        ],
      },
      pyqExampleId: "648beb86-6801-4e54-a668-f5aa215ba709",
      selfCheckExample: {
        prompt: "Which Directive Article asks the State to separate the judiciary from the executive in its public services?",
        steps: [
          "This is a liberal goal about how the State is run, so look near the end of the run, from 44 to 51.",
          "Article 49 is monuments and 51 is world peace; the one between them, 50, is the judiciary.",
        ],
        answer: "Article 50.",
      },
      practiceSet: [
        { prompt: "Which Article asks the State to secure a uniform civil code for citizens?", answer: "Article 44" },
        { prompt: "Which Article asks the State to protect monuments of national importance?", answer: "Article 49" },
        { prompt: "Which Article asks the State to give early childhood care and education to children below six?", answer: "Article 45" },
        { prompt: "Which Amendment added Article 38(2)?", answer: "The 44th Amendment, 1978" },
        { prompt: "Which Directive Article asks the State to give workers a share in the management of industries?", answer: "Article 43A" },
      ],
      tricks: [
        {
          title: "Work, workplace, wage",
          body: "For the three labour Articles, say them in order: **41** the right to work, **42** the workplace (humane conditions and maternity relief), **43** the wage (a living wage). An option list of 41, 42, 43 and 47 then sorts itself.",
        },
      ],
      traps: [
        {
          title: "Article 39A is legal aid, Article 51A is duties",
          body: "Both carry an A. **39A** asks the State to give **free legal aid**; **51A** lists the citizens' **Fundamental Duties**. Neither is about the other.",
        },
        {
          title: "The environment appears twice",
          body: "**Article 48A** tells the **State** to protect the environment. **Article 51A(g)** tells the **citizen** to do the same. A question that says \"directs the State\" wants **48A**.",
        },
        {
          title: "Article 40 is not Part IX",
          body: "**Article 40**, a Directive Principle since 1950, only asks the State to organise village panchayats. The binding rules on panchayats came in **Part IX**, added by the 73rd Amendment in 1992.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrdp-duties",
      name: "Where the Fundamental Duties Came From",
      intuition:
        "The Duties were not in the Constitution of 1950. A committee suggested them during the Emergency, one amendment put in ten, and a later amendment added one more.",
      definition:
        "- **Part IVA** has a single Article, **Article 51A**, which lists the duties.\n" +
        "- They were added on the advice of the **Swaran Singh Committee**, which had suggested **eight**. The **42nd Amendment (1976)** put in **ten**.\n" +
        "- The **86th Amendment (2002)** added the **eleventh**, clause (k).\n" +
        "- The idea was borrowed from the Constitution of the **USSR**.\n" +
        "- The duties apply to **citizens only**, and like the Directive Principles they **cannot be enforced** by a court directly.\n" +
        "- In **1999** the **Justice J.S. Verma Committee** reported on putting the duties into practice; it found that some laws already enforce a few of them.",
      table: {
        columns: ["Year", "Step"],
        rows: [
          { cells: ["1976", "The Swaran Singh Committee recommends Fundamental Duties"] },
          { cells: ["1976", "The 42nd Amendment adds Part IVA and Article 51A with ten duties"] },
          { cells: ["1999", "The Justice J.S. Verma Committee submits its report on the duties"] },
          { cells: ["2002", "The 86th Amendment adds the eleventh duty, Article 51A(k)"] },
        ],
      },
      pyqExampleId: "fd34c78e-d3f6-4a7b-918c-34f286b24421",
      selfCheckExample: {
        prompt: "From which country's Constitution did India take the idea of Fundamental Duties?",
        steps: [
          "The Directive Principles came from Ireland, so set Ireland aside.",
          "The Duties were modelled on the Constitution of the former Soviet Union.",
        ],
        answer: "The USSR.",
      },
      practiceSet: [
        { prompt: "In which Part of the Constitution are the Fundamental Duties?", answer: "Part IVA" },
        { prompt: "How many Fundamental Duties does the Constitution list today?", answer: "Eleven" },
        { prompt: "Do the Fundamental Duties apply to foreigners living in India?", answer: "No, to citizens only" },
        { prompt: "How many duties had the Swaran Singh Committee suggested?", answer: "Eight" },
      ],
      traps: [
        {
          title: "Ten in 1976, eleven since 2002",
          body: "A question about the year **1976** or the **42nd Amendment** wants **ten**. The number **eleven** is right only after the **86th Amendment (2002)**.",
        },
        {
          title: "Article 51 is a Directive, 51A is the Duties",
          body: "**Article 51** asks the State to promote international peace and sits in Part IV. The Duties are **Article 51A** in Part IVA. An option that says only \"Article 51\" is wrong.",
        },
        {
          title: "The 44th Amendment did not add duties",
          body: "The **44th Amendment (1978)** removed the right to property and added Article 38(2). The Duties came from the **42nd**, two years earlier.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rrupfrdp-eleven",
      name: "The Eleven Duties of Article 51A",
      intuition:
        "Read the list as a citizen's promise: respect the Constitution, guard the country, live in harmony, care for heritage and nature, think scientifically, protect public property, aim high, and send your child to school.",
      definition:
        "Clauses **(a) to (j)** came with the **42nd Amendment (1976)**; clause **(k)** came with the **86th Amendment (2002)**. The same 86th Amendment also made education a Fundamental Right in **Article 21A** and rewrote **Article 45**.",
      table: {
        columns: ["Clause", "Every citizen shall"],
        rows: [
          { cells: ["(a)", "Abide by the Constitution and respect its ideals, the National Flag and the National Anthem"] },
          { cells: ["(b)", "Cherish the noble ideals of the freedom struggle"] },
          { cells: ["(c)", "Uphold the sovereignty, unity and integrity of India"] },
          { cells: ["(d)", "Defend the country and render national service when called upon"] },
          { cells: ["(e)", "Promote harmony and brotherhood, and give up practices that insult the dignity of women"] },
          { cells: ["(f)", "Value and preserve the rich heritage of the composite culture"] },
          { cells: ["(g)", "Protect and improve the natural environment, and have compassion for living creatures"] },
          { cells: ["(h)", "Develop the scientific temper, humanism and the spirit of inquiry and reform"] },
          { cells: ["(i)", "Safeguard public property and give up violence"] },
          { cells: ["(j)", "Strive towards excellence in every sphere"] },
          { cells: ["(k)", "As a parent or guardian, give a child aged 6 to 14 the chance of education"] },
        ],
      },
      pyqExampleId: "00715ae0-3a60-471e-9a49-2bc7826147a1",
      selfCheckExample: {
        prompt: "Which clause of Article 51A asks every citizen to develop the scientific temper and the spirit of inquiry?",
        steps: [
          "Nature is clause (g); the clause right after it moves from nature to the mind.",
          "That clause, (h), names the scientific temper, humanism and the spirit of inquiry.",
        ],
        answer: "Clause (h).",
      },
      practiceSet: [
        { prompt: "Which Fundamental Duty asks citizens to safeguard public property and give up violence?", answer: "Article 51A(i)" },
        { prompt: "Which clause of Article 51A asks citizens to strive towards excellence?", answer: "Clause (j)" },
        { prompt: "Which Fundamental Duty asks citizens to respect the National Flag and the National Anthem?", answer: "Article 51A(a)" },
      ],
      traps: [
        {
          title: "Clause (k) is the parent's duty, Article 21A the child's right",
          body: "The **86th Amendment (2002)** did both: **Article 21A** gives a child of 6 to 14 the **right** to education, and **Article 51A(k)** puts the **duty** on the parent or guardian.",
        },
        {
          title: "Voting and paying tax are not on the list",
          body: "None of the eleven duties is to vote or to pay taxes. An option built on either is not a Fundamental Duty.",
        },
      ],
    },
  ],
};

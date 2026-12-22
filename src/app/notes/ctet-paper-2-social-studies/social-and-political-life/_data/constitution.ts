import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_CONSTITUTION_NOTE: SubtopicNote = {
  subtopicName: "The Constitution",
  title: "The Constitution",
  oneLineDefinition:
    "The Constitution is the basic set of rules every Indian, the government included, must follow: it states the ideals of the country, divides power, guarantees Fundamental Rights and makes the State secular.",
  whyItMatters:
    "17 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper; the 2026 papers alone set six of them. The papers ask what a constitution is for, the ideals of the Preamble, the key features (federalism, the three lists, separation of powers, Directive Principles, the basic structure), which right a court case falls under, and what principled distance means in Indian secularism.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspco-purpose",
      name: "What a constitution does and the Preamble",
      intuition:
        "A game like football needs fixed rules that every player, even the captain, must follow. A constitution is that rulebook for a whole country.",
      definition:
        "- A constitution lays down the **basic rules** that **everyone** has to follow, including the people who govern. These are the country's **constitutive rules**.\n" +
        "- It sets out the **ideals** the country wants to live by, so that people of many communities can **live together**.\n" +
        "- It fixes the relationship **among citizens** and the relationship **between the people and the government**: what powers the government has and what limits protect citizens.\n" +
        "- It guards against **misuse of power** by the government and against the **tyranny of the majority** over minorities.\n" +
        "- It is not frozen. It can be **amended**, and it is a tool for **changing society** (for example, abolishing untouchability).\n" +
        "- The **Preamble** promises **Justice** (social, economic and political), **Liberty** (of thought, expression, belief, faith and worship), **Equality** (of status and opportunity) and **Fraternity**. The ideals of liberty, equality and fraternity come from the **French Revolution**.",
      table: {
        columns: ["Statement about the Constitution", "True or false"],
        rows: [
          {
            cells: ["It lays down the basic laws or rules that everyone must follow", "True"],
            pyqExampleId: "449cb78c-dfa0-47f0-9029-ec4ac0ea2a04",
            noteAmber: "Paper II, 14 December 2024.",
          },
          {
            cells: ["It decides the relationship between the people and the government", "True"],
            pyqExampleId: "bbd2c57f-270d-4ee7-b05e-1c7ec1a3d2be",
            noteAmber: "Paper II, July 2024.",
          },
          { cells: ["It lays down the national curriculum framework", "False"] },
          {
            cells: ["Its ideals of liberty, equality and fraternity were borrowed from the American Revolution", "False: from the French Revolution"],
            pyqExampleId: "87dc6005-881c-4f68-81dc-8bd2beaed3e8",
            noteAmber: "Paper II, July 2024.",
          },
          {
            cells: ["The Preamble names Freedom as one of its ideals", "False: the word used is Liberty"],
            pyqExampleId: "f20e1512-7f9f-4e85-beae-589385d24920",
            noteAmber: "Paper II, 7 February 2026.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A newly elected government says that, since it won most of the votes, it may now ban the language of a small community. What does a constitution do in such a case?",
        steps: [
          "Winning an election does not put a government above the basic rules; it must follow them too.",
          "A constitution protects minorities against domination by the majority, so such a ban would go against it.",
        ],
        answer: "It limits the government and protects the minority from the majority",
      },
      practiceSet: [
        { prompt: "Does the Constitution bind only the citizens, or the government too?", answer: "Both. The government must follow it too." },
        { prompt: "Name the four ideals promised in the Preamble.", answer: "Justice, Liberty, Equality and Fraternity." },
        { prompt: "From which revolution do the ideals of liberty, equality and fraternity come?", answer: "The French Revolution." },
        { prompt: "Against what kind of domination does a constitution protect minorities?", answer: "Domination by the majority (the tyranny of the majority)." },
      ],
      pyqExampleId: "d3a83f19-c28c-484c-82b2-12a3f53cd13d",
      traps: [
        {
          title: "Liberty, not Freedom",
          body: "The Preamble's word is Liberty. An option offering Freedom as a Preamble ideal is the odd one out, even though the two words mean nearly the same.",
        },
        {
          title: "The Constitution is not static",
          body: "An option saying the Constitution keeps society unchanged is wrong. It can be amended and was written to bring change.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspco-features",
      name: "Key features of the Constitution",
      intuition:
        "Power in India is spread out like the branches of a tree, so that no single person or office can hold all of it.",
      definition:
        "- **Federalism:** more than one level of government: the **Union** (Centre), the **states**, and **Panchayati Raj** as the third tier. Many levels let regions with different languages and cultures run their own affairs.\n" +
        "- The Constitution has **three lists** of subjects: the **Union List** (defence, foreign affairs, railways, major taxes such as income tax), the **State List** (police, prisons, public health) and the **Concurrent List** (education, since the 42nd Amendment of 1976).\n" +
        "- **Parliamentary form of government:** representatives are elected by **universal adult franchise**, every adult citizen having one vote.\n" +
        "- **Separation of powers:** the **legislature**, the **executive** and the **judiciary** have separate powers and check one another.\n" +
        "- **Fundamental Rights** protect citizens against the **arbitrary and absolute exercise of power by the State**, and they can be enforced in court.\n" +
        "- **Directive Principles of State Policy** guide the State to make laws and policies that **reduce poverty** and bring social and economic justice. They are not enforceable in court.\n" +
        "- **Secularism:** the State does not promote any one religion as the state religion.\n" +
        "- The **basic structure** doctrine (the **Kesavananda Bharati case, 1973**): Parliament can amend the Constitution but cannot destroy its basic structure. The words 'basic structure' do not appear in the Constitution, and the Court has never given a complete list.",
      table: {
        columns: ["Feature", "What it does"],
        rows: [
          {
            cells: ["Federalism", "Creates many levels of government, which meets the needs of India's cultural diversity"],
            pyqExampleId: "da15b366-a8e8-41bb-8175-1e331bd7fc90",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["The three lists", "State List: health. Union List: taxes. Concurrent List: education"],
            pyqExampleId: "bfe34fc0-5f40-4ea2-b898-561c43892ba7",
            noteAmber: "Paper II, 15 December 2024.",
          },
          {
            cells: ["Fundamental Rights", "Protect citizens against arbitrary and absolute State power"],
            pyqExampleId: "6aaea42c-4ca6-4ba2-a044-800e17bdf8a0",
            noteAmber: "Paper II, 7 February 2026.",
          },
          {
            cells: ["Universal adult franchise, equality before law, special provisions for the disadvantaged", "All features of the Constitution (special privileges for the judiciary are not)"],
            pyqExampleId: "075662e3-d081-46cc-a83c-ed6d4a721ee6",
            noteAmber: "Paper II, 1 March 2026.",
          },
          {
            cells: ["Basic structure", "Limits Parliament's power to amend; laid down in 1973"],
            pyqExampleId: "4abc5bc0-0014-46f2-95d3-80748eb30e5a",
            noteAmber: "Paper II, 15 December 2024.",
          },
        ],
      },
      selfCheckExample: {
        prompt:
          "A state government wants to make a law on its police force, and Parliament wants to make a law on defence. Which list does each subject belong to?",
        steps: [
          "Police is a subject the states handle, so it is in the State List.",
          "Defence concerns the whole nation, so it is in the Union List.",
        ],
        answer: "Police: State List. Defence: Union List",
      },
      practiceSet: [
        { prompt: "Which feature divides power among the legislature, the executive and the judiciary?", answer: "Separation of powers." },
        { prompt: "Can a citizen go to court to enforce a Directive Principle?", answer: "No. Directive Principles are not enforceable in court." },
        { prompt: "In which list has education been since the 42nd Amendment?", answer: "The Concurrent List." },
        { prompt: "In which case was the basic structure doctrine laid down?", answer: "The Kesavananda Bharati case of 1973." },
      ],
      pyqExampleId: "0c9aa90e-3219-4b1f-990d-ab70b3f74c52",
      traps: [
        {
          title: "Rights protect, Directives guide",
          body: "Fundamental Rights shield the citizen from the State and are enforceable. Directive Principles guide the State on welfare and are not enforceable. Do not swap them.",
        },
        {
          title: "Education is not on the State List",
          body: "Education moved to the Concurrent List in 1976. Health is the State List subject in such match-the-list items.",
        },
        {
          title: "The Court never defined the basic structure",
          body: "A statement that the Supreme Court has clearly defined 'basic structure' is false; it adds features case by case.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspco-rights",
      name: "The Fundamental Rights",
      intuition:
        "Fundamental Rights are a fence the Constitution puts around every citizen, which even the government may not cross.",
      definition:
        "- **Right to Equality:** all are equal before the law; no discrimination on grounds of religion, caste or sex; untouchability is abolished.\n" +
        "- **Right to Freedom:** speech and expression, forming associations, moving and living anywhere in India, any profession or business.\n" +
        "- **Right against Exploitation:** no human trafficking, no forced labour, no child under 14 in factories, mines or hazardous work.\n" +
        "- **Right to Freedom of Religion:** every person may practise, profess and propagate the religion of their choice.\n" +
        "- **Cultural and Educational Rights:** religious and linguistic minorities can set up their own educational institutions to preserve their culture.\n" +
        "- **Right to Constitutional Remedies:** a citizen can go to court if a Fundamental Right is violated.\n" +
        "- **Article 21** (Right to Life and personal liberty) has been read by the Supreme Court to mean a life with dignity: it includes the **right to food**, the **right to privacy**, the right to **safe water** and pollution-free air.\n" +
        "- **Special treatment to ensure equal opportunity**, such as reservation for groups that faced long discrimination, does not violate equality. Favouring relatives or one's own region does.",
      table: {
        columns: ["Situation", "Right involved"],
        rows: [
          {
            cells: ["The Court reads the right to food and privacy into the right to life", "Article 21, Right to Life"],
            pyqExampleId: "233c25b8-f3a7-4c3b-b7df-df129f3ac2be",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Minorities protected from cultural domination and discrimination by the majority", "Cultural and Educational Rights, with the Right to Equality"],
            pyqExampleId: "fb25b2b6-9ca8-4b08-b93b-12320eaecf03",
            noteAmber: "Paper II, January 2024: these rights do not guarantee economic opportunities.",
          },
          { cells: ["A 13-year-old made to work in a carpet factory", "Right against Exploitation"] },
          { cells: ["A group refused permission to open its own language-medium school", "Cultural and Educational Rights"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A town council stops people of one religion from using the public park. Which Fundamental Right does this break?",
        steps: [
          "Everyone has access to public places, and no one may be discriminated against on the ground of religion.",
          "Both of these are part of the Right to Equality.",
        ],
        answer: "The Right to Equality",
      },
      practiceSet: [
        { prompt: "Which right lets a citizen go to the High Court or Supreme Court when a Fundamental Right is violated?", answer: "The Right to Constitutional Remedies." },
        { prompt: "Which Article has the Supreme Court used to include the right to safe drinking water?", answer: "Article 21, the Right to Life." },
        { prompt: "Which Fundamental Right abolishes untouchability?", answer: "The Right to Equality." },
        { prompt: "Which Fundamental Right lets every person practise and propagate the religion of their choice?", answer: "The Right to Freedom of Religion." },
      ],
      pyqExampleId: "daa01d91-5d43-455e-90b3-458358707af7",
      traps: [
        {
          title: "Equal opportunity can need special treatment",
          body: "Reservation for groups denied opportunity for centuries makes equality real; it is not a violation of it. Nepotism and regional favouritism are.",
        },
        {
          title: "Article 21 is wide",
          body: "Food, privacy, clean water and air all sit under Article 21 as the courts read it, not under Article 14 or 19.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspco-secularism",
      name: "Indian secularism and principled distance",
      intuition:
        "The Indian State keeps away from religion, but it steps in when a religious practice hurts people.",
      definition:
        "- A secular State does not officially promote any one religion. In India it aims that **one religious community does not dominate another**, that **some members do not dominate others within the same religion**, and that the State neither **enforces a religion** nor takes away **religious freedom**.\n" +
        "- It uses three ways: **distance** (government schools, courts and offices do not promote any one religion), **non-interference** (exceptions that respect a practice, such as a Sikh's turban instead of a helmet) and **intervention** (for example, abolishing untouchability).\n" +
        "- **Principled distance:** the State keeps away from religion, but any interference must follow the **ideals of the Constitution**, and it may regulate religious affairs when needed.\n" +
        "- **India and the USA differ.** In the USA there is **strict separation**: neither the State nor religion interferes in the other. In India the State **can intervene** in religion for reform, and the Constitution **protects minority rights**.\n" +
        "- Practices with religious or customary backing that the State has ended include **untouchability** and **child marriage**. Child labour laws and workplace rules are not interventions in religion.",
      table: {
        columns: ["Statement", "India or USA"],
        rows: [
          {
            cells: ["Neither the State nor religion interferes in the other's affairs", "USA"],
            pyqExampleId: "dc66c41f-c6e3-4769-97d8-d9ff044ebe93",
            noteAmber: "Paper II, August 2023: India adds protection of minority rights.",
          },
          {
            cells: ["The State may interfere in religion on the basis of constitutional ideals and regulate it when needed", "India"],
            pyqExampleId: "0a9a44c5-fbcd-4630-ad3f-260a5a495572",
            noteAmber: "Paper II, January 2024.",
          },
          { cells: ["The State may support religious reform", "India"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A government school decides not to hold any religious festival on its premises. Which way of Indian secularism is this?",
        steps: [
          "A government institution is keeping away from promoting any religion.",
          "That is the strategy of distance.",
        ],
        answer: "Distance: the State does not promote any one religion",
      },
      practiceSet: [
        { prompt: "Name the three ways Indian secularism prevents religious domination.", answer: "Distance, non-interference and intervention." },
        { prompt: "Sikhs are allowed to wear a turban instead of a helmet. Which way is this?", answer: "Non-interference." },
        { prompt: "In which country is there strict separation of State and religion: India or the USA?", answer: "The USA." },
        { prompt: "On what basis may the Indian State interfere in religion?", answer: "On the basis of the ideals of the Constitution." },
      ],
      pyqExampleId: "7c8a6735-8b95-4366-9e03-c3ac7699b4c8",
      traps: [
        {
          title: "India is not strict separation",
          body: "Options saying India keeps religion and State fully apart, or that State and religion cannot cross each other's boundary, describe the USA, not India.",
        },
        {
          title: "Not every social law is about religion",
          body: "Ending untouchability and child marriage touched religious custom. Banning child labour or setting workplace rules did not.",
        },
      ],
    },
  ],
};

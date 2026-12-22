import type { SubtopicNote } from "@/app/notes/_types";

export const C2_SS_SP_DIVERSITY_NOTE: SubtopicNote = {
  subtopicName: "Diversity",
  title: "Diversity",
  oneLineDefinition:
    "India's many languages, faiths and ways of life grew from people mixing over centuries; diversity is a strength, but prejudice, stereotypes and discrimination turn difference into inequality.",
  whyItMatters:
    "11 questions, from all eight Paper II papers, the August 2023 paper to the 1 March 2026 paper. The papers ask who coined 'unity in diversity' and how diversity arose, and above all how to tell prejudice, stereotype, discrimination and inequality apart, often in a classroom scene or a match-the-columns item.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "c2xspdi-unity",
      name: "Diversity and unity in diversity",
      intuition:
        "When people travel, trade and settle in new places, their food, words and customs mix with local ones, and something new is born.",
      definition:
        "- **Diversity** means variety: of language, religion, food, dress, festivals and ways of life.\n" +
        "- It grew as people **moved, traded and settled** in new places, so that their cultures **intermixed** with local ones. **Geography** (a cold desert, a coast, a forest) also shapes how people live.\n" +
        "- **Jawaharlal Nehru** coined the phrase **'unity in diversity'**, in *The Discovery of India*: India's unity was not imposed from outside but tolerated and welcomed many beliefs and customs.\n" +
        "- People of different faiths and regions came together in the **freedom struggle**, which shows unity across diversity.\n" +
        "- Recognising **many religions** (plurality) is itself a feature of India's diversity.",
      table: {
        columns: ["Statement", "Verdict"],
        rows: [
          {
            cells: ["'Unity in diversity' was coined by Jawaharlal Nehru", "True"],
            pyqExampleId: "2536de8f-2940-4226-93fc-358a405ef8ec",
            noteAmber: "Paper II, July 2024: not Gandhi, Bose or Patel.",
          },
          { cells: ["Diversity grew from a homogeneous population with identical traits", "False: sameness does not create variety"] },
          { cells: ["Recognising many religions is not part of India's diversity", "False"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "Traders from Arabia settled on the Kerala coast centuries ago, and today local food there uses spices and dishes from both cultures. What does this show?",
        steps: [
          "New people arrived through trade and settled.",
          "Their ways mixed with local ones to make something new, which is how diversity grows.",
        ],
        answer: "Diversity grows from people moving and cultures intermixing",
      },
      practiceSet: [
        { prompt: "Who coined the phrase 'unity in diversity'?", answer: "Jawaharlal Nehru." },
        { prompt: "In which book did Nehru write about unity in diversity?", answer: "The Discovery of India." },
        { prompt: "Name one thing besides people mixing that shapes how people live in a region.", answer: "Geography (the land and climate)." },
        { prompt: "Is having many religions a weakness of India's diversity?", answer: "No. Plurality of religions is a feature of India's diversity." },
      ],
      pyqExampleId: "2c927d28-1f8f-4688-add6-28699c98cec9",
      traps: [
        {
          title: "Nehru, not Gandhi",
          body: "The phrase 'unity in diversity' is Nehru's. Gandhi, Bose and Patel are the usual distractors.",
        },
        {
          title: "Sameness does not make diversity",
          body: "Options like a homogeneous population, shared genes or identical traits describe sameness. Diversity comes from mixing.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "c2xspdi-stereotype",
      name: "Prejudice and stereotype",
      intuition:
        "A prejudice is a bad opinion formed before knowing a person. A stereotype is a single picture pasted on a whole group.",
      definition:
        "- **Prejudice** means **judging people negatively** or seeing them as **inferior**. It shows as **disrespect** for those who are different and leads to **discrimination**. Thinking someone superior is not prejudice against them.\n" +
        "- A **stereotype** **fixes a whole group into one image**, as if every member were the same: 'girls are good at cooking', 'boys don't cry', 'women are emotional', 'people in cities only care about money'.\n" +
        "- Stereotypes **stop us seeing each person's own qualities and skills**, so they also **stop people doing things they are good at**.\n" +
        "- Calling one language **superior** to others is a **prejudiced** statement.\n" +
        "- Ideas of **purity and pollution** are linked to the **caste system** and were used to justify untouchability.",
      table: {
        columns: ["Example", "What it shows"],
        rows: [
          {
            cells: ["Students pick dolls in bright clothes and dancing poses to stand for all Adivasis", "Stereotype"],
            pyqExampleId: "43c5bdc4-b207-4780-a906-fc8b15e47b7c",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Judging others negatively, disrespecting them, discriminating against them", "Prejudice (considering them superior is not)"],
            pyqExampleId: "3ad37535-6787-46d4-8e07-2b1b4f5cdf83",
            noteAmber: "Paper II, August 2023.",
          },
          {
            cells: ["Stereotypes stop people doing what they are good at, because they hide each person's skills", "Both true, and the second explains the first"],
            pyqExampleId: "fae9b879-4174-4dea-bf43-83240856b993",
            noteAmber: "Paper II, January 2024.",
          },
          { cells: ["'Villagers are superstitious'", "Prejudice: a negative judgement of a group"] },
        ],
      },
      selfCheckExample: {
        prompt:
          "A teacher hears a student say, 'People from the hills are all simple and slow.' Is this a stereotype, and why?",
        steps: [
          "The statement pastes one image on everyone from the hills.",
          "Fixing a whole group into one image is a stereotype (and it is also a negative judgement).",
        ],
        answer: "Yes. It fixes a whole group into one image",
      },
      practiceSet: [
        { prompt: "Is 'girls should learn to cook' a stereotype?", answer: "Yes. It fixes one role on all girls." },
        { prompt: "Does prejudice mean considering someone superior?", answer: "No. It means judging them negatively or as inferior." },
        { prompt: "Why do stereotypes stop people doing things they are good at?", answer: "They fit everyone into one pattern and hide each person's own skills." },
        { prompt: "A coach says, 'Tall children are always good at basketball.' Is this a stereotype?", answer: "Yes. It fixes one ability on everyone in a group." },
      ],
      pyqExampleId: "ff08f883-0250-46b5-9b03-b38066534ae3",
      traps: [
        {
          title: "Superior is not prejudiced against",
          body: "In 'prejudice means' items, drop the statement 'to consider them superior'. Prejudice is a negative judgement.",
        },
        {
          title: "A view of a place is not a stereotype of people",
          body: "'Life in cities is easy' is a view about city life. 'People in cities only care about money' fixes a group of people, so it is a stereotype.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "c2xspdi-discrimination",
      name: "Telling discrimination and inequality apart",
      intuition:
        "A prejudice lives in the head. Discrimination is when the head tells the hands to shut someone out.",
      definition:
        "- **Discrimination** happens when people **act on** their prejudices or stereotypes and **deny others** their rights or a fair share: stopping a family living in a neighbourhood, barring a group from the common well, serving tea in separate cups, refusing to hire a woman because she is starting a family.\n" +
        "- **Inequality** is the **situation** in which a person does **not have the resources and opportunities** that others have, such as **different pay for the same work**.\n" +
        "- To sort an example, ask three questions in order: is it a **belief** about a group (stereotype or prejudice)? Is it an **action** that shuts someone out (discrimination)? Is it a **gap** in resources or opportunities (inequality)?\n" +
        "- Telling a boy not to cry is a gender **stereotype**: harmful, but it denies no one access, so it is not discrimination in this sense.",
      authoredExample: {
        prompt:
          "In a village, members of one community are not allowed to sit on the benches of the panchayat hall. Which concept does this show?",
        options: ["Stereotype", "Prejudice", "Discrimination", "Diversity"],
        steps: [
          "Ask first: is this only a belief? No. Something is being done to people.",
          "Ask next: does the action shut a group out of something shared? Yes, from the benches of a public hall.",
          "An action that denies a group equal access is discrimination.",
          "Stereotype and prejudice are beliefs, and diversity is variety, so they do not fit.",
        ],
        answer: "(C) Discrimination",
      },
      selfCheckExample: {
        prompt:
          "In a town, children from poor families cannot reach any school with a library or laboratory, while other children can. What is this situation called?",
        steps: [
          "No single act is described; a group simply lacks what others have.",
          "Not having the resources and opportunities others have is inequality.",
        ],
        answer: "Inequality",
      },
      practiceSet: [
        { prompt: "Paying a woman less than a man for the same work is an example of what?", answer: "Inequality." },
        { prompt: "Refusing to rent a house to a family because of its religion is an example of what?", answer: "Discrimination." },
        { prompt: "Which comes first: a prejudice or the discrimination based on it?", answer: "The prejudice. Discrimination is acting on it." },
        { prompt: "Is 'difference' the same as 'inequality'?", answer: "No. Difference is variety; inequality is lacking resources and opportunities others have." },
      ],
      pyqExampleId: "b33190e7-6942-4f39-bda0-def2c24c96e7",
      traps: [
        {
          title: "Belief versus action",
          body: "A remark like 'boys don't cry' is a stereotype. It becomes discrimination only when someone is denied a right or a shared resource.",
        },
        {
          title: "Diversity is not inequality",
          body: "When an item describes a person lacking resources and opportunities others have, the answer is inequality, not diversity, difference or otherness.",
        },
      ],
    },
  ],
};

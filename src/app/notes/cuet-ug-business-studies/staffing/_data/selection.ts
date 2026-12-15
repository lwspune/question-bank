import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BS_ST_SELECTION_NOTE: SubtopicNote = {
  subtopicName: "Selection, Training and Development",
  title: "Selection, Training and Development",
  oneLineDefinition:
    "The steps of selection and the tests it uses, and how training and development build employees' skills, on and off the job.",
  whyItMatters:
    "This page has 9 questions from every year 2023 to 2026, 7 EASY and 2 MODERATE. Selection tests and the methods of training are asked almost every year.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetsst-tests",
      name: "Selection tests",
      intuition:
        "A selection test measures one thing about a candidate. Know which test measures what, since questions match the test to the trait.",
      definition:
        "- **Intelligence test:** measures a person's intelligence quotient.\n" +
        "- **Aptitude test:** measures a person's **potential for learning new skills**: an indicator of the **capacity to develop**.\n" +
        "- **Personality test:** gives clues to a person's **emotions, reactions, maturity and value system**.\n" +
        "- **Trade test:** measures the **existing skills** of the individual, such as knowledge and proficiency in a trade.\n" +
        "- **Interest test:** finds a person's **pattern of interests**, that is, what kind of work he or she likes.",
      table: {
        columns: ["Test", "What it shows"],
        rows: [
          { cells: ["Aptitude", "Potential to learn new skills"] },
          { cells: ["Personality", "Emotions and values"] },
          { cells: ["Trade", "Skills the person already has"] },
          { cells: ["Interest", "Kinds of work the person likes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A garage asks each applicant mechanic to repair an engine fault while the foreman watches. Which test is this?",
        steps: ["It checks a skill the applicant already has."],
        answer: "A trade test",
      },
      practiceSet: [
        { prompt: "Which test tells whether a person likes a kind of work?", answer: "Interest test" },
        { prompt: "Which test gives clues to a person's value system?", answer: "Personality test" },
        { prompt: "Name five kinds of selection test.", answer: "Intelligence, aptitude, personality, trade and interest tests" },
      ],
      pyqExampleId: "9a82eb22-1f15-44ad-9c95-ddda9b3ed827",
      traps: [
        {
          title: "Liking is not ability",
          body: "An interest test shows what work a person likes, which is not the same as being able to do it.",
        },
        {
          title: "Tests come after screening",
          body: "Selection tests are given only to applicants who pass the preliminary screening of their application forms.",
        },
        {
          title: "Selection rejects",
          body: "Each step of selection, tests included, removes unsuitable candidates, which is why selection is called a negative process.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsst-selection",
      name: "The selection process",
      intuition:
        "Selection narrows a long list of applicants down to one, step by step, each step removing those who do not fit.",
      definition:
        "- **1. Preliminary screening:** the information in the application forms is used to **eliminate unqualified or unfit** applicants.\n" +
        "- **2. Selection tests:** tests of intelligence, aptitude, personality, trade skill and interests.\n" +
        "- **3. Employment interview:** a formal, in-depth conversation to judge the applicant's suitability.\n" +
        "- **4. Reference and background checks:** to **verify information** and gain additional information about the applicant.\n" +
        "- **5. Selection decision:** the final choice among those who passed the earlier steps, usually by the manager of the job.\n" +
        "- **6. Medical examination:** the candidate must be fit for the job.\n" +
        "- **7. Job offer:** the candidate is offered the job by a letter of appointment.\n" +
        "- **8. Contract of employment:** sets out the **job title, duties, responsibilities, rates of pay, allowances, hours of work, leave rules** and other terms.",
      table: {
        columns: ["Step", "Name"],
        rows: [
          { cells: ["1", "Preliminary screening"] },
          { cells: ["2", "Selection tests"] },
          { cells: ["3", "Employment interview"] },
          { cells: ["4", "Reference and background checks"] },
          { cells: ["5", "Selection decision"] },
          { cells: ["6", "Medical examination"] },
          { cells: ["7", "Job offer"] },
          { cells: ["8", "Contract of employment"] },
        ],
      },
      selfCheckExample: {
        prompt: "After the interview, a company phones an applicant's former employer to confirm the dates and post he has listed. Which step of selection is this?",
        steps: ["The company is verifying what the applicant said."],
        answer: "Reference and background checks",
      },
      practiceSet: [
        { prompt: "Which step of selection comes first?", answer: "Preliminary screening" },
        { prompt: "Which comes earlier: the employment interview or the selection decision?", answer: "The employment interview" },
        { prompt: "Which document sets out pay, hours of work and leave rules?", answer: "The contract of employment" },
      ],
      pyqExampleId: "849b789b-d7f4-4e1f-809e-c9de07440476",
      traps: [
        {
          title: "Medical examination before the offer",
          body: "The candidate is checked for fitness before the formal job offer is made.",
        },
        {
          title: "The job's manager decides",
          body: "The final selection decision is usually taken by the manager who will be responsible for the new employee.",
        },
        {
          title: "An interview is not a test",
          body: "The employment interview is a separate step after the tests: an in-depth conversation, not a written examination.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetsst-training",
      name: "Training and development",
      intuition:
        "Training teaches an employee to do a particular job better; development grows the whole person for bigger roles. Training can happen at the workplace or away from it.",
      definition:
        "- **Training:** the process by which the **aptitudes, skills and abilities** of employees to perform **specific jobs** are increased; it is **job oriented**.\n" +
        "- **Education:** increases general knowledge and understanding, beyond any one job.\n" +
        "- **Development:** a process of **learning and growth** of the whole person, **career oriented**.\n" +
        "- **On-the-job methods** (learning while working): **apprenticeship programmes** (a trainee works under a master worker), **coaching** (a superior guides the trainee), **internship training** (a **joint programme** in which **educational institutions and business firms cooperate**), and **job rotation** (shifting the trainee from one job to another).\n" +
        "- **Off-the-job methods** (learning away from the work floor): class-room lectures, films, case studies, computer modelling, **programmed instruction** (information broken into small units, learnt step by step), and **vestibule training**.",
      table: {
        columns: ["On the job", "Off the job"],
        rows: [
          { cells: ["Apprenticeship", "Class-room lectures"] },
          { cells: ["Coaching", "Programmed instruction"] },
          { cells: ["Internship", "Case study"] },
          { cells: ["Job rotation", "Vestibule training"] },
        ],
      },
      selfCheckExample: {
        prompt: "A bank moves a new officer from the cash counter to loans and then to foreign exchange over six months so she learns each job. Which training method is this?",
        steps: ["The trainee is shifted from one job to another at work."],
        answer: "Job rotation, an on-the-job method",
      },
      practiceSet: [
        { prompt: "Is training job oriented or career oriented?", answer: "Job oriented" },
        { prompt: "In which method does a trainee work under a master worker?", answer: "Apprenticeship" },
        { prompt: "Is coaching an on-the-job or an off-the-job method?", answer: "On the job" },
      ],
      pyqExampleId: "3214fde5-732f-4b00-a3d4-b6dd8f98de47",
      traps: [
        {
          title: "Training versus development",
          body: "Training builds skills for a specific job; development is the wider growth of the person for future roles.",
        },
        {
          title: "Training versus education",
          body: "Education builds general knowledge and understanding; training is narrower and aimed at a particular job.",
        },
        {
          title: "Apprentices learn from a master",
          body: "In an apprenticeship the trainee works under the guidance of an experienced master worker for a fixed period.",
        },
        {
          title: "Job rotation is on the job",
          body: "In job rotation the trainee actually works in each job in turn, so it is an on-the-job method.",
        },
      ],
    },
  ],
};

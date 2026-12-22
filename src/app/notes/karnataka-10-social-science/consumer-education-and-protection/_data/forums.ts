import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_CE_FORUMS_NOTE: SubtopicNote = {
  subtopicName: "Consumer Protection Act and Forums",
  title: "Consumer Protection Act and Consumer Commissions",
  oneLineDefinition:
    "The Consumer Protection Act protects buyers from exploitation and sets up District, State and National Commissions where a cheated consumer can complain cheaply, quickly and without a lawyer.",
  whyItMatters:
    "4 questions: two MCQs on which commission hears a complaint, by the value of the claim (2023 and 2025), a 2-mark answer on the objectives of the Act (2023), and a 3-mark answer on how to file a case in a consumer court (2025).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxce-act-objectives",
      name: "Objectives of the Consumer Protection Act",
      intuition:
        "Before the Act, a cheated buyer had to go to an ordinary court: slow, costly and full of lawyers. The Act gave consumers their own simple courts and wrote their rights into law.",
      definition:
        "- India passed the **Consumer Protection Act in 1986**. It was replaced by the **Consumer Protection Act, 2019**.\n" +
        "- **Objective 1:** to **protect consumers from exploitation**, such as poor-quality goods, short weight, adulteration and high prices.\n" +
        "- **Objective 2:** to **protect consumer rights**: the rights to safety, information, choice, to be heard and to seek redressal.\n" +
        "- **Objective 3:** to give consumers a **quick and cheap** way to settle complaints through **consumer commissions** (consumer forums), and to get **compensation**.",
      formula: {
        label: "What the Act does",
        latex: "\\text{Stop exploitation} + \\text{protect rights} + \\text{quick, cheap redressal} \\rightarrow \\text{Protected consumer}",
      },
      authoredExample: {
        prompt: "A dealer sells Prakash a gas stove that leaks and refuses to replace it. How does the Consumer Protection Act help Prakash?",
        steps: [
          "The leaking stove puts his safety at risk, and the Act protects the right to safety.",
          "He can file a complaint in the consumer commission without going to an ordinary court.",
          "The commission settles the case quickly and at low cost, and can order a replacement or compensation.",
        ],
        answer: "It protects his rights and gives him a quick, cheap way to get a replacement or compensation",
      },
      selfCheckExample: {
        prompt: "Why are consumer commissions better for a cheated buyer than an ordinary court?",
        steps: [
          "Ordinary courts are slow and costly.",
          "Consumer commissions settle complaints quickly and cheaply, and the consumer can argue without a lawyer.",
        ],
        answer: "They give quick and cheap redressal",
      },
      practiceSet: [
        { prompt: "In which year was the first Consumer Protection Act passed in India?", answer: "1986" },
        { prompt: "Which Act replaced the Consumer Protection Act, 1986?", answer: "The Consumer Protection Act, 2019" },
        { prompt: "Name two kinds of exploitation the Act protects consumers from.", answer: "Poor-quality goods and short weight (also adulteration and high prices)" },
      ],
      pyqExampleId: "3343802e-73b9-44c5-90c9-a9783ffdac05",
      traps: [
        {
          title: "Saying the Act punishes every seller",
          body: "The Act protects consumers and gives them redressal. Its aim is protection and compensation, not punishing all traders.",
        },
        {
          title: "Only one objective in a 2-mark answer",
          body: "Give at least two separate objectives: stopping exploitation, protecting rights, quick and cheap redressal.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxce-commissions",
      name: "The three levels of consumer commissions",
      intuition:
        "Consumer courts are built like a ladder. Small claims go to the bottom step in the district, bigger ones to the state, and the biggest to the national body in Delhi. The value of the claim decides the step.",
      definition:
        "- There are **three levels**: the **District Commission**, the **State Commission** and the **National Commission** (in full, the National Consumer Disputes Redressal Commission, in New Delhi).\n" +
        "- The **value of the goods or the compensation claimed** decides where the complaint is filed.\n" +
        "- The limits in the table are the ones set by the **2019 Act**, which the board papers use.\n" +
        "- In 2021 new rules lowered them: District up to Rs 50 lakh, State from Rs 50 lakh to Rs 2 crore, National above Rs 2 crore.\n" +
        "- There is **no taluk level**: an option naming a Taluk Forum or Taluk Commission is always wrong.\n" +
        "- Under the older 1986 Act these bodies were called **consumer forums** (District Forum).",
      table: {
        columns: ["Level", "Claim value (2019 Act)", "Where it sits"],
        rows: [
          { cells: ["District Commission", "Up to Rs 1 crore", "In each district"] },
          { cells: ["State Commission", "Above Rs 1 crore and up to Rs 10 crore", "One in each state"] },
          { cells: ["National Commission", "Above Rs 10 crore", "New Delhi"], noteAmber: "Board 2025 asked which body hears a claim above Rs 10 crore: the National Commission.", pyqExampleId: "20e693d6-f61b-4a7f-a299-0e7e825d46aa" },
        ],
      },
      selfCheckExample: {
        prompt: "Sunita bought a mobile phone for Rs 60,000 and it stopped working in a week. The company ignored her complaint. Where should she file her case?",
        steps: [
          "Rs 60,000 is a small claim, far below the district limit.",
          "Small claims go to the District Commission.",
        ],
        answer: "The District Commission",
      },
      practiceSet: [
        { prompt: "Name the three levels of consumer commissions.", answer: "District Commission, State Commission and National Commission" },
        { prompt: "Using the 2019 Act limits, where is a claim of Rs 5 crore filed?", answer: "The State Commission" },
        { prompt: "Where is the National Consumer Disputes Redressal Commission located?", answer: "New Delhi" },
        { prompt: "Is there a Taluk Consumer Commission?", answer: "No. The levels are District, State and National" },
      ],
      pyqExampleId: "20e693d6-f61b-4a7f-a299-0e7e825d46aa",
      traps: [
        {
          title: "Choosing a Taluk Forum",
          body: "Consumer courts start at the district. A Taluk Forum or Taluk Commission does not exist, so that option is always wrong.",
        },
        {
          title: "Going to the National Commission for a small claim",
          body: "The value of the claim decides the level. A television or a phone bought for a few thousand rupees goes to the District Commission.",
        },
        {
          title: "Mixing up the State and National limits",
          body: "Learn the ladder from the bottom: District, then State, then National for the largest claims. A claim only just above the district limit belongs to the State Commission.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxce-filing",
      name: "How to file a case in a consumer court",
      intuition:
        "Filing a consumer case is closer to writing a careful letter than to fighting in court. Keep your proof, write what went wrong, say what you want, and hand it in at the right level in time.",
      definition:
        "Write the steps in order, one a line:\n" +
        "- **Keep proof:** the bill or receipt of the purchase.\n" +
        "- **Write the complaint** on plain paper: names and addresses of the consumer and of the seller or service provider, and the details of the defect.\n" +
        "- **Attach copies** of the bill, the warranty and other papers.\n" +
        "- **State the relief** wanted: replacement, refund or compensation.\n" +
        "- **File it** in person or online at the District, State or National Commission, by the value of the claim, with the fee, **within two years** of the cause.\n" +
        "- **No lawyer is needed:** the consumer can present the case personally.",
      formula: {
        label: "The filing steps",
        latex: "\\text{Bill} \\rightarrow \\text{Written complaint} \\rightarrow \\text{Copies attached} \\rightarrow \\text{Relief stated} \\rightarrow \\text{Filed at the right level}",
      },
      authoredExample: {
        prompt: "Arun's new washing machine stopped working in its first month and the dealer refuses to repair it under warranty. List the steps Arun should follow to file a consumer case.",
        steps: [
          "Keep the bill and the warranty card as proof.",
          "Write a complaint on plain paper with his name and address, the dealer's name and address, and what is wrong with the machine.",
          "Attach copies of the bill and the warranty card.",
          "State the relief he wants: repair, replacement or a refund.",
          "File the complaint at the District Commission, in person or online, with the fee, within two years.",
        ],
        answer: "Keep proof, write the complaint, attach copies, state the relief, file at the right commission in time",
      },
      selfCheckExample: {
        prompt: "Must a consumer hire a lawyer to file a case in a consumer commission?",
        steps: [
          "Consumer commissions are meant to be simple and cheap.",
          "The consumer may present the case personally.",
        ],
        answer: "No, a lawyer is not necessary",
      },
      practiceSet: [
        { prompt: "Within how long must a consumer complaint be filed?", answer: "Within two years of the cause of the complaint" },
        { prompt: "Which document is the most important proof for a consumer complaint?", answer: "The bill or receipt of the purchase" },
        { prompt: "Can a consumer complaint be filed online?", answer: "Yes, it can be filed in person or online" },
      ],
      pyqExampleId: "313a67ef-c82b-4bfa-93eb-73d81822f485",
      traps: [
        {
          title: "Not taking a bill",
          body: "Without the bill or receipt the consumer has no proof of purchase. The first step is always to keep it.",
        },
        {
          title: "Forgetting to state the relief",
          body: "The complaint must say what the consumer wants: repair, replacement, refund or compensation.",
        },
      ],
    },
  ],
};

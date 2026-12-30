import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_DV_FACILITIES_NOTE: SubtopicNote = {
  subtopicName: "Public Facilities",
  title: "Public Facilities and Healthy Living",
  oneLineDefinition:
    "Many things needed for a good life are best provided to everyone together, such as schools, health care, clean surroundings and ration shops.",
  whyItMatters:
    "10 questions, six of them from board papers between 2023 and 2026: 1 mark items on what money cannot buy and on BMI, short answers in 2024, 2025 and 2026, and a 5 mark answer in 2025.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ctxdv-money-limits",
      name: "What money in your pocket cannot buy",
      intuition:
        "You can pay for a doctor, but you cannot buy clean air for yourself alone while the street around you stays dirty.",
      definition:
        "- Income by itself is **not a complete indicator** of the goods and services people can use.\n" +
        "- Money normally cannot buy a **pollution free environment**, or **unadulterated medicines** unless you move to a place that already has them.\n" +
        "- It may not protect you from **infectious diseases** unless the whole community takes preventive steps.\n" +
        "- A 3 mark answer: state the idea, give two examples, add that such things need **collective** action.",
      authoredExample: {
        prompt: "Sort these into things a family can buy for itself and things that need collective action: a water filter, a clean river, a school uniform, control of mosquitoes in the locality. (3 marks)",
        steps: [
          "A water filter and a school uniform are paid for by one family.",
          "A clean river depends on what everyone puts into it.",
          "Mosquito control needs the whole locality to remove standing water.",
        ],
        answer: "Buy: filter and uniform. Collective: clean river and mosquito control",
      },
      selfCheckExample: {
        prompt: "Name one need that a family can buy and one that needs collective action.",
        steps: ["A family can buy food or a fan.", "It cannot by itself make the city's air clean."],
        answer: "Food can be bought; clean air needs collective action",
      },
      practiceSet: [
        { prompt: "Why may money not protect you from infectious disease?", answer: "The disease spreads through the community, so everyone must take preventive steps" },
        { prompt: "Is income a complete measure of well-being?", answer: "No, it leaves out things that must be provided together" },
        { prompt: "How can a person escape adulterated medicines if the area has none that are pure?", answer: "Only by shifting to a community that already has them" },
      ],
      pyqExampleId: "f30133ff-d453-4ab0-8b9b-97d2132e778d",
      traps: [
        {
          title: "Listing things money can buy",
          body: "For this question pick things money alone cannot give: clean environment, safety from infection. A big house or a costly college is bought with money.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-public-role",
      name: "Why public facilities matter",
      intuition:
        "One school for a village costs each family far less than sending a child to a private school in the town.",
      definition:
        "- For many important needs the **best and cheapest** way is to provide them **collectively**.\n" +
        "- Examples: security for a locality, government schools, health centres, the **Public Distribution System (PDS)**.\n" +
        "- **Kerala** has a low infant mortality rate because it has good basic health and education facilities.\n" +
        "- Where the PDS works well, people's health and nutrition are likely to be better. In Tamil Nadu 90 per cent of rural people used a ration shop; in West Bengal only 35 per cent did.\n" +
        "- Money spent is not the only factor: whether the service actually works, and whether it reaches the area, also count.",
      authoredExample: {
        prompt: "In one state 90 per cent of rural people use ration shops and in another 35 per cent do. Which is likely to have better nutrition, and why? (3 marks)",
        steps: [
          "A ration shop is the outlet of the Public Distribution System.",
          "At 90 per cent it reaches nearly every rural home; at 35 per cent it reaches about a third.",
          "Cheaper grain within reach lets poor families eat more adequately.",
        ],
        answer: "The state with 90 per cent, because food reaches more households",
      },
      selfCheckExample: {
        prompt: "In many areas girls cannot go to high school. Give one public step that would help.",
        steps: ["The reason is a lack of facilities nearby.", "The government can open a high school within reach."],
        answer: "Open a government high school near the village",
      },
      practiceSet: [
        { prompt: "Why is collective provision often cheaper than private provision?", answer: "The cost is shared by many users" },
        { prompt: "Which state is the example of low infant mortality due to good health and education facilities?", answer: "Kerala" },
        { prompt: "What does PDS stand for?", answer: "Public Distribution System" },
      ],
      pyqExampleId: "9cad25c6-9f0a-405f-bd22-11c4429066d8",
      traps: [
        {
          title: "Saying spending is everything",
          body: "A large budget does not help if the service does not work or does not reach the village. Mention how well it functions.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxdv-bmi",
      name: "Body Mass Index",
      intuition:
        "A scale alone cannot say whether a person is well fed, because tall people weigh more. BMI brings height into the sum.",
      definition:
        "- **BMI** is used to find out whether a person is properly nourished.\n" +
        "- Weight in **kilograms** divided by the **square** of height in **metres**.\n" +
        "- For adults, a value **below 18.5** suggests undernourishment and a value **above 25** suggests overweight.\n" +
        "- Students are judged with BMI for age tables.",
      formula: {
        latex: "\\text{BMI} = \\dfrac{\\text{weight (kg)}}{\\left(\\text{height (m)}\\right)^{2}}",
        symbols: [
          { symbol: "\\(\\text{weight (kg)}\\)", meaning: "body weight in kilograms" },
          { symbol: "\\(\\text{height (m)}\\)", meaning: "height in metres" },
        ],
        label: "Body Mass Index",
      },
      authoredExample: {
        prompt: "An adult is 1.5 m tall and has a BMI of 22. What is the adult's weight? (2 marks)",
        steps: [
          "Weight \\(= \\text{BMI} \\times \\text{height}^{2}\\).",
          "Weight \\(= 22 \\times 2.25 = 49.5\\) kg.",
        ],
        answer: "49.5 kg",
      },
      selfCheckExample: {
        prompt: "An adult weighs 72 kg and is 1.60 m tall. Is this person overweight?",
        steps: ["\\(1.60^{2} = 2.56\\).", "\\(\\dfrac{72}{2.56} \\approx 28.1\\), which is above 25."],
        answer: "Yes, BMI is about 28.1",
      },
      practiceSet: [
        { prompt: "Find the BMI of a person weighing 50 kg with a height of 1.25 m.", answer: "32" },
        { prompt: "Which unit of height is used in the BMI formula?", answer: "Metres" },
        { prompt: "Below what BMI is an adult thought to be undernourished?", answer: "18.5" },
      ],
      pyqExampleId: "f76fae52-1eef-4300-ba08-2c8f0607b2ea",
      traps: [
        {
          title: "Height left in centimetres",
          body: "Change centimetres to metres before squaring, or the answer is thousands of times too small.",
        },
        {
          title: "Height not squared",
          body: "Divide by height multiplied by itself, not by height alone.",
        },
      ],
    },
  ],
};

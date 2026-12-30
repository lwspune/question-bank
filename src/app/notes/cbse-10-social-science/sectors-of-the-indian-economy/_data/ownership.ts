import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_SI_OWNERSHIP_NOTE: SubtopicNote = {
  subtopicName: "Sectors in Terms of Ownership",
  title: "Public and Private Sectors",
  oneLineDefinition:
    "In the public sector the government owns most assets and provides services; in the private sector individuals or companies do, mainly for profit.",
  whyItMatters:
    "25 questions, 18 of them from board papers between 2023 and 2026: 1 mark items on examples and features, 3 mark answers on what the public sector does, and 5 mark answers comparing the two in 2024 and 2025.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxsi-public-private",
      name: "Public and private compared",
      intuition:
        "Indian Railways belongs to the government, while a private steel company belongs to its owners and must earn a profit.",
      definition:
        "- The criterion is **who owns the assets** and who delivers the services.\n" +
        "- Public sector: the aim is **not just profit**; money comes from taxes and other ways.\n" +
        "- Private sector: the aim is **profit**; users pay the owners.\n" +
        "- A compare question wants the same points on both sides plus one example each.",
      table: {
        columns: ["Point", "Public", "Private"],
        rows: [
          {
            cells: ["Owner", "Government", "Individuals or companies"],
            noteAmber: "Board 2024 and 2025 asked for the difference with examples.",
          },
          { cells: ["Aim", "Public welfare, not only profit", "Profit"] },
          { cells: ["Money", "Taxes and other means", "Payments by users and owners' funds"] },
          { cells: ["Examples", "Indian Railways, post office", "Tata Iron and Steel, Reliance Industries"] },
        ],
      },
      selfCheckExample: {
        prompt: "A company is owned by shareholders and sells phone plans to earn profit. Public or private?",
        steps: ["It is not owned by the government.", "Its aim is profit."],
        answer: "Private sector",
      },
      practiceSet: [
        { prompt: "Which sector does the post office belong to?", answer: "Public" },
        { prompt: "What is the main motive of the private sector?", answer: "To earn profit" },
        { prompt: "On what basis are public and private sectors divided?", answer: "Ownership of assets" },
      ],
      pyqExampleId: "40bc4cb1-9f52-4e0b-89b8-0c270ba57124",
      traps: [
        {
          title: "Public sector means public limited company",
          body: "Public sector means government ownership. A private company listed for the public to buy shares is still private.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-public-role",
      name: "What the public sector does for development",
      intuition:
        "Some things cost too much, or pay back too slowly, for a private firm, so the government does them.",
      definition:
        "- **Very large spending** that private firms cannot meet and fees that are hard to collect: roads, bridges, railways, harbours, power, irrigation dams.\n" +
        "- **Support** to activities: selling electricity at a rate small industries can afford, buying wheat and rice from farmers at a fair price and selling them through ration shops.\n" +
        "- **Primary duty:** health and education for all, safe drinking water, housing for the poor, food and nutrition, care for the poorest regions.\n" +
        "- The book notes that nearly half of India's children are malnourished and that infant mortality in Odisha (40) and Madhya Pradesh (48) is higher than in some of the poorest regions of the world.",
      authoredExample: {
        prompt: "The government sells electricity to small factories below the cost of making it. Explain why. (3 marks)",
        steps: [
          "At the full cost, the price of goods would rise in many industries.",
          "Many small units could not bear it and might close.",
          "Closing would cost jobs.",
          "So the government bears part of the cost.",
        ],
        answer: "To keep small units running and protect jobs",
      },
      selfCheckExample: {
        prompt: "The government buys wheat from farmers and sells it cheaply through ration shops. Who gains?",
        steps: ["Farmers get a fair price.", "Consumers, especially the poor, get cheap food."],
        answer: "Both farmers and consumers",
      },
      practiceSet: [
        { prompt: "Why would a private firm not build a long bridge at a low charge?", answer: "It needs a very large sum and the returns are slow and hard to collect" },
        { prompt: "Name one primary responsibility of the government.", answer: "Health and education for all" },
        { prompt: "What happens to small factories if electricity is sold at full cost?", answer: "Their production costs rise and some may shut down" },
      ],
      pyqExampleId: "660a79d7-6e7b-4e90-be13-ea8d0fee07c7",
      traps: [
        {
          title: "Saying the public sector makes no money",
          body: "Its purpose is not only profit, but it may still charge for services. Write 'not just profit'.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxsi-private-role",
      name: "The private sector and its profit motive",
      intuition:
        "A private shop opens where buyers will pay. That brings goods and jobs, but leaves out what does not pay.",
      definition:
        "- Owners decide what to produce by looking at **demand and profit**.\n" +
        "- It gives goods, services, jobs, competition and new technology.\n" +
        "- It does not usually provide, at a reasonable price, things with high cost and low return, such as roads and dams.\n" +
        "- In health and education, many private services charge high fees.",
      authoredExample: {
        prompt: "Which of these would a private firm be likely to take up without help: a shopping mall in a city, a long road through thinly peopled hills, a mobile phone factory? (2 marks)",
        steps: [
          "A mall and a phone factory can sell to many buyers and earn a return.",
          "The hill road needs a large sum and earns little.",
        ],
        answer: "The mall and the factory, not the road",
      },
      selfCheckExample: {
        prompt: "Why might a private company run buses on a busy city route but not to a remote village?",
        steps: ["Many passengers on the busy route bring profit.", "Few on the village route do not cover the cost."],
        answer: "It chooses routes that earn a profit",
      },
      practiceSet: [
        { prompt: "Who must be paid to get goods from the private sector?", answer: "The private owners or companies" },
        { prompt: "Name one private sector company mentioned in the chapter.", answer: "Reliance Industries Limited (or TISCO)" },
        { prompt: "What does competition among firms encourage?", answer: "Better quality and new methods" },
      ],
      pyqExampleId: "ca5c2c3c-c345-4f04-876c-412eefdacee3",
      traps: [
        {
          title: "Profit is bad",
          body: "Do not only criticise. Say what the private sector gives, then what it leaves out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxsi-examples",
      name: "Placing companies and odd ones out",
      intuition:
        "Know a few names on each side and the matching and odd one out items become quick marks.",
      definition:
        "- **Public:** government owned.\n" +
        "- **Private:** owned by persons or companies.\n" +
        "- **Joint:** the government and a private partner together.\n" +
        "- **Cooperative:** members own it jointly, for example a dairy cooperative.\n" +
        "- Check an odd one out for both owner and kind of work.",
      table: {
        columns: ["Name", "Ownership"],
        rows: [
          {
            cells: ["Oil and Natural Gas Corporation, Bharat Heavy Electricals, Indian Railways", "Public"],
            noteAmber: "Board 2025 asked odd one out items with these names (1 mark).",
          },
          { cells: ["Bharti Airtel, Hindustan Unilever, Hindustan Computers", "Private"] },
          { cells: ["Maruti Suzuki, as started with the Government of India and Suzuki", "Joint"] },
          { cells: ["Amul dairy", "Cooperative"], noteAmber: "Board 2026 set these four kinds as a match item." },
        ],
      },
      selfCheckExample: {
        prompt: "A dairy is run by the milk producers who own it together. Which kind of sector is this?",
        steps: ["The members own it jointly.", "That makes it a cooperative."],
        answer: "Cooperative",
      },
      practiceSet: [
        { prompt: "Which of these is government owned: Indian Postal Service or Bharti Airtel?", answer: "Indian Postal Service" },
        { prompt: "What is a joint sector unit?", answer: "One owned by the government and a private partner together" },
        { prompt: "Which of these is private: Hindustan Unilever or Indian Railways?", answer: "Hindustan Unilever" },
      ],
      pyqExampleId: "91b6f32f-8932-4264-be86-dd325717eb57",
      traps: [
        {
          title: "A name with 'Indian' or 'Bharat' is public",
          body: "Do not judge by the name. Bharti Airtel is private, while Bharat Heavy Electricals is public.",
        },
      ],
    },
  ],
};

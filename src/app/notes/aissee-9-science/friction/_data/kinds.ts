import type { SubtopicNote } from "@/app/notes/_types";

export const AIS9_FR_KINDS_NOTE: SubtopicNote = {
  subtopicName: "Friction and Its Kinds",
  title: "Friction and Its Kinds",
  oneLineDefinition:
    "Friction opposes motion between surfaces in contact; it is less on smoother surfaces, rolling friction is the smallest and static friction the largest, and streamlined shapes cut friction in air and water.",
  whyItMatters:
    "All five questions of the chapter are on this page: 2 EASY, 2 MODERATE and 1 HARD. Three ask what friction depends on (a smooth surface, friction on a body at rest, and the streamlined shape), and two ask for the order of static, sliding and rolling friction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ais9frki-surfaces",
      name: "What friction depends on",
      intuition:
        "Roll a marble across a rough carpet and it stops quickly; roll it across a smooth floor and it goes much farther. Even smooth-looking surfaces have tiny bumps, and the bumps of two surfaces catch on each other. The rougher the surfaces, the more they catch, and the more friction there is.",
      definition:
        "- **Friction** is the force that **opposes motion** between two surfaces in contact. It acts **against** the direction of motion.\n" +
        "- It comes from the tiny **bumps** on the two surfaces catching on each other, so it is **less on smoother surfaces** (polished marble, glass) and **more on rough ones** (mud, brick).\n" +
        "- If you push an object and it **does not move**, friction is exactly **equal** to your push. Push twice as hard and it still does not move: friction has doubled too.\n" +
        "- Friction produces **heat**: rub your palms together and they warm up.\n" +
        "- **Increasing friction:** treaded tyres, grooved shoe soles, chalk powder on a gymnast's hands. **Reducing friction:** oil and grease (**lubricants**), **ball bearings**, wheels, powder on a carrom board.\n" +
        "- Air and water also resist motion: this is **fluid friction (drag)**. Fish, birds, boats and aeroplanes have **streamlined** shapes to **minimise** it.",
      table: {
        columns: ["Aim", "How"],
        rows: [
          { cells: ["Increase friction", "treaded tyres, grooved soles, chalk powder on hands"] },
          { cells: ["Reduce friction", "oil and grease, ball bearings, wheels, powder on a carrom board"] },
          { cells: ["Reduce fluid friction", "streamlined shapes of fish, birds, boats, aeroplanes"] },
        ],
      },
      selfCheckExample: {
        prompt: "A ball is rolled with the same push on a carpet and on a glass floor. On which does it go farther?",
        steps: ["Glass is smoother, so friction is less and the ball slows down less."],
        answer: "On the glass floor",
      },
      practiceSet: [
        { prompt: "Why do gymnasts put chalk powder on their hands?", answer: "To increase friction and get a better grip" },
        { prompt: "Name a substance used to reduce friction between moving machine parts.", answer: "Oil (or grease), a lubricant" },
        { prompt: "A box is pushed with 30 N and does not move. How much friction acts on it?", answer: "30 N" },
        { prompt: "Why do our palms get warm when we rub them together?", answer: "Friction produces heat" },
      ],
      pyqExampleId: "6e172de7-ef29-4e1e-9e86-784d3e796e42",
      traps: [
        {
          title: "Smoother means farther",
          body: "On a smooth surface friction is small, so a moving toy goes farthest. Rough surfaces such as mud and brick stop it sooner.",
        },
        {
          title: "Friction matches the push while at rest",
          body: "An object at rest has friction equal to the push on it. Doubling the push, with the object still at rest, doubles the friction; it does not become zero.",
        },
        {
          title: "Streamlining reduces drag",
          body: "Special shapes are given to things moving through air or water to make fluid friction as small as possible, not to increase it.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ais9frki-kinds",
      name: "Static, sliding and rolling friction",
      intuition:
        "Try pushing a heavy box. The hardest part is getting it to start moving; once it slides, it feels a little easier. Put the box on rollers and it moves easily. Starting, sliding and rolling each meet a different amount of friction.",
      definition:
        "- **Static friction:** acts when we try to move an object at rest. It is the **largest**.\n" +
        "- **Sliding friction:** acts when the object slides over a surface. It is a **little less** than static friction.\n" +
        "- **Rolling friction:** acts when the object rolls. It is the **smallest**, which is why wheels and ball bearings make moving things easier.\n" +
        "- In **increasing** order: **rolling, sliding, static**. In **decreasing** order: **static, sliding, rolling**.",
      table: {
        columns: ["Kind of friction", "When it acts", "Size"],
        rows: [
          { cells: ["Static", "starting to move an object at rest", "largest"] },
          { cells: ["Sliding", "an object sliding over a surface", "less than static"] },
          { cells: ["Rolling", "an object rolling on a surface", "smallest"] },
        ],
      },
      selfCheckExample: {
        prompt: "Which kind of friction is the largest?",
        steps: ["Getting a resting object to move is hardest, so static friction is the largest."],
        answer: "Static friction",
      },
      practiceSet: [
        { prompt: "Which kind of friction is the smallest?", answer: "Rolling friction" },
        { prompt: "Is sliding friction more or less than static friction?", answer: "Less" },
        { prompt: "Why are suitcases fitted with wheels?", answer: "Rolling friction is smaller than sliding friction" },
        { prompt: "Write the three kinds of friction in decreasing order.", answer: "Static, sliding, rolling" },
      ],
      pyqExampleId: "c0761328-9cf1-4ca7-afd1-1674f8879b7a",
      traps: [
        {
          title: "Read the direction of the order",
          body: "Increasing order is rolling, sliding, static. Decreasing order is static, sliding, rolling. Check which one the question asks for.",
        },
        {
          title: "Sliding is less than static",
          body: "Once an object is moving it slides more easily, so sliding friction is a little less than static friction, not more.",
        },
      ],
    },
  ],
};

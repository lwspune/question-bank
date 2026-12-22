import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_SSP_RULES_NOTE: SubtopicNote = {
  subtopicName: "Sports Terms, Rules and Equipment",
  title: "Sports Terms, Rules and Equipment",
  oneLineDefinition:
    "The rule numbers of the main games, the calls a cricket umpire makes, the words that belong to one sport, and the groups of athletics events.",
  whyItMatters:
    "Eighteen questions in the bank, ten from the 2024 shifts and eight from the 2025 shifts, fourteen of them EASY. Each asks one number or one word, and the wrong options sit one step away from the right one, so learn the numbers exactly.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "chslsspru-numbers",
      name: "Match lengths and counts",
      intuition:
        "A rule question gives four numbers that all look possible. Only an exact memory helps, so learn each game by its few fixed numbers: how long it lasts, how it is split, and how many pieces or points it needs.",
      definition:
        "The numbers SSC asks:\n" +
        "- **Hockey** (international): **60 minutes**, played as **four quarters of 15 minutes**.\n" +
        "- **Football**: **90 minutes**, two halves of 45.\n" +
        "- **Basketball** (FIBA): **40 minutes**, four quarters of 10.\n" +
        "- **Wrestling** (senior freestyle): **two periods of 3 minutes** with a 30 second break.\n" +
        "- **Test cricket**: at least **15 overs an hour**, so **90 overs** in a full day.\n" +
        "- **Chess**: a board of **64 squares** (8 by 8); each side starts with **16 pieces**: 8 pawns, 2 rooks, 2 knights, 2 bishops, a queen and a king.\n" +
        "- **Badminton** (BWF): a match is the **best of three games**, each to **21 points**; in the third game the players **change ends at 11**.\n" +
        "- **Speed move:** an option that cannot give a result is out at once. A best of two or best of four match can end level, so neither can be the rule.",
      table: {
        columns: ["Sport", "Fact", "Number"],
        rows: [
          { cells: ["Hockey", "Match length", "60 minutes, four quarters of 15"] },
          { cells: ["Football", "Match length", "90 minutes, two halves of 45"] },
          { cells: ["Basketball", "Match length (FIBA)", "40 minutes, four quarters of 10"] },
          { cells: ["Wrestling", "One period (senior)", "3 minutes; two periods"] },
          { cells: ["Test cricket", "Minimum over rate", "15 overs an hour, 90 a day"] },
          { cells: ["Chess", "Squares on the board", "64"] },
          { cells: ["Chess", "Pieces for each side", "16, of which 8 are pawns"] },
          { cells: ["Badminton", "Match", "Best of three games of 21 points"] },
          { cells: ["Badminton", "Change of ends, third game", "At 11 points"] },
        ],
      },
      pyqExampleId: "02a3a003-b466-4577-acc3-1b34961a2a6e",
      selfCheckExample: {
        prompt: "How many pieces does each player have at the start of a game of chess, and how many of them are pawns?",
        steps: [
          "Each side has one row of pawns, eight of them.",
          "Behind them stand 2 rooks, 2 knights, 2 bishops, a queen and a king: eight more.",
        ],
        answer: "16 pieces each, 8 of them pawns.",
      },
      practiceSet: [
        { prompt: "How long is one half of a football match?", answer: "45 minutes" },
        { prompt: "How long is a basketball match under FIBA rules?", answer: "40 minutes (four quarters of 10)" },
        { prompt: "How many points win a game of badminton?", answer: "21" },
        { prompt: "What is the minimum number of overs in a full day of a Test match?", answer: "90" },
      ],
      traps: [
        {
          title: "Hockey is 60 minutes, not 70",
          body: "International hockey is **four quarters of 15 minutes**, **60 minutes** in all. **70 minutes** (two halves of 35) is the old format, and it still turns up as an option.",
        },
        {
          title: "Badminton goes to 21, and ends change at 11",
          body: "A badminton game is won at **21 points**. The number **11** belongs to the third game only: it is the score at which the players **change ends**.",
        },
        {
          title: "Sixteen pieces, eight pawns",
          body: "Each chess player has **16 pieces**, and **8** of them are **pawns**. The board has 32 pieces in all and 16 pawns in all.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspru-calls",
      name: "Cricket calls an umpire makes",
      intuition:
        "Cricket's extras each have a reason. A wide is about where the ball went, a no ball is about how it was bowled, and byes and leg byes are runs that did not come off the bat.",
      definition:
        "The calls:\n" +
        "- **Wide**: the ball passes so far from the striker that he could not hit it from a normal stance. It adds **1 run** and must be **bowled again**.\n" +
        "- **No ball**: an illegal delivery, most often the bowler's front foot landing beyond the **popping crease**. It adds **1 run**, is bowled again, and in one-day and T20 matches the next ball is a **free hit**.\n" +
        "- **Bye**: runs taken when the ball passes the batter without touching the bat or the body.\n" +
        "- **Leg bye**: runs taken when the ball comes off the batter's body, not the bat.\n" +
        "- **Dead ball**: play on that delivery is over.\n" +
        "- A **yorker** (a ball pitched at the batter's feet) and a **length ball** are kinds of legal delivery, not calls.",
      table: {
        columns: ["Call", "When it is given", "Runs it adds"],
        rows: [
          { cells: ["Wide", "Ball out of the striker's reach", "1 extra; bowled again"] },
          { cells: ["No ball", "Illegal delivery, such as overstepping", "1 extra; bowled again"] },
          { cells: ["Bye", "Ball misses both bat and body", "The runs taken"] },
          { cells: ["Leg bye", "Ball comes off the body", "The runs taken"] },
          { cells: ["Dead ball", "Play on the delivery is over", "No more runs"] },
        ],
      },
      pyqExampleId: "ce6ec29e-3bd0-4f0f-bdc8-2ddfde9bf12a",
      selfCheckExample: {
        prompt: "A bowler's front foot lands fully beyond the popping crease as he delivers the ball. What does the umpire call?",
        steps: [
          "Where the ball went does not matter here; the delivery itself broke the rule.",
          "An illegal delivery is a no ball.",
        ],
        answer: "No ball",
      },
      practiceSet: [
        { prompt: "In a one-day match, which call gives the batter a free hit on the next ball?", answer: "A no ball" },
        { prompt: "What are runs taken off the batter's pad, not the bat, called?", answer: "Leg byes" },
        { prompt: "What are runs taken when the ball touches neither bat nor body called?", answer: "Byes" },
        { prompt: "How many extra runs does a no ball add to the batting side?", answer: "1" },
      ],
      traps: [
        {
          title: "A wide is not a no ball",
          body: "A **wide** is about **where** the ball went (out of the striker's reach). A **no ball** is about **how** it was bowled (overstepping and the like). Both add **1 run**.",
        },
        {
          title: "A yorker is a delivery, not a call",
          body: "A **yorker** is a legal ball pitched at the batter's feet. The umpire never calls it, so it cannot be the answer to \"what does the umpire call\".",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspru-terms",
      name: "Words that point to one sport",
      intuition:
        "Many questions give one word and ask the sport. Most of these words name a player's role, a piece of equipment or a part of the ground, so picture the game being played and the word finds its home.",
      definition:
        "The words:\n" +
        "- **Kabaddi**: the **raider** enters the other half chanting \"kabaddi\". The referee shows **three cards**: **green** (a warning), **yellow** (a short suspension) and **red** (out for the rest of the match). There is no black card.\n" +
        "- **Ice hockey**: the rink is walled by the **boards**; players hit a **puck**; the marked area in front of each goal is the **crease**.\n" +
        "- **Football**: by **IFAB Law 1**, the goalposts and crossbar must be **white**. The goal is 7.32 m wide and 2.44 m high.\n" +
        "- **Polo**: a period of play is a **chukker**.\n" +
        "- **Tennis**: **deuce** is 40 all; a player then needs two points in a row.\n" +
        "- **Golf**: a **birdie** is one stroke under par for a hole.\n" +
        "- **Speed move:** strike the options where the word makes no sense (a raider on a badminton court, boards round a cricket ground) before choosing.",
      table: {
        columns: ["Word", "Sport", "What it means"],
        rows: [
          { cells: ["Raider", "Kabaddi", "Player who enters the other half"] },
          { cells: ["Green, yellow, red cards", "Kabaddi", "Warning, short suspension, out for the match"] },
          { cells: ["Boards", "Ice hockey", "Low walls round the rink"] },
          { cells: ["Puck", "Ice hockey", "Rubber disc the players hit"] },
          { cells: ["Crease", "Cricket and ice hockey", "Lines at the wicket; area before the goal"] },
          { cells: ["White goalposts", "Football", "Required by IFAB Law 1"] },
          { cells: ["Chukker", "Polo", "One period of play"] },
          { cells: ["Deuce", "Tennis", "40 all"] },
          { cells: ["Birdie", "Golf", "One stroke under par"] },
        ],
      },
      pyqExampleId: "5555fd85-5b99-4b0b-952c-bf17788d5bdc",
      selfCheckExample: {
        prompt: "The word 'chukker' belongs to which sport?",
        steps: ["A chukker is one period of play in a game played on horseback with mallets.", "That game is polo."],
        answer: "Polo",
      },
      practiceSet: [
        { prompt: "Which sport is played with a puck?", answer: "Ice hockey" },
        { prompt: "In which sport is the score 'deuce' called?", answer: "Tennis" },
        { prompt: "What colour must football goalposts be under the IFAB Laws of the Game?", answer: "White" },
        { prompt: "Which card in kabaddi is only a warning?", answer: "The green card" },
      ],
      traps: [
        {
          title: "Crease is in two sports",
          body: "Cricket has a **crease** at each wicket, and **ice hockey** has a **crease** in front of each goal. In an ice hockey question, crease names an area of the rink, not the walls: those are the **boards**.",
        },
        {
          title: "Kabaddi has no black card",
          body: "Kabaddi uses only **green**, **yellow** and **red** cards. A black card is the odd one out.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "chslsspru-track",
      name: "Athletics events and where sports are played",
      intuition:
        "Track races fall into groups by distance, and the group decides the start. The combined events carry their count in their names: the Greek deca is ten, hepta is seven.",
      definition:
        "The groups:\n" +
        "- **Sprints**: **100 m, 200 m, 400 m** (and the hurdles races). They begin from a **crouch start** using starting blocks.\n" +
        "- **Middle distance**: **800 m** and **1500 m**, begun from a **standing start**.\n" +
        "- **Long distance**: 5000 m and 10,000 m, also a standing start.\n" +
        "- **Marathon**: **42.195 km**, run on roads.\n" +
        "- **Decathlon**: **ten** events, the men's combined event. **Heptathlon**: **seven** events, the women's.\n" +
        "- **Water sports** are played on water: surfing, rowing, canoeing and water polo.",
      table: {
        columns: ["Group", "Events", "Start or note"],
        rows: [
          { cells: ["Sprints", "100 m, 200 m, 400 m", "Crouch start from blocks"] },
          { cells: ["Middle distance", "800 m, 1500 m", "Standing start"] },
          { cells: ["Long distance", "5000 m, 10,000 m", "Standing start"] },
          { cells: ["Marathon", "42.195 km", "A road race"] },
          { cells: ["Decathlon", "Ten events", "Men's combined event"] },
          { cells: ["Heptathlon", "Seven events", "Women's combined event"] },
          { cells: ["Water sports", "Surfing, rowing, canoeing, water polo", "Played on water"] },
        ],
      },
      pyqExampleId: "166c3f58-629a-4cc7-9b8d-55a14b16330c",
      selfCheckExample: {
        prompt: "How many events make up the heptathlon, and is it the men's or the women's combined event?",
        steps: ["Hepta means seven.", "The heptathlon is the women's combined event; the men's is the decathlon."],
        answer: "Seven events; the women's.",
      },
      practiceSet: [
        { prompt: "Which kind of start is used in a 5000 m race?", answer: "A standing start" },
        { prompt: "How long is a marathon?", answer: "42.195 km" },
        { prompt: "How many events make up the decathlon?", answer: "Ten" },
        { prompt: "Which of these is a water sport: golf, rowing or squash?", answer: "Rowing" },
      ],
      traps: [
        {
          title: "The 400 m is a sprint",
          body: "The **400 m** is the longest **sprint**, run from blocks. Middle distance begins at the **800 m**.",
        },
        {
          title: "Decathlon ten, heptathlon seven",
          body: "The **decathlon** has **ten** events and the **heptathlon** **seven**. The Greek number in the name gives the count.",
        },
      ],
    },
  ],
};

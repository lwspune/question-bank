import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_MM_GEARS_NOTE: SubtopicNote = {
  subtopicName: "Gears, Pulleys and Screws",
  title: "Gears, Pulleys and Screws",
  oneLineDefinition:
    "Which way each gear, pulley and screw turns in a train, how fast it turns, and how gears trade speed for turning force.",
  whyItMatters:
    "This page has 11 questions, from 2015 to 2026, 5 of them HARD. Most are a chain of small steps, so one slip in direction or ratio spoils the answer: write each step down.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckmm-gear-direction",
      name: "Direction through a train",
      intuition:
        "Turning passes from part to part, and each kind of connection either keeps or flips the direction. Walk along the train from the driver, flipping or keeping at each link, and write the direction beside every part.",
      definition:
        "- **Meshing gears:** turn in opposite directions.\n" +
        "- **Open belt or chain:** both pulleys turn the same way. **Crossed belt:** they turn opposite ways.\n" +
        "- **Same shaft:** gears fixed on one shaft turn together, same direction and speed.\n" +
        "- **Idler gear:** a gear between two others flips the direction once more, so the outer two turn the same way.\n" +
        "- **Rack:** a gear on a rack moves it in a straight line; two gears on opposite sides of one rack turn opposite ways.\n" +
        "- **Screws:** a right-hand thread advances away from you when turned clockwise. Two bolts turned the same way in space move along their own axes in directions set by their threads.\n" +
        "- **Ropes over fixed pulleys:** trace the rope; each pulley turns the way the rope slides over it.",
      table: {
        columns: ["Connection", "Direction"],
        rows: [
          { cells: ["Meshing gears", "Opposite"] },
          { cells: ["Open belt", "Same"] },
          { cells: ["Crossed belt", "Opposite"] },
          { cells: ["Same shaft", "Same"] },
          { cells: ["Two gears either side of a rack", "Opposite"] },
        ],
      },
      selfCheckExample: {
        prompt: "Gear A (clockwise) meshes with B; B is on a shaft with C; C drives D by a crossed belt. Which way does D turn?",
        steps: ["A clockwise, so B anticlockwise (mesh).", "C is on B's shaft: anticlockwise.", "Crossed belt flips: D clockwise."],
        answer: "Clockwise",
      },
      practiceSet: [
        { prompt: "Three gears mesh in a row. Do the first and third turn the same way?", answer: "Yes" },
        { prompt: "Do two pulleys on an open belt turn the same way?", answer: "Yes" },
        { prompt: "Which way do you turn a right-hand screw to drive it in?", answer: "Clockwise" },
      ],
      pyqExampleId: "b9a6bf8f-7041-4ec8-a8c8-b987839a0bed",
      traps: [
        {
          title: "Crossed belts",
          body: "Look closely where a belt runs between pulleys. A crossed belt flips the direction; an open belt does not.",
        },
        {
          title: "Shared shafts",
          body: "Two gears drawn together on one shaft turn as one. Do not flip the direction between them.",
        },
        {
          title: "Some pulleys stay still",
          body: "A pulley the rope or belt does not wrap around, or one held from both sides, may not turn at all. Check each.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "uckmm-gear-ratio",
      name: "Speed ratios and gearing",
      intuition:
        "Where two wheels touch or share a belt, their rims move at the same speed. So a small wheel must spin faster than a big one to keep up. Speed and turning force trade off: the slow wheel pushes harder.",
      definition:
        "- **Belt or mesh:** speed times diameter (or teeth) is the same on both wheels.\n" +
        "- **Same shaft:** same speed, whatever the sizes.\n" +
        "- **Train:** multiply the ratios step by step from the driver.\n" +
        "- **Force:** the slower wheel gives more turning force. On a steep hill a cyclist chooses a big rear sprocket and small front chainring.\n" +
        "- **Meshing marks:** for marks on two gears to meet again, count teeth: the number of turns until they line up depends on the teeth counts.\n" +
        "- **Geneva drive:** a pin on a turning wheel steps a slotted wheel round by one slot per turn, then locks it still.",
      formula: {
        label: "Belt or meshing pair",
        latex: "N_1 D_1 = N_2 D_2",
        symbols: [
          { symbol: "N", meaning: "speed in rpm" },
          { symbol: "D", meaning: "diameter, or number of teeth" },
        ],
      },
      authoredExample: {
        prompt: "A 4 cm pulley turning at 300 rpm drives a 12 cm pulley by a belt. On the same shaft as the 12 cm pulley is a 6 cm gear meshing with a 2 cm gear. How fast does the 2 cm gear turn?",
        steps: [
          "Belt: 300 times 4 = N times 12, so N = 100 rpm.",
          "Same shaft: the 6 cm gear also turns at 100 rpm.",
          "Mesh: 100 times 6 = N times 2, so N = 300 rpm.",
        ],
        answer: "300 rpm",
      },
      selfCheckExample: {
        prompt: "A 20-tooth gear at 60 rpm drives a 30-tooth gear. How fast does the 30-tooth gear turn?",
        steps: ["60 times 20 = N times 30.", "N = 1200 / 30."],
        answer: "40 rpm",
      },
      practiceSet: [
        { prompt: "Two gears on one shaft: 2 m and 1 m across, the big one at 50 rpm. Speed of the small one?", answer: "50 rpm" },
        { prompt: "Which wheel of a meshing pair gives more turning force?", answer: "The bigger, slower one" },
        { prompt: "Which rear sprocket helps most on a steep climb?", answer: "The biggest one" },
      ],
      pyqExampleId: "ee3387ee-e0ba-44d2-bf3f-8f0c9c8c030e",
      traps: [
        {
          title: "Shaft is not a mesh",
          body: "Apply the diameter ratio only across a belt or a meshing pair. Gears on one shaft share speed.",
        },
        {
          title: "Upside-down ratio",
          body: "A smaller wheel turns faster. If your answer makes the small wheel slower, the ratio is upside down.",
        },
        {
          title: "Speed against force",
          body: "Gearing that makes a wheel spin fast gives little force. Holding still on a hill needs the slow, strong setting.",
        },
      ],
    },
  ],
};

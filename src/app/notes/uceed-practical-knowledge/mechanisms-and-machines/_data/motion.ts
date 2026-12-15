import type { SubtopicNote } from "@/app/notes/_types";

export const UCEED_PK_MM_MOTION_NOTE: SubtopicNote = {
  subtopicName: "Motion and Animation",
  title: "Motion and Animation",
  oneLineDefinition:
    "How things speed up, slow down, roll, swing and spin, and how to show that motion frame by frame in an animation.",
  whyItMatters:
    "This page has 17 questions, from 2016 to 2026, 9 of them MODERATE and 6 HARD. They test whether you can picture real motion, so watch things move and notice where they slow down.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "uckmm-animation-timing",
      name: "Timing and spacing in animation",
      intuition:
        "In an animation every frame lasts the same time, so how far apart the drawings are shows speed. Drawings close together mean slow motion; far apart mean fast.",
      definition:
        "- **Spacing:** equal time per frame, so distance between drawings shows speed.\n" +
        "- **Slow in, slow out:** anything that stops and starts (a ball thrown up, a swinging object, a car braking) has drawings bunched where it is slow.\n" +
        "- **Frames and seconds:** total frames divided by frames per second gives the length in seconds.\n" +
        "- **Cycles:** walks and gallops repeat; frames between two matching poses must close and reopen the stride.\n" +
        "- **Rotating discs:** a disc turning a fixed number of places per second shows numbers through its cut-outs in a repeating pattern; step the turn one second at a time.\n" +
        "- **Paths on a moving object:** a point on a hand of a sliding clock traces the hand's height while the clock moves sideways.",
      table: {
        columns: ["Motion", "Spacing of drawings"],
        rows: [
          { cells: ["Steady speed", "Even"] },
          { cells: ["Speeding up", "Getting wider"] },
          { cells: ["Slowing down", "Getting closer"] },
          { cells: ["Ball thrown straight up", "Close at the top, wide near the hand"] },
        ],
      },
      selfCheckExample: {
        prompt: "An animation runs at 12 frames per second and has 36 frames. How long does it last?",
        steps: ["Length = frames / frames per second.", "36 / 12."],
        answer: "3 seconds",
      },
      practiceSet: [
        { prompt: "Drawings of a car get closer and closer together. What is the car doing?", answer: "Slowing down" },
        { prompt: "Where are the drawings of a thrown ball closest?", answer: "At the top of its flight" },
        { prompt: "How many frames are in 2 seconds at 24 frames per second?", answer: "48" },
      ],
      pyqExampleId: "e56077f7-7cb3-47ed-af42-3094428896fa",
      traps: [
        {
          title: "Even spacing looks mechanical",
          body: "Real things rarely move at a steady speed. Evenly spaced drawings for a natural motion are usually wrong.",
        },
        {
          title: "Bunched at the wrong end",
          body: "Drawings bunch where the motion is slow. Bunching where it should be fastest reverses the timing.",
        },
        {
          title: "Shape of the path",
          body: "Check the path as well as the spacing: a swinging or thrown object follows a curve, not a straight line.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "uckmm-rolling-rotation",
      name: "Rolling, rocking and spinning",
      intuition:
        "A ride is smooth when the axle stays at one height. A chair rocks when its base is a curve that keeps returning it to rest. A spinning object throws its parts outward. Think about what the centre does.",
      definition:
        "- **Rolling:** a round wheel on a flat road keeps its axle level. The axle bobs up and down when the wheel's distance from the axle to the ground changes as it turns.\n" +
        "- **Rocking:** a base that is one smooth curve rolls about its lowest point and returns to rest; a flat or broken base does not rock.\n" +
        "- **Spinning:** parts free to swing (cabins, chairs on chains) swing outward as speed rises, and hang straight down when still.\n" +
        "- **Reaction:** a jet of water pushes its arm the opposite way, so a sprinkler turns away from its jets.\n" +
        "- **Turning a vehicle:** wheels on the inside of a curve travel a shorter path than the outer ones.\n" +
        "- **Rollers:** a print roller prints its raised pattern repeatedly in the same order as it turns.",
      table: {
        columns: ["Object", "Smooth when"],
        rows: [
          { cells: ["Wheel on road", "Axle stays at one height"] },
          { cells: ["Rocking chair", "Base is one smooth curve"] },
          { cells: ["Sprinkler", "Turns opposite to its jets"] },
          { cells: ["Inner wheel on a curve", "Travels a shorter path"] },
        ],
      },
      selfCheckExample: {
        prompt: "A car turns in a circle. The inner wheels follow a circle of radius 4 m, the outer wheels 5.5 m. In one lap, how much farther do the outer wheels travel?",
        steps: ["Path length is 2π times radius.", "Difference: 2π times 1.5 = 3π."],
        answer: "About 9.4 m",
      },
      practiceSet: [
        { prompt: "Which way does a lawn sprinkler turn relative to its jets?", answer: "Opposite to them" },
        { prompt: "What decides whether a chair rocks?", answer: "Whether its base is one smooth curve" },
        { prompt: "What do swinging seats on a spinning ride do at top speed?", answer: "Swing outward" },
      ],
      pyqExampleId: "5841eff5-b596-4545-890d-06fb03999739",
      traps: [
        {
          title: "Round is not the only smooth shape",
          body: "Judge a wheel by what its axle does on its own road, not by whether it is a circle.",
        },
        {
          title: "Free cabins stay upright",
          body: "Cabins hung from a pivot keep hanging downward as the wheel turns; at speed they swing out, but never flip.",
        },
        {
          title: "Reverse problems",
          body: "Sucking water in is not simply the reverse of pushing it out. Read whether the flow is in or out before deciding the turn.",
        },
      ],
    },
  ],
};

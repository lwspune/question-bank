import type { SubtopicNote } from "@/app/notes/_types";

export const BT_MA_PL_REDUCIBLE_NOTE: SubtopicNote = {
  subtopicName: "Equations Reducible to a Pair of Linear Equations",
  title: "Boats and Streams: Speeds Downstream and Upstream",
  oneLineDefinition:
    "A boat with speed u in still water, on a stream flowing at v, moves at u + v downstream and u − v upstream; two journeys give a pair of equations in u and v.",
  whyItMatters:
    "1 question, a one-mark MCQ in 2026 on the upstream speed of a boat. The present NCERT book no longer has the section on equations reducible to a linear pair, where these problems lived, so learn the two speed rules and move on.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "btmpl-stream-speeds",
      name: "Downstream and upstream speeds",
      intuition:
        "Going with the current, the river carries the boat along, so the speeds add. Going against it, the river pushes back, so the stream's speed is taken away.",
      definition:
        "- Let the boat's speed in still water be \\(u\\) km/h and the stream's speed \\(v\\) km/h.\n" +
        "- **Downstream** (with the stream): speed \\(= u + v\\).\n" +
        "- **Upstream** (against the stream): speed \\(= u - v\\).\n" +
        "- Speed of a journey \\(= \\dfrac{\\text{distance}}{\\text{time}}\\). Two journeys give two equations.\n" +
        "- From the two speeds: \\(u = \\dfrac{\\text{down} + \\text{up}}{2}\\) and \\(v = \\dfrac{\\text{down} - \\text{up}}{2}\\).",
      formula: {
        label: "Speeds with a stream",
        latex: "\\text{downstream} = u + v, \\qquad \\text{upstream} = u - v",
        symbols: [
          { symbol: "\\(u\\)", meaning: "speed of the boat in still water" },
          { symbol: "\\(v\\)", meaning: "speed of the stream" },
        ],
      },
      authoredExample: {
        prompt: "A boat goes 30 km downstream in 2 hours and returns upstream in 3 hours. Find the speed of the boat in still water and the speed of the stream.",
        steps: [
          "Downstream speed \\(= \\dfrac{30}{2} = 15\\) km/h, so \\(u + v = 15\\).",
          "Upstream speed \\(= \\dfrac{30}{3} = 10\\) km/h, so \\(u - v = 10\\).",
          "Add: \\(2u = 25\\), so \\(u = 12.5\\). Then \\(v = 2.5\\).",
        ],
        answer: "Boat 12.5 km/h in still water, stream 2.5 km/h",
      },
      selfCheckExample: {
        prompt: "A boat moves at 21 km/h downstream and 13 km/h upstream. Find its speed in still water and the speed of the stream.",
        steps: [
          "\\(u + v = 21\\) and \\(u - v = 13\\).",
          "\\(u = \\dfrac{21 + 13}{2}\\) and \\(v = \\dfrac{21 - 13}{2}\\).",
        ],
        answer: "Boat 17 km/h, stream 4 km/h",
      },
      practiceSet: [
        { prompt: "A boat goes 24 km upstream in 4 hours. What is its upstream speed?", answer: "6 km/h" },
        { prompt: "The downstream speed of a boat is 16 km/h and the stream flows at 2 km/h. Find the boat's speed in still water.", answer: "\\(u + 2 = 16\\), so 14 km/h" },
        { prompt: "A man rows 12 km downstream in 2 hours, and the stream flows at 1 km/h. How long will 8 km upstream take him?", answer: "\\(u + 1 = 6\\) gives \\(u = 5\\); upstream speed 4 km/h, so 2 hours" },
      ],
      pyqExampleId: "449f4311-f0e3-474b-97be-748aae674164",
      traps: [
        {
          title: "Adding for upstream",
          body: "Upstream the stream slows the boat, so its speed is subtracted. Adding is right only for downstream.",
        },
        {
          title: "Still-water speed used for the journey",
          body: "The boat's own speed is not the speed of either trip. Use \\(u + v\\) for the trip down and \\(u - v\\) for the trip up when you work out a time.",
        },
      ],
    },
  ],
};

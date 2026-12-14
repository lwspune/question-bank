import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_SPEED_NOTE: SubtopicNote = {
  subtopicName: "Time, Speed and Distance",
  title: "Time, Speed and Distance",
  oneLineDefinition:
    "Use distance = speed × time with the units matched, add a train's own length when it crosses anything, and use relative speed when two things move at once.",
  whyItMatters:
    "Twenty-three questions in the bank: nine work with one moving thing, eight are trains crossing a pole, a platform or another train, and six have two things moving towards or after each other.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatsp-basic",
      name: "Distance = speed × time",
      intuition:
        "Speed (वेग) is distance covered in one hour. Fix the distance and speed and time trade against each other: go faster and you arrive sooner by a predictable amount.",
      definition:
        "1. **Distance = speed × time.** Keep the units matched: km with hours, metres with seconds.\n" +
        "2. **km/h to m/s:** multiply by 5/18. 72 km/h = 20 m/s.\n" +
        "3. **Same distance, two speeds:** write distance ÷ slower speed − distance ÷ faster speed = time saved.\n" +
        "- **Average speed = total distance ÷ total time.** Never average the speeds.\n" +
        "- **Equal distances at speeds a and b:** average speed = 2ab ÷ (a + b).\n" +
        "- **Posts at equal gaps:** from the 1st to the 5th post is 4 gaps, not 5.",
      authoredExample: {
        prompt: "A car covers 300 km. Had it gone 10 km/h faster, it would have taken 1 hour less. What was its speed?",
        steps: [
          "300 ÷ v − 300 ÷ (v + 10) = 1.",
          "Multiply out: 300 (v + 10) − 300 v = v (v + 10), so v (v + 10) = 3,000.",
          "v = 50 fits: 50 × 60 = 3,000. Check: 300 ÷ 50 = 6 hours and 300 ÷ 60 = 5 hours.",
        ],
        answer: "50 km/h",
      },
      selfCheckExample: {
        prompt: "A cyclist rides 30 km at 15 km/h and then 30 km at 10 km/h. What is his average speed?",
        steps: ["Time = 2 hours + 3 hours = 5 hours for 60 km.", "60 ÷ 5 = 12 km/h. Check: 2 × 15 × 10 ÷ 25 = 12."],
        answer: "12 km/h",
      },
      practiceSet: [
        { prompt: "A bus at 40 km/h reaches on time. At 50 km/h it is 15 minutes early. How far does it travel?", answer: "50 km", method: "d/40 − d/50 = 1/4 gives d/200 = 1/4." },
        { prompt: "Walking at 5 km/h, Asha takes 1 hour 12 minutes to reach school. How long does she take cycling at 12 km/h?", answer: "30 minutes", method: "Distance 6 km." },
      ],
      pyqExampleId: "6b836047-ba83-4bf0-99e9-d086e169a262",
      traps: [
        {
          title: "Averaging the speeds",
          body: "Going at 30 and coming back at 60 does not average 45. The slower leg takes longer, so the average is 2 × 30 × 60 ÷ 90 = 40 km/h.",
        },
        {
          title: "Minutes left as minutes",
          body: "20 minutes is 1/3 of an hour. Using 20 in an equation with km/h gives an answer sixty times too big.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatsp-trains",
      name: "Trains crossing a pole, a platform or a train",
      intuition:
        "A train has finished crossing only when its last coach is past. So the distance it covers is its own length plus the length of whatever it crosses.",
      definition:
        "1. **Pole, person or signal:** distance = length of the train.\n" +
        "2. **Platform, tunnel or bridge:** distance = train + platform.\n" +
        "3. **Another train:** distance = sum of the two lengths, at the relative speed.\n" +
        "- **Relative speed:** opposite directions, add the speeds; same direction, subtract.\n" +
        "- **A person sitting in the other train** counts as a pole: only the passing train's length is covered.\n" +
        "- Change km/h to m/s (× 5/18) before using lengths in metres and times in seconds.",
      authoredExample: {
        prompt: "A 180 m train at 54 km/h crosses a bridge in 30 seconds. How long is the bridge?",
        steps: [
          "54 km/h = 54 × 5/18 = 15 m/s.",
          "In 30 seconds the train covers 15 × 30 = 450 m.",
          "Bridge = 450 − 180 = 270 m.",
        ],
        answer: "270 m",
      },
      selfCheckExample: {
        prompt: "Two trains, 150 m and 100 m long, run towards each other at 50 km/h and 40 km/h. How long do they take to pass each other?",
        steps: ["Relative speed = 90 km/h = 25 m/s.", "Distance = 150 + 100 = 250 m.", "250 ÷ 25 = 10 seconds."],
        answer: "10 seconds",
      },
      practiceSet: [
        { prompt: "A train passes a signal post in 12 seconds at 72 km/h. How long is it?", answer: "240 m", method: "20 m/s × 12." },
        { prompt: "A train runs at 90 km/h and a car beside it at 54 km/h in the same direction. The train takes 25 seconds to pass a man in the car. How long is the train?", answer: "250 m", method: "Relative 36 km/h = 10 m/s." },
      ],
      pyqExampleId: "e165e55c-741c-4b7d-8b64-1c0208792bfa",
      traps: [
        {
          title: "Leaving out the train's length",
          body: "Crossing a 300 m tunnel means covering the tunnel and the train. Using 300 m alone makes the time too short.",
        },
        {
          title: "Adding speeds in the same direction",
          body: "Two trains going the same way close the gap at the difference of their speeds. Adding them is right only when they face each other.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatsp-relative",
      name: "Meeting, chasing, streams and races",
      intuition:
        "When two things move at once, watch only the gap between them. It shrinks at the sum of their speeds if they approach, and at the difference if one chases the other.",
      definition:
        "1. **Towards each other:** time to meet = distance apart ÷ (sum of speeds).\n" +
        "2. **Chasing:** time to catch up = head start ÷ (difference of speeds). A head start in time becomes distance: earlier hours × the first speed.\n" +
        "3. **Boats and streams:** downstream = boat + stream, upstream = boat − stream. Boat speed = half their sum, stream = half their difference.\n" +
        "- **Races:** in the time the winner runs the whole course, the loser runs less. That shortfall is the start to give, or the margin of the win.\n" +
        "- **Something flying to and fro** between two meeting vehicles: find how long until they meet, then multiply by its own speed.",
      authoredExample: {
        prompt: "Two towns are 300 km apart. A bus leaves one at 9 a.m. at 55 km/h, and a car leaves the other at 9 a.m. at 45 km/h, towards it. When do they meet?",
        steps: [
          "They close the gap at 55 + 45 = 100 km/h.",
          "300 ÷ 100 = 3 hours.",
          "9 a.m. + 3 hours = 12 noon.",
        ],
        answer: "12 noon",
      },
      selfCheckExample: {
        prompt: "A boat goes 24 km downstream in 2 hours and comes back in 3 hours. What is the speed of the stream?",
        steps: ["Downstream 12 km/h, upstream 8 km/h.", "Stream = (12 − 8) ÷ 2 = 2 km/h."],
        answer: "2 km/h",
      },
      practiceSet: [
        { prompt: "A thief runs at 8 km/h. Ten minutes later a guard chases him at 10 km/h. How long does the guard take to catch him?", answer: "40 minutes", method: "Head start 8 × 1/6 = 4/3 km, closed at 2 km/h." },
        { prompt: "Over 400 m, P runs in 80 seconds and Q in 100 seconds. By how many metres does P win?", answer: "80 m", method: "In 80 seconds Q runs 320 m." },
      ],
      pyqExampleId: "b0aae4bb-b419-4b6b-a835-8c2d02e0f8bb",
      traps: [
        {
          title: "Forgetting the late start",
          body: "When one vehicle leaves later, the first has already covered some distance. Take that head start off the gap before dividing.",
        },
        {
          title: "Boat speed as the downstream speed",
          body: "Downstream speed already includes the stream. The boat's own speed is halfway between the downstream and upstream speeds.",
        },
      ],
    },
  ],
};

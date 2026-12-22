/**
 * Reshape plan: RRB NTPC Undergraduate "Time, Speed and Distance" (64 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 64 stems and solutions (2026-12-22). The ingest filed them under six subtopics, two of
 * them tiny (Average Speed and Speed-Time Ratios 1, Relative Speed: Chasing and Meeting 3). Re-cut
 * into four teaching pages: the one formula with its units and ratios first, then average speed,
 * then the time equations (a known total time, arriving late or early, a speed cut by a fraction),
 * then relative speed with trains (a train passing a pole, bridge or person, two trains crossing,
 * and two bodies meeting from opposite ends, which needs the same add-the-speeds rule).
 * The two round-trip rows that ask for the distance from a total time (2946c756, 93a599fa) move to
 * the equations page: they are solved by writing one time equation, not by an average.
 * No PRIVATE rows: the 32 UG transcripts carry exactly these 64 Time, Speed and Distance rows.
 * Never featured: 1b637f9f (no Note, but "another distance at 40 km/h in 3 hours" has a second
 * reading with no printed answer) and 5651a8c2 (no Note, but the slower-train reading 105 km/h is
 * also printed), see the prep report.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  basics: "Speed, Time and Distance Basics",
  average: "Average Speed",
  changes: "Speed Changes and Equations",
  trains: "Trains and Relative Speed",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Mathematics",
  chapter: "Time, Speed and Distance",
  order: [T.basics, T.average, T.changes, T.trains],
  byPrefix: {
    [T.basics]: [
      // was Speed, Time and Distance Basics: one formula, one step
      "1ba36fd9", "40147fbd", "de8e0569", "2ea43a54", "2485d7a8", "84a72af6", "d2f4f81d",
      // the 5/18 rule and minutes to hours
      "03629c7b", "0b14c053", "266f5aa0", "683b04ea",
      // ratios of speed, distance and time
      "50a28fcb", "657924a9",
      // was Average Speed and Speed-Time Ratios: a speed from a ratio
      "40a17ab9",
    ],
    [T.average]: [
      // was Average Speed: total distance over total time
      "0dbabffe", "0f430baa", "29f7b9b3", "2b1d58b3", "3bfaa679", "59fae1dd", "6d904141", "7a9e4c28",
      "7bfb8875", "7e079c8d", "1b637f9f",
      // equal distances or equal times
      "576b1c98", "57c26418", "a7f26c51", "cf9de8df",
      // fractions of the distance or the time: pick a convenient number
      "8e1ef275", "b064245c", "10ddbb82",
    ],
    [T.changes]: [
      // was Average Speed: a round trip whose total time is given
      "2946c756",
      // was Speed, Time and Distance Basics: the same, walking out and jogging back
      "93a599fa",
      // was Speed Changes and Equations: a known total time
      "de7d8459", "3c50045e",
      // late or early
      "04e00076", "bd7ef99c", "0c51f599",
      // speed cut by a fraction, time grows by the inverse
      "8b98b45c", "b2819845",
    ],
    [T.trains]: [
      // was Trains and Relative Speed: one train passing a pole, bridge, standing train or person
      "99d92120", "e487572d", "1818bc2a", "2a8ed091", "b1822463",
      // two trains crossing
      "13f6ab2f", "1f0e24c2", "3387da4e", "3d930360", "418945d1", "418e1420", "5651a8c2", "6da504b2",
      "8848e16f", "927a7aad", "be4feea6", "d747b156", "d9bd0e0a", "f560b70e",
      // meeting from opposite ends
      "c72749b3",
      // was Relative Speed: Chasing and Meeting
      "68c47b07", "7028210b", "a2abe2e9",
    ],
  },
  expected: {
    [T.basics]: 14,
    [T.average]: 18,
    [T.changes]: 9,
    [T.trains]: 23,
  },
  total: 64,
};

export default plan;

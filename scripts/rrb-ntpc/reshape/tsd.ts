/**
 * Reshape plan: RRB NTPC (Graduate) Mathematics "Time, Speed and Distance" (48 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 48 stems and solutions (2026-12-22) and re-solved every key by hand. Every key agrees;
 * no row opens with a Note. The ingest filed the rows under seven subtopics, three of them with
 * three rows or fewer. Cut here by the method that solves the row, into four pages:
 * speed, time and average speed (distance = speed x time, the slower-speed delay, total distance
 * over total time, the equal-distance and equal-time means; the two "Speed Changes" rows join it
 * because they use the same inverse link of speed and time); trains and relative speed (closing
 * speeds, lengths added; the one "Chasing and Meeting" row is a meeting on a road and joins it);
 * boats and streams; races and circular tracks (the three race rows fold into the lap page, which
 * uses the same gain-at-the-relative-speed idea).
 * PRIVATE rows: none is in the dump (48 rows = the manifest's count). If the dry run names one,
 * file it by its old subtopic: Average Speed and Speed Changes and Equations to the first page,
 * Trains and Relative Speed and Relative Speed: Chasing and Meeting to the trains page, Boats and
 * Streams to the boats page, Races and Circular Tracks to the last page.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  average: "Speed, Time and Average Speed",
  trains: "Trains and Relative Speed",
  boats: "Boats and Streams",
  laps: "Races and Circular Tracks",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Mathematics",
  chapter: "Time, Speed and Distance",
  order: [T.average, T.trains, T.boats, T.laps],
  byPrefix: {
    [T.average]: [
      "23f69cb7", "31d378b6", "12be16f8", "16b6f2fe", "1d97130c", "4a2ab3a1", "5617e4a6", "7accac15",
      "c023bdb7", "df8c0926", "e2d78967", "f49e5a81", "fb911d82", "1efb2f23", "e76cd0f8", "2743f083",
    ],
    [T.trains]: [
      "58c832e2", "0540d1c2", "6c8b0c15", "33fbdb67", "43dff04e", "61427143", "72069d0c", "c412313a",
      "e6a8b5a9", "f5b74787",
    ],
    [T.boats]: [
      "21aeb53c", "e00aff94", "d1e2ca23", "5ec09d71", "8154f5aa", "526aa1ae", "6d025d18", "f4e61347",
      "37a75c78", "5db9b26d", "a3790a81", "fcbe3f2c",
    ],
    [T.laps]: [
      "34185679", "55b45739", "faf7854b", "5cd6dc11", "856ba6e1", "aed07e9b", "bc5684bd", "c6c5c63e",
      "29e2e09d", "089c7087",
    ],
  },
  expected: {
    [T.average]: 16,
    [T.trains]: 10,
    [T.boats]: 12,
    [T.laps]: 10,
  },
  total: 48,
};

export default plan;

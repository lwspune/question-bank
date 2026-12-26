/**
 * Subjects a Learn course can be (learn_courses.subject: migration 0192; chemistry and biology 0293;
 * NDA's General Ability subjects and HSC Computer Science 0386), in the order the hub lists them.
 */
export const SUBJECT_NAMES: Record<string, string> = {
  maths: "Maths",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  "computer-science": "Computer Science",
  english: "English",
  history: "History",
  geography: "Geography",
  polity: "Polity",
  economics: "Economics",
};

export type LearnSubject = "maths" | "physics" | "chemistry" | "biology" | "computer-science" | "english" | "history" | "geography" | "polity" | "economics";

export const isLearnSubject = (s: unknown): s is LearnSubject => typeof s === "string" && Object.hasOwn(SUBJECT_NAMES, s);

/** A course's subject from its slug (`<exam>-<subject>`), where the subject may itself hold a hyphen. */
export const subjectOfCourse = (course: string): LearnSubject | null =>
  (Object.keys(SUBJECT_NAMES) as LearnSubject[]).find((s) => course.endsWith(`-${s}`)) ?? null;

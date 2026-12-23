/**
 * "What students say" (owner, 2026-12-23): students' own words, shown on the
 * homepage and at the end of /pricing (the same six, from six students), and
 * in full on /results.
 *
 * Words are as the student wrote them, typos kept; only the part about the
 * site is taken (no "Thanks sir" lead-in). Lines praising the site for being
 * free are left out: most exams have been paid since 2026-12-17.
 *
 * The repo is PUBLIC. A quote holds the words, an optional first name and a
 * label, never a phone number, email, surname or account id
 * (tests/student-quotes.test.ts). `student` is a plain key that only tells two
 * quotes from the same student apart.
 *
 * Adding one: read the comment in full, check it is about the site and makes
 * sense on its own, then add it here. A first name only for a student who is
 * already named on /results or agreed in writing.
 */

export type StudentQuote = {
  id: string;
  /** Tells two quotes from one student apart, so the homepage shows six students. */
  student: string;
  text: string;
  firstName?: string;
  /** The exam or result, e.g. "Cleared NDA 2 2026 (written)". */
  label: string;
  source: "whatsapp" | "feedback";
  /** One of the homepage quotes. */
  onHome?: boolean;
};

export const HOME_QUOTE_LIMIT = 6;

const NDA_2_2026 = "Cleared NDA 2 2026 (written)";

export const STUDENT_QUOTES: readonly StudentQuote[] = [
  {
    id: "absolute-gem",
    student: "avinash",
    firstName: "Avinash",
    label: NDA_2_2026,
    source: "whatsapp",
    onHome: true,
    text: "Your website was an absolute gem for my preparation, though I was short on time and couldn't utilize it to it's full extent I'm still really glad I found it",
  },
  {
    id: "best-ever-app",
    student: "cbse12-a",
    label: "CBSE Class 12 student",
    source: "feedback",
    onHome: true,
    text: "Best ever app I have ever saw, notes are short and deep simultaneously exactly what I always wanted, respect for the team 🙏🏻🙌🏻",
  },
  {
    id: "clean-ui",
    student: "ansh",
    firstName: "Ansh",
    label: NDA_2_2026,
    source: "whatsapp",
    onHome: true,
    text: "It really helped me during the preparation. It's very organised, accurate and has a very clean UI.",
  },
  {
    id: "vast-question-bank",
    student: "jayesh",
    firstName: "Jayesh",
    label: "NDA aspirant",
    source: "whatsapp",
    onHome: true,
    text: "sure helped me gain confidence with your vast question bank",
  },
  {
    id: "just-awesome",
    student: "hsc12-a",
    label: "Maharashtra HSC Class 12 student",
    source: "feedback",
    onHome: true,
    text: "the fact that this course is designed to help cover all topics and practice questions for our chosen exams is just awesome",
  },
  {
    id: "score-well",
    student: "hsc12-b",
    label: "Maharashtra HSC Class 12 student",
    source: "feedback",
    onHome: true,
    text: "i dont want to promote this cause this is very useful they can score well than me",
  },
  {
    id: "major-credit",
    student: "avinash",
    firstName: "Avinash",
    label: NDA_2_2026,
    source: "whatsapp",
    text: "Your website deserves a major part of credit here",
  },
  {
    id: "wonderful-website",
    student: "aryan",
    firstName: "Aryan",
    label: NDA_2_2026,
    source: "whatsapp",
    text: "Your website really helped a lot in the prepration. Thank you for creating such a wonderful website",
  },
  {
    id: "mocks-and-notes",
    student: "nda-a",
    label: NDA_2_2026,
    source: "whatsapp",
    text: "Your mocks as well as notes were amazing thanks for helping in the journey",
  },
  {
    id: "notes-and-pyq",
    student: "nda-b",
    label: "NDA aspirant",
    source: "feedback",
    text: "With Notes and pyq this makes easy for us to understand it quickly",
  },
  {
    id: "everything-excellent",
    student: "ssc10-a",
    label: "Maharashtra SSC Class 10 student",
    source: "feedback",
    text: "It's very helpful notes mocks pyqs everything is excellent 👌",
  },
  {
    id: "so-so-helpful",
    student: "mhtcet-a",
    label: "MHT-CET student",
    source: "feedback",
    text: "So so helpful for my preparation and thankyou..",
  },
  {
    id: "last-min-revision",
    student: "hsc12-c",
    label: "Maharashtra HSC Class 12 student",
    source: "feedback",
    text: "it was very helpful for last min revision",
  },
  {
    id: "easy-on-eye",
    student: "ssccgl-a",
    label: "SSC CGL aspirant",
    source: "feedback",
    text: "your website layout and font is quite easy on eye",
  },
  {
    id: "one-place",
    student: "nda-c",
    label: "NDA aspirant",
    source: "feedback",
    text: "everything at one place, thanks developers!",
  },
  {
    id: "everything-a-student-needs",
    student: "hsc12-d",
    label: "Maharashtra HSC Class 12 student",
    source: "feedback",
    text: "bc it has everthing a student need, so will definately prefer",
  },
];

/** The homepage's quotes, in file order. */
export function homeQuotes(): StudentQuote[] {
  return STUDENT_QUOTES.filter((q) => q.onHome).slice(0, HOME_QUOTE_LIMIT);
}

/** "Avinash · Cleared NDA 2 2026 (written)", or the label alone. */
export function quoteAttribution(q: StudentQuote): string {
  return q.firstName ? `${q.firstName} · ${q.label}` : q.label;
}

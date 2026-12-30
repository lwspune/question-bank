/** The exams with their own current affairs page. An exam joins once its papers have been measured. */
import type { ExamSlug } from "@/lib/exam/examContext";
import type { CaExamKey, CaLang } from "./month";

export type CaExam = {
  key: CaExamKey;
  name: string;
  /** Exams this page serves; their sittings give the date to count back from. */
  examSlugs: readonly ExamSlug[];
  /** The one line under the title. */
  weight: Record<CaLang, string>;
  /** Share of dated questions by the months between the event and the exam, in percent. */
  gaps: readonly { label: Record<CaLang, string>; share: number; main: boolean }[];
  gapsNote: Record<CaLang, string>;
  /** The exam's past current affairs questions. */
  past: { href: string; topics: readonly { label: Record<CaLang, string>; count: number; href: string }[]; total: number };
  notes: { href: string; label: Record<CaLang, string> };
};

const GBC = "/questions/mpsc-group-b-c/current-affairs";

export const CA_EXAMS: readonly CaExam[] = [
  {
    key: "mpsc",
    name: "MPSC",
    examSlugs: ["mpsc-group-b-c", "mpsc-state-services-prelims"],
    weight: {
      en: "13 to 19 of the 100 questions in every Group B and C Prelims since 2018.",
      mr: "2018 पासून गट ब आणि गट क च्या प्रत्येक पूर्व परीक्षेत 100 पैकी 13 ते 19 प्रश्न.",
    },
    gaps: [
      { label: { en: "0 to 2 months", mr: "0 ते 2 महिने" }, share: 1, main: false },
      { label: { en: "3 to 6", mr: "3 ते 6" }, share: 25, main: true },
      { label: { en: "7 to 12", mr: "7 ते 12" }, share: 25, main: true },
      { label: { en: "13 to 18", mr: "13 ते 18" }, share: 27, main: true },
      { label: { en: "19 to 24", mr: "19 ते 24" }, share: 10, main: false },
      { label: { en: "Older", mr: "त्याआधी" }, share: 10, main: false },
    ],
    gapsNote: {
      en: "Months between the event and the exam, in 10 Prelims papers from 2023 to 2026.",
      mr: "घटना आणि परीक्षा यांमधील महिने. 2023 ते 2026 च्या 10 पूर्व परीक्षांवरून.",
    },
    past: {
      href: "/questions/mpsc-group-b-c",
      total: 403,
      topics: [
        { label: { en: "National", mr: "राष्ट्रीय" }, count: 106, href: `${GBC}/national-affairs` },
        { label: { en: "Books, awards and people", mr: "पुस्तके, पुरस्कार आणि व्यक्ती" }, count: 96, href: `${GBC}/books-awards-and-persons` },
        { label: { en: "International", mr: "आंतरराष्ट्रीय" }, count: 62, href: `${GBC}/international-affairs` },
        { label: { en: "Sports", mr: "क्रीडा" }, count: 34, href: `${GBC}/sports` },
        { label: { en: "Science, technology and space", mr: "विज्ञान, तंत्रज्ञान आणि अवकाश" }, count: 34, href: `${GBC}/science-technology-and-space` },
        { label: { en: "Maharashtra", mr: "महाराष्ट्र" }, count: 26, href: `${GBC}/maharashtra-affairs` },
        { label: { en: "Defence and security", mr: "संरक्षण आणि सुरक्षा" }, count: 25, href: `${GBC}/defence-and-security` },
      ],
    },
    notes: { href: "/notes/mpsc-group-b-c", label: { en: "MPSC Group B & C notes", mr: "MPSC गट ब आणि गट क नोट्स" } },
  },
];

export const caExam = (key: string): CaExam | null => CA_EXAMS.find((e) => e.key === key) ?? null;
/** The current affairs page that serves an exam, or null. */
export const caExamFor = (slug: string): CaExam | null => CA_EXAMS.find((e) => (e.examSlugs as readonly string[]).includes(slug)) ?? null;

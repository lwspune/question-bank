import type { WatchItem } from "./model";

/** Products outside our audiences with something worth borrowing. Newest first. */
export const WATCH_LIST: WatchItem[] = [
  {
    id: "vantagenex",
    name: "VantageNex",
    url: "https://vantagenex.ai/",
    covers:
      "School management software (admissions, fees, attendance) that also publishes 2,044 past papers (UPSC, SSC, state PSCs, CSIR NET, WBJEE), 48 test series and 623 free textbooks (NCERT 9-12 and university books)",
    whyNotCompared:
      "It sells to schools and coaching institutes, not students, and its papers carry no answers, so it matches no student audience table. It is on the watch list because it sells to the same buyers as our teacher accounts. Added at the owner's request on 2026-11-28; all 7,183 sitemap pages are dated 2026-11-26, so the content went up in one batch that week.",
    lessons: [
      "A textbook reader built for schools: a teacher assigns a chapter to a class and sees reading analytics, and the student highlights, adds notes and definitions, exports them, asks an AI about the book, gets a selected passage explained and searches the book by meaning. We have /board for textbook exercises but nothing for reading the book itself.",
      "Its paper list shows which exams have official papers but nobody does properly: UPSC Engineering Services, Combined Medical Services and Geo-Scientist (UPSC hosts each year's papers), and CSIR NET (about 1.5 lakh sit each session). Candidates for our ingestion list.",
      "What to avoid: its paper pages publish the transcribers' own notes, print maths as plain text (sqrt3, omega^2), carry no answers, and claim a 4.8-star rating from 150 reviews on every page. Our method-notes rule and worked solutions are the difference.",
      "Its admin tools include a PYQ pipeline (PDF extraction, bulk import, auto-tagging, a review queue) with separate tagger, checker and adjudication queues, close to our blind-pass and dispute method. If it adds answer keys and Word export, it competes for institutes.",
    ],
    checkedOn: "2026-11-28",
  },
  {
    id: "sortmyprep",
    name: "sortmyprep",
    url: "https://sortmyprep.com/",
    covers: "IGCSE, AS & A Level and IB (39 subjects)",
    whyNotCompared:
      "No Indian entrance or state-board exams, so it is not in any of our audience tables. Added at the owner's request on 2026-10-15.",
    lessons: [
      "An AI tutor ('Sorty') a student asks when stuck on one step of a solution, instead of waiting for the next class. Same shape as our idea to let V explain a question.",
      "Honest comparison pages ('sortmyprep vs Save My Exams', 'vs Papa Cambridge') and 'best IGCSE / A Level / IB website' posts. These answer the questions students put to ChatGPT, which sends us about half our signups. We have none.",
      "Chapter blog posts that pair notes with questions and solutions, one URL per topic. Close to our /formula and /questions pages.",
      "A separate page for teachers (/teachers), which we do not have for our paper builder.",
    ],
    checkedOn: "2026-10-15",
  },
];

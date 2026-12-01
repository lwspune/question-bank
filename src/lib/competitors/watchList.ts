import type { WatchItem } from "./model";

/** Products outside our audiences with something worth borrowing. Newest first. */
export const WATCH_LIST: WatchItem[] = [
  {
    id: "pyqbox",
    name: "PYQBox",
    url: "https://pyqbox.com/",
    covers:
      "Free PYQ practice with no sign-up: 94,900 questions, 1994-2026, from JEE Main and Advanced (16,854), NEET UG (6,284), IISER IAT (480), SSC CGL, CHSL, CPO, MTS, GD and Stenographer (49,083) and GATE ME, CE, EC, CS, EE and DA (22,199), plus 1,863 NExT practice cases it wrote itself. Worked solutions for JEE, NEET and IAT; answer keys only for SSC and GATE",
    whyNotCompared:
      "Our only audience table is Maharashtra 12th science, and it has no MHT-CET or board content, so it matches no table. It is on the watch list because it goes after the same students as our JEE, NEET, SSC and GATE banks with the same pitch: free PYQs by chapter, paper and year. Added at the owner's request on 2026-12-01. The domain was registered on 2026-08-16, it runs Google AdSense and sells nothing.",
    lessons: [
      "One indexable page per question (about 25,000 in its sitemaps), titled with the sitting ('JEE Main 2022 (25 Jun Shift 2) PYQ') and carrying Quiz, Question and Answer structured data. We index chapters, not questions, and ChatGPT already sends 63% of its signups to those chapter pages, never to a question in them. Owner decided on 2026-12-01 to pilot question pages after the Cloudflare move; the analysis is in QUESTION_PAGES_SPEC.md.",
      "A wrong answer asks 'Why did you miss it?' (silly mistake, concept gap, forgot formula, misread, calculation error, time pressure) before it goes into the mistake notebook. We record the miss in /review but never its reason, which is the metacognition principle our engagement gate asks for.",
      "Coverage we lack: JEE Advanced, GATE beyond Computer Science (Mechanical, Civil, Electronics, Electrical, Data Science), and SSC MTS, GD and Stenographer. Candidates for our ingestion list.",
      "All practice works signed out, with history kept in the browser; signing in only syncs it and opens the study room. The opposite of our signed-out limits. Watch whether students move to it, but do not copy it while our limits are a running experiment.",
      "Honest labels we already share: SSC and GATE pages say they carry no worked solutions, and the NExT cases are marked 'not previous year questions' and kept out of search.",
    ],
    checkedOn: "2026-12-01",
  },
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

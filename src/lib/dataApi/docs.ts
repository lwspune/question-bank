/**
 * The partner guide as the portal shows it at data.pyqvault.com/docs
 * (2026-12-11, Phase 4). GENERATED from the guide's Claude Doc
 * (https://claude.ai/artifact/TpJWg7KbmfimzUSzyib3EX), which is the API
 * contract: change the doc first, then this file to match.
 * tests/data-docs.test.ts checks it names every call, error code, change
 * reason and the real key prefix, so the page cannot drift from the API.
 *
 * Inline markup in text: `code`, **bold**, [text](url). Nothing else.
 */
export type DocBlock =
  | { kind: "h2" | "h3" | "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[]; start?: number }
  | { kind: "code"; lang: string; text: string }
  | { kind: "table"; head: string[]; rows: string[][] };

export const DATA_DOCS_TITLE = "PYQ Vault Data API: partner guide";

export const DATA_DOCS: DocBlock[] = [
  {
    "kind": "h2",
    "text": "What you get"
  },
  {
    "kind": "p",
    "text": "Your licence gives your app the past-year questions (PYQs) of the exams named in your contract, with answers, worked solutions and figures, in English. We keep correcting the bank, and the API passes every correction on to you."
  },
  {
    "kind": "ul",
    "items": [
      "**Questions:** every PYQ of each licensed exam that we are free to share, from every sitting we hold.",
      "**Answers:** the official key where the exam body published one; where it did not, the answer our team worked out and checked.",
      "**Solutions:** a worked solution for every question. For written (non-MCQ) questions, the solution is the model answer.",
      "**Figures:** diagrams and graphs as image files.",
      "**Updates:** new sittings, corrected answers, fixed text and withdrawn questions, as a feed of changes."
    ]
  },
  {
    "kind": "p",
    "text": "Not included: our practice bank (questions that are not from a real paper) and a few papers we have no right to share, which your contract names. Translations (Hindi, Marathi, Telugu, Bengali, Malayalam) come only in the languages your contract names; see Translations."
  },
  {
    "kind": "p",
    "text": "The API lives at `https://data.pyqvault.com/v1`. Your team signs in to the portal at `https://data.pyqvault.com` to make keys, see your exams and their end dates, and read this guide."
  },
  {
    "kind": "h2",
    "text": "Getting started in 5 minutes"
  },
  {
    "kind": "ol",
    "items": [
      "**Sign in.** We send the technical contact named in your contract an email address and password for `https://data.pyqvault.com`. To change the password or add a colleague, write to hello@pyqvault.com.",
      "**Make a key.** In the portal, open API keys, press New key and give it a name such as \"Production server\". Copy the key at once: it starts with `pqv_live_` and is shown only this one time.",
      "**Make your first call.** List your exams:"
    ]
  },
  {
    "kind": "code",
    "lang": "bash",
    "text": "curl https://data.pyqvault.com/v1/exams \\\n  -H \"Authorization: Bearer pqv_live_YOUR_KEY\""
  },
  {
    "kind": "ol",
    "items": [
      "**Load an exam.** Ask for the full copy of one exam, download the file and import it (see Keeping in sync).",
      "**Schedule a nightly job (01:00 to 04:00 IST)** that asks for the changes since your last sync."
    ],
    "start": 4
  },
  {
    "kind": "h2",
    "text": "Keys and security"
  },
  {
    "kind": "p",
    "text": "Every call carries your key in the `Authorization` header as `Bearer pqv_live_...`. A key gives access to every exam in your licence, so treat it like a password."
  },
  {
    "kind": "ul",
    "items": [
      "**Keep keys on your server.** Never put a key in your mobile app, website code or anything a user can download. Your app talks to your server; your server talks to us.",
      "**One key per environment.** Make separate keys for production and staging, so you can cancel one without stopping the other.",
      "**Replacing a key:** make the new key, switch your server to it, check that the old key's \"Last used\" time has stopped moving, then cancel the old key.",
      "**If a key leaks:** cancel it in the portal at once (it stops working within a minute) and tell us at hello@pyqvault.com. We store only a scrambled form of each key, so we cannot show you an old key again, only make a new one.",
      "**Who can sign in:** only the people we add for your company. Ask us to add or remove a person."
    ]
  },
  {
    "kind": "h2",
    "text": "The API calls"
  },
  {
    "kind": "p",
    "text": "There are seven calls, all under `https://data.pyqvault.com/v1`: four that read questions and three for reporting a question you think is wrong. Every reply is JSON in the same envelope: `{\"ok\": true, \"data\": ...}` on success and `{\"ok\": false, \"error\": {\"code\": ..., \"message\": ...}}` on failure."
  },
  {
    "kind": "table",
    "head": [
      "Call",
      "What it returns"
    ],
    "rows": [
      [
        "`GET /v1/exams`",
        "Your licensed exams, their end dates and question counts"
      ],
      [
        "`GET /v1/exams/{exam}/snapshot`",
        "A download link to the full copy of one exam, built every night"
      ],
      [
        "`GET /v1/changes?exam={exam}&cursor={cursor}`",
        "Everything added, changed or removed since that cursor"
      ],
      [
        "`GET /v1/questions/{id}`",
        "One question, latest version"
      ],
      [
        "`POST /v1/reports`",
        "Tells us a question is wrong; returns the report"
      ],
      [
        "`GET /v1/reports`",
        "Your reports of the last 90 days, with our answer"
      ],
      [
        "`GET /v1/reports/{id}`",
        "One report, with our answer"
      ]
    ]
  },
  {
    "kind": "h3",
    "text": "GET /v1/exams"
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"ok\": true,\n  \"data\": {\n    \"exams\": [\n      {\n        \"slug\": \"jee-mains\",\n        \"name\": \"JEE Mains\",\n        \"subjects\": [\"Physics\", \"Chemistry\", \"Mathematics\"],\n        \"question_count\": 10667,\n        \"access_until\": \"2027-03-31\",\n        \"status\": \"active\",\n        \"languages\": [\n          { \"code\": \"hi\", \"name\": \"Hindi\", \"question_count\": 2140 }\n        ]\n      }\n    ]\n  }\n}"
  },
  {
    "kind": "p",
    "text": "`status` is `active` or `ended`. An ended exam stays in this list for 30 days so that your job can notice it and delete the data (see Licence rules). `languages` lists each language your licence includes besides English, with how many of the exam's questions have it; it is `[]` when your licence is English only."
  },
  {
    "kind": "h3",
    "text": "GET /v1/exams/{exam}/snapshot"
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"ok\": true,\n  \"data\": {\n    \"exam\": \"jee-mains\",\n    \"built_at\": \"2026-12-11T00:00:00Z\",\n    \"question_count\": 10667,\n    \"file_url\": \"https://...\",\n    \"file_expires_at\": \"2026-12-12T00:05:00Z\",\n    \"file_format\": \"jsonl.gz\",\n    \"file_sha256\": \"9f2c...\",\n    \"cursor\": \"c_00000000004f1a2b\"\n  }\n}"
  },
  {
    "kind": "p",
    "text": "The file is gzip-compressed JSON Lines: one question per line, in the format described under The question format. The file is rebuilt every night at about 00:30 IST, before the sync window opens. The link works for 24 hours; ask again for a fresh one. Keep the `cursor`: it marks the exact moment the file was built, and your first call to `/v1/changes` starts from it, so nothing slips through between the file and the feed. Downloads do not count towards your call limits."
  },
  {
    "kind": "p",
    "text": "For a language your licence includes, add `?lang=` with its code, for example `/v1/exams/jee-mains/snapshot?lang=hi`. You get that language's own file, built at the same time, and the reply carries `\"lang\": \"hi\"`. A language your licence does not include returns `403 language_not_licensed`; one this exam has no questions in returns `404 no_translations`. See Translations."
  },
  {
    "kind": "h3",
    "text": "GET /v1/changes"
  },
  {
    "kind": "p",
    "text": "Parameters: `exam` (required) and `cursor` (required: from the snapshot the first time, then from your last changes reply). Optional `limit`, 1 to 500, default 200."
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"ok\": true,\n  \"data\": {\n    \"changes\": [\n      {\n        \"action\": \"upsert\",\n        \"id\": \"0b7f3c2e-5d1a-4c8e-9a62-1f0e7d3b4a51\",\n        \"version\": 3,\n        \"reasons\": [\"answer_changed\", \"solution_changed\"],\n        \"question\": { \"...\": \"the full question, latest version\" }\n      },\n      {\n        \"action\": \"remove\",\n        \"id\": \"6e1d9a40-2b7c-4f3e-8d15-a9c0b2e4f7d3\",\n        \"reasons\": [\"no_longer_shared\"]\n      }\n    ],\n    \"next_cursor\": \"c_00000000004f1b07\",\n    \"has_more\": false\n  }\n}"
  },
  {
    "kind": "p",
    "text": "There are only two actions. `upsert`: save this question under its `id`, replacing any copy you hold. `remove`: delete this question from your app. `reasons` explains why, for your logs and for your editors; you never need it to apply the change."
  },
  {
    "kind": "table",
    "head": [
      "Reason",
      "Meaning"
    ],
    "rows": [
      [
        "`added`",
        "A new question, often a whole new sitting"
      ],
      [
        "`answer_changed`",
        "The correct answer was corrected"
      ],
      [
        "`text_changed`",
        "The question, passage or option text was fixed"
      ],
      [
        "`solution_changed`",
        "The worked solution was fixed or improved"
      ],
      [
        "`figure_changed`",
        "A figure was added, redrawn or fixed"
      ],
      [
        "`classification_changed`",
        "Subject, chapter, subtopic or difficulty moved"
      ],
      [
        "`free_mark`",
        "The exam body withdrew the question; it now carries a notice and everyone gets its marks"
      ],
      [
        "`details_changed`",
        "The sitting (year, month or label) or the format was corrected"
      ],
      [
        "`translation_changed`",
        "A translation in one of your languages was added, fixed or removed"
      ],
      [
        "`no_longer_shared`",
        "(remove only) The question left the bank or your licence"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "While `has_more` is `true`, call again at once with `next_cursor`. When it is `false`, store `next_cursor` for tomorrow. A question can appear more than once in a long run of changes; the later entry wins."
  },
  {
    "kind": "h3",
    "text": "GET /v1/questions/{id}"
  },
  {
    "kind": "p",
    "text": "Returns one question in the same format as the snapshot file, for a quick check when an editor or a student reports a problem. A question you are not licensed for, or that left the bank, returns `404 not_found`."
  },
  {
    "kind": "h3",
    "text": "POST /v1/reports"
  },
  {
    "kind": "p",
    "text": "Tells us a question is wrong, so your editors and students can report a problem from inside your app. Send JSON with the question's `id`, a `category` and `details` in plain words. `reference` is optional: your own ticket or row id, up to 100 characters."
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"question_id\": \"0b6c3a51-2f0e-4c1a-9d7e-3f5a1b2c4d6e\",\n  \"category\": \"wrong_answer\",\n  \"details\": \"The key says (b). Working it through gives (c): 3x + 2 = 11, so x = 3.\",\n  \"reference\": \"TICKET-881\"\n}"
  },
  {
    "kind": "table",
    "head": [
      "`category`",
      "Use it when"
    ],
    "rows": [
      [
        "`wrong_answer`",
        "The marked answer is wrong"
      ],
      [
        "`wrong_solution`",
        "The answer is right but the worked solution has a mistake"
      ],
      [
        "`typo`",
        "A typo, or text missing from the question or an option"
      ],
      [
        "`figure`",
        "A figure is missing, wrong or hard to read"
      ],
      [
        "`classification`",
        "The subject, chapter or topic is wrong"
      ],
      [
        "`sitting_details`",
        "The year, month or sitting is wrong"
      ],
      [
        "`other`",
        "Anything else"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "`details` is 1 to 2,000 characters. The reply is the report, with HTTP status `201`. Send the same `reference` again (a retry after a timeout, say) and you get the report already filed, with status `200`, not a second one. A question you are not licensed for, or that left the bank, returns `404 not_found` and does not count against the day's limit of 200 reports a day."
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"ok\": true,\n  \"data\": {\n    \"id\": \"9a1f2c3d-4b5e-4f60-8a71-b2c3d4e5f607\",\n    \"question_id\": \"0b6c3a51-2f0e-4c1a-9d7e-3f5a1b2c4d6e\",\n    \"exam\": \"jee-mains\",\n    \"category\": \"wrong_answer\",\n    \"details\": \"The key says (b). Working it through gives (c): 3x + 2 = 11, so x = 3.\",\n    \"reference\": \"TICKET-881\",\n    \"status\": \"open\",\n    \"note\": null,\n    \"created_at\": \"2027-01-14T06:30:00Z\",\n    \"resolved_at\": null\n  }\n}"
  },
  {
    "kind": "h3",
    "text": "GET /v1/reports"
  },
  {
    "kind": "p",
    "text": "Your company's reports of the last 90 days, newest first, from every key. Optional parameters: `status` (one of the values below), `limit` (1 to 100, default 50) and `cursor`. The reply is `{\"reports\": [...], \"next_cursor\": ..., \"has_more\": ...}`; while `has_more` is `true`, call again with `cursor` set to `next_cursor`."
  },
  {
    "kind": "table",
    "head": [
      "`status`",
      "Meaning"
    ],
    "rows": [
      [
        "`open`",
        "We have not answered yet"
      ],
      [
        "`fixed`",
        "We corrected the question; the new version reaches you through the changes feed"
      ],
      [
        "`no_change`",
        "We checked and the question stays as it is; `note` says why"
      ],
      [
        "`duplicate`",
        "Someone reported the same problem already; `note` says which"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "`note` is our answer in plain words, or `null` while the report is open. `resolved_at` is when we answered. Your team can also read every report and our answer on the Reports page of the portal."
  },
  {
    "kind": "h3",
    "text": "GET /v1/reports/{id}"
  },
  {
    "kind": "p",
    "text": "One of your company's reports, in the same shape. Another company's report, or an id we do not know, returns `404 not_found`."
  },
  {
    "kind": "h2",
    "text": "Errors and limits"
  },
  {
    "kind": "p",
    "text": "**Syncing happens at night.** Calls to `/v1/changes` are answered only in the sync window, **01:00 to 04:00 IST** (19:30 to 22:30 UTC the day before), when our students are asleep. One run a night is all you need. The other calls work at any time, within a daily limit, and each key may make at most 60 calls a minute so that a bug in a loop cannot flood us."
  },
  {
    "kind": "table",
    "head": [
      "Call",
      "When",
      "Limit per company"
    ],
    "rows": [
      [
        "`GET /v1/changes`",
        "01:00 to 04:00 IST only",
        "500 calls a night (up to 250,000 changes)"
      ],
      [
        "`GET /v1/exams/{exam}/snapshot`",
        "Any time",
        "20 a day"
      ],
      [
        "`GET /v1/exams`, `GET /v1/questions/{id}`, `GET /v1/reports`, `GET /v1/reports/{id}`",
        "Any time",
        "500 a day"
      ],
      [
        "`POST /v1/reports`",
        "Any time",
        "200 reports a day"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "The snapshot file itself is served from separate storage, not our database, so downloading it is not limited."
  },
  {
    "kind": "table",
    "head": [
      "HTTP",
      "`error.code`",
      "What to do"
    ],
    "rows": [
      [
        "400",
        "`bad_request`",
        "A parameter is missing or wrong; `error.message` names it"
      ],
      [
        "401",
        "`invalid_key`",
        "The key is wrong or missing; check the header"
      ],
      [
        "401",
        "`key_cancelled`",
        "This key was cancelled; make a new one in the portal"
      ],
      [
        "403",
        "`exam_not_licensed`",
        "Your licence does not cover this exam"
      ],
      [
        "403",
        "`licence_ended`",
        "Access to this exam has ended; delete its data"
      ],
      [
        "403",
        "`licence_suspended`",
        "Access is paused; keep your data and contact us"
      ],
      [
        "403",
        "`language_not_licensed`",
        "Your licence does not include this language"
      ],
      [
        "403",
        "`outside_sync_window`",
        "`/v1/changes` works only from 01:00 to 04:00 IST; try again tonight"
      ],
      [
        "404",
        "`not_found`",
        "No such question, or it left your licence"
      ],
      [
        "404",
        "`no_translations`",
        "The exam has no questions in this language, so it has no file; `/v1/exams` says how many each exam has"
      ],
      [
        "410",
        "`cursor_expired`",
        "The cursor is older than 90 days; load a fresh snapshot"
      ],
      [
        "429",
        "`rate_limited`",
        "More than 60 calls in a minute; wait the seconds given in the `Retry-After` header"
      ],
      [
        "429",
        "`daily_limit`",
        "Today's limit for this call is used up; it resets at 00:00 IST"
      ],
      [
        "500, 503",
        "`server_error`",
        "Retry after a short wait, doubling the wait each time"
      ],
      [
        "503",
        "`snapshot_not_ready`",
        "This exam's first file is not built yet (a newly licensed exam); it is built tonight at about 00:30 IST, so ask again tomorrow"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "Replies are never cached, so a correction is visible to you the moment we make it. All times are UTC in ISO 8601 form."
  },
  {
    "kind": "h2",
    "text": "The question format"
  },
  {
    "kind": "p",
    "text": "Every question has the same fields, in the snapshot file, the changes feed and the single-question call. A field with nothing in it is `null` (or `[]` for a list), never left out."
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"id\": \"0b7f3c2e-5d1a-4c8e-9a62-1f0e7d3b4a51\",\n  \"version\": 3,\n  \"updated_at\": \"2026-12-10T13:10:00Z\",\n  \"exam\": { \"slug\": \"jee-mains\", \"name\": \"JEE Mains\" },\n  \"subject\": \"Physics\",\n  \"chapter\": \"Current Electricity\",\n  \"subtopic\": \"Resistance and Resistivity\",\n  \"sitting\": { \"year\": 2025, \"month\": 1, \"label\": \"22 Jan Shift 1\" },\n  \"format\": \"mcq\",\n  \"difficulty\": \"moderate\",\n  \"context\": null,\n  \"text\": \"A wire of resistance \\\\(R\\\\) is stretched to twice its length. Its new resistance is\",\n  \"image\": null,\n  \"options\": [\n    { \"label\": \"A\", \"text\": \"\\\\(R/2\\\\)\", \"image\": null },\n    { \"label\": \"B\", \"text\": \"\\\\(R\\\\)\", \"image\": null },\n    { \"label\": \"C\", \"text\": \"\\\\(4R\\\\)\", \"image\": null },\n    { \"label\": \"D\", \"text\": \"\\\\(2R\\\\)\", \"image\": null }\n  ],\n  \"correct_options\": [\"C\"],\n  \"numeric_answer\": null,\n  \"solution\": \"The volume stays the same, so doubling the length halves the area. Since \\\\(R = \\\\rho L / A\\\\), the resistance becomes \\\\(4R\\\\).\",\n  \"solution_image\": null,\n  \"notice\": null,\n  \"free_mark\": false,\n  \"translations\": {}\n}"
  },
  {
    "kind": "table",
    "head": [
      "Field",
      "Type",
      "Meaning"
    ],
    "rows": [
      [
        "`id`",
        "string (UUID)",
        "Our permanent id. It never changes, even when we fix the text. Use it as your key."
      ],
      [
        "`version`",
        "integer",
        "Goes up by 1 each time the question changes"
      ],
      [
        "`updated_at`",
        "time",
        "When this version was made"
      ],
      [
        "`exam`",
        "object",
        "`slug` (stable) and `name` (for display)"
      ],
      [
        "`subject`, `chapter`, `subtopic`",
        "string",
        "Our classification; names can be renamed, which arrives as `classification_changed`"
      ],
      [
        "`sitting`",
        "object",
        "The paper it came from: `year`, `month` (1-12 or `null`) and `label` (the shift or set as printed, or `null`)"
      ],
      [
        "`format`",
        "string",
        "`mcq`, `msq`, `numeric` or `written` (see below)"
      ],
      [
        "`difficulty`",
        "string",
        "`easy`, `moderate` or `hard`, our team's rating"
      ],
      [
        "`context`",
        "string or null",
        "A shared passage, case study or data set the question depends on. Show it above `text`."
      ],
      [
        "`text`",
        "string",
        "The question itself"
      ],
      [
        "`image`",
        "URL or null",
        "A figure that belongs with the question"
      ],
      [
        "`options`",
        "list",
        "`label` (A, B, C, D, sometimes E), `text`, `image`. Empty for `numeric` and `written`."
      ],
      [
        "`correct_options`",
        "list of labels",
        "The right option(s). Empty for `numeric` and `written`."
      ],
      [
        "`numeric_answer`",
        "object or null",
        "For `numeric` only: `value`, and `max` when a range of answers is accepted (otherwise `null`)"
      ],
      [
        "`solution`",
        "string",
        "The worked solution; for `written` questions, the model answer"
      ],
      [
        "`solution_image`",
        "URL or null",
        "A figure that belongs with the solution"
      ],
      [
        "`notice`",
        "string or null",
        "A note for students to show above the solution, such as why the exam body withdrew the question"
      ],
      [
        "`free_mark`",
        "boolean",
        "`true` when the exam body withdrew the question: in a test, every student gets its marks whatever they answer"
      ],
      [
        "`translations`",
        "object",
        "The question in each language your licence includes, by language code; `{}` when it has none of them (see Translations)"
      ]
    ]
  },
  {
    "kind": "h3",
    "text": "The four formats"
  },
  {
    "kind": "table",
    "head": [
      "`format`",
      "The student",
      "`options`",
      "Answer in"
    ],
    "rows": [
      [
        "`mcq`",
        "Picks one option",
        "4 (sometimes 5)",
        "`correct_options`, one label"
      ],
      [
        "`msq`",
        "Picks every right option",
        "4 or more",
        "`correct_options`, one or more labels; full marks only for the exact set"
      ],
      [
        "`numeric`",
        "Types a number",
        "none",
        "`numeric_answer`: correct when it equals `value`, or lies from `value` to `max`"
      ],
      [
        "`written`",
        "Writes an answer (board papers)",
        "none",
        "`solution` holds the model answer"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "Questions that share a passage each carry the same `context`, so every question can be shown on its own. Marking schemes (marks per question, negative marking) differ by exam and year and are not part of the question; ask us if you need them."
  },
  {
    "kind": "h2",
    "text": "Showing questions: maths, tables and figures"
  },
  {
    "kind": "p",
    "text": "Text fields (`context`, `text`, option `text`, `solution`, `notice`) are plain text with a small, fixed set of markup. Your app needs a maths renderer such as [KaTeX](https://katex.org) or MathJax; nothing else is required."
  },
  {
    "kind": "table",
    "head": [
      "You will see",
      "Meaning",
      "Show it as"
    ],
    "rows": [
      [
        "`\\(` ... `\\)`",
        "Maths inside a sentence",
        "Inline maths (KaTeX `displayMode: false`)"
      ],
      [
        "`\\[` ... `\\]`",
        "Maths on its own line",
        "Display maths (KaTeX `displayMode: true`)"
      ],
      [
        "`**word**`",
        "Bold",
        "Bold"
      ],
      [
        "`*word*`",
        "Italic",
        "Italic"
      ],
      [
        "A real line break",
        "New line",
        "A line break; a blank line starts a new paragraph"
      ],
      [
        "Lines starting with `|`, with a `|---|` line under the first",
        "A table",
        "A table (GitHub-style markdown table); cells may hold maths"
      ],
      [
        "`\\(\\underline{\\text{word}}\\)`",
        "An underlined word (used in English error-spotting questions)",
        "Underlined text"
      ]
    ]
  },
  {
    "kind": "p",
    "text": "We deliver maths only in those two delimiters. A dollar sign that is not maths (money, or a symbol in a reasoning puzzle) is written as backslash-dollar, \\$; outside maths, show it as a plain $. Chemistry formulas and units mostly use ordinary characters (H₂SO₄, m/s²), and some use maths delimiters."
  },
  {
    "kind": "p",
    "text": "A quick way to render a field with KaTeX in JavaScript is its auto-render extension with exactly these delimiters:"
  },
  {
    "kind": "code",
    "lang": "js",
    "text": "renderMathInElement(element, {\n  delimiters: [\n    { left: \"\\\\[\", right: \"\\\\]\", display: true },\n    { left: \"\\\\(\", right: \"\\\\)\", display: false }\n  ],\n  throwOnError: false\n});"
  },
  {
    "kind": "p",
    "text": "Render bold, italic and tables first (for example with a markdown library that leaves `\\(` and `\\[` alone), then maths."
  },
  {
    "kind": "h3",
    "text": "Figures"
  },
  {
    "kind": "p",
    "text": "`image`, `solution_image` and option `image` fields hold links to PNG, JPEG, WebP or SVG files. **Copy every figure to your own storage when you import a question**, and copy it again when `figure_changed` arrives. Our links stay up, but your app should not depend on our servers to show a question. A figure is meant to sit under the text it belongs to: `image` under `text`, an option's image beside its label, `solution_image` under `solution`. Some questions put a table or data in `context` instead of a figure."
  },
  {
    "kind": "h2",
    "text": "Translations"
  },
  {
    "kind": "p",
    "text": "Some papers are printed in a second language as well as English, and we hold that print for many of their questions. If your licence includes a language, every question that has it carries it in `translations`, keyed by the language code, in the changes feed and the single-question call. Today a question has at most one language besides English, the one its paper was printed in, and `/v1/exams` says how many questions of each exam have each of your languages."
  },
  {
    "kind": "table",
    "head": [
      "Code",
      "Language"
    ],
    "rows": [
      [
        "`hi`",
        "Hindi"
      ],
      [
        "`mr`",
        "Marathi"
      ],
      [
        "`te`",
        "Telugu"
      ],
      [
        "`bn`",
        "Bengali"
      ],
      [
        "`ml`",
        "Malayalam"
      ]
    ]
  },
  {
    "kind": "code",
    "lang": "json",
    "text": "{\n  \"translations\": {\n    \"hi\": {\n      \"text\": \"\\\\(R\\\\) प्रतिरोध वाले एक तार को खींचकर उसकी लंबाई दोगुनी कर दी जाती है। उसका नया प्रतिरोध है\",\n      \"context\": null,\n      \"solution\": null,\n      \"options\": [\n        {\n          \"label\": \"A\",\n          \"text\": \"\\\\(R/2\\\\)\"\n        },\n        {\n          \"label\": \"B\",\n          \"text\": \"\\\\(R\\\\)\"\n        },\n        {\n          \"label\": \"C\",\n          \"text\": \"\\\\(4R\\\\)\"\n        },\n        {\n          \"label\": \"D\",\n          \"text\": null\n        }\n      ]\n    }\n  }\n}"
  },
  {
    "kind": "p",
    "text": "`options` lists every label of the English question, in the same order; an option that was not translated has `text` `null`, so show the English one there. A `context` or `solution` that is `null` was not translated either: show the English. The answer, the figures and the classification are always the English question's."
  },
  {
    "kind": "p",
    "text": "The English snapshot file carries no translations. Each language the exam has questions in has its own file, from `/v1/exams/{exam}/snapshot?lang=hi`: one line per question that has the language, with `id`, `version`, `lang`, `text`, `context`, `solution` and `options`. Load it after the English file and attach each line to the question with the same `id`, unless you already hold a newer `version` of that question from the changes feed. From then on the feed keeps translations up to date: a translation added, fixed or removed arrives as an `upsert` with the reason `translation_changed`, carrying the whole question with all your languages, so replace what you hold."
  },
  {
    "kind": "h2",
    "text": "Keeping in sync"
  },
  {
    "kind": "p",
    "text": "Load each exam once from its snapshot, then apply the changes feed every night. That is the whole integration."
  },
  {
    "kind": "ol",
    "items": [
      "**First load.** Call `/v1/exams/{exam}/snapshot`, download `file_url`, check `file_sha256`, and save every line as a question keyed by `id`. Save the snapshot's `cursor` for that exam. If your licence includes languages, load the file of each language with a `question_count` above 0 in `/v1/exams` next (see Translations).",
      "**Every night** (between 01:00 and 04:00 IST, the sync window): for each exam, call `/v1/changes` with your saved cursor. Apply each `upsert` and `remove` in order. Repeat while `has_more` is `true`. Save the last `next_cursor`.",
      "**Copy figures** for every question you save, and again on `figure_changed`.",
      "**Check /v1/exams daily too.** An exam whose `status` is `ended` must be deleted (see Licence rules). A new exam in the list needs a first load.",
      "**Start over when needed.** If you lose your data or get `410 cursor_expired`, delete that exam and load a fresh snapshot."
    ]
  },
  {
    "kind": "p",
    "text": "Save the cursor only after the changes are safely in your database. If your job fails halfway, running it again from the saved cursor is always safe: applying the same `upsert` twice gives the same result."
  },
  {
    "kind": "h3",
    "text": "JavaScript (Node 18 or later)"
  },
  {
    "kind": "code",
    "lang": "js",
    "text": "import { createGunzip } from \"node:zlib\";\nimport { createInterface } from \"node:readline\";\nimport { Readable } from \"node:stream\";\n\nconst API = \"https://data.pyqvault.com/v1\";\nconst headers = { Authorization: `Bearer ${process.env.PYQVAULT_KEY}` };\n\nasync function call(path) {\n  const res = await fetch(API + path, { headers });\n  const body = await res.json();\n  if (!body.ok) throw new Error(`${res.status} ${body.error.code}: ${body.error.message}`);\n  return body.data;\n}\n\n// First load of one exam. `db` is your own storage layer.\nexport async function firstLoad(exam, db) {\n  const snap = await call(`/exams/${exam}/snapshot`);\n  const file = await fetch(snap.file_url);\n  const lines = createInterface({ input: Readable.fromWeb(file.body).pipe(createGunzip()) });\n  for await (const line of lines) {\n    if (line.trim()) await db.saveQuestion(JSON.parse(line));\n  }\n  await db.saveCursor(exam, snap.cursor);\n}\n\n// Daily job for one exam.\nexport async function syncChanges(exam, db) {\n  let cursor = await db.loadCursor(exam);\n  while (true) {\n    const page = await call(`/changes?exam=${exam}&cursor=${encodeURIComponent(cursor)}&limit=500`);\n    for (const c of page.changes) {\n      if (c.action === \"upsert\") await db.saveQuestion(c.question);\n      else if (c.action === \"remove\") await db.deleteQuestion(c.id);\n    }\n    cursor = page.next_cursor;\n    await db.saveCursor(exam, cursor);\n    if (!page.has_more) break;\n  }\n}"
  },
  {
    "kind": "h3",
    "text": "Python 3"
  },
  {
    "kind": "code",
    "lang": "python",
    "text": "import gzip, io, json, os, urllib.parse\nimport requests\n\nAPI = \"https://data.pyqvault.com/v1\"\nHEADERS = {\"Authorization\": f\"Bearer {os.environ['PYQVAULT_KEY']}\"}\n\ndef call(path):\n    res = requests.get(API + path, headers=HEADERS, timeout=60)\n    body = res.json()\n    if not body[\"ok\"]:\n        raise RuntimeError(f\"{res.status_code} {body['error']['code']}: {body['error']['message']}\")\n    return body[\"data\"]\n\n# First load of one exam. `db` is your own storage layer.\ndef first_load(exam, db):\n    snap = call(f\"/exams/{exam}/snapshot\")\n    raw = requests.get(snap[\"file_url\"], timeout=600).content\n    with gzip.open(io.BytesIO(raw), \"rt\", encoding=\"utf-8\") as f:\n        for line in f:\n            if line.strip():\n                db.save_question(json.loads(line))\n    db.save_cursor(exam, snap[\"cursor\"])\n\n# Daily job for one exam.\ndef sync_changes(exam, db):\n    cursor = db.load_cursor(exam)\n    while True:\n        page = call(f\"/changes?exam={exam}&cursor={urllib.parse.quote(cursor)}&limit=500\")\n        for c in page[\"changes\"]:\n            if c[\"action\"] == \"upsert\":\n                db.save_question(c[\"question\"])\n            elif c[\"action\"] == \"remove\":\n                db.delete_question(c[\"id\"])\n        cursor = page[\"next_cursor\"]\n        db.save_cursor(exam, cursor)\n        if not page[\"has_more\"]:\n            break"
  },
  {
    "kind": "p",
    "text": "In both examples `db` stands for your own code. A real job should also check `file_sha256`, copy figures and retry on `429` and `5xx` errors."
  },
  {
    "kind": "h2",
    "text": "Licence rules in plain words"
  },
  {
    "kind": "p",
    "text": "This is a short summary to build by. Your signed contract is what counts; where the two differ, the contract wins."
  },
  {
    "kind": "ul",
    "items": [
      "**Your own app only.** Show the questions to your own users inside your own app or website. Do not sell, share or pass the data to anyone else, including partners and other companies in your group.",
      "**Behind sign-in, not on public pages.** Questions may be shown only to signed-in users. Do not publish them on pages that search engines can index.",
      "**No training AI models.** Do not use the data to train, fine-tune or test any AI model, or to build a dataset for one.",
      "**Credit is your choice.** You may show \"Powered by PYQ Vault\" in your app. You do not have to.",
      "**Keep up with corrections.** Apply the changes feed at least once a week, so your students are not shown an answer we have already corrected.",
      "**When access to an exam ends, delete it.** Remove that exam's questions, solutions and figures from your systems, backups included, within 30 days of the end date, and confirm to us by email. The API stops serving the exam on the end date.",
      "**Keep keys safe** (see Keys and security) and tell us at once if one leaks.",
      "**Marked copies.** Every copy we deliver may carry small marks that identify it as yours, so that a leaked copy can be traced."
    ]
  },
  {
    "kind": "h2",
    "text": "Support and reporting a wrong answer"
  },
  {
    "kind": "p",
    "text": "Write to hello@pyqvault.com for anything: access, keys, a new exam, a problem with the API. We reply within 2 working days on working days."
  },
  {
    "kind": "p",
    "text": "**Found a wrong answer or a typo?** Send it with `POST /v1/reports` (see the API calls above), or write to us with the question's `id` and what looks wrong. Reports from your editors and students are welcome; when we confirm a fix, it reaches you in the changes feed like any other correction."
  },
  {
    "kind": "p",
    "text": "We announce planned maintenance and any change to this guide by email to your technical contact, at least 14 days before it takes effect. Changes that would break your code come only with a new version of the API (`/v2`), and `/v1` keeps working for at least 6 months after that."
  }
];

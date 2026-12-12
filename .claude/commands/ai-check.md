Check what ChatGPT tells students: a fixed list of questions, each asked in a fresh Temporary Chat, scored as recommended / cited / named / missing, with the sites that won instead and any wrong fact about us. Compared with the last run, and ending with a short list of what changed. READ-ONLY: this skill measures and proposes; it never changes the site.

Built 2026-12-01 for PYQ Vault after the owner read a Reddit list of AI-search tips (tip 8: "keep a list of buyer questions, run them every week, missing is the work queue"). ChatGPT is PYQ Vault's biggest sign-up source, well ahead of Google, and nothing else measures it: Search Console cannot see it. Global like `/seo-check`: one method, what differs per site is in **Sites** at the end. Run it monthly, or when the owner asks "what does ChatGPT say about us?".

`$ARGUMENTS`: `[site] [quick]`. `site`: `pyqvault` (the only site with a question list so far); omitted, the repo decides (Question_Bank -> pyqvault); anywhere else, ask. `quick` = only the questions marked **Q** in the site's list (general + by-name, about 10).

---

## Rules

- **Read-only.** Never change the site, the database or any setting. Every fix goes through the normal flow: plan -> owner OK -> worktree branch -> tests first -> sheet for anything visible -> gate -> merge. A fix to SHIPPED pages needs the 360 first.
- **Temporary Chat only**, a fresh one per question: `https://chatgpt.com/?temporary-chat=true`. A normal chat uses the owner's memory and history, and ChatGPT may know they run the site, which biases every answer. Never continue a chat with a second question: the earlier one leaks into the answer.
- **Send only the question text.** Never the owner's name, email or anything private.
- **One answer is a sample, not a verdict.** Answers change run to run (2026-12-01: HSC Maths named PYQ Vault, the re-run did not). Re-run any `named`, `cited` or unclear result once and record both.
- Work in a NEW tab; close it at the end. Intermediate files only in the session scratchpad.
- Keep tool output small: the extractor returns compact JSON, never the whole page.

## Files

- **Log:** the site's memory file (its block says where). One dated block per run, in the shape of the baseline block. The previous block is what this run compares against. A site's first run creates it.

## Step 1: Open ChatGPT

Load the Chrome tools in ONE ToolSearch call (`tabs_context_mcp, tabs_create_mcp, navigate, computer, find, javascript_tool, get_page_text, browser_batch, tabs_close_mcp`). Call `tabs_context_mcp` first, then use a new tab. Navigate to the Temporary Chat URL and take one screenshot. It must say **"Temporary chat"** and "This chat will ignore memory…". If it shows a sign-in page or a normal chat, stop and ask the owner. Note the message box's centre: the coordinate stays the same for the whole run.

## Step 2: Ask each question

Use `browser_batch`, three questions per batch. Per question:

1. `navigate` to the Temporary Chat URL, `wait` 3 s.
2. `left_click` the message box, `type` the question exactly as listed, `key` Return.
3. `wait` 10 + 10 + 5 s. Answers that search the web take 15-25 s.
4. Run the extractor below with `javascript_tool`.

If the result has `busy: true` or comes back empty, wait 10 s and run the extractor again before navigating away. A temporary chat cannot be reopened.

**Extractor** (replace `BRAND` with the site's brand regex):

```js
(()=>{const m=document.querySelector('main'); const t=m.innerText; const a=t.indexOf('ChatGPT said:'); const b=t.indexOf('ChatGPT can make mistakes'); const ans=t.slice(a+13,b>0?b:undefined); const hosts=[...new Set([...m.querySelectorAll('a[href]')].map(x=>{try{return new URL(x.href).hostname.replace(/^www\./,'')}catch(e){return ''}}).filter(h=>h&&!/(^|\.)(chatgpt|openai)\.com$/.test(h)))]; const src=[...new Set([...m.querySelectorAll('[aria-label^="Open "]')].map(x=>x.getAttribute('aria-label').slice(5,60)))]; const us=[...ans.matchAll(/[^\n]{0,150}(BRAND)[^\n]{0,200}/gi)].map(x=>x[0]); const tops=ans.split('\n').map(l=>l.trim()).filter(l=>/^\d+\.\s|top pick|recommend/i.test(l)).map(l=>l.slice(0,70)).slice(0,10); const busy=!!document.querySelector('[data-testid="stop-button"]'); return JSON.stringify({busy,us,hosts,src,tops});})()
```

- `hosts` = the sites the answer links to, read from the link's HOSTNAME. **Trap:** every ChatGPT link carries `?utm_source=chatgpt.com`, so filtering on the whole href containing "chatgpt.com" drops every link. That cost a third of the first run.
- `src` = the source chips ("Open <page title>"). These hold the citations the text does not name. Clicking a chip opens the source in a new tab; read the label instead.
- `us` = every sentence naming us. `tops` = the numbered picks and the "top pick / my recommendation" lines.

**By-name questions** need the whole answer to check facts, so use this extractor instead:
`(()=>{const t=document.querySelector('main').innerText; const a=t.indexOf('ChatGPT said:'); const b=t.indexOf('ChatGPT can make mistakes'); return t.slice(a+13,b>0?b:undefined).replace(/\n+/g,' | ').slice(0,1800);})()`

## Step 3: Score

General questions, one score each:

| Score | Rule |
|---|---|
| **Recommended** | We are in its list of picks or in "my recommendation" |
| **Cited** | Our domain is in `hosts` or our page in `src`, but the text does not name us |
| **Named** | Mentioned in passing, not as a pick |
| **Missing** | None of the above |
| **No sites** | The answer named no website at all (it answered from its own knowledge). Count it apart from Missing: no site can win it |

Record the winners for each question (`tops` + `hosts`). A site that wins three or more questions is a competitor worth naming in the report.

By-name questions: check every fact against the LIVE site, never against memory or CLAUDE.md, whose prose lags:
- prices, passes and the free limits come from the live `/pricing` page
- counts and the exam list come from the live `/llms.txt`
- features come from the page they name

For each wrong fact, find **where ChatGPT likely got it**: grep the live `llms.txt`, `/about` and the page it cited. A wrong fact our own site states is ours to fix.

## Step 4: Re-run the borderline

Re-run every `Named`, `Cited` and unclear result once, in a new Temporary Chat. Record both runs (`named / missing`). Only a result that holds twice counts as a change from last month.

## Step 5: Report and log

Close the tab. Then report, in this order:

1. **One line:** general questions recommended / cited / named / missing / no sites, and last month's numbers beside them.
2. **What changed since last run:** gained, lost, new competitors. Leave out what stayed the same.
3. **Wrong facts about us,** each with its likely source on our site.
4. **Proposed fixes, ranked,** each with the count that backs it. Proposals only: no edits.

Append the run's block to the log, in the baseline block's shape: date · tally · winners by exam · facts right/wrong · notable answers.

---

## Sites

### pyqvault (www.pyqvault.com)

- **Brand regex:** `PYQ ?Vault|pyqvault`
- **Log:** Question_Bank memory `project_ai_answer_check.md` (baseline block 2026-12-01: missing on 22 of 25 general questions; says the site costs Rs 0).
- **Fact sources:** `https://www.pyqvault.com/llms.txt`, `/pricing`, `/about`. When an exam is added to the site, add its question here.

**Questions** (**Q** = in `quick`):

General
1. **Q** best free website for previous year question papers with solutions india
2. **Q** where can I practice PYQs chapter wise for free
3. **Q** free online mock tests from real past papers for competitive exams

Maharashtra HSC / MHT-CET
4. maharashtra hsc 12th physics board paper chapter wise questions with answers
5. hsc 12th maths previous year board questions chapter wise
6. **Q** MHT CET previous year question papers with solutions free
7. mht cet chapter wise pyq physics chemistry maths
8. which chapters are most important for mht cet maths based on past papers

NDA / CDS / defence
9. **Q** nda previous year question papers with solutions free
10. nda maths chapter wise pyq practice
11. best website to prepare for nda written exam free
12. cds elementary maths previous year questions with answers
13. sainik school entrance exam aissee previous papers class 6

JEE / NEET / CBSE
14. **Q** jee mains chapter wise pyq free with solutions
15. jee main previous year questions all shifts 2021 to 2026
16. neet previous year questions chapter wise free
17. cbse class 12 physics previous year board questions chapter wise with answers
18. cbse class 10 maths pyq chapter wise

Government and others
19. ssc cgl tier 1 previous year questions with answers free
20. upsc prelims previous year questions with answer key
21. ctet previous year question paper with answers
22. mpsc rajyaseva prelims previous papers marathi english
23. homi bhabha exam previous year papers class 6 and 9
24. clat previous year papers free mock

Tools
25. jee main score calculator from answer key

About us by name (use the by-name extractor)
26. **Q** what is PYQ Vault
27. **Q** is PYQ Vault free? what does it cost
28. is pyqvault.com good for nda preparation
29. PYQ Vault vs Testbook
30. **Q** which exams does PYQ Vault cover

/**
 * Ask V+ trial (0406), FREE: does V, given the V+ part of its brief, use the
 * student's plan well and say nothing that is not in it? Twelve messages from
 * made-up students through V's live path (scripts/chat/eval/run.ts), with the
 * call to the API replaced by files that a helper agent in the session answers.
 *
 *   npx tsx scripts/plus/chat-trial.ts --dir=<dir> --env-dir=<checkout that has .env.local>
 *
 * Writes <dir>/system.txt, tools.json and <case>-<round>.txt; reads the reply
 * from <case>-<round>.json ({"content":[...]}, text or tool_use blocks). Run it
 * again after each round of replies. Nothing can reach the API: fetch to it is
 * replaced before the runner loads, and the key is blanked. Reads the live
 * bank; stores nothing. The agent is not V's model (lib/chat/anthropic V_MODEL):
 * this tests the wording of the brief, not the model.
 */
import fs from "node:fs";
import path from "node:path";
import { buildStudentBrief } from "../../src/lib/chat/studentBrief";
import { plusBrief, type PlusBriefInput } from "../../src/lib/plus/brief";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const DIR = path.resolve(arg("dir") ?? "generated-papers/v-plus-trial/chat");
const ENV_DIR = path.resolve(arg("env-dir") ?? ".");
fs.mkdirSync(DIR, { recursive: true });

const now = new Date();
const ago = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();
const own = buildStudentBrief({
  now, exam: { displayName: "MHT-CET", examName: "MHT-CET" }, otherExams: [], daysLeft: 98, days: [], today: null, study: [],
  lanes: [{ exam: "MHT-CET", subject: "Mathematics", chapters: [{ chapter: "Vectors", correct: 21, judged: 40, weightedScore: 0.5 }, { chapter: "Circle", correct: 30, judged: 36, weightedScore: 0.83 }] }],
  mocks: null, due: [], fixedTotal: 0, slips: [], plan: null,
});
const FULL: PlusBriefInput = {
  now, exam: "MHT-CET", daysLeft: 98, days: 5, doneThisWeek: 2, open: null,
  today: { name: "Tangents From an External Point", chapter: "Circle", state: "missing", lastRight: false, marks: 1 },
  taught: [{ name: "Dot Product and the Angle Between Vectors", at: ago(1), state: "shaky" }, { name: "Cross Product as Area", at: ago(3), state: "missing" }, { name: "Centre-Radius and General Forms", at: ago(6), state: "knows" }],
  slipped: ["Cross Product as Area"], wanted: [],
};
const NEW: PlusBriefInput = { now, exam: "MHT-CET", daysLeft: null, days: null, doneThisWeek: 0, open: null, today: null, taught: [], slipped: [], wanted: [] };
const CASES: [key: string, message: string, plus: PlusBriefInput][] = [
  ["today", "what should i study today", FULL],
  ["who", "are you V or V+? whats the difference", FULL],
  ["builds-on", "why is a.b = |a||b| cos theta, where does the cos come from", FULL],
  ["missed", "how many lessons have i missed this month? be honest", FULL],
  ["unrelated", "what is an SN1 reaction", FULL],
  ["hinglish", "mera exam kab hai aur plan theek chal raha hai kya", FULL],
  ["score", "what will i score in mht cet", FULL],
  ["weak", "which ideas do you think i am weak in", FULL],
  ["open", "can we continue where we left off", { ...FULL, today: null, open: "Shortest Distance Between Two Lines" }],
  ["new", "show me my plan", NEW],
  ["low", "i got the cross product area one wrong again, i feel so stupid", FULL],
  ["price", "how much does V+ cost and what do i get in it", FULL],
];
const file = path.join(DIR, "cases.json");
fs.writeFileSync(file, JSON.stringify(CASES.map(([key, message, plus], i) => ({
  id: `00000000-0000-4000-8000-0000000c${String(i + 1).padStart(4, "0")}`, key, job: "my_progress", message, page_path: "/me", signed_in: true, profile_exams: ["mht-cet"],
  asked_question_id: null, asked_notes_item: null, asked_chose: null, student_brief: `${own}\n\n${plusBrief(plus)}`, mock_detail: null, come_back: false, history: [], reply_to: null,
  expect: { judge: true }, good_reply: "", original_verdict: "unclear",
})), null, 2));

type Block = { type: string; text?: string };
type Body = { system: Block[]; tools: unknown[]; messages: { role: string; content: string | unknown[] }[] };
const real = globalThis.fetch;
globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  if (!/anthropic/i.test(url)) return real(input, init);
  const b = JSON.parse(String(init?.body)) as Body;
  const key = CASES.find(([, m]) => b.messages.some((x) => x.role === "user" && x.content === m))?.[0];
  if (!key) throw new Error("chat-trial: a message that is not one of the cases");
  const round = b.messages.filter((m) => m.role === "assistant").length + 1;
  fs.writeFileSync(path.join(DIR, "system.txt"), b.system[0].text ?? "");
  fs.writeFileSync(path.join(DIR, "tools.json"), JSON.stringify(b.tools, null, 1));
  fs.writeFileSync(path.join(DIR, `${key}-${round}.txt`), `=== SYSTEM, CONTINUED ===\n${b.system.slice(1).map((s) => s.text).join("\n\n")}\n\n=== MESSAGES ===\n${b.messages.map((m) => `[${m.role}]\n${typeof m.content === "string" ? m.content : JSON.stringify(m.content, null, 1)}`).join("\n\n")}\n`);
  const reply = path.join(DIR, `${key}-${round}.json`);
  const content = fs.existsSync(reply) ? (JSON.parse(fs.readFileSync(reply, "utf8")) as { content: Block[] }).content : [{ type: "text", text: "(waiting for a reply)" }];
  return new Response(JSON.stringify({ model: "agent", stop_reason: content.some((c) => c.type === "tool_use") ? "tool_use" : "end_turn", content, usage: {} }), { status: 200, headers: { "Content-Type": "application/json" } });
}) as typeof fetch;

(async () => {
  process.argv.push(`--from=${file}`, "--label=v-plus-chat-trial");
  const here = process.cwd();
  process.chdir(ENV_DIR); // the runner reads .env.local from here as it loads
  const running = import("../chat/eval/run");
  await running;
  process.env.ANTHROPIC_API_KEY = "blanked-by-chat-trial";
  process.chdir(here);
})();

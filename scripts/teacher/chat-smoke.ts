/**
 * The teacher chat over real data and the real model, WRITING NOTHING
 * (TEACHER_SITE_SPEC.md Phase 3): a short scripted conversation through the
 * same tools, loaders, instructions and model the route uses, printing each
 * reply, what changed in the paper, the tokens and the cost. The route's own
 * parts that touch the database (the message rows and limits) are tested on
 * the test project (tests/teacher-chat.integration.test.ts).
 *
 *   npm run teacher:chat-smoke                 (reads .env.local here)
 *   TEACHER_SMOKE_ENV=<path> npm run teacher:chat-smoke
 *
 * Reads PUBLIC questions with the anon key; needs ANTHROPIC_API_KEY. About
 * $0.01 a run.
 */
import "../lib/serverOnly";
import { join } from "node:path";
import { askV } from "../../src/lib/chat/anthropic";
import { aiAnswerCostUsd } from "../../src/lib/chat/interactions";
import { readChapterLandingsUncached } from "../../src/lib/questions/landing";
import { readShortChaptersUncached } from "../../src/lib/questions/shortChaptersServer";
import { readSubtopicIndexUncached, withSubtopics } from "../../src/lib/chat/subtopicIndex";
import { createSupabaseAnonClient } from "../../src/lib/supabase/server";
import { TEACHER_CHAT_SYSTEM, buildTeacherSystemTail } from "../../src/lib/teacher/chat/prompt";
import { serverChatLoaders } from "../../src/lib/teacher/chat/server";
import { buildTeacherChat } from "../../src/lib/teacher/chat/tools";

require("dotenv").config({ path: process.env.TEACHER_SMOKE_ENV ?? join(process.cwd(), ".env.local"), override: true });

const CONVERSATION: { exam: string | null; message: string }[] = [
  { exam: "NDA", message: "20 maths questions on trigonometry from 2018 to 2024, 5 of them hard" },
  { exam: "NDA", message: "remove the ones from 2018 and add 3 more hard ones from the same chapter" },
  { exam: "NDA", message: "write 5 new questions on matrices for me" },
  { exam: null, message: "add 10 questions on laws of motion" },
];

async function main() {
  const db = createSupabaseAnonClient();
  const chapters = withSubtopics(
    [...(await readChapterLandingsUncached()), ...(await readShortChaptersUncached())],
    await readSubtopicIndexUncached()
  );
  const loaders = { ...serverChatLoaders(db), loadChapters: async () => chapters };
  let paper: string[] = [];
  const history: { role: "user" | "assistant"; content: string }[] = [];
  let total = 0;
  for (const [i, turn] of CONVERSATION.entries()) {
    const chat = await buildTeacherChat({ paper, loaders, seed: `smoke-${i}` });
    const answer = await askV({
      system: TEACHER_CHAT_SYSTEM,
      systemTail: buildTeacherSystemTail({ examName: turn.exam, paperText: chat.paperText }),
      message: turn.message,
      tools: chat.tools,
      history,
    });
    const cost = aiAnswerCostUsd(answer);
    total += cost;
    console.log(`\n> ${turn.message}${turn.exam ? `  [page exam: ${turn.exam}]` : "  [no exam picked]"}`);
    console.log(`  tools: ${answer.toolCalls.map((c) => `${c.name}(${JSON.stringify(c.input)})`).join(" | ") || "none"}`);
    if (!answer.ok) {
      console.log(`  FAILED: ${answer.error}`);
      continue;
    }
    const r = chat.result();
    console.log(`  reply: ${answer.reply}`);
    console.log(`  paper ${paper.length} -> ${r.paper.length} (added ${r.added.length}, removed ${r.removed})`);
    for (const a of r.added.slice(0, 3)) console.log(`    + ${a.chapter} · ${a.year ?? "-"} · ${a.difficulty} · ${a.snippet}`);
    console.log(
      `  tokens in ${answer.tokensIn} out ${answer.tokensOut} cache read ${answer.cacheReadTokens} write ${answer.cacheWriteTokens}; $${cost.toFixed(5)}`
    );
    paper = r.paper;
    history.push({ role: "user", content: turn.message }, { role: "assistant", content: answer.reply });
  }
  console.log(`\n${CONVERSATION.length} messages, $${total.toFixed(5)} total, $${(total / CONVERSATION.length).toFixed(5)} a message`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

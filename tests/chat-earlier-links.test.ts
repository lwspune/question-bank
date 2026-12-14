/**
 * The links V gave earlier in a chat (2026-12-10). V's memory had been text
 * only, so it could not tell the links a search had returned from made-up ones:
 * it took back four correct AISSEE links, saying it "had not checked" them, and
 * a link from an earlier search showed as plain text in a later reply.
 *
 * answerWithV and loadVContext call the model and the database, so, like
 * tests/chat-context-bank-total.test.ts, this reads their source. The pure
 * parts (modelHistory's links, earlierLinks, forModel, the tail line) are in
 * chat-conversation.test.ts and chat-facts.test.ts.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const answer = readFileSync(join(process.cwd(), "src/lib/chat/answer.ts"), "utf8");
const context = readFileSync(join(process.cwd(), "src/lib/chat/context.ts"), "utf8");

describe("V's earlier links", () => {
  it("answerWithV hands the remembered links to V's context", () => {
    expect(answer).toMatch(/earlierLinks:\s*earlierLinks\(input\.history\)/);
  });

  it("answerWithV sends the model only role and content", () => {
    expect(answer).toMatch(/history:\s*forModel\(input\.history\)/);
  });

  it("loadVContext tells V about them and lets them be links again", () => {
    expect(context).toMatch(/earlierLinks:\s*opts\.earlierLinks/);
    expect(context).toMatch(/for \(const p of opts\.earlierLinks \?\? \[\]\) allowedPaths\.add\(p\)/);
  });
});

/**
 * V's conversations (migration 0159): the rows of one conversation turned into
 * V's memory, a student's history, the dashboard's threads and the export.
 */
import { describe, it, expect } from "vitest";
import {
  cleanPagePath,
  isConversationId,
  modelHistory,
  earlierLinks,
  forModel,
  historyTurns,
  groupConversations,
  conversationJsonl,
  unreadFollowups,
  toolCallsForStorage,
  toolResultsForStorage,
  currentSession,
  findReplyTarget,
  replyContext,
  quoteSnippet,
  lastVReply,
  SESSION_IDLE_MS,
  MEMORY_EXCHANGES,
  type ConversationRow,
} from "@/lib/chat/conversation";

const CID = "6f1c2a52-8a3e-4c5b-9d7e-1f2a3b4c5d6e";

function typed(at: string, message: string, reply: string, extra: Partial<ConversationRow> = {}): ConversationRow {
  return {
    id: `id-${at}`,
    eventType: "typed_question",
    questionId: null,
    createdAt: at,
    message,
    reply,
    replySource: "ai",
    replyLinks: null,
    feedback: null,
    conversationId: CID,
    pagePath: "/browse",
    signedIn: false,
    ...extra,
  };
}

function faq(at: string, questionId: string, reply: string): ConversationRow {
  return {
    id: `id-${at}`,
    eventType: "faq_click",
    questionId,
    createdAt: at,
    message: null,
    reply,
    replySource: "template",
    replyLinks: null,
    feedback: null,
    conversationId: CID,
    pagePath: "/",
    signedIn: false,
  };
}

describe("cleanPagePath", () => {
  it("keeps a plain site path", () => {
    expect(cleanPagePath("/questions/cbse-12/physics/atoms")).toBe("/questions/cbse-12/physics/atoms");
  });

  it("drops the query string and the fragment", () => {
    expect(cleanPagePath("/browse?exam=neet#top")).toBe("/browse");
  });

  it("refuses anything that is not a site path", () => {
    expect(cleanPagePath("https://evil.example/x")).toBeNull();
    expect(cleanPagePath("/a b")).toBeNull();
    expect(cleanPagePath("/" + "x".repeat(300))).toBeNull();
    expect(cleanPagePath(42)).toBeNull();
  });
});

describe("isConversationId", () => {
  it("accepts a uuid and nothing else", () => {
    expect(isConversationId(CID)).toBe(true);
    expect(isConversationId("not-a-uuid")).toBe(false);
    expect(isConversationId(undefined)).toBe(false);
  });
});

describe("modelHistory", () => {
  it("gives V the exchanges oldest first, as user and assistant turns", () => {
    const rows = [
      typed("2026-10-15T10:00:00Z", "hi", "Hi! Which exam?"),
      typed("2026-10-15T10:01:00Z", "NEET PYQ", "NEET papers are on /mock."),
      typed("2026-10-15T10:02:00Z", "physics", "Which chapter?"),
    ];
    expect(modelHistory(rows)).toEqual([
      { role: "user", content: "hi" },
      { role: "assistant", content: "Hi! Which exam?" },
      { role: "user", content: "NEET PYQ" },
      { role: "assistant", content: "NEET papers are on /mock." },
      { role: "user", content: "physics" },
      { role: "assistant", content: "Which chapter?" },
    ]);
  });

  // Step 3 of the human-tutor plan (owner, 2026-12-15): V remembers the session, up to 8 exchanges
  // (was 2 from 2026-10-15). 341 of 2,234 AI answers in the 14 days to 12-15 came with 3+ earlier
  // exchanges in the session, so V had forgotten the start ("which pendulum question do you mean?").
  it("remembers up to the last eight exchanges of the session", () => {
    expect(MEMORY_EXCHANGES).toBe(8);
    const rows = Array.from({ length: 10 }, (_, i) =>
      typed(`2026-10-15T10:${String(i).padStart(2, "0")}:00Z`, `q${i}`, `a${i}`)
    );
    const contents = modelHistory(rows).map((m) => m.content);
    expect(contents).toHaveLength(16);
    expect(contents[0]).toBe("q2");
    expect(contents.at(-1)).toBe("a9");
  });

  it("reads a button tap as the question on the button", () => {
    expect(modelHistory([faq("2026-10-15T10:00:00Z", "mock-pass", "The pass is ₹99.")])).toEqual([
      { role: "user", content: "What's the Premium Pass?" },
      { role: "assistant", content: "The pass is ₹99." },
    ]);
  });

  it("skips opens, builder steps and rows with no reply", () => {
    const rows: ConversationRow[] = [
      { ...faq("2026-10-15T09:00:00Z", "exams", "x"), eventType: "launcher_open", questionId: null, reply: null, replySource: null },
      typed("2026-10-15T10:00:00Z", "old", "", { reply: null, replySource: null }),
    ];
    expect(modelHistory(rows)).toEqual([]);
  });

  it("sorts by time whatever order the rows arrive in", () => {
    const rows = [typed("2026-10-15T10:02:00Z", "b", "B"), typed("2026-10-15T10:01:00Z", "a", "A")];
    expect(modelHistory(rows).map((m) => m.content)).toEqual(["a", "A", "b", "B"]);
  });

  // 2026-12-10: V's memory was text only, so it could not tell the AISSEE links its search had
  // returned from ones it made up, and told the student it "had not checked" them.
  it("keeps the links each remembered reply carried, and none on a reply without any", () => {
    const rows = [
      typed("2026-12-10T12:56:00Z", "mock test for sanik class 6", "2026: /mock/aissee-6-2026, 2024: /mock/aissee-6-2024", {
        replyLinks: ["/mock/aissee-6-2026", "/mock/aissee-6-2024"],
      }),
      typed("2026-12-10T12:57:00Z", "thanks", "You're welcome!", { replyLinks: [] }),
    ];
    expect(modelHistory(rows)).toEqual([
      { role: "user", content: "mock test for sanik class 6" },
      { role: "assistant", content: "2026: /mock/aissee-6-2026, 2024: /mock/aissee-6-2024", links: ["/mock/aissee-6-2026", "/mock/aissee-6-2024"] },
      { role: "user", content: "thanks" },
      { role: "assistant", content: "You're welcome!" },
    ]);
  });
});

describe("earlierLinks", () => {
  it("collects the remembered replies' links, oldest first, each once", () => {
    expect(
      earlierLinks([
        { role: "user", content: "a" },
        { role: "assistant", content: "x", links: ["/mock/aissee-6-2026", "/mock"] },
        { role: "user", content: "b" },
        { role: "assistant", content: "y", links: ["/mock", "/account"] },
      ])
    ).toEqual(["/mock/aissee-6-2026", "/mock", "/account"]);
  });

  it("is empty with no memory or no links", () => {
    expect(earlierLinks([])).toEqual([]);
    expect(earlierLinks([{ role: "user", content: "hi" }, { role: "assistant", content: "Hi!" }])).toEqual([]);
  });
});

describe("forModel", () => {
  // The Anthropic API refuses a message object with fields it does not know.
  it("sends the model only each turn's role and content", () => {
    expect(forModel([{ role: "assistant", content: "x", links: ["/mock"] }, { role: "user", content: "y" }])).toEqual([
      { role: "assistant", content: "x" },
      { role: "user", content: "y" },
    ]);
  });
});

// 2026-10-21 (owner): V apologised for replies about a DIFFERENT question, because nothing told it the
// remembered exchanges were about another one. A chat is a session that ends after an hour with no
// messages; V remembers only that session, and each remembered message names the question it was about.
describe("sessions (an hour with no messages ends one)", () => {
  const T = Date.parse("2026-10-21T10:00:00Z");
  const at = (min: number) => new Date(T + min * 60_000).toISOString();

  it("is an hour", () => {
    expect(SESSION_IDLE_MS).toBe(60 * 60 * 1000);
  });

  it("keeps the exchanges after the last gap of more than an hour", () => {
    const rows = [typed(at(0), "old", "O"), typed(at(61), "a", "A"), typed(at(100), "b", "B")];
    expect(currentSession(rows).map((r) => r.message)).toEqual(["a", "b"]);
  });

  it("keeps a gap of exactly an hour inside the session", () => {
    const rows = [typed(at(0), "a", "A"), typed(at(60), "b", "B")];
    expect(currentSession(rows).map((r) => r.message)).toEqual(["a", "b"]);
  });

  it("is over when the newest message is more than an hour before now", () => {
    const rows = [typed(at(0), "a", "A")];
    expect(currentSession(rows, T + 61 * 60_000)).toEqual([]);
    expect(currentSession(rows, T + 59 * 60_000).map((r) => r.message)).toEqual(["a"]);
  });

  it("ignores opens and rows with no reply when finding the gaps", () => {
    const open: ConversationRow = { ...faq(at(30), "x", "x"), eventType: "launcher_open", questionId: null, reply: null, replySource: null };
    const rows = [typed(at(0), "a", "A"), open, typed(at(90), "b", "B")];
    expect(currentSession(rows).map((r) => r.message)).toEqual(["b"]);
  });
});

describe("modelHistory labels each message with its question", () => {
  const Q1 = "11111111-1111-4111-8111-111111111111";

  it("starts a message about a question with that question's id", () => {
    const rows = [typed("2026-10-21T10:00:00Z", "Explain this question.", "Add them.", { askedQuestionId: Q1 })];
    expect(modelHistory(rows)[0]).toEqual({ role: "user", content: `[About question ${Q1}]\nExplain this question.` });
  });

  it("leaves a message about no question as it was", () => {
    expect(modelHistory([typed("2026-10-21T10:00:00Z", "hi", "Hi!")])[0]).toEqual({ role: "user", content: "hi" });
  });
});

// 2026-12-23 (0373, check as it goes): the reply is stored without its check lines, so V is told the check
// it asked and how the student answered it, or nothing when they have not.
describe("modelHistory tells V how the student answered its check", () => {
  const check = {
    after: 1,
    question: "What is g?",
    options: [
      { text: "9.8", why: null },
      { text: "98", why: "ten times too big" },
      { text: "0.98", why: "ten times too small" },
    ],
    right: 0,
  };
  it("adds the answer to the reply V remembers", () => {
    const rows = [typed("2026-12-23T10:00:00Z", "Explain this question.", "1. a\n2. b\n3. c", { check, checkPick: 1 })];
    expect(modelHistory(rows)[1].content).toBe(
      '1. a\n2. b\n3. c\n\n[Your check after step 1 ("What is g?"): the student picked "98", which is wrong.]'
    );
  });
  it("adds nothing when the check is not answered, or there is none", () => {
    expect(modelHistory([typed("2026-12-23T10:00:00Z", "x", "1. a", { check, checkPick: null })])[1].content).toBe("1. a");
    expect(modelHistory([typed("2026-12-23T10:00:00Z", "x", "1. a")])[1].content).toBe("1. a");
  });
});

// 2026-10-23: two Ask V taps on two notes questions sent the identical "Explain this question." with no
// label (notes questions had no stored id), and V apologised that its first reply "explained a different
// problem". A notes tap now carries its key (migration 0181), labelled like a bank question's id.
describe("notes questions in V's memory, the chat history and the dashboard", () => {
  const PAGE = "/notes/nda-maths/sequence-series/seq-arithmetic-progressions";
  const rows = [
    typed("2026-10-23T14:48:33Z", "Explain this question.", "a3 = S3 - S2 = 5.", { id: "n1", pagePath: PAGE, askedNotesItem: "seq-sn-to-an#2" }),
    typed("2026-10-23T14:50:08Z", "Explain this question.", "Each term is 2k.", { id: "n2", pagePath: PAGE, askedNotesItem: "seq-sigma#0" }),
  ];

  it("labels each notes tap in V's memory, so two identical messages are two different questions", () => {
    const h = modelHistory(rows);
    expect(h[0].content).toBe(`[About notes question ${PAGE}#seq-sn-to-an#2]
Explain this question.`);
    expect(h[2].content).toBe(`[About notes question ${PAGE}#seq-sigma#0]
Explain this question.`);
  });

  it("rebuilds the notes card above the tap, in the window's history and on the dashboard", () => {
    expect(historyTurns(rows)[0]).toMatchObject({ asked: { notes: { concept: "seq-sn-to-an", item: "practice", index: 2 }, page: PAGE } });
    expect(groupConversations(rows)[0].turns[1].asked).toEqual({ notes: { concept: "seq-sigma", item: "practice", index: 0 }, page: PAGE });
  });

  it("names the notes question in a Reply's context", () => {
    expect(replyContext(rows[0])).toContain(`about notes question ${PAGE}#seq-sn-to-an#2`);
  });
});

describe("replies to an earlier message", () => {
  const Q1 = "11111111-1111-4111-8111-111111111111";
  const rows = [
    typed("2026-10-21T10:00:00Z", "Explain this question.", "Use the direction cosine rule.", { id: "r1", askedQuestionId: Q1 }),
    typed("2026-10-21T10:05:00Z", "hi", "Hi!", { id: "r2" }),
  ];

  it("finds the exchange replied to among the rows given, and nothing else", () => {
    expect(findReplyTarget(rows, "r1")?.reply).toBe("Use the direction cosine rule.");
    expect(findReplyTarget(rows, "nope")).toBeNull();
    expect(findReplyTarget(rows, null)).toBeNull();
  });

  it("does not take a row with no reply as a target", () => {
    const noReply = typed("2026-10-21T10:06:00Z", "x", "", { id: "r3", reply: null, replySource: null });
    expect(findReplyTarget([noReply], "r3")).toBeNull();
  });

  it("tells V what was asked, what it replied and which question it was about", () => {
    const c = replyContext(rows[0]);
    expect(c).toContain("replying to an earlier exchange");
    expect(c).toContain(`about question ${Q1}`);
    expect(c).toContain("Explain this question.");
    expect(c).toContain("Use the direction cosine rule.");
  });

  it("shows the quote above the student's message when the chat is rebuilt", () => {
    const reply = typed("2026-10-21T10:07:00Z", "why 60?", "Because cos is 1/2.", { id: "r4", replyToId: "r1" });
    const turns = historyTurns([...rows, reply]);
    expect(turns.at(-2)).toEqual({ role: "user", text: "why 60?", quote: "Use the direction cosine rule." });
  });

  it("drops the quote when the message replied to is not in the rows", () => {
    const reply = typed("2026-10-21T10:07:00Z", "why 60?", "Because.", { id: "r4", replyToId: "gone" });
    expect(historyTurns([reply])[0]).toEqual({ role: "user", text: "why 60?" });
  });

  // Reply on one step of a stepped explanation (step chips, 2026-11-15, migration 0259).
  const STEPPED = "You picked (B).\n1. Group the terms.\n2. Add 9 and 4 to both sides.\n\nAnswer: (A)";
  const stepped = typed("2026-10-21T10:08:00Z", "Explain this question.", STEPPED, { id: "r5", askedQuestionId: Q1 });

  it("tells V only the step replied to, and which question it was about", () => {
    const c = replyContext(stepped, 2);
    expect(c).toContain("step 2 of 2");
    expect(c).toContain("Add 9 and 4 to both sides.");
    expect(c).not.toContain("Group the terms.");
    expect(c).toContain(`question ${Q1}`);
  });

  it("falls back to the whole exchange when the step is not in the reply", () => {
    expect(replyContext(stepped, 5)).toContain("replying to an earlier exchange");
    expect(replyContext(stepped, null)).toContain("replying to an earlier exchange");
  });

  it("quotes the step, not the reply's first line, when the chat and the dashboard are rebuilt", () => {
    const reply = typed("2026-10-21T10:09:00Z", "why 9?", "Half of -6, squared.", { id: "r6", replyToId: "r5", replyToStep: 2 });
    expect(historyTurns([stepped, reply]).at(-2)).toEqual({ role: "user", text: "why 9?", quote: "Step 2: Add 9 and 4 to both sides." });
    expect(groupConversations([stepped, reply])[0].turns.at(-1)!.quote).toBe("Step 2: Add 9 and 4 to both sides.");
  });
});

describe("step chips: which explanations split into steps (2026-11-15)", () => {
  const Q1 = "11111111-1111-4111-8111-111111111111";
  const STEPPED = "1. Group the terms.\n2. Add 9 and 4.";
  const explainCall = [{ name: "explain_question", input: { question_id: Q1 } }];

  it("names the explained question on a stepped explanation, so the steps can be tapped", () => {
    const row = typed("2026-10-21T10:00:00Z", "Explain this question.", STEPPED, { askedQuestionId: Q1, toolCalls: explainCall });
    expect(historyTurns([row]).at(-1)).toMatchObject({ role: "assistant", stepQuestionId: Q1 });
  });

  it("names the tapped question on V's re-explanation, which calls no tool", () => {
    const row = typed("2026-10-21T10:00:00Z", "Explain step 2 more simply.", STEPPED, { askedQuestionId: Q1 });
    expect(historyTurns([row]).at(-1)).toMatchObject({ role: "assistant", stepQuestionId: Q1 });
  });

  it("tells the dashboard which replies the student saw as tappable steps: signed in only", () => {
    const row = (signedIn: boolean) =>
      typed("2026-10-21T10:00:00Z", "Explain this question.", STEPPED, { askedQuestionId: Q1, toolCalls: explainCall, signedIn });
    expect(groupConversations([row(true)])[0].turns[0].stepped).toBe(true);
    expect(groupConversations([row(false)])[0].turns[0].stepped).toBe(false);
  });

  it("names none on a reply without numbered steps, or one that explained no question", () => {
    const plain = typed("2026-10-21T10:00:00Z", "Explain this question.", "One line.", { askedQuestionId: Q1, toolCalls: explainCall });
    expect(historyTurns([plain]).at(-1)).not.toHaveProperty("stepQuestionId");
    const chat = typed("2026-10-21T10:01:00Z", "hi", STEPPED);
    expect(historyTurns([chat]).at(-1)).not.toHaveProperty("stepQuestionId");
  });
});

describe("quoteSnippet", () => {
  it("takes the first line", () => {
    expect(quoteSnippet("\nFirst line.\nSecond line.")).toBe("First line.");
  });

  it("cuts a long line with an ellipsis", () => {
    const s = quoteSnippet("x".repeat(300));
    expect(s.length).toBeLessThanOrEqual(141);
    expect(s.endsWith("…")).toBe(true);
  });

  it("never cuts inside maths", () => {
    const s = quoteSnippet("a".repeat(120) + " \\(\\log_7 x + \\log_7 y\\) and more text after it");
    expect(s).not.toContain("\\(");
  });
});

describe("late answers (migration 0160)", () => {
  function followup(at: string, seenAt: string | null): ConversationRow {
    return {
      ...typed(at, "NEET PYQ\nGive me othet chapter of phy", "Sorry for the wait! Try /browse."),
      eventType: "v_followup",
      replySource: "followup",
      replyLinks: ["/browse"],
      seenAt,
      signedIn: true,
    };
  }

  it("opens as the student's questions, then V's answer with its links", () => {
    expect(historyTurns([followup("2026-10-15T12:00:00Z", null)])).toEqual([
      { role: "user", text: "NEET PYQ\nGive me othet chapter of phy" },
      { role: "assistant", text: "Sorry for the wait! Try /browse.", links: ["/browse"], source: "followup" },
    ]);
  });

  // Also: its links are every path in hand-written text, never checked against real pages, so V's
  // memory does not carry them as links it was given (2026-12-10, earlierLinks).
  it("is part of V's memory, so a reply to it makes sense", () => {
    expect(modelHistory([followup("2026-10-15T12:00:00Z", null)])).toEqual([
      { role: "user", content: "NEET PYQ\nGive me othet chapter of phy" },
      { role: "assistant", content: "Sorry for the wait! Try /browse." },
    ]);
  });

  it("counts the late answers the student has not opened yet", () => {
    expect(
      unreadFollowups([
        followup("2026-10-15T12:00:00Z", null),
        followup("2026-10-15T12:01:00Z", "2026-10-16T09:00:00Z"),
        typed("2026-10-15T12:02:00Z", "hi", "Hi!"),
      ])
    ).toBe(1);
  });
});

describe("historyTurns", () => {
  it("rebuilds the chat window: question, then V's reply with its id, links and feedback", () => {
    const rows = [
      typed("2026-10-15T10:00:00Z", "buy premium", "Buy at /pricing.", { replyLinks: ["/pricing"], feedback: 1 }),
    ];
    expect(historyTurns(rows)).toEqual([
      { role: "user", text: "buy premium" },
      { role: "assistant", text: "Buy at /pricing.", id: "id-2026-10-15T10:00:00Z", links: ["/pricing"], source: "ai", feedback: 1, explained: false, understood: null },
    ]);
  });

  it("keeps the newest 30 messages", () => {
    const rows = Array.from({ length: 20 }, (_, i) =>
      typed(`2026-10-15T10:${String(i).padStart(2, "0")}:00Z`, `q${i}`, `a${i}`)
    );
    const turns = historyTurns(rows);
    expect(turns).toHaveLength(30);
    expect(turns[0].text).toBe("q5");
  });
});

describe("groupConversations", () => {
  it("groups rows into conversations, newest conversation first, turns in order", () => {
    const other = "11111111-2222-4333-8444-555555555555";
    const rows = [
      typed("2026-10-15T11:00:00Z", "later", "L", { conversationId: other, signedIn: true, pagePath: "/mock" }),
      typed("2026-10-15T10:01:00Z", "second", "S"),
      typed("2026-10-15T10:00:00Z", "first", "F"),
    ];
    const g = groupConversations(rows);
    expect(g.map((c) => c.conversationId)).toEqual([other, CID]);
    expect(g[1].turns.map((t) => t.question)).toEqual(["first", "second"]);
    expect(g[0].signedIn).toBe(true);
    expect(g[1].startedAt).toBe("2026-10-15T10:00:00Z");
  });

  it("carries the account the conversation belongs to, null when never signed in", () => {
    const UID = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
    const other = "11111111-2222-4333-8444-555555555555";
    const g = groupConversations([
      // Started signed out, then signed in: still that student's conversation.
      typed("2026-10-15T10:01:00Z", "second", "S", { signedIn: true, userId: UID }),
      typed("2026-10-15T10:00:00Z", "first", "F", { userId: null }),
      typed("2026-10-15T09:00:00Z", "anon", "A", { conversationId: other }),
    ]);
    expect(g.find((c) => c.conversationId === CID)?.userId).toBe(UID);
    expect(g.find((c) => c.conversationId === other)?.userId).toBeNull();
  });

  // 2026-10-23 (owner): the dashboard draws a conversation the way the student saw it.
  it("gives each turn what the student's window showed: the reply's links, the question card and the quote", () => {
    const Q1 = "11111111-1111-4111-8111-111111111111";
    const [conv] = groupConversations([
      typed("2026-10-21T10:00:00Z", "I picked (B). Explain this question.", "Use the direction cosine rule.", {
        id: "r1",
        askedQuestionId: Q1,
        replyLinks: ["/questions/cbse-12/maths/three-dimensional-geometry"],
      }),
      // A follow-up about the same question: the card stays on the tap, as in the window.
      typed("2026-10-21T10:07:00Z", "why 60?", "Because cos is 1/2.", { id: "r2", askedQuestionId: Q1, replyToId: "r1" }),
    ]);
    expect(conv.turns[0]).toMatchObject({
      links: ["/questions/cbse-12/maths/three-dimensional-geometry"],
      asked: { questionId: Q1, chose: "B" },
      quote: null,
    });
    expect(conv.turns[1]).toMatchObject({ links: [], asked: null, quote: "Use the direction cosine rule." });
  });

  it("leaves out conversations with nothing asked (a bare open)", () => {
    const open: ConversationRow = { ...faq("2026-10-15T09:00:00Z", "x", "x"), eventType: "launcher_open", questionId: null, reply: null, replySource: null };
    expect(groupConversations([open])).toEqual([]);
  });
});

describe("conversationJsonl", () => {
  it("writes one JSON line per conversation with no account id", () => {
    const [conv] = groupConversations([
      typed("2026-10-15T10:00:00Z", "atoms", "Atoms: /questions/cbse-12/physics/atoms", {
        feedback: -1,
        signedIn: true,
        userId: "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee",
      }),
    ]);
    const line = JSON.parse(conversationJsonl(conv));
    expect(line).toEqual({
      conversation_id: CID,
      signed_in: true,
      started_at: "2026-10-15T10:00:00Z",
      messages: [
        { role: "user", content: "atoms", at: "2026-10-15T10:00:00Z", page: "/browse" },
        { role: "assistant", content: "Atoms: /questions/cbse-12/physics/atoms", source: "ai", feedback: -1 },
      ],
    });
  });
});

// 2026-10-18: what V searched, kept with the reply (migration 0167), so a "not found" can be explained.
describe("tool calls in the export", () => {
  it("puts V's searches on its reply, and leaves them off a reply that made none", () => {
    const calls = [{ name: "find_chapters", input: { query: "rotational dynamics", exam: "CBSE Class 12" }, result: "No chapter matched." }];
    const [conv] = groupConversations([
      typed("2026-10-18T06:13:00Z", "rotational dynamics", "Not found, try /browse", { toolCalls: calls }),
      typed("2026-10-18T06:14:00Z", "ok", "Bye"),
    ]);
    const line = JSON.parse(conversationJsonl(conv));
    expect(line.messages[1]).toMatchObject({ role: "assistant", tool_calls: calls });
    expect(line.messages[3]).not.toHaveProperty("tool_calls");
  });
});

describe("toolCallsForStorage", () => {
  const call = (i: number) => ({ name: "find_chapters", input: { query: `q${i}` }, result: "x" });

  it("is null when V made no call", () => {
    expect(toolCallsForStorage([])).toBeNull();
    expect(toolCallsForStorage(undefined)).toBeNull();
  });

  it("keeps at most ten calls, as the column allows", () => {
    expect(toolCallsForStorage(Array.from({ length: 12 }, (_, i) => call(i)))).toHaveLength(10);
  });

  // An oversized value would fail the CHECK and lose the whole row, question and all.
  it("drops the results, then gives up, rather than exceed the column's 8,000 bytes", () => {
    const big = [{ name: "find_chapters", input: { query: "a" }, result: "अ".repeat(2900) }];
    expect(toolCallsForStorage(big)).toEqual([{ name: "find_chapters", input: { query: "a" } }]);
    const huge = [{ name: "find_chapters", input: { query: "अ".repeat(3000) } }];
    expect(toolCallsForStorage(huge)).toBeNull();
  });

  it("never stores the long result: it has its own column (0363)", () => {
    const calls = [{ name: "find_chapters", input: { query: "a" }, result: "x", fullResult: "x".repeat(1500) }];
    expect(toolCallsForStorage(calls)).toEqual([{ name: "find_chapters", input: { query: "a" }, result: "x" }]);
  });
});

describe("toolResultsForStorage (0363)", () => {
  const bytes = (v: unknown) => new TextEncoder().encode(JSON.stringify(v)).length;

  it("is null when no call kept a long result", () => {
    expect(toolResultsForStorage(undefined)).toBeNull();
    expect(toolResultsForStorage([{ name: "my_progress", input: {} }])).toBeNull();
  });

  it("keeps each logged call's long result with its tool's name, in order", () => {
    const calls = [
      { name: "find_chapters", input: { query: "a" }, result: "ab", fullResult: "abcd" },
      { name: "my_progress", input: {} },
      { name: "top_questions", input: {}, result: "q", fullResult: "qrs" },
    ];
    expect(toolResultsForStorage(calls)).toEqual([
      { name: "find_chapters", result: "abcd" },
      { name: "top_questions", result: "qrs" },
    ]);
  });

  it("keeps at most ten, as the column allows", () => {
    const calls = Array.from({ length: 12 }, (_, i) => ({ name: `t${i}`, input: {}, fullResult: "z" }));
    expect(toolResultsForStorage(calls)).toHaveLength(10);
  });

  // A value over the CHECK would lose the whole row, so long results are cut shorter, never dropped.
  it("cuts every result shorter to fit the column's 32,000 bytes, keeping each one", () => {
    const calls = Array.from({ length: 6 }, (_, i) => ({ name: `t${i}`, input: {}, fullResult: "अ".repeat(2000) }));
    const stored = toolResultsForStorage(calls)!;
    expect(stored).toHaveLength(6);
    expect(bytes(stored)).toBeLessThanOrEqual(28000);
    for (const s of stored) expect(s.result.length).toBeGreaterThan(1000);
  });
});

// V reacts to "thanks" and "ok" (2026-12-12, migration 0350): a row with the student's message, V's
// emoji and no reply. It belongs to the conversation, but V never remembers it and it is never replied to.
describe("V's reactions (0350)", () => {
  function reacted(at: string, message: string, reaction: "thanks" | "like", extra: Partial<ConversationRow> = {}): ConversationRow {
    return typed(at, message, "", { reply: null, replySource: null, vReaction: reaction, ...extra });
  }
  const rows = [
    typed("2026-12-12T07:00:00Z", "explain q5", "Here is q5."),
    reacted("2026-12-12T07:01:00Z", "Thank you", "thanks"),
  ];

  it("shows in the student's history as their message with V's emoji, and no reply bubble", () => {
    expect(historyTurns(rows)).toEqual([
      { role: "user", text: "explain q5" },
      expect.objectContaining({ role: "assistant", text: "Here is q5." }),
      { role: "user", text: "Thank you", reaction: "thanks" },
    ]);
  });

  it("is never part of what V remembers", () => {
    expect(modelHistory(rows)).toEqual([
      { role: "user", content: "explain q5" },
      { role: "assistant", content: "Here is q5." },
    ]);
  });

  it("cannot be replied to", () => {
    expect(findReplyTarget(rows, "id-2026-12-12T07:01:00Z")).toBeNull();
  });

  it("keeps a session going, so a thanks then a question 50 minutes later is one session", () => {
    const later = [
      typed("2026-12-12T07:00:00Z", "explain q5", "Here is q5."),
      reacted("2026-12-12T07:50:00Z", "thanks", "thanks"),
      typed("2026-12-12T08:40:00Z", "and q6?", "Here is q6."),
    ];
    expect(currentSession(later).map((r) => r.message)).toEqual(["explain q5", "thanks", "and q6?"]);
  });

  it("a conversation that is only a thanks is still a session (today's first message)", () => {
    expect(currentSession([reacted("2026-12-12T07:15:14Z", "Thank you", "thanks")])).toHaveLength(1);
    expect(historyTurns([reacted("2026-12-12T07:15:14Z", "Thank you", "thanks")])).toEqual([
      { role: "user", text: "Thank you", reaction: "thanks" },
    ]);
  });

  it("lastVReply skips reactions and finds V's last words", () => {
    expect(lastVReply([...rows, reacted("2026-12-12T07:02:00Z", "ok", "like")])).toBe("Here is q5.");
    expect(lastVReply([reacted("2026-12-12T07:02:00Z", "ok", "like")])).toBeNull();
    expect(lastVReply([])).toBeNull();
  });

  it("is drawn on the dashboard as a reaction, and exported with no assistant message", () => {
    const [c] = groupConversations(rows);
    expect(c.turns.at(-1)).toMatchObject({ question: "Thank you", reply: "", reaction: "thanks", source: null });
    expect(c.turns[0].reaction).toBeNull();
    const messages = JSON.parse(conversationJsonl(c)).messages;
    expect(messages.at(-1)).toEqual({ role: "user", content: "Thank you", at: "2026-12-12T07:01:00Z", page: "/browse", v_reaction: "thanks" });
    expect(messages).toHaveLength(3);
  });

  it("a stored value that is not one of the two is ignored, never drawn", () => {
    const odd = typed("2026-12-12T07:03:00Z", "ok", "", { reply: null, replySource: null, vReaction: "love" as never });
    expect(historyTurns([odd])).toEqual([]);
  });
});

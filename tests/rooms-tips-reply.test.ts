/**
 * Tips questions in a circle get a link to our tips post (owner, 2026-11-29).
 * A student writes "Tips for maths" or "how to get centum in maths??"; V
 * replies with the published post tagged Tips + that subject for the circle's
 * exam, and with nothing when there is no such post (the team answers then).
 * No model call: the circle knows its exam, the message names the subject.
 * The cases at the top are the real messages that started this.
 */
import { describe, it, expect } from "vitest";
import { tipsSubject, findTipsArticle, tipsReplyBody, type TipsArticle } from "@/lib/rooms/tipsReply";

describe("tipsSubject", () => {
  it("reads the real circle messages", () => {
    expect(tipsSubject("Tips for maths")).toBe("maths");
    expect(tipsSubject("Tips for physics")).toBe("physics");
    expect(tipsSubject("Tips for chemistry")).toBe("chemistry");
    expect(tipsSubject("Tips for english if not started yet")).toBe("english");
    expect(tipsSubject("how to get centum in maths??")).toBe("maths");
  });

  it("reads other ways of asking", () => {
    expect(tipsSubject("chem tips pls")).toBe("chemistry");
    expect(tipsSubject("How to score full marks in Physics")).toBe("physics");
    expect(tipsSubject("how should i prepare for mathematics boards")).toBe("maths");
    expect(tipsSubject("physics strategy?")).toBe("physics");
    expect(tipsSubject("how to get 100 in maths")).toBe("maths");
    expect(tipsSubject("bio tips")).toBe("biology");
    expect(tipsSubject("Maths ki tips do")).toBe("maths");
    // Real V chat messages (2026-11): what the posts answer, asked other ways.
    expect(tipsSubject("Which is high weightage chapter in physics")).toBe("physics");
    expect(tipsSubject("i have my test on chemistry chapter 7,8,9 how can i study them to score good")).toBe("chemistry");
  });

  it("leaves a doubt about a question alone", () => {
    expect(tipsSubject("why is option b wrong in physics")).toBeNull();
    expect(tipsSubject("what is the formula for half life in chemistry")).toBeNull();
    expect(tipsSubject("maths question 5 answer?")).toBeNull();
  });

  it("needs both a tips ask and a subject", () => {
    expect(tipsSubject("hi")).toBeNull();
    expect(tipsSubject("maths")).toBeNull();
    expect(tipsSubject("any tips?")).toBeNull();
  });

  it("matches whole words only", () => {
    expect(tipsSubject("tips from a mathematician")).toBeNull();
    expect(tipsSubject("chemical kinetics tips")).toBeNull();
    expect(tipsSubject("tipsy maths")).toBeNull();
  });

  it("picks the first subject named when there are two", () => {
    expect(tipsSubject("tips for physics and chemistry")).toBe("physics");
  });
});

const post = (over: Partial<TipsArticle>): TipsArticle => ({
  slug: "cbse-class-12-maths-tips-2027",
  kind: "data",
  examSlug: "cbse-12",
  title: "CBSE Class 12 Maths tips 2027: where the marks come from",
  tags: ["CBSE Class 12", "Tips", "Maths", "Board exam"],
  ...over,
});

describe("findTipsArticle", () => {
  const maths = post({});
  const physics = post({ slug: "cbse-class-12-physics-tips-2027", title: "CBSE Class 12 Physics tips 2027", tags: ["Tips", "Physics"] });
  const otherExam = post({ slug: "jee-maths-tips", examSlug: "jee-mains" });
  const notTips = post({ slug: "cbse-maths-date", tags: ["CBSE Class 12", "Maths", "Exam dates"] });

  it("finds the post for the circle's exam and the subject", () => {
    expect(findTipsArticle([otherExam, notTips, physics, maths], "cbse-12", "maths")?.slug).toBe("cbse-class-12-maths-tips-2027");
    expect(findTipsArticle([maths, physics], "cbse-12", "physics")?.slug).toBe("cbse-class-12-physics-tips-2027");
  });

  it("matches tags in any case and by any name of the subject", () => {
    expect(findTipsArticle([post({ tags: ["tips", "Mathematics"] })], "cbse-12", "maths")).not.toBeNull();
  });

  it("returns null with no post for that exam and subject", () => {
    expect(findTipsArticle([maths, physics], "cbse-12", "english")).toBeNull();
    expect(findTipsArticle([otherExam], "cbse-12", "maths")).toBeNull();
    expect(findTipsArticle([notTips], "cbse-12", "maths")).toBeNull();
  });

  it("takes the first match, which is the newest in the published list", () => {
    const older = post({ slug: "cbse-class-12-maths-tips-2026" });
    expect(findTipsArticle([maths, older], "cbse-12", "maths")?.slug).toBe("cbse-class-12-maths-tips-2027");
  });
});

describe("tipsReplyBody", () => {
  it("is the post's title and its full link, nothing else", () => {
    expect(tipsReplyBody(post({}))).toBe(
      "CBSE Class 12 Maths tips 2027: where the marks come from\nhttps://www.pyqvault.com/blog/cbse-class-12-maths-tips-2027"
    );
  });
});

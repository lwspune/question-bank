/**
 * Joining the creator program (owner, 2026-12-05): graduates apply from /me,
 * the owner approves. The pure rules here: what a valid application is, the
 * handle a creator gets, which video links count, and who sees the invitation.
 */
import { describe, it, expect } from "vitest";
import {
  CREATOR_MIN_FOLLOWERS,
  CREATOR_PASS_VIDEOS,
  creatorJoinOffer,
  creatorProfileUrl,
  creatorVideosBlock,
  handleFromChannel,
  isGraduateApplicant,
  parseApplication,
  parseVideoUrl,
} from "@/lib/creators/apply";

const good = {
  name: "Rohan Patil",
  mobile: "98765 43210",
  platform: "instagram",
  channel: "@rohan.ssc",
  followers: "2,400",
  graduate: true,
};

describe("parseApplication", () => {
  it("accepts a full application and tidies it", () => {
    expect(parseApplication(good)).toEqual({
      ok: true,
      value: { name: "Rohan Patil", mobile: "9876543210", platform: "instagram", channel: "@rohan.ssc", followers: 2400 },
    });
  });

  it("reads the mobile with +91, 91, 0, spaces or dashes in front", () => {
    for (const m of ["+91 98765 43210", "919876543210", "09876543210", "98765-43210"]) {
      const r = parseApplication({ ...good, mobile: m });
      expect(r.ok && r.value.mobile).toBe("9876543210");
    }
  });

  it("requires the mobile: missing, short or not starting 6 to 9 is refused", () => {
    for (const m of ["", undefined, "98765", "5876543210", "98765432101"]) {
      const r = parseApplication({ ...good, mobile: m });
      expect(r).toEqual({ ok: false, error: "Enter your 10-digit mobile number." });
    }
  });

  it("needs at least 1,000 followers", () => {
    expect(CREATOR_MIN_FOLLOWERS).toBe(1000);
    expect(parseApplication({ ...good, followers: "999" })).toEqual({
      ok: false,
      error: "The program needs at least 1,000 followers.",
    });
    const r = parseApplication({ ...good, followers: 1000 });
    expect(r.ok && r.value.followers).toBe(1000);
    expect(parseApplication({ ...good, followers: "lots" }).ok).toBe(false);
  });

  it("needs the graduate and 18+ tick", () => {
    expect(parseApplication({ ...good, graduate: false })).toEqual({
      ok: false,
      error: "Tick the box to confirm you have finished your graduation and are 18 or older.",
    });
  });

  it("needs a name, a platform and a handle", () => {
    expect(parseApplication({ ...good, name: " " }).ok).toBe(false);
    expect(parseApplication({ ...good, platform: "tiktok" }).ok).toBe(false);
    expect(parseApplication({ ...good, channel: "" }).ok).toBe(false);
    expect(parseApplication(null).ok).toBe(false);
  });
});

describe("handleFromChannel", () => {
  it("takes the name from a handle or a profile link, lowercased", () => {
    expect(handleFromChannel("@Rohan.SSC")).toBe("rohan.ssc");
    expect(handleFromChannel("https://www.instagram.com/rohan_ssc/")).toBe("rohan_ssc");
    expect(handleFromChannel("youtube.com/@SnehaUPSC")).toBe("snehaupsc");
    expect(handleFromChannel("https://www.youtube.com/c/Sneha-UPSC?x=1")).toBe("snehaupsc");
  });

  it("returns null when nothing usable is left", () => {
    expect(handleFromChannel("@")).toBeNull();
    expect(handleFromChannel("https://instagram.com/")).toBeNull();
  });

  it("fits the creators table's handle rule", () => {
    const h = handleFromChannel("@" + "a".repeat(80));
    expect(h).toMatch(/^[a-z0-9._]{2,40}$/);
  });
});

describe("parseVideoUrl", () => {
  it("accepts Instagram reels and posts, YouTube shorts and videos", () => {
    expect(parseVideoUrl("https://www.instagram.com/reel/C9x1abc/?igsh=xyz")).toEqual({
      ok: true,
      url: "https://www.instagram.com/reel/C9x1abc",
    });
    expect(parseVideoUrl("instagram.com/p/C9y7/")).toEqual({ ok: true, url: "https://www.instagram.com/p/C9y7" });
    expect(parseVideoUrl("https://youtube.com/shorts/abc123?feature=share")).toEqual({
      ok: true,
      url: "https://www.youtube.com/shorts/abc123",
    });
    expect(parseVideoUrl("https://m.youtube.com/watch?v=abc123&t=4")).toEqual({
      ok: true,
      url: "https://www.youtube.com/watch?v=abc123",
    });
    expect(parseVideoUrl("https://youtu.be/abc123?si=q")).toEqual({ ok: true, url: "https://youtu.be/abc123" });
  });

  it("refuses other sites, profiles and junk", () => {
    for (const u of [
      "https://www.instagram.com/rohan.ssc/",
      "https://www.youtube.com/@snehaupsc",
      "https://example.com/reel/1",
      "https://www.youtube.com/watch",
      "not a link",
      "",
    ]) {
      expect(parseVideoUrl(u)).toEqual({
        ok: false,
        error: "Paste the link of one Instagram reel or YouTube short or video.",
      });
    }
  });

  it("needs 5 videos for the pass", () => {
    expect(CREATOR_PASS_VIDEOS).toBe(5);
  });
});

describe("isGraduateApplicant", () => {
  it("is a student at college stage, or one preparing for a graduate exam", () => {
    expect(isGraduateApplicant({ stage: "college", exams: [] })).toBe(true);
    expect(isGraduateApplicant({ stage: null, exams: ["ssc-cgl"] })).toBe(true);
    expect(isGraduateApplicant({ stage: "class-12", exams: ["jee-mains", "upsc-cse"] })).toBe(true);
  });

  it("is not a school or Class 11-12 student with only school exams", () => {
    expect(isGraduateApplicant({ stage: "class-12", exams: ["jee-mains", "neet"] })).toBe(false);
    expect(isGraduateApplicant({ stage: null, exams: [] })).toBe(false);
    expect(isGraduateApplicant({ stage: null, exams: ["not-an-exam"] })).toBe(false);
  });
});

describe("creatorJoinOffer", () => {
  it("says the share, the pass, who can join and the 100", () => {
    expect(creatorJoinOffer(50, 100)).toBe(
      "Make videos about PYQ Vault on your own Instagram or YouTube. Students who sign up with your link are counted for you, and you earn 50% of every purchase they make, paid monthly by UPI. Post 5 reels or shorts and get a free Practice Pass. Open to graduates, 18 or older, with at least 1,000 followers. We are taking only 100 creators in this first round."
    );
  });
});

describe("creatorVideosBlock", () => {
  const v = (status: "pending" | "ok" | "invalid", reason: string | null = null) => ({
    id: status + Math.random(),
    url: "https://www.instagram.com/reel/A1",
    status,
    invalidReason: reason,
    createdAt: "2026-12-05T00:00:00Z",
  });

  it("counts the checked ones toward 5", () => {
    expect(creatorVideosBlock([v("ok"), v("pending"), v("invalid", "Private")], false)).toEqual({
      items: [
        { url: "https://www.instagram.com/reel/A1", status: "ok", reason: null },
        { url: "https://www.instagram.com/reel/A1", status: "pending", reason: null },
        { url: "https://www.instagram.com/reel/A1", status: "invalid", reason: "Private" },
      ],
      checked: 1,
      need: 5,
      passActive: false,
      line: "Post 5 reels or shorts about PYQ Vault, each marked as a paid partnership (#ad), and paste each link here. We check them, then your Practice Pass starts.",
    });
  });

  it("says the pass is coming once 5 are checked, and on once given", () => {
    const five = [v("ok"), v("ok"), v("ok"), v("ok"), v("ok")];
    expect(creatorVideosBlock(five, false).line).toBe("All 5 checked. We are turning on your Practice Pass.");
    expect(creatorVideosBlock(five, true).line).toBe("Your Practice Pass is on while you are a creator. Keep adding videos.");
  });
});

describe("creatorProfileUrl", () => {
  it("keeps a link they pasted, tidied to https", () => {
    expect(creatorProfileUrl("instagram", "instagram.com/rohan.ssc")).toBe("https://instagram.com/rohan.ssc");
    expect(creatorProfileUrl("youtube", "https://www.youtube.com/@RohanSSC")).toBe("https://www.youtube.com/@RohanSSC");
  });

  it("builds the profile link from a bare handle", () => {
    expect(creatorProfileUrl("instagram", "@rohan.ssc")).toBe("https://www.instagram.com/rohan.ssc");
    expect(creatorProfileUrl("both", "rohan.ssc")).toBe("https://www.instagram.com/rohan.ssc");
    expect(creatorProfileUrl("youtube", "@RohanSSC")).toBe("https://www.youtube.com/@RohanSSC");
  });

  it("gives no link for a handle it cannot use", () => {
    expect(creatorProfileUrl("instagram", "javascript:alert(1)")).toBeNull();
    expect(creatorProfileUrl("instagram", "evil.com/x")).toBeNull();
  });
});

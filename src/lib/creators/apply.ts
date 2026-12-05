/**
 * Joining the creator program (owner, 2026-12-05; migration 0319). Pure: no
 * database, so the API route, the /me card and the tests share one set of rules.
 *
 * - parseApplication: the /me form. Name, mobile (required, owner), where they
 *   post, their handle, followers (at least 1,000, owner) and the "graduate and
 *   18+" tick (owner: they say so, no proof). The database checks the same.
 * - handleFromChannel: the creator handle the owner's approval gives them.
 * - parseVideoUrl: a reel or short they posted, for the free Practice Pass
 *   after 5 the owner has checked (owner, 2026-12-05).
 * - isGraduateApplicant: who sees the invitation on /me.
 */
import { getExamBySlug } from "@/lib/exam/examContext";
import { CREATOR_COMMISSION_PCT } from "./commission";

export const CREATOR_MIN_FOLLOWERS = 1000;
export const CREATOR_PASS_VIDEOS = 5;
export const CREATOR_PLATFORMS = ["instagram", "youtube", "both"] as const;
export type CreatorPlatform = (typeof CREATOR_PLATFORMS)[number];

export const CREATOR_PLATFORM_LABELS: Record<CreatorPlatform, string> = {
  instagram: "Instagram",
  youtube: "YouTube",
  both: "Both",
};

export const CREATOR_JOIN_TITLE = "Join the creator program";

export function creatorJoinSubtitle(pct: number): string {
  return `Earn ${pct}% of what your students buy`;
}

export function creatorJoinOffer(pct: number, seatCap: number): string {
  return (
    "Make videos about PYQ Vault on your own Instagram or YouTube. Students who sign up with your link are counted for you, " +
    `and you earn ${pct}% of every purchase they make, paid monthly by UPI. ` +
    `Post ${CREATOR_PASS_VIDEOS} reels or shorts and get a free Practice Pass. ` +
    `Open to graduates, 18 or older, with at least ${CREATOR_MIN_FOLLOWERS.toLocaleString("en-IN")} followers. ` +
    `We are taking only ${seatCap} creators in this first round.`
  );
}

/** What V tells a student about the creator program (2026-12-05), from the program's own numbers. */
export const CREATOR_V_FACT =
  "Creator program: a graduate, 18 or older, with at least " +
  `${CREATOR_MIN_FOLLOWERS.toLocaleString("en-IN")} followers on Instagram or YouTube can apply on /me (Join the creator program; ` +
  "it shows to students at college or preparing for a graduate-level exam). The PYQ Vault team checks each application and calls or WhatsApps them. " +
  `A creator makes videos about PYQ Vault and earns ${CREATOR_COMMISSION_PCT}% of every purchase by the students who sign up with their link, paid monthly by UPI. ` +
  `After ${CREATOR_PASS_VIDEOS} reels or shorts the team has checked, they get a free Practice Pass while they are a creator.`;

export const CREATOR_RULES_LINE = "Every video must say it is a paid partnership (#ad). Never promise marks or a discount.";

export type CreatorApplication = {
  name: string;
  mobile: string;
  platform: CreatorPlatform;
  channel: string;
  followers: number;
};

type Parsed<T> = { ok: true; value: T } | { ok: false; error: string };

const MOBILE_ERROR = "Enter your 10-digit mobile number.";

/** A 10-digit Indian mobile from what was typed, or null. */
export function normaliseMobile(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let digits = raw.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91")) digits = digits.slice(3);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9][0-9]{9}$/.test(digits) ? digits : null;
}

function parseFollowers(raw: unknown): number | null {
  if (typeof raw === "number") return Number.isInteger(raw) && raw >= 0 ? raw : null;
  if (typeof raw !== "string") return null;
  const t = raw.replace(/[,\s]/g, "");
  return /^[0-9]{1,10}$/.test(t) ? Number(t) : null;
}

export function parseApplication(input: unknown): Parsed<CreatorApplication> {
  const b = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const name = typeof b.name === "string" ? b.name.trim().replace(/\s+/g, " ") : "";
  if (name.length < 2 || name.length > 80) return { ok: false, error: "Enter your name." };
  const mobile = normaliseMobile(b.mobile);
  if (!mobile) return { ok: false, error: MOBILE_ERROR };
  const platform = CREATOR_PLATFORMS.find((p) => p === b.platform);
  if (!platform) return { ok: false, error: "Choose where you will post." };
  const channel = typeof b.channel === "string" ? b.channel.trim() : "";
  if (channel.length < 2 || channel.length > 200 || !handleFromChannel(channel)) {
    return { ok: false, error: "Enter your handle or channel link." };
  }
  const followers = parseFollowers(b.followers);
  if (followers === null) return { ok: false, error: "Enter how many followers or subscribers you have." };
  if (followers < CREATOR_MIN_FOLLOWERS) {
    return { ok: false, error: `The program needs at least ${CREATOR_MIN_FOLLOWERS.toLocaleString("en-IN")} followers.` };
  }
  if (b.graduate !== true) {
    return { ok: false, error: "Tick the box to confirm you have finished your graduation and are 18 or older." };
  }
  return { ok: true, value: { name, mobile, platform, channel, followers } };
}

/**
 * The creators.handle (0316: ^[a-z0-9._]{2,40}$) for a handle or profile link:
 * the last path part of a link, without @, lowercased, other characters dropped.
 */
export function handleFromChannel(channel: string): string | null {
  let t = channel.trim();
  if (/^(https?:\/\/)?([a-z0-9-]+\.)*(instagram\.com|youtube\.com|youtu\.be)\//i.test(t)) {
    const path = t.replace(/^(https?:\/\/)?[^/]+\//i, "").split(/[?#]/)[0];
    const parts = path.split("/").filter(Boolean);
    t = parts.length ? parts[parts.length - 1] : "";
  }
  const h = t.toLowerCase().replace(/[^a-z0-9._]/g, "").slice(0, 40);
  return h.length >= 2 ? h : null;
}

const VIDEO_ERROR = "Paste the link of one Instagram reel or YouTube short or video.";
const ID = /^[A-Za-z0-9_-]{3,64}$/;

/** One reel or short, as a tidy https link the owner can open, or why not. */
export function parseVideoUrl(raw: string): { ok: true; url: string } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: VIDEO_ERROR };
  let u: URL;
  try {
    u = new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`);
  } catch {
    return { ok: false, error: VIDEO_ERROR };
  }
  const host = u.hostname.toLowerCase().replace(/^(www\.|m\.)/, "");
  const parts = u.pathname.split("/").filter(Boolean);
  if (host === "instagram.com" && parts.length >= 2 && ["reel", "reels", "p", "tv"].includes(parts[0]) && ID.test(parts[1])) {
    return { ok: true, url: `https://www.instagram.com/${parts[0]}/${parts[1]}` };
  }
  if (host === "youtube.com") {
    if (parts[0] === "shorts" && parts[1] && ID.test(parts[1])) return { ok: true, url: `https://www.youtube.com/shorts/${parts[1]}` };
    const v = u.searchParams.get("v");
    if (parts[0] === "watch" && parts.length === 1 && v && ID.test(v)) return { ok: true, url: `https://www.youtube.com/watch?v=${v}` };
  }
  if (host === "youtu.be" && parts.length === 1 && ID.test(parts[0])) return { ok: true, url: `https://youtu.be/${parts[0]}` };
  return { ok: false, error: VIDEO_ERROR };
}

/**
 * Who sees "Join the creator program" on /me: a student who said they are at
 * college, or who prepares for a graduate-tier exam (SSC, UPSC, MPSC, CDS...).
 * The tick on the form is what they declare; this only decides who is asked.
 */
export function isGraduateApplicant(input: { stage: string | null; exams: readonly string[] }): boolean {
  if (input.stage === "college") return true;
  return input.exams.some((slug) => getExamBySlug(slug)?.tier === "graduate");
}

export type CreatorVideosBlock = {
  items: { url: string; status: "pending" | "ok" | "invalid"; reason: string | null }[];
  /** Videos the owner marked ok: the count toward the pass. */
  checked: number;
  need: number;
  passActive: boolean;
  line: string;
};

/** The "Free Practice Pass" part of a creator's panel. */
export function creatorVideosBlock(
  videos: readonly { url: string; status: "pending" | "ok" | "invalid"; invalidReason: string | null }[],
  passActive: boolean
): CreatorVideosBlock {
  const checked = videos.filter((v) => v.status === "ok").length;
  const line = passActive
    ? "Your Practice Pass is on while you are a creator. Keep adding videos."
    : checked >= CREATOR_PASS_VIDEOS
      ? `All ${CREATOR_PASS_VIDEOS} checked. We are turning on your Practice Pass.`
      : `Post ${CREATOR_PASS_VIDEOS} reels or shorts about PYQ Vault, each marked as a paid partnership (#ad), and paste each link here. We check them, then your Practice Pass starts.`;
  return {
    items: videos.map((v) => ({ url: v.url, status: v.status, reason: v.invalidReason })),
    checked,
    need: CREATOR_PASS_VIDEOS,
    passActive,
    line,
  };
}

/**
 * A link to the applicant's profile for /dashboard/creators: the link they
 * pasted (Instagram or YouTube only, tidied to https), else one built from a
 * bare handle. Null for anything else, so the page never links elsewhere.
 */
export function creatorProfileUrl(platform: CreatorPlatform, channel: string): string | null {
  const t = channel.trim();
  if (/^(https?:\/\/)?([a-z0-9-]+\.)*(instagram\.com|youtube\.com|youtu\.be)\//i.test(t)) {
    const url = /^https?:\/\//i.test(t) ? t.replace(/^http:/i, "https:") : `https://${t}`;
    try {
      return new URL(url).toString().replace(/\/$/, "");
    } catch {
      return null;
    }
  }
  const handle = t.replace(/^@/, "");
  if (!/^[A-Za-z0-9._-]{2,60}$/.test(handle)) return null;
  return platform === "youtube" ? `https://www.youtube.com/@${handle}` : `https://www.instagram.com/${handle}`;
}

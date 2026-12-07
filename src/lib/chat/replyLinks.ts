/**
 * Links in V's AI replies (2026-10-15). The model is told to write site paths
 * ("/pricing"), and a path becomes tappable only when V was GIVEN it: a page in
 * its facts or a chapter its search returned. A made-up address stays plain
 * text, so V can never send a student to a dead page.
 *
 * Pure. Spec: tests/chat-reply-links.test.ts.
 */

// A path starts at the start, after a space or an opening bracket, so "x/sin x"
// and "11th/12th" are not paths. It ends before trailing punctuation.
const PATH_RE = /(^|[\s(])(\/[a-z0-9][a-z0-9\-/]*[a-z0-9]|\/[a-z0-9])/gi;

export function pathsInReply(reply: string): string[] {
  return Array.from(reply.matchAll(PATH_RE), (m) => m[2]);
}

/** The paths in the reply that V was given, each once, in reply order. */
export function allowedReplyLinks(reply: string, allowed: ReadonlySet<string>): string[] {
  const out: string[] = [];
  for (const p of pathsInReply(reply)) {
    if (allowed.has(p) && !out.includes(p)) out.push(p);
  }
  return out;
}

// A markdown link to a site page: [text](/path).
const MARKDOWN_LINK_RE = /\[([^\]\n]*)\]\((\/[^)\s]*)\)/g;

/**
 * V is told to write bare paths, but given several pages it sometimes writes
 * "[Ray Optics](/questions/...)" (2026-10-19 replay), which the chat shows as
 * raw brackets. The route cleans the reply to "Ray Optics (/questions/...)",
 * or the bare path when the text is the path, before storing or showing it.
 */
export function plainLinks(reply: string): string {
  return reply.replace(MARKDOWN_LINK_RE, (_, text: string, path: string) => {
    const t = text.trim();
    return !t || t === path ? path : `${t} (${path})`;
  });
}

/** An escaped quote (\") copied into a reply shows its backslash (2026-11-07). LaTeX never needs one. */
export function plainQuotes(reply: string): string {
  return reply.replace(/\\"/g, '"');
}

const words = (slug: string) => {
  const t = slug.replace(/-+/g, " ").trim();
  return t ? t.charAt(0).toUpperCase() + t.slice(1).toLowerCase() : slug;
};

/**
 * What a link in V's reply shows (2026-11-21, owner's phone): a name, never a
 * long path ("/notes/nda-maths/probability/classical-probability-counting" ran
 * over three lines). A name the tool gave wins; a notes, questions or board
 * page reads its last part as words; any other page keeps its short path.
 */
export function linkLabel(href: string, labels?: Readonly<Record<string, string>>): string {
  const given = labels?.[href];
  if (given) return given;
  const seg = href.split("/").filter(Boolean);
  if (seg[0] === "notes" && seg.length === 3) return `${words(seg[2])} notes`;
  if (seg[0] === "notes" && seg.length >= 4) return words(seg[seg.length - 1]);
  if (seg[0] === "questions" && seg.length === 4) return `${words(seg[3])} questions`;
  // A chapter with no landing page (2026-11-24, lib/questions/shortChapters.ts): /go/chapter/<exam>/<subject>/<chapter>.
  if (seg[0] === "go" && seg[1] === "chapter" && seg.length === 5) return `${words(seg[4])} questions`;
  if (seg[0] === "board" && seg.length >= 4) return words(seg[seg.length - 1]);
  // Learn (2026-11-22): a lesson is /learn/lesson/<chapter>/<lesson>, a chapter /learn/<course>/<chapter>.
  if (seg[0] === "learn" && seg[1] === "lesson" && seg.length === 4) return `${words(seg[3])} lesson`;
  if (seg[0] === "learn" && seg.length === 3) return `${words(seg[2])} lessons`;
  // A past paper (find_paper, 2026-12-07): /question-papers/<exam>/<subject>/<sitting>, plus /<lang> on a one-language page.
  if (seg[0] === "question-papers" && (seg.length === 4 || seg.length === 5)) return paperLabel(seg[2], seg[3]);
  return href;
}

const MONTH_WORDS = new Set(["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"]);

/** "Mathematics paper, June 2026" / "Physics paper 2024 (55/2)" / "Mathematics paper 2026 (822 GB)". */
function paperLabel(subjectSlug: string, group: string): string {
  // Science and Technology I: the book's Roman numeral, not a lone "i".
  const subject = `${words(subjectSlug).replace(/\b(i{1,3}|iv)\b/g, (r) => r.toUpperCase())} paper`;
  const [year, ...rest] = group.split("-");
  if (!/^\d{4}$/.test(year)) return subject;
  if (rest.length === 0) return `${subject} ${year}`;
  if (rest.length === 1 && MONTH_WORDS.has(rest[0])) return `${subject}, ${words(rest[0])} ${year}`;
  // A CBSE code reads 55/2; a code with letters (UP's 822 GB, Karnataka's 33 exam 1) keeps its parts apart.
  if (rest.every((t) => /^\d+$/.test(t))) return `${subject} ${year} (${rest.join("/")})`;
  const code = rest.map((t) => (/^\d+$/.test(t) ? t : /^[a-z]{1,3}$/.test(t) || /\d/.test(t) ? t.toUpperCase() : t)).join(" ");
  return `${subject} ${year} (${code})`;
}

export type ReplySegment ={ kind: "text"; text: string } | { kind: "link"; href: string };

/** Split a reply for display; only paths in `links` become links. */
export function splitReplyLinks(reply: string, links: readonly string[]): ReplySegment[] {
  const out: ReplySegment[] = [];
  let last = 0;
  const pushText = (text: string) => {
    if (!text) return;
    const prev = out.at(-1);
    if (prev?.kind === "text") prev.text += text;
    else out.push({ kind: "text", text });
  };
  for (const m of reply.matchAll(PATH_RE)) {
    const path = m[2];
    if (!links.includes(path)) continue;
    const start = (m.index ?? 0) + m[1].length;
    pushText(reply.slice(last, start));
    out.push({ kind: "link", href: path });
    last = start + path.length;
  }
  pushText(reply.slice(last));
  return out;
}

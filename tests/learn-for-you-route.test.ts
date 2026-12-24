/**
 * GET /api/learn/for-you (growth registry "learn-for-you"). What is locked: a guest gets 401 and
 * nothing is read; a signed-in student's block covers only their exams that have Learn courses
 * (focus first), reads each exam's misses by its bank name, and comes back private. The session,
 * the database and the outlines are mocked; the choices (lib/learn/forYou) are real.
 */
import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

vi.mock("server-only", () => ({}));
const user = { current: null as null | { id: string } };
vi.mock("@/lib/auth", () => ({ getSessionUser: vi.fn(async () => user.current) }));

const profile = { current: { target_exams: [] as string[], focus_exam: null as string | null } };
const rpc = vi.fn();
const from = vi.fn(() => ({ select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: profile.current, error: null }) }) }) }));
vi.mock("@/lib/supabase/server", () => ({ createSupabaseServerClient: vi.fn(() => ({ rpc, from })) }));

const physics = {
  slug: "mh-hsc-12-physics",
  title: "Physics",
  exam: "mh-hsc-12",
  subject: "physics",
  standard: 12,
  chapters: [{ slug: "fluids", title: "Mechanical Properties of Fluids", standard: 12, pyqvault: null, parts: [{ chapter: "fluids", concepts: ["A"] }] }],
  pools: { fluids: { title: "Fluids", concepts: [{ code: "A", slug: "a", title: "Surface tension", one_liner: "", grp: "g", tier: "core", prereqs: [], published: true }] } },
};
vi.mock("@/lib/learn/query", () => ({
  listCourses: vi.fn(async () => [
    { slug: "mh-hsc-12-physics", title: "Physics", exam: "mh-hsc-12", subject: "physics", standard: 12 },
    { slug: "nda-maths", title: "Maths", exam: "nda", subject: "maths", standard: 12 },
  ]),
  getOutline: vi.fn(async (slug: string) => (slug === "mh-hsc-12-physics" ? physics : null)),
}));

const { GET } = await import("@/app/api/learn/for-you/route");
const req = (cookie?: string) => new NextRequest("http://localhost/api/learn/for-you", { headers: cookie ? { cookie } : {} });

beforeEach(() => {
  vi.clearAllMocks();
  user.current = null;
  profile.current = { target_exams: [], focus_exam: null };
  rpc.mockImplementation(async (fn: string) => ({ data: fn === "learn_my_misses" ? [] : [], error: null }));
});

describe("GET /api/learn/for-you", () => {
  it("a guest gets 401 and nothing is read", async () => {
    const res = await GET(req());
    expect(res.status).toBe(401);
    expect(rpc).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalled();
  });

  it("a student with no Learn exam gets an empty block and no Learn reads", async () => {
    user.current = { id: "u1" };
    profile.current = { target_exams: ["cds"], focus_exam: null };
    const res = await GET(req());
    expect(await res.json()).toEqual({ ok: true, data: { exams: [], fix: [], next: null, due: 0, start: null } });
    expect(rpc).not.toHaveBeenCalled();
  });

  it("reads misses for the student's Learn exams by bank name and builds the block, privately", async () => {
    user.current = { id: "u1" };
    profile.current = { target_exams: ["cds", "mh-hsc-12"], focus_exam: null };
    rpc.mockImplementation(async (fn: string) => ({
      data: fn === "learn_my_misses" ? [{ subject: "Physics", chapter: "Mechanical Properties of Fluids", misses: 5, last_missed_at: "2026-12-20T00:00:00Z" }] : [],
      error: null,
    }));
    const res = await GET(req());
    const body = await res.json();
    expect(rpc).toHaveBeenCalledWith("learn_my_progress", { p_chapters: null });
    expect(rpc).toHaveBeenCalledWith("learn_my_misses", { p_exam: "Maharashtra HSC Class 12" });
    expect(rpc).toHaveBeenCalledTimes(2);
    expect(body.data.exams).toEqual(["mh-hsc-12"]);
    expect(body.data.fix).toEqual([
      { course: "mh-hsc-12-physics", subject: "Physics", chapter: "fluids", title: "Mechanical Properties of Fluids", misses: 5, href: "/learn/mh-hsc-12-physics/fluids" },
    ]);
    expect(res.headers.get("cache-control")).toContain("no-store");
  });

  it("uses the exam cookie when no chosen exam has a course", async () => {
    user.current = { id: "u1" };
    profile.current = { target_exams: [], focus_exam: null };
    const body = await (await GET(req("qb_exam=nda"))).json();
    expect(body.data.exams).toEqual(["nda"]);
  });

  it("a failed read is a 500 with one reply shape, not a half-built block", async () => {
    user.current = { id: "u1" };
    profile.current = { target_exams: ["mh-hsc-12"], focus_exam: null };
    rpc.mockImplementation(async () => ({ data: null, error: { message: "boom" } }));
    const res = await GET(req());
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ ok: false, error: "Couldn't load lessons picked for you." });
  });
});

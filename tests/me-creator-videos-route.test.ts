/**
 * POST /api/me/creator/videos (migration 0319): a creator adds the link of a
 * reel or short they posted. Only an active creator; only Instagram reels and
 * YouTube shorts or videos; the same link once; at most 20 waiting.
 */
import { vi, describe, it, expect, beforeEach } from "vitest";
import { NextRequest } from "next/server";

const session = vi.fn();
vi.mock("@/lib/auth", () => ({ getSessionUser: () => session() }));
vi.mock("@/lib/supabase/admin", () => ({ createSupabaseAdminClient: vi.fn(() => ({})) }));
vi.mock("@/lib/creators/service", () => ({ creatorIsActive: vi.fn(async () => true) }));
vi.mock("@/lib/creators/applications", () => ({
  addCreatorVideo: vi.fn(async () => "added"),
  readCreatorVideos: vi.fn(async () => []),
  creatorPassActive: vi.fn(async () => false),
}));

import { creatorIsActive } from "@/lib/creators/service";
import { addCreatorVideo } from "@/lib/creators/applications";
import { POST } from "@/app/api/me/creator/videos/route";

const req = (body: unknown, host = "www.pyqvault.com") =>
  new NextRequest(`https://${host}/api/me/creator/videos`, {
    method: "POST",
    headers: { host, "content-type": "application/json" },
    body: JSON.stringify(body),
  });

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue({ id: "u1" });
});

describe("POST /api/me/creator/videos", () => {
  it("adds a tidy link and answers the videos block", async () => {
    const res = await POST(req({ url: "https://www.instagram.com/reel/C9x1abc/?igsh=1" }));
    expect(res.status).toBe(200);
    expect(addCreatorVideo).toHaveBeenCalledWith({}, "u1", "https://www.instagram.com/reel/C9x1abc");
    expect(await res.json()).toMatchObject({ videos: { checked: 0, need: 5 } });
  });

  it("refuses a link that is not a reel or short", async () => {
    const res = await POST(req({ url: "https://www.instagram.com/rohan.ssc/" }));
    expect(res.status).toBe(400);
    expect(addCreatorVideo).not.toHaveBeenCalled();
  });

  it("is only for an active creator", async () => {
    vi.mocked(creatorIsActive).mockResolvedValueOnce(false);
    expect((await POST(req({ url: "https://youtu.be/abc123" }))).status).toBe(403);
    session.mockResolvedValue(null);
    expect((await POST(req({ url: "https://youtu.be/abc123" }))).status).toBe(401);
  });

  it("says when the link is already there, or 20 are waiting", async () => {
    vi.mocked(addCreatorVideo).mockResolvedValueOnce("duplicate");
    const dup = await POST(req({ url: "https://youtu.be/abc123" }));
    expect(dup.status).toBe(409);
    expect(await dup.json()).toEqual({ error: "You have added this video already." });
    vi.mocked(addCreatorVideo).mockResolvedValueOnce("full");
    const full = await POST(req({ url: "https://youtu.be/abc124" }));
    expect(full.status).toBe(429);
    expect(await full.json()).toEqual({ error: "20 videos are waiting for a check. Add more once they are checked." });
  });

  it("is not on the intl site", async () => {
    expect((await POST(req({ url: "https://youtu.be/abc123" }, "intl.pyqvault.com"))).status).toBe(404);
  });
});

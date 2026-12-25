/**
 * A pass bought on /pricing must open the answers (2026-12-25). The buyer goes
 * back by a soft navigation, so the module-level copy of today's limit
 * survived the purchase and drew every new card locked until a reload: a
 * student paid, met the old wall and wrote to us.
 *
 * No jsdom here: React's hooks are replaced by direct calls, so the meter runs
 * as a plain function and each call stands for a card mounting.
 */
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("react", async (original) => ({
  ...(await original<typeof import("react")>()),
  useEffect: (run: () => void) => run(),
  useCallback: <T,>(fn: T) => fn,
  useSyncExternalStore: <T,>(_subscribe: unknown, get: () => T) => get(),
}));
vi.mock("@/components/auth/useSignedIn", () => ({ useSignedIn: () => ({ signedIn: true, loading: false }) }));

const TEN = Array.from({ length: 10 }, (_, i) => `q${i + 1}`);
const LIMITED = { limit: 10, todayIds: TEN, exemptIds: [], pass: null };
const UNLIMITED = { limit: null, todayIds: [] };
const reply = (body: unknown) => ({ ok: true, status: 200, json: async () => body });
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

const fetchMock = vi.fn();
const mountCard = async () => {
  const { useRevealMeter } = await import("@/components/reveal/useRevealMeter");
  return useRevealMeter("bank", "MHT-CET");
};

beforeEach(() => {
  vi.resetModules();
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  vi.stubGlobal("window", { location: { pathname: "/browse" }, addEventListener() {}, removeEventListener() {} });
  vi.stubGlobal("localStorage", { getItem: () => null, setItem() {} });
});

describe("the daily answer limit after a purchase", () => {
  it("asks the server again, and a pass opens the 11th answer without a reload", async () => {
    fetchMock.mockResolvedValueOnce(reply(LIMITED)).mockResolvedValueOnce(reply(UNLIMITED));
    await mountCard();
    await settle();
    expect((await mountCard()).isLocked("q11")).toBe(true);

    const { forgetDailyLimit } = await import("@/components/reveal/useRevealMeter");
    forgetDailyLimit();
    await mountCard();
    await settle();

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect((await mountCard()).isLocked("q11")).toBe(false);
  });

  it("keeps the limit when what was bought does not lift it (a Download Pass)", async () => {
    fetchMock.mockResolvedValue(reply(LIMITED));
    await mountCard();
    await settle();

    const { forgetDailyLimit } = await import("@/components/reveal/useRevealMeter");
    forgetDailyLimit();
    await mountCard();
    await settle();

    expect((await mountCard()).isLocked("q11")).toBe(true);
  });

  it("drops a reply that was asked for before the purchase", async () => {
    let answerOld: (v: unknown) => void = () => {};
    fetchMock
      .mockReturnValueOnce(new Promise((resolve) => (answerOld = resolve)))
      .mockResolvedValueOnce(reply(UNLIMITED));
    await mountCard();

    const { forgetDailyLimit } = await import("@/components/reveal/useRevealMeter");
    forgetDailyLimit();
    await mountCard();
    await settle();
    answerOld(reply(LIMITED));
    await settle();

    expect((await mountCard()).isLocked("q11")).toBe(false);
  });
});

describe("every way a payment finishes forgets the old limit", () => {
  // Wherever the header's copy of the student is dropped after a payment, the
  // answer limit's copy must go too.
  it.each(["src/components/billing/useCheckout.ts", "src/app/pricing/PaddleLinkResume.tsx"])("%s", (file) => {
    const src = readFileSync(file, "utf8");
    const drops = src.match(/invalidatePulse\(\);/g) ?? [];
    const paired = src.match(/invalidatePulse\(\);\s*forgetDailyLimit\(\);/g) ?? [];
    expect(drops.length).toBeGreaterThan(0);
    expect(paired.length).toBe(drops.length);
  });
});

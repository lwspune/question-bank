import { describe, it, expect } from "vitest";
import { olderHref, parseCursor, takePage } from "@/lib/chat/usagePaging";

describe("parseCursor (the ?typedBefore= / ?convBefore= value)", () => {
  it("keeps a Postgres timestamp exactly, microseconds and offset included", () => {
    // Kept as a string: a JS Date would drop the microseconds and the page would repeat a row.
    expect(parseCursor("2026-11-28T10:00:00.123456+00:00")).toBe("2026-11-28T10:00:00.123456+00:00");
    expect(parseCursor("2026-11-28T10:00:00Z")).toBe("2026-11-28T10:00:00Z");
  });

  it("is null for a missing, repeated or malformed value, so the page starts at the newest", () => {
    expect(parseCursor(undefined)).toBeNull();
    expect(parseCursor(["2026-11-28T10:00:00Z", "2026-11-27T10:00:00Z"])).toBeNull();
    expect(parseCursor("")).toBeNull();
    expect(parseCursor("yesterday")).toBeNull();
    expect(parseCursor("2026-13-45T99:00:00Z")).toBeNull();
    expect(parseCursor("2026-11-28T10:00:00Z); drop table x")).toBeNull();
  });
});

describe("takePage (read limit + 1, show limit)", () => {
  const rows = (n: number) => Array.from({ length: n }, (_, i) => ({ at: `t${n - i}` }));

  it("shows the first `limit` rows and points older at the last one shown when more exist", () => {
    const page = takePage(rows(4), 3, (r) => r.at);
    expect(page.items.map((r) => r.at)).toEqual(["t4", "t3", "t2"]);
    expect(page.older).toBe("t2");
  });

  it("has no older page when the read came back at or under the limit", () => {
    expect(takePage(rows(3), 3, (r) => r.at)).toEqual({ items: rows(3), older: null });
    expect(takePage([], 3, (r: { at: string }) => r.at)).toEqual({ items: [], older: null });
  });
});

describe("olderHref", () => {
  it("sets one list's cursor, keeps the other's, URL-encoded, and lands on that list", () => {
    expect(olderHref({ typedBefore: null, convBefore: "2026-11-28T10:00:00.1+00:00" }, "typedBefore", "2026-11-27T09:00:00+05:30")).toBe(
      "/dashboard/chat?typedBefore=2026-11-27T09%3A00%3A00%2B05%3A30&convBefore=2026-11-28T10%3A00%3A00.1%2B00%3A00#typed"
    );
  });

  it("drops a cursor set to null (back to the newest)", () => {
    expect(olderHref({ typedBefore: "2026-11-27T09:00:00Z", convBefore: null }, "typedBefore", null)).toBe("/dashboard/chat#typed");
    expect(olderHref({ typedBefore: null, convBefore: "2026-11-27T09:00:00Z" }, "convBefore", null)).toBe("/dashboard/chat#conversations");
  });
});

/**
 * The trends share images render (2026-11-29). The route is prerendered at
 * deploy and the gate never builds, so a layout the image renderer rejects
 * (a div with several children and no display:flex) would only surface as a
 * failed deploy. This renders every one the same way the build will.
 */
import { describe, expect, it } from "vitest";
import { GET, generateStaticParams } from "@/app/guide/reports/weightage/[file]/route";

const call = (file: string) => GET(new Request("http://localhost/x"), { params: Promise.resolve({ file }) });

describe("weightage share images", () => {
  it("lists one image per subject", () => {
    expect(generateStaticParams()).toContainEqual({ file: "jee-mains-maths.png" });
    expect(generateStaticParams()).toHaveLength(7);
  });

  it.each(generateStaticParams().map((p) => [p.file]))(
    "%s renders to a PNG",
    async (file) => {
      const res = await call(file);
      expect(res.status).toBe(200);
      expect(res.headers.get("content-type")).toBe("image/png");
      expect(res.headers.get("cache-control")).toBe("public, max-age=86400");
      expect((await res.arrayBuffer()).byteLength).toBeGreaterThan(10_000);
    },
    30_000,
  );

  it.each([["nda-maths.png"], ["jee-mains-maths"], ["jee-mains-maths.jpg"]])("%s is not found", async (file) => {
    expect((await call(file)).status).toBe(404);
  });
});

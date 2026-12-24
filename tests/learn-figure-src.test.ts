import { describe, expect, it } from "vitest";
import { learnFigureObjectPath, learnFigureUrl } from "@/lib/learn/figures/imageSrc";

describe("Learn figure pictures (2026-12-25)", () => {
  it("files /figures/<chapter>/<name> under the learn-figures bucket", () => {
    expect(learnFigureObjectPath("/figures/photosynthesis/leaf-section.webp")).toBe("photosynthesis/leaf-section.webp");
  });

  it("refuses anything else, so a lesson can never point a picture elsewhere", () => {
    for (const bad of ["/figures/../x.webp", "https://x.com/a/b.webp", "/figures/a/b.gif", "/figures/a/b.svg", "/figures/a/bxwebp", "/figures/A/b.webp", "/figures/a.webp"]) {
      expect(learnFigureObjectPath(bad)).toBeNull();
      expect(learnFigureUrl(bad, "https://p.supabase.co")).toBeNull();
    }
  });

  it("serves a picture from the project's public storage", () => {
    expect(learnFigureUrl("/figures/photosynthesis/leaf-section.webp", "https://p.supabase.co/")).toBe(
      "https://p.supabase.co/storage/v1/object/public/learn-figures/photosynthesis/leaf-section.webp",
    );
  });
});

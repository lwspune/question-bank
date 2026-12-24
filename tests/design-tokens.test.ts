import { describe, it, expect } from "vitest";
import config from "../tailwind.config";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

/**
 * DESIGN_SPEC.md Part 4: the rules live in tokens, not one-off values.
 * Rule 4's five text sizes, Rule 5's corner sizes, Rule 2's four button types.
 */

const ext = (config.theme?.extend ?? {}) as Record<string, Record<string, unknown>>;

describe("Rule 4 text sizes", () => {
  it("names the five sizes (12 / 14 / 16 / 20 / 28, 32 on desktop)", () => {
    const sizes = ext.fontSize as Record<string, [string, Record<string, string>]>;
    expect(Object.fromEntries(Object.entries(sizes).map(([k, v]) => [k, v[0]]))).toEqual({
      caption: "0.75rem",
      ui: "0.875rem",
      body: "1rem",
      section: "1.25rem",
      title: "1.75rem",
      "title-lg": "2rem",
    });
    expect(sizes.body[1].lineHeight).toBe("1.5");
    expect(sizes.section[1].lineHeight).toBe("1.25");
  });

  it("cn() treats them as sizes, so a colour beside one survives and a later size wins", () => {
    expect(cn("text-body", "text-brand-accent")).toBe("text-body text-brand-accent");
    expect(cn("text-caption text-muted-foreground", "text-foreground")).toBe("text-caption text-foreground");
    expect(cn("text-sm", "text-section")).toBe("text-section");
    expect(cn("text-title", "md:text-title-lg")).toBe("text-title md:text-title-lg");
  });
});

describe("Rule 5 corner sizes", () => {
  it("names 8 px for controls and 12 px for cards", () => {
    expect(ext.borderRadius).toMatchObject({ control: "0.5rem", card: "0.75rem" });
  });

  it("cn() lets a later corner size win", () => {
    expect(cn("rounded-md", "rounded-card")).toBe("rounded-card");
    expect(cn("rounded-control", "rounded-full")).toBe("rounded-full");
  });
});

describe("Rule 2 button types", () => {
  it("Primary is the one blue fill", () => {
    expect(buttonVariants({ variant: "brand" })).toContain("bg-brand");
  });

  it("Secondary is white with a border and navy text", () => {
    const c = buttonVariants({ variant: "outline" });
    expect(c).toContain("border");
    expect(c).toContain("bg-background");
  });

  it("Tertiary is blue text with no box", () => {
    const c = buttonVariants({ variant: "tertiary" });
    expect(c).toContain("text-brand-accent");
    expect(c).not.toMatch(/\bbg-(?!transparent)/);
    expect(c).not.toMatch(/\bborder\b/);
  });

  it("Icon has a 44 x 44 tap area and no border", () => {
    const c = buttonVariants({ variant: "ghost", size: "iconTap" });
    expect(c).toContain("h-11");
    expect(c).toContain("w-11");
    expect(c).not.toMatch(/\bborder\b/);
  });
});

/**
 * Downloads on the teacher site (TEACHER_SITE_SPEC.md Phase 2, owner 2026-12-05):
 * the Teacher Plan gives Word or PDF, unbranded, with the teacher's name and
 * logo; without it, the account's one free paper (+ its key) as a branded PDF.
 */
import { describe, it, expect } from "vitest";
import { asExportAccess, resolveTeacherExportAccess } from "@/lib/teacher/exportAccess";

const base = { isSignedIn: true, isStaff: false, hasTeacherPlan: false, freeDownloadLeft: undefined as boolean | undefined };

describe("resolveTeacherExportAccess", () => {
  it("refuses a signed-out visitor with 401", () => {
    const a = resolveTeacherExportAccess({ ...base, kind: "paper", isSignedIn: false });
    expect(a).toMatchObject({ allowed: false, status: 401 });
  });

  it("gives the plan Word by default, unbranded, with the teacher header", () => {
    for (const kind of ["paper", "key"] as const) {
      const a = resolveTeacherExportAccess({ ...base, kind, hasTeacherPlan: true });
      expect(a).toEqual({ allowed: true, branded: false, format: "docx", teacherHeader: true });
    }
  });

  it("gives the plan a PDF when asked, and ignores anything else asked", () => {
    expect(resolveTeacherExportAccess({ ...base, kind: "paper", hasTeacherPlan: true, requested: "pdf" })).toMatchObject({
      format: "pdf",
      branded: false,
    });
    expect(resolveTeacherExportAccess({ ...base, kind: "paper", hasTeacherPlan: true, requested: "xlsx" })).toMatchObject({
      format: "docx",
    });
  });

  it("treats institute staff like the plan (they test it, and own their papers anyway)", () => {
    expect(resolveTeacherExportAccess({ ...base, kind: "key", isStaff: true })).toMatchObject({
      allowed: true,
      branded: false,
      teacherHeader: true,
    });
  });

  it("gives the one free paper as a branded PDF, without the teacher header, whatever format is asked", () => {
    const a = resolveTeacherExportAccess({ ...base, kind: "paper", freeDownloadLeft: true, requested: "docx" });
    expect(a).toEqual({ allowed: true, branded: true, format: "pdf", free: true, teacherHeader: false });
  });

  it("points to the Teacher Plan once the free paper is used, or when it was not looked up", () => {
    const used = resolveTeacherExportAccess({ ...base, kind: "paper", freeDownloadLeft: false });
    expect(used).toMatchObject({ allowed: false, status: 403 });
    if (!used.allowed) expect(used.message).toMatch(/free paper/i);
    if (!used.allowed) expect(used.message).toMatch(/Teacher Plan/);
    const unknown = resolveTeacherExportAccess({ ...base, kind: "key" });
    expect(unknown).toMatchObject({ allowed: false, status: 403 });
    if (!unknown.allowed) expect(unknown.message).toMatch(/Teacher Plan/);
  });

  it("offers only the paper and the key on the teacher site", () => {
    for (const kind of ["tags", "ppt", "formula", "revision"] as const) {
      const a = resolveTeacherExportAccess({ ...base, kind, hasTeacherPlan: true, freeDownloadLeft: true });
      expect(a).toMatchObject({ allowed: false, status: 403 });
    }
  });
});

describe("asExportAccess", () => {
  it("keeps a refusal as it is", () => {
    const t = resolveTeacherExportAccess({ ...base, kind: "paper", isSignedIn: false });
    expect(asExportAccess(t)).toEqual({ access: t, teacherHeader: false });
  });
  it("marks the free paper free and headerless, so the route claims it", () => {
    const t = resolveTeacherExportAccess({ ...base, kind: "paper", freeDownloadLeft: true });
    expect(asExportAccess(t)).toEqual({ access: { allowed: true, branded: true, format: "pdf", free: true }, teacherHeader: false });
  });
  it("gives the plan an unbranded file in the format it chose, with the header", () => {
    const t = resolveTeacherExportAccess({ ...base, kind: "key", hasTeacherPlan: true, requested: "pdf" });
    expect(asExportAccess(t)).toEqual({ access: { allowed: true, branded: false, format: "pdf" }, teacherHeader: true });
  });
});

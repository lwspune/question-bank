/** A Learn lesson's video (migration 0409): file names, matching, and when Play fills the screen. */
import { describe, expect, it } from "vitest";
import { clock, fillsOnPlay, lessonSurface, MAX_VIDEO_BYTES, parseLessonVideo, parseVideoFileName, secondsPlayed, videoFileName, videoRows, videoUrl } from "@/lib/learn/video";

const A = { id: "aaaaaaaa-0000-4000-8000-000000000001", chapter: "vectors", slug: "dot-product", video: null };
const B = { id: "aaaaaaaa-0000-4000-8000-000000000002", chapter: "vectors", slug: "cross-product", video: null };
const f = (name: string, size = 1000) => ({ name, size });

describe("parseVideoFileName", () => {
  it("reads the lesson from the name, and round-trips", () => {
    expect(parseVideoFileName("vectors__dot-product.mp4")).toEqual({ chapter: "vectors", slug: "dot-product", part: "mp4" });
    expect(parseVideoFileName(videoFileName(B))).toEqual({ chapter: "vectors", slug: "cross-product", part: "mp4" });
  });
  it("ignores a browser's copy number and capitals", () => {
    expect(parseVideoFileName("Vectors__Dot-Product (1).MP4")).toEqual({ chapter: "vectors", slug: "dot-product", part: "mp4" });
  });
  it("refuses anything else", () => {
    for (const n of ["vectors final 2.mp4", "vectors_dot-product.mp4", "vectors__dot-product.mov", "../x__y.mp4", "__a.mp4"]) expect(parseVideoFileName(n), n).toBeNull();
  });
});

describe("videoRows", () => {
  it("matches each video to its lesson and joins the subtitles of the same name", () => {
    const { rows, ignored } = videoRows([f("vectors__dot-product.mp4"), f("vectors__dot-product.vtt"), f("vectors__cross-product.mp4")], [A, B]);
    expect(rows.map((r) => [r.lessonId, r.captions?.name ?? null, r.problem])).toEqual([
      [A.id, "vectors__dot-product.vtt", null],
      [B.id, null, null],
    ]);
    expect(ignored).toEqual([]);
  });
  it("holds back a file no lesson matches, until one is chosen", () => {
    const files = [f("vectors final 2.mp4")];
    expect(videoRows(files, [A]).rows[0]).toMatchObject({ lessonId: null, problem: "No lesson here has this name" });
    expect(videoRows(files, [A], { "vectors final 2.mp4": A.id }).rows[0]).toMatchObject({ lessonId: A.id, problem: null });
    expect(videoRows(files, [A], { "vectors final 2.mp4": "not-a-lesson" }).rows[0].lessonId).toBeNull();
  });
  it("holds back a second file for the same lesson, an empty one and one over the limit", () => {
    const { rows } = videoRows([f("vectors__dot-product.mp4"), f("vectors__dot-product (1).mp4"), f("vectors__cross-product.mp4", MAX_VIDEO_BYTES + 1), f("x.mp4", 0)], [A, B]);
    expect(rows.map((r) => r.problem)).toEqual([null, "Another file is for the same lesson", "Over 60 MB", "The file is empty"]);
  });
  it("names the files it did not use", () => {
    expect(videoRows([f("notes.pdf"), f("vectors__cross-product.vtt"), f("vectors__dot-product.mp4")], [A, B]).ignored).toEqual(["notes.pdf", "vectors__cross-product.vtt"]);
  });
});

describe("playing", () => {
  it("fills the screen on a phone only", () => {
    expect(fillsOnPlay({ coarse: true, shortSide: 390 })).toBe(true);
    expect(fillsOnPlay({ coarse: true, shortSide: 820 })).toBe(false);
    expect(fillsOnPlay({ coarse: false, shortSide: 500 })).toBe(false);
  });
  it("counts seconds played, not skipped", () => {
    const r = [[0, 30.5], [100, 120]];
    expect(secondsPlayed({ length: 2, start: (i) => r[i][0], end: (i) => r[i][1] })).toBe(50);
  });
  it("writes a clock", () => {
    expect([clock(0), clock(65.9), clock(360), clock(NaN)]).toEqual(["0:00", "1:05", "6:00", "0:00"]);
  });
  it("addresses a file in the public bucket", () => {
    expect(videoUrl({ id: A.id, version: "1767200000000" }, "vtt", "https://x.supabase.co/")).toBe(`https://x.supabase.co/storage/v1/object/public/learn-videos/${A.id}/1767200000000.vtt`);
  });
  it("takes only a real reply as a video", () => {
    expect(parseLessonVideo({ id: A.id, version: "1767200000000", captions: true, seconds: 360 })).toEqual({ id: A.id, version: "1767200000000", captions: true, seconds: 360 });
    for (const bad of [null, {}, { id: "../x", version: "1767200000000", seconds: 1 }, { id: A.id, version: "1", seconds: 1 }]) expect(parseLessonVideo(bad)).toBeNull();
  });
});

describe("lessonSurface", () => {
  it("keeps the slides for a lesson with no video, whatever was chosen", () => {
    expect(lessonSurface({ hasVideo: false, chosen: null, resumes: true })).toBe("slides");
    expect(lessonSurface({ hasVideo: false, chosen: "video", resumes: false })).toBe("slides");
  });
  it("opens a video lesson at its video, or at the questions for a student who answered before", () => {
    expect(lessonSurface({ hasVideo: true, chosen: null, resumes: false })).toBe("video");
    expect(lessonSurface({ hasVideo: true, chosen: null, resumes: true })).toBe("questions");
  });
  it("then follows the student", () => {
    expect(lessonSurface({ hasVideo: true, chosen: "slides", resumes: true })).toBe("slides");
  });
});

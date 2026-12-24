/**
 * Which question page answers for free (owner, 2026-12-24: "landing page
 * free, rest count"): the page a visitor arrived on from outside. Spec for
 * lib/questionPages/freeLanding.
 */
import { describe, it, expect } from "vitest";
import { isFreeLanding } from "@/lib/questionPages/freeLanding";

const PAGE = "/questions/jee-mains/physics/current-electricity/find-the-resistance-0dd891b1";
const HOST = "www.pyqvault.com";

describe("isFreeLanding", () => {
  it("is free when the visitor arrived on this page from outside (ChatGPT, Bing) or typed it", () => {
    expect(isFreeLanding({ loadedPath: PAGE, currentPath: PAGE, referrer: "https://chatgpt.com/", host: HOST })).toBe(true);
    expect(isFreeLanding({ loadedPath: PAGE, currentPath: PAGE, referrer: "https://www.bing.com/search?q=x", host: HOST })).toBe(true);
    expect(isFreeLanding({ loadedPath: PAGE, currentPath: PAGE, referrer: "", host: HOST })).toBe(true);
  });

  it("is free on a reload of that page", () => {
    expect(isFreeLanding({ loadedPath: `${PAGE}?x=1`, currentPath: PAGE, referrer: "https://chatgpt.com/", host: HOST })).toBe(true);
  });

  it("counts a page reached by a click inside the site (Next question, a chapter page)", () => {
    // Next's links change the page without a reload: the loaded page is the first one.
    expect(isFreeLanding({ loadedPath: "/questions/jee-mains/physics/current-electricity", currentPath: PAGE, referrer: "https://chatgpt.com/", host: HOST })).toBe(false);
    expect(isFreeLanding({ loadedPath: "/questions/jee-mains/physics/current-electricity/other-11111111", currentPath: PAGE, referrer: "", host: HOST })).toBe(false);
  });

  it("counts a page opened in a new tab from our own site", () => {
    expect(isFreeLanding({ loadedPath: PAGE, currentPath: PAGE, referrer: `https://${HOST}/questions/jee-mains/physics/current-electricity`, host: HOST })).toBe(false);
  });

  it("is not free when the browser cannot say which page it loaded", () => {
    expect(isFreeLanding({ loadedPath: null, currentPath: PAGE, referrer: "https://chatgpt.com/", host: HOST })).toBe(false);
  });

  it("reads a bad referrer as no referrer, never as our own site", () => {
    expect(isFreeLanding({ loadedPath: PAGE, currentPath: PAGE, referrer: "not a url", host: HOST })).toBe(true);
  });
});

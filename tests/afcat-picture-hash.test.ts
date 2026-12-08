import { describe, it, expect } from "vitest";
import { contentHash } from "../src/lib/upload/hash";
import { pictureHashStem, duplicateHashes } from "../scripts/afcat/lib";

// A Group E chapter prints one stem ("Find the odd one.") over every picture and
// its options are the picture's own labels ("Figure (a)" .. "Figure (d)"). Hashed
// on text alone, 73 Figure Classification rows make 4 hashes, and the commit's
// dedup would keep 4 rows and silently drop 69. The picture is the question, so
// it goes into the hash (MHT-CET's optionFigures rows do the same).
describe("picture rows hash on their picture", () => {
  const opts = ["Figure (a)", "Figure (b)", "Figure (c)", "Figure (d)"];

  it("two rows with the same stem, options and answer but different pictures hash apart", () => {
    const a = contentHash(pictureHashStem("Find the odd one.", Buffer.from("picture one")), opts, "B");
    const b = contentHash(pictureHashStem("Find the odd one.", Buffer.from("picture two")), opts, "B");
    expect(a).not.toBe(b);
  });

  it("the same picture always gives the same hash, so a re-run never duplicates a row", () => {
    const pic = Buffer.from("picture one");
    expect(pictureHashStem("Find the odd one.", pic)).toBe(pictureHashStem("Find the odd one.", pic));
  });

  it("keeps the stem text in the hash input", () => {
    const pic = Buffer.from("picture one");
    expect(pictureHashStem("Find the odd one.", pic).startsWith("Find the odd one.")).toBe(true);
    expect(pictureHashStem("Find the odd one.", pic)).not.toBe(pictureHashStem("Choose the correct option.", pic));
  });
});

describe("duplicateHashes", () => {
  it("names every group of rows that share a hash", () => {
    const rows = [
      { questionNumber: "01-1", contentHash: "h1" },
      { questionNumber: "01-2", contentHash: "h2" },
      { questionNumber: "01-3", contentHash: "h1" },
      { questionNumber: "02-1", contentHash: "h1" },
    ];
    expect(duplicateHashes(rows)).toEqual([["01-1", "01-3", "02-1"]]);
  });

  it("is empty when every hash is distinct", () => {
    expect(duplicateHashes([{ questionNumber: "01-1", contentHash: "h1" }, { questionNumber: "01-2", contentHash: "h2" }])).toEqual([]);
  });
});

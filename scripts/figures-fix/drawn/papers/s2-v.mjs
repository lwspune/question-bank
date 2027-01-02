import { writeFileSync } from "node:fs";
const note = {
  2040: "CHECK: the compass nearest the N end (upper right) is printed with its needle head pointing down-left, towards the magnet, against its own N label above it and the solution's step (north points away from N). Drawn as printed.",
  2034: "CHECK: the book marks i between the reflected ray and the normal and r between the incident ray and the normal (swapped). Drawn as printed; the solution does not use i or r.",
  2035: "CHECK: in the lower drawing (ii) i and r are swapped in the book, as in 2034. Drawn as printed.",
  2047: "CHECK: the drawing shows the needle turned towards West (and current towards North), but the stored solution says it is deflected towards the east, and towards the west when reversed. The drawing and the right-hand rule give west, then east.",
};
const v = [];
for (let i = 2024; i <= 2047; i++) v.push({ i, action: "draw", kind: i <= 2039 ? "ray" : i === 2042 || i === 2047 ? "circuit" : i === 2044 ? "apparatus" : "other", complicated: i === 2045, differs: "", note: note[i] ?? "" });
writeFileSync("C:/Users/vilas/AppData/Local/Temp/claude/s/042107186948/scratchpad/b3/verdicts-2.json", JSON.stringify(v, null, 1));

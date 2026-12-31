/** The slugs that start with a prefix, for page.tsx and walk.ts: npx tsx scripts/lessons/slugs.ts nda-lines- */
import { LESSON_OPENERS, LESSON_SESSIONS } from "../../src/lib/lessons/registry";

const start = process.argv[2] ?? "";
console.log([...LESSON_OPENERS, ...LESSON_SESSIONS].filter((s) => s.slug.startsWith(start)).map((s) => s.slug).join(" "));

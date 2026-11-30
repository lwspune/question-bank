// TRIAL ONLY (CLOUDFLARE_MOVE_SPEC.md Phase 1 -> Phase 2 scope). Never part of a real deploy.
//
//   node scripts/deploy/stub-notes-content.mjs <dir> [<dir> ...] [--dry]
//
// Blanks the notes TEXT out of an already-built Next server, so one trial run can measure what
// the Worker weighs, and how long it takes to start, once the notes content no longer ships
// inside the code. It answers "is Phase 2 worth doing" before Phase 2 is written.
//
// What it does: in every built .js file under the given folders, find the webpack modules that
// hold notes data (an object key such as `oneLineDefinition:` followed by a string) and replace
// each long string in them with "". Short strings (slugs, titles, ids) and all code stay, so
// the registry, the nav and the sitemaps keep their shape; notes pages render with empty text.
//
// STUB_MODE=drop (the default) goes further and replaces each whole content module with a
// stand-in that answers every read with an empty value: the closest size match to Phase 2,
// where the content modules leave the bundle altogether. STUB_MODE=blank keeps the modules and
// blanks only their long strings.
//
// Safety: a file is rewritten only if the result still parses; otherwise it is left as built
// and counted. Prints one summary line per run.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "acorn";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const dirs = args.filter((a) => !a.startsWith("--"));
const MODE = process.env.STUB_MODE === "blank" ? "blank" : "drop";
// A module whose every export reads as "empty": callable, iterable (no items), "" as text.
const STAND_IN =
  'function(e){e.exports=(globalThis.__pvStub??=(()=>{const h={get:(t,k)=>k===Symbol.iterator?function*(){}:' +
  'k===Symbol.toPrimitive?()=>"":k==="then"||k==="$typeof"?void 0:k==="length"?0:k==="toJSON"?()=>null:' +
  'k==="__esModule"?true:p,apply:()=>p,has:()=>false,ownKeys:()=>[]};const p=new Proxy(()=>{},h);return p})())}';
const KEEP_UP_TO = Number(process.env.STUB_KEEP_UP_TO ?? 48); // characters; longer strings in a content module are blanked

// A notes data module defines these keys with string values. Code that only READS them
// (`note.whyItMatters`) has no `key: "..."` and is left alone.
const DATA_KEY = /\b(?:oneLineDefinition|whyItMatters)\s*:\s*["'`]/;
const GALLERY_KEY = /\bsubtopicTitle\s*:\s*["'`]/;
const GALLERY_KEY_2 = /\bconceptName\s*:\s*["'`]/;
const isContent = (src) => DATA_KEY.test(src) || (GALLERY_KEY.test(src) && GALLERY_KEY_2.test(src));

function walkFiles(dir, out) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walkFiles(p, out);
    else if (name.endsWith(".js") && !name.endsWith("_client-reference-manifest.js")) out.push(p);
  }
  return out;
}

// Depth-first walk without recursion limits biting on long member chains.
function visit(root, fn) {
  const stack = [[root, null, null]];
  while (stack.length) {
    const [node, parent, key] = stack.pop();
    if (fn(node, parent, key) === false) continue;
    for (const k in node) {
      if (k === "start" || k === "end" || k === "type" || k === "loc") continue;
      const v = node[k];
      if (Array.isArray(v)) {
        for (let i = v.length - 1; i >= 0; i--) if (v[i] && typeof v[i].type === "string") stack.push([v[i], node, k]);
      } else if (v && typeof v.type === "string") {
        stack.push([v, node, k]);
      }
    }
  }
}

const isFn = (n) => n && (n.type === "ArrowFunctionExpression" || n.type === "FunctionExpression");

// A webpack module map: an object whose every property is `<id>: function`.
function isModuleMap(node) {
  if (node.type !== "ObjectExpression" || node.properties.length === 0) return false;
  return node.properties.every(
    (p) => p.type === "Property" && !p.computed && p.key.type === "Literal" && isFn(p.value) && p.value.params.length <= 3,
  );
}

function stubFile(text) {
  const ast = parse(text, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true });
  const edits = []; // [start, end]
  let modules = 0;
  visit(ast, (node) => {
    if (!isModuleMap(node)) return true;
    for (const prop of node.properties) {
      const src = text.slice(prop.value.start, prop.value.end);
      if (!isContent(src)) continue;
      modules++;
      if (MODE === "drop") {
        edits.push([prop.value.start, prop.value.end, STAND_IN]);
        continue;
      }
      visit(prop.value, (n, parent, key) => {
        // Keep keys, and never touch directives or tagged templates.
        if (parent && parent.type === "Property" && key === "key") return false;
        if (n.type === "TaggedTemplateExpression") return false;
        if (n.type === "Literal" && typeof n.value === "string") {
          if (parent && parent.type === "ExpressionStatement") return false; // "use strict"
          if (n.end - n.start - 2 > KEEP_UP_TO) edits.push([n.start, n.end]);
          return false;
        }
        if (n.type === "TemplateLiteral") {
          if (n.expressions.length === 0 && n.end - n.start - 2 > KEEP_UP_TO) edits.push([n.start, n.end]);
          return n.expressions.length > 0;
        }
        return true;
      });
    }
    return false; // a module map inside a module map does not occur
  });
  if (edits.length === 0) return { out: text, modules, strings: 0 };
  edits.sort((a, b) => a[0] - b[0]);
  const parts = [];
  let at = 0;
  for (const [s, e, withText] of edits) {
    if (s < at) continue;
    parts.push(text.slice(at, s), withText ?? '""');
    at = e;
  }
  parts.push(text.slice(at));
  const out = parts.join("");
  parse(out, { ecmaVersion: "latest", sourceType: "script", allowReturnOutsideFunction: true }); // must still parse
  return { out, modules, strings: edits.length };
}

let files = 0, touched = 0, kept = 0, failed = 0, before = 0, after = 0, modules = 0, strings = 0;
const failures = [];
for (const dir of dirs) {
  if (!existsSync(dir)) {
    console.log(`(no folder ${dir})`);
    continue;
  }
  for (const f of walkFiles(dir, [])) {
    files++;
    const buf = readFileSync(f);
    before += buf.length;
    const text = buf.toString("utf8");
    if (!isContent(text)) {
      after += buf.length;
      kept++;
      continue;
    }
    try {
      const r = stubFile(text);
      const outLen = Buffer.byteLength(r.out);
      after += outLen;
      modules += r.modules;
      strings += r.strings;
      if (r.strings > 0) {
        touched++;
        if (!dry) writeFileSync(f, r.out);
      } else kept++;
    } catch (e) {
      failed++;
      after += buf.length;
      if (failures.length < 10) failures.push(`${f}: ${String(e && e.message).slice(0, 120)}`);
    }
  }
}
const mb = (n) => (n / 1e6).toFixed(1) + " MB";
console.log(
  `stub-notes-content [${MODE}]${dry ? " (dry)" : ""}: ${files} files, ${touched} rewritten, ${failed} left as built (did not parse); ` +
    `${modules} content modules, ${strings} edits; ${mb(before)} -> ${mb(after)} (saved ${mb(before - after)})`,
);
for (const f of failures) console.log("  left as built: " + f);

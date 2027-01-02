/**
 * What the school computers work from (migration 0410, README.md here).
 *
 *   npm run video:work -- program --from=<engine folder>                       the program's newest files
 *   npm run video:work -- lessons <chapter> <lesson>... --from=<engine folder> checked lessons, onto the list
 *
 * A lesson added here is drawn and goes LIVE by itself: only add one whose pictures and voice were
 * checked. DRY RUN by default; `--apply` writes, `--target=test` writes to the test project.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

const BUCKET = "video-work";
/** What the engine needs on a computer that only draws: no voices, no scripts. */
const ENGINE = ["player.html", "render.mjs", "space.js", "figure.js", "geometry.js", "lights.js", "inter.woff2", "mark-256.webp"];

const args = process.argv.slice(2);
const flag = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const [what, chapter, ...slugs] = args.filter((a) => !a.startsWith("--"));
const from = flag("from");
const target = flag("target") ?? "prod";
const apply = args.includes("--apply");
if (!from || !["prod", "test"].includes(target) || !(what === "program" || (what === "lessons" && chapter && slugs.length > 0))) {
  console.error("usage: npm run video:work -- program|lessons [<chapter> <lesson>...] --from=<engine folder> [--target=test] [--apply]");
  process.exit(1);
}

config({ path: join(process.cwd(), target === "test" ? ".env.test.local" : ".env.local"), override: true, quiet: true });
const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`Supabase settings for ${target} are missing.`);
const db = createClient(url, key, { auth: { persistSession: false } });
const copy = (a: string, b: string) => cpSync(a, b, { recursive: true, preserveTimestamps: true });
const mb = (bytes: number) => `${(bytes / 1e6).toFixed(1)} MB`;

async function put(path: string, body: Buffer, contentType: string) {
  const { error } = await db.storage.from(BUCKET).upload(path, body, { contentType, upsert: true });
  if (error) throw new Error(`uploading ${path}: ${error.message}`);
}

type Entry = { name: string; sha256: string; content: string };

async function program(engine: string) {
  const boot = readFileSync(join(process.cwd(), "scripts/video-computers/boot.mjs"));
  const tmp = mkdtempSync(join(tmpdir(), "video-program-"));
  try {
    const zip = (name: string, fill: (dir: string) => void) => {
      const dir = join(tmp, name);
      mkdirSync(dir);
      fill(dir);
      const file = join(tmp, `${name}.zip`);
      const inside = readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((f) => statSync(join(dir, f)).isFile()).sort();
      execFileSync("C:/Windows/System32/tar.exe", ["-a", "-cf", file, "-C", dir, ...inside]);
      // A zip holds dates, so its own hash moves each time: what is inside says whether it is new.
      const content = createHash("sha256");
      for (const f of inside) content.update(f).update(readFileSync(join(dir, f)));
      return { name: `${name}.zip`, body: readFileSync(file), content: content.digest("hex") };
    };
    const files = [
      zip("node", (d) => copy(process.execPath, join(d, "node.exe"))),
      zip("ffmpeg", (d) => copy(join(engine, "node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe"), join(d, "ffmpeg.exe"))),
      zip("engine", (d) => {
        for (const f of ENGINE) copy(join(engine, "engine", f), join(d, "engine", f));
        copy(join(engine, "vtt.mjs"), join(d, "vtt.mjs"));
        for (const m of ["playwright", "playwright-core"]) copy(join(engine, "node_modules", m), join(d, "node_modules", m));
      }),
      { name: "boot.mjs", body: boot, content: createHash("sha256").update(boot).digest("hex") },
    ].map((f) => ({ ...f, sha256: createHash("sha256").update(f.body).digest("hex") }));
    const { data: now, error: unread } = await db.from("video_work").select("files").single();
    if (unread) throw new Error(unread.message);
    // A file that did not change keeps its address, so 26 computers do not fetch it again.
    const entries = files.map((f) => (now.files as Entry[]).find((o) => o.name === f.name && o.content === f.content) ?? { name: f.name, sha256: f.sha256, content: f.content });
    const fresh = files.filter((f) => entries.some((e) => e.sha256 === f.sha256));
    for (const f of files) console.log(`  ${f.name}  ${mb(f.body.length)}  ${fresh.includes(f) ? "new" : "as before"}`);
    if (!apply) return;
    for (const f of fresh) await put(`program/${f.sha256}/${f.name}`, f.body, f.name.endsWith(".zip") ? "application/zip" : "text/javascript");
    const { error } = await db.from("video_work").update({ files: entries }).eq("only_row", true);
    if (error) throw new Error(error.message);
    console.log("Every computer takes it before its next lesson.");
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

async function lessons(engine: string) {
  const { data, error } = await db.from("learn_concepts").select("id, slug, title, position, status, learn_chapters!inner(slug)").eq("learn_chapters.slug", chapter).in("slug", slugs);
  if (error) throw new Error(error.message);
  for (const slug of slugs) {
    const lesson = data.find((l) => l.slug === slug);
    const [timed, voice] = ["timed.json", "narration.wav"].map((f) => join(engine, "work", slug, f));
    if (!lesson || lesson.status !== "approved") throw new Error(`${chapter}/${slug}: no such lesson on ${target}`);
    if (!existsSync(timed) || !existsSync(voice)) throw new Error(`${slug}: no ${timed} or ${voice}`);
    const seconds = (JSON.parse(readFileSync(timed, "utf8")) as { duration: number }).duration;
    console.log(`  ${slug}: ${lesson.title}, ${Math.round(seconds)} seconds, ${mb(statSync(voice).size)}`);
    if (!apply) continue;
    const version = String(Date.now());
    await put(`lessons/${lesson.id}/${version}.json`, readFileSync(timed), "application/json");
    await put(`lessons/${lesson.id}/${version}.wav`, readFileSync(voice), "audio/wav");
    const { error: e } = await db.rpc("video_job_add", { p_lesson: lesson.id, p_package: version, p_seconds: seconds, p_position: lesson.position });
    if (e) throw new Error(`${slug}: ${e.message}`);
  }
}

async function main() {
  console.log(`${what}, ${target} (${new URL(url as string).hostname})`);
  await (what === "program" ? program(from as string) : lessons(from as string));
  if (!apply) console.log("Dry run: nothing written. Add --apply.");
}
main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});

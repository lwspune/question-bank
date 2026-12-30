/**
 * Writes the notes content files from the `.ts` source, and checks them (CLOUDFLARE_MOVE_SPEC.md
 * Phase 2). Build and test side only: scripts/notes/gen-content-files.ts and the tests use it; the
 * site reads the files through src/lib/notes/contentFiles.ts. Why the files exist: that module.
 *
 * Alongside the chapter files, `_manifest.json` lists each file with its size and hash, so a
 * missing, changed or stray file is found before a deploy rather than by a visitor.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";
import { contentFileName, serializeChapterContent, type ChapterContent } from "./contentFiles";
import type { NotesLang } from "./translation";

export const MANIFEST_NAME = "_manifest.json";

export type ContentManifest = {
  about: string;
  count: number;
  files: Record<string, { bytes: number; sha256: string }>;
};

/** `lang` only on a chapter in a second language (translationSource.ts loadAllTranslations). */
export type ChapterForFiles = ChapterContent & { subjectRoute: string; chapterSlug: string; lang?: NotesLang };

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

/** Every chapter's file text, by file name, and the manifest. Throws if two chapters share a file. */
export function buildContentFiles(chapters: readonly ChapterForFiles[]): { files: Map<string, string>; manifest: ContentManifest } {
  const files = new Map<string, string>();
  for (const c of chapters) {
    const name = contentFileName(c.subjectRoute, c.chapterSlug, c.lang);
    if (files.has(name)) throw new Error(`notes content ${name}: two chapters would write it twice`);
    files.set(name, serializeChapterContent({ chapter: c.chapter, notes: c.notes }));
  }
  return {
    files,
    manifest: manifestOf(files, "Written by `npm run notes:content-files` from src/lib/notes/chapters.ts. Do not edit. Why: src/lib/notes/contentFiles.ts."),
  };
}

/** The manifest of a set of files: each name with its size and sha256, sorted by name. */
export function manifestOf(files: ReadonlyMap<string, string>, about: string): ContentManifest {
  const entries = [...files].map(([name, text]): [string, { bytes: number; sha256: string }] => [name, { bytes: Buffer.byteLength(text), sha256: sha256(text) }]);
  entries.sort((a, b) => a[0].localeCompare(b[0]));
  return { about, count: entries.length, files: Object.fromEntries(entries) };
}

/** What is wrong with the files on disk against a manifest, sorted; empty when they match. */
export function verifyContentFiles(manifest: ContentManifest, read: (fileName: string) => string | null, present: readonly string[]): string[] {
  const problems: string[] = [];
  for (const name of present) if (!(name in manifest.files)) problems.push(`${name}: not in the manifest`);
  for (const [name, want] of Object.entries(manifest.files)) {
    const text = read(name);
    if (text === null) problems.push(`${name}: missing`);
    else if (Buffer.byteLength(text) !== want.bytes || sha256(text) !== want.sha256) problems.push(`${name}: differs from the manifest`);
  }
  return problems.sort();
}

/** Replaces `dir` with a fresh set of files and their manifest. */
export function writeContentFiles(chapters: readonly ChapterForFiles[], dir: string): { manifest: ContentManifest; bytes: number } {
  const { files, manifest } = buildContentFiles(chapters);
  rmSync(dir, { recursive: true, force: true });
  let bytes = 0;
  for (const [name, text] of files) {
    const p = path.join(dir, name);
    mkdirSync(path.dirname(p), { recursive: true });
    writeFileSync(p, text);
    bytes += Buffer.byteLength(text);
  }
  writeFileSync(path.join(dir, MANIFEST_NAME), JSON.stringify(manifest, null, 2) + "\n");
  return { manifest, bytes };
}

/** Every chapter file under `dir` (not the manifest), as names relative to it with forward slashes. */
export function listContentFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const subject of readdirSync(dir)) {
    const sp = path.join(dir, subject);
    if (!statSync(sp).isDirectory()) continue;
    for (const f of readdirSync(sp)) if (f.endsWith(".json")) out.push(`${subject}/${f}`);
  }
  return out.sort();
}

/** Reads a file under `dir` synchronously; null when it does not exist. */
export function readContentFileSync(dir: string, fileName: string): string | null {
  const p = path.join(dir, fileName);
  return existsSync(p) ? readFileSync(p, "utf8") : null;
}

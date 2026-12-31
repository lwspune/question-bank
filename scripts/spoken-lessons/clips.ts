/**
 * A spoken lesson's script as the short clips the voice records. Pure.
 * Spec: tests/spoken-lessons.test.ts. How to use: README.md.
 */

/** [key, the words the voice says, the caption on screen, picture step] */
export type SpokenLine = [string, string, string, number];
/** [option, is it right, key, the spoken reply, its caption, the slip named at the end] */
export type SpokenOption = [string, boolean, string, string, string, string?];
export type SpokenScene = { id: string; lines: SpokenLine[]; ask?: { options: SpokenOption[] } };
/** A line in another voice, already cut into clips; the English checker cannot hear it. */
export type VoiceSample = { key: string; voice: string; clips: string[] };
export type Clip = { key: string; text: string; voice: string; check: boolean };

export const LESSON_VOICE = "Mary";
/** The voice model mumbles on long lines. */
const MAX_WORDS = 18;

export function splitClips(text: string): string[] {
  const out: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])\s+/)) {
    const joined = out.length ? `${out[out.length - 1]} ${sentence}` : sentence;
    if (out.length && joined.split(/\s+/).length <= MAX_WORDS) out[out.length - 1] = joined;
    else out.push(sentence);
  }
  return out;
}

export function clipsOf(scenes: SpokenScene[], samples: VoiceSample[] = []): Clip[] {
  const lines = scenes.flatMap((s) => [
    ...s.lines.map(([key, say]) => ({ key, say })),
    ...(s.ask?.options ?? []).map(([, , key, say]) => ({ key, say })),
  ]);
  const seen = new Set<string>();
  for (const key of [...lines, ...samples].map((l) => l.key)) {
    if (seen.has(key)) throw new Error(`the key "${key}" is used twice`);
    seen.add(key);
  }
  return [
    ...lines.flatMap((l) => splitClips(l.say).map((text, n) => ({ key: `${l.key}_${n}`, text, voice: LESSON_VOICE, check: true }))),
    ...samples.flatMap((s) => s.clips.map((text, n) => ({ key: `${s.key}_${n}`, text, voice: s.voice, check: false }))),
  ];
}

/** The lines a student hears who answers everything right: the lesson's talking time. */
export function mainPath(scenes: SpokenScene[]): string[] {
  return scenes.flatMap((s) => [...s.lines.map((l) => l[0]), ...(s.ask?.options ?? []).filter((o) => o[1]).slice(0, 1).map((o) => o[2])]);
}

/** Recorded clips that no longer match the script. */
export function staleClips(old: Clip[], now: Clip[]): string[] {
  const next = new Map(now.map((c) => [c.key, c]));
  return old.filter((c) => next.get(c.key)?.text !== c.text || next.get(c.key)?.voice !== c.voice).map((c) => c.key);
}

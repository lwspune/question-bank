/**
 * Pure helpers for starting the PDF printer's browser (see ./printPdf.ts).
 *
 * WHY (2026-10-07): from 2026-10-06 every PDF download failed in production
 * with "browser did not start". The printer waited only for the
 * `DevToolsActivePort` file, which Edge writes on Windows; the headless shell
 * that runs on Vercel announces its port on its error output instead, the
 * "DevTools listening on" line Puppeteer reads. The browser's output was thrown
 * away, so the log could not tell that apart from a crash. The printer now
 * reads the output, and a failure carries the browser's last lines.
 */

const LISTENING = /DevTools listening on ws:\/\/[^\s/]+:(\d+)\//;

/** The DevTools port from the browser's output, or null until the line arrives. */
export function devToolsPortFromOutput(output: string): string | null {
  return LISTENING.exec(output)?.[1] ?? null;
}

/** Keeps the newest `max` characters of the browser's output. */
export function appendTail(prev: string, chunk: string, max: number): string {
  const all = prev + chunk;
  return all.length > max ? all.slice(all.length - max) : all;
}

/**
 * The error for a browser that never became reachable. A crash by signal has
 * no exit code, so it is named separately; otherwise it would read as a slow
 * start.
 */
export function browserStartFailure(state: {
  exitCode: number | null;
  signal: string | null;
  output: string;
}): Error {
  const what =
    state.exitCode !== null
      ? `browser exited (code ${state.exitCode})`
      : state.signal
        ? `browser crashed (${state.signal})`
        : "browser did not start";
  const lines = state.output
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(-6);
  return new Error(lines.length > 0 ? `${what}: ${lines.join(" | ")}` : what);
}

/**
 * The flags the printer starts its browser with: the platform's own first
 * (the headless shell's, or Edge's), then ours, then a blank page.
 *
 * `--disable-dev-shm-usage` (2026-10-07): Vercel's functions have no /dev/shm,
 * and Chrome keeps shared memory there by default, so every print died with
 * "Creating shared memory in /dev/shm ... failed" (SIGTRAP). The flag moves it
 * to the temp folder. Puppeteer adds it by default; a raw spawn must say it.
 */
export function printBrowserArgs(platformArgs: string[], profile: string): string[] {
  return [
    ...platformArgs,
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--no-first-run",
    "--hide-scrollbars",
    "--remote-debugging-port=0",
    "--allow-file-access-from-files",
    `--user-data-dir=${profile}`,
    "about:blank",
  ];
}

/**
 * How to stop the printer's browser so its profile can be deleted.
 *
 * WHY (2026-11-29): 363 print profiles (12.1 GB) had piled up in the local temp
 * folder. On Windows `proc.kill()` ends only the browser's main process; the
 * helper processes it started keep the profile locked, so the clean-up's
 * delete failed every time and gave up without a word. `taskkill /T` ends the
 * whole tree. Elsewhere (Vercel) the ordinary kill is enough, and null says so.
 */
export function stopBrowserCommand(
  pid: number | undefined,
  platform: NodeJS.Platform
): { command: string; args: string[] } | null {
  if (platform !== "win32" || pid === undefined) return null;
  return { command: "taskkill", args: ["/PID", String(pid), "/T", "/F"] };
}

/** Every print profile folder starts with this, so a leftover can be told apart. */
export const PROFILE_PREFIX = "pv-pdf-";
const STALE_MS = 60 * 60 * 1000;

/**
 * The print profiles in the temp folder that a print left behind: older than an
 * hour, so a print running now (one at a time, 45 s at most) is never named.
 */
export function staleProfileDirs(
  entries: { name: string; mtimeMs: number }[],
  nowMs: number
): string[] {
  return entries
    .filter((e) => e.name.startsWith(PROFILE_PREFIX) && nowMs - e.mtimeMs > STALE_MS)
    .map((e) => e.name);
}

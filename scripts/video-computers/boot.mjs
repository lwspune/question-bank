/**
 * The program on a school computer (README.md here). run.cmd starts it again each time it ends, so
 * one run = bring the program up to date, take one lesson, draw it, put it live. Nothing is kept in
 * memory between runs: a computer switched off at any moment carries on from its saved pieces.
 *
 *   node boot.mjs install <site> <key>   first time: remember the key, start with Windows
 *   node boot.mjs                        one round
 *
 * Exit 9 = stop for good (switched off, used elsewhere, already running). Plain Node, no packages:
 * this file arrives alone.
 */
import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const at = (...p) => path.join(DIR, ...p);
const STARTUP = path.join(process.env.APPDATA ?? DIR, "Microsoft/Windows/Start Menu/Programs/Startup/PYQ Vault videos.cmd");
const STOP = 9;
const PORT = 47613; // held while running, so a second copy on this computer ends at once
const BEAT_MS = 60_000;
const IDLE_MS = 120_000;
const MIN_DISK = 1.5e9;

const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const clock = () => new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
const say = (s) => console.log(`${clock()}  ${s}`);
const readJson = (file, otherwise) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return otherwise;
  }
};

if (process.argv[2] === "install") {
  const [site, key] = process.argv.slice(3);
  fs.writeFileSync(at("settings.json"), JSON.stringify({ site, key }));
  fs.writeFileSync(
    at("run.cmd"),
    ["@echo off", "title PYQ Vault videos", 'cd /d "%~dp0"', ":again", '"%~dp0node.exe" boot.mjs', `if %errorlevel%==${STOP} goto stop`, "ping -n 6 127.0.0.1 >nul", "goto again", ":stop", "echo.", "echo You can close this window.", "pause >nul", "exit", ""].join("\r\n"),
  );
  // With Windows, out of the way in the taskbar. The variable, not the path: a Windows name in Hindi would garble. A school that forbids this still gets its videos today.
  try {
    fs.writeFileSync(STARTUP, '@start "" /min "%LOCALAPPDATA%\\PYQVaultVideos\\run.cmd"\r\n');
  } catch (e) {
    say(`Windows did not allow starting by itself (${e.code}). After a restart, open the downloaded file again.`);
  }
  process.exit(0);
}

/** An answer from the site that this computer must obey: no more tries. */
class Refused extends Error {}
/** The internet or the site is down: wait, then go round again. The lesson is not to blame. */
class NoAnswer extends Error {}

const settings = readJson(at("settings.json"), {});
const headers = { "x-computer-key": settings.key ?? "" };
const machine = createHash("sha256").update(`${windowsId()}|${os.hostname()}`).digest("base64url");

function windowsId() {
  const out = execFileSync("reg", ["query", "HKLM\\SOFTWARE\\Microsoft\\Cryptography", "/v", "MachineGuid"], { encoding: "utf8", windowsHide: true });
  return /REG_SZ\s+(\S+)/.exec(out)?.[1] ?? "";
}

async function ask(body, tries = 4) {
  for (let n = 1; ; n++) {
    let why;
    try {
      const res = await fetch(`${settings.site}/api/video-computers`, {
        method: "POST",
        headers: { ...headers, "content-type": "application/json" },
        body: JSON.stringify({ machine, ...body }),
        signal: AbortSignal.timeout(30_000),
      });
      const reply = await res.json().catch(() => null);
      if (reply?.ok) return reply.data;
      if (reply && [401, 403, 410].includes(res.status)) throw new Refused(reply.error);
      if (reply && res.status === 409) throw new Lost(reply.error);
      why = reply?.error ?? `The site answered ${res.status}.`;
    } catch (e) {
      if (e instanceof Refused || e instanceof Lost) throw e;
      why = e.message;
    }
    if (n >= tries) throw new NoAnswer(why);
    await sleep(n * 5000);
  }
}
/** The lesson is another computer's now, or its text changed. */
class Lost extends Error {}

async function download(url, file, withKey) {
  for (let n = 1; ; n++) {
    try {
      const res = await fetch(url, { headers: withKey ? headers : {}, signal: AbortSignal.timeout(20 * 60_000) });
      if (!res.ok) throw new Error(`${res.status} for ${path.basename(file)}`);
      await pipeline(res.body, fs.createWriteStream(`${file}.part`));
      fs.renameSync(`${file}.part`, file);
      return;
    } catch (e) {
      if (n >= 4) throw new NoAnswer(e.message);
      await sleep(n * 5000);
    }
  }
}

const sha256 = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");

/** The program's newest files. True when this file itself changed: the next round runs the new one. */
async function update(files) {
  const have = readJson(at("have.json"), {});
  for (const f of files) {
    if (f.name === "node.zip" || have[f.name] === f.sha256) continue; // node.exe is running now; it came with the first download
    if (f.name === "boot.mjs" && sha256(at("boot.mjs")) === f.sha256) continue;
    say(`Getting ${f.name}`);
    const file = at(`new-${f.name}`);
    await download(`${settings.site}/api/video-computers?file=${f.name}`, file, true);
    if (sha256(file) !== f.sha256) throw new NoAnswer(`${f.name} arrived damaged`);
    if (f.name === "boot.mjs") {
      fs.renameSync(file, at("boot.mjs"));
      return true;
    }
    const into = at(path.basename(f.name, ".zip"));
    fs.rmSync(into, { recursive: true, force: true });
    fs.mkdirSync(into);
    execFileSync(path.join(process.env.SystemRoot ?? "C:\\Windows", "System32/tar.exe"), ["-xf", file, "-C", into], { windowsHide: true });
    fs.rmSync(file);
    fs.writeFileSync(at("have.json"), JSON.stringify({ ...have, ...readJson(at("have.json"), {}), [f.name]: f.sha256 }));
  }
  return false;
}

const browser = () =>
  ["Microsoft/Edge/Application/msedge.exe", "Google/Chrome/Application/chrome.exe"]
    .flatMap((exe) => [process.env["ProgramFiles(x86)"], process.env.ProgramFiles, process.env.LOCALAPPDATA].filter(Boolean).map((d) => path.join(d, exe)))
    .find((f) => fs.existsSync(f));

/** Why this computer cannot draw, or null. */
function unfit() {
  if (process.arch !== "x64" || Number(os.release().split(".")[0]) < 10) return "It needs 64-bit Windows 10 or 11.";
  if (!browser()) return "Microsoft Edge was not found.";
  const disk = fs.statfsSync(DIR);
  const free = disk.bavail * disk.bsize;
  return free < MIN_DISK ? `Only ${(free / 1e9).toFixed(1)} GB of disk space is free. It needs 1.5 GB.` : null;
}

const specs = () => `${os.cpus()[0].model.trim()}, ${os.cpus().length} threads, ${Math.round(os.totalmem() / 2 ** 30)} GB memory`;

/** Runs a part of the program. Resolves to what it printed as errors, or null when all went well. */
function run(file, args, env, onLine = () => {}, child = () => {}) {
  return new Promise((ok) => {
    const c = spawn(process.execPath, [file, ...args], { env: { ...process.env, ...env }, windowsHide: true });
    child(c);
    let errors = "";
    c.stdout.on("data", (b) => String(b).split("\n").forEach(onLine));
    c.stderr.on("data", (b) => (errors = (errors + b).slice(-3000)));
    c.on("error", (e) => ok(e.message));
    c.on("close", (code) => ok(code === 0 ? null : errors || `it ended with ${code}`));
  });
}

async function make(job) {
  const ffmpeg = at("ffmpeg/ffmpeg.exe");
  const quiet = (args) => {
    try {
      execFileSync(ffmpeg, args, { stdio: ["ignore", "ignore", "pipe"], windowsHide: true });
      return "";
    } catch (e) {
      return String(e.stderr || e.message);
    }
  };
  const work = at("lesson");
  const mark = path.join(work, "which.json");
  const key = `${job.lesson} ${job.package}`;
  if (readJson(mark, {}).key !== key) {
    fs.rmSync(work, { recursive: true, force: true });
    fs.mkdirSync(work);
    await download(job.timed, path.join(work, "timed.json"));
    await download(job.voice, path.join(work, "narration.wav"));
    fs.writeFileSync(mark, JSON.stringify({ key, spent: 0 }));
  }
  const [timed, voice, mp4, vtt, webp] = ["timed.json", "narration.wav", "video.mp4", "video.vtt", "video.webp"].map((f) => path.join(work, f));

  // Time spent over all the days this lesson took here.
  let since = Date.now();
  const spend = () => {
    const spent = (readJson(mark, {}).spent ?? 0) + (Date.now() - since);
    since = Date.now();
    fs.writeFileSync(mark, JSON.stringify({ key, spent }));
    return Math.round(spent / 1000);
  };

  // The browsers' own temporary files, kept here so a stopped drawing's are cleared too.
  const tmp = at("tmp");
  fs.rmSync(tmp, { recursive: true, force: true, maxRetries: 3 });
  fs.mkdirSync(tmp, { recursive: true });

  let progress = 0;
  let drawing = null;
  let stopped = null;
  const beating = setInterval(async () => {
    spend();
    const go = await ask({ action: "beat", lesson: job.lesson, progress }, 1).catch((e) => (e instanceof Refused ? e : true)); // no internet: carry on drawing
    if (go === true) return;
    stopped = go === false ? "paused" : go;
    // The browsers it opened go with it.
    if (drawing?.pid) spawn("taskkill", ["/T", "/F", "/PID", String(drawing.pid)], { stdio: "ignore", windowsHide: true });
  }, BEAT_MS);
  try {
    const memory = os.totalmem() / 2 ** 30;
    const env = {
      CHROMIUM: browser(),
      FFMPEG: ffmpeg,
      PLAYWRIGHT_FROM: at("engine") + path.sep,
      PIECES: at("pieces"),
      TEMP: tmp,
      TMP: tmp,
      WORKERS: String(Math.max(1, Math.min(7, os.cpus().length - 1, Math.floor(memory / 1.5)))),
    };
    const drew = await run(at("engine/engine/render.mjs"), [timed, voice, mp4], env, (l) => {
      const m = /^(\d+)\/(\d+)/.exec(l);
      if (!m) return;
      progress = Math.min(99, Math.floor((100 * m[1]) / m[2]));
      process.stdout.write(`\r${clock()}  ${progress}% drawn   `);
    }, (c) => (drawing = c));
    drawing = null;
    console.log("");
    if (stopped instanceof Error) throw stopped;
    if (stopped) return say("Paused from the Video computers page.");
    if (drew) return fails(job, `Drawing stopped. ${drew}`);
    const wrote = await run(at("engine/vtt.mjs"), [timed, vtt], {});
    if (wrote) return fails(job, `The subtitles stopped. ${wrote}`);
    const pictured = quiet(["-y", "-v", "error", "-ss", "2.5", "-i", mp4, "-frames:v", "1", "-vf", "scale=1280:-2", "-c:v", "libwebp", "-quality", "85", webp]);
    if (pictured || !fs.existsSync(webp)) return fails(job, `The opening picture failed. ${pictured}`);

    // What must be true before it may go live: the right length, picture and sound, plays to the end.
    const info = quiet(["-hide_banner", "-i", mp4]);
    const d = /Duration: (\d+):(\d+):([\d.]+)/.exec(info);
    const long = d ? d[1] * 3600 + d[2] * 60 + Number(d[3]) : 0;
    if (Math.abs(long - job.seconds) > 0.5) return fails(job, `The video is ${long} seconds long, not ${job.seconds}.`);
    if (!/Video: h264.*1920x1080/.test(info) || !/Audio: aac/.test(info)) return fails(job, "The picture or the sound is missing.");
    const broken = quiet(["-v", "error", "-xerror", "-i", mp4, "-f", "null", "-"]);
    if (broken) return fails(job, `The video does not play to the end. ${broken.slice(0, 500)}`);

    say("Sending the video");
    const { version, uploads } = await ask({ action: "upload", lesson: job.lesson });
    const parts = { mp4: [mp4, "video/mp4"], webp: [webp, "image/webp"], vtt: [vtt, "text/vtt"] };
    for (const { part, url } of uploads) {
      const [file, type] = parts[part];
      const res = await fetch(url, {
        method: "PUT",
        headers: { "content-type": type, "cache-control": "max-age=31536000" },
        body: fs.readFileSync(file),
        signal: AbortSignal.timeout(20 * 60_000),
      }).catch((e) => ({ ok: false, text: async () => e.message }));
      if (!res.ok) throw new NoAnswer(`Sending the ${part} file: ${(await res.text()).slice(0, 200)}`);
    }
    await ask({ action: "finish", lesson: job.lesson, version, seconds: Math.round(long), took: spend() });
  } finally {
    clearInterval(beating);
  }
  fs.rmSync(work, { recursive: true, force: true });
  fs.rmSync(at("pieces"), { recursive: true, force: true });
  say(`"${job.title}" is live.`);
}

async function fails(job, problem) {
  say(problem);
  fs.rmSync(at("lesson"), { recursive: true, force: true });
  await ask({ action: "failed", lesson: job.lesson, problem: problem.slice(0, 1000) });
}

async function round() {
  const problem = unfit();
  const now = await ask({ action: "next", specs: specs(), lesson: false, problem });
  if (problem) {
    say(problem);
    return sleep(10 * 60_000);
  }
  if (await update(now.files)) return;
  const { job, paused, name } = await ask({ action: "next", specs: specs() });
  if (!job) {
    say(`${name}: ${paused ? "paused" : "no lesson to make just now"}. Checking again soon. Please leave this window open.`);
    return sleep(IDLE_MS);
  }
  say(`${name}: making "${job.title}". Please leave this window open.`);
  await make(job);
}

const lock = net.createServer();
lock.once("error", () => {
  say("PYQ Vault videos is already running on this computer.");
  process.exit(STOP);
});
lock.listen(PORT, "127.0.0.1", async () => {
  // Whoever uses this computer comes first. Everything started from here inherits it.
  try {
    os.setPriority(os.constants.priority.PRIORITY_BELOW_NORMAL);
  } catch {
    /* it still works, only less politely */
  }
  // Windows must not go to sleep half way. A school that blocks this still gets its videos.
  spawn(
    "powershell.exe",
    ["-NoProfile", "-Command", `Add-Type -Name P -Namespace W -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint f);'; while (Get-Process -Id ${process.pid} -ErrorAction SilentlyContinue) { [void][W.P]::SetThreadExecutionState([uint32]"0x80000001"); Start-Sleep 30 }`],
    { stdio: "ignore", windowsHide: true },
  )
    .on("error", () => {})
    .unref();
  try {
    await round();
    process.exit(0);
  } catch (e) {
    if (e instanceof Refused) {
      say(e.message);
      fs.rmSync(STARTUP, { force: true });
      process.exit(STOP);
    }
    say(e instanceof NoAnswer ? `No internet, or the site is busy (${e.message}). Trying again in a minute.` : e.message);
    await sleep(e instanceof Lost ? 1000 : 60_000);
    process.exit(0);
  }
});

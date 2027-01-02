/**
 * The Android apps: PYQ Vault in an institute's own name and logo. README.md beside this file.
 *
 *   npm run app:links                       write public/.well-known/assetlinks.json from apps.json
 *   npm run app:build -- --app=lws --icon   draw the icon only, to look at first
 *   npm run app:build -- --app=lws          build and sign Downloads/<name>.apk
 *
 * The signing key, Java and Bubblewrap live OUTSIDE this public repo, in the workshop folder.
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { createReadStream, existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, statfsSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";
import { appStartPath } from "../../src/lib/institute/appStart";
import { type AppsFile, buildAssetLinks, findApp, validateApps } from "./lib";

const HERE = join(process.cwd(), "scripts", "institute-app");
const WORKSHOP = process.env.ANDROID_WORKSHOP ?? join(homedir(), ".pyqvault-android");
const SDK = process.env.ANDROID_HOME ?? join(homedir(), "AppData", "Local", "Android", "Sdk");
const TOOLS = join(SDK, "build-tools", "36.0.0");
const GRADLE = { version: "8.11.1", sha256: "f397b287023acdba1e9f6fc5ea72d22dd63669d59ed4a289a29b1a76eee151c6" };
const FREE_GB_NEEDED = 2;

const log = (line: string) => process.stdout.write(`${line}\n`);
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const run = (cmd: string, args: string[], opts: { cwd?: string; env?: NodeJS.ProcessEnv } = {}) =>
  execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], maxBuffer: 64 << 20, ...opts });

async function sha256(path: string) {
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return hash.digest("hex");
}

/** Gradle by curl and checksum: its own wrapper's download times out on this connection. */
async function fetchGradle(dir: string) {
  mkdirSync(dir, { recursive: true });
  const zip = join(dir, "gradle.zip");
  run("curl", ["-sSfL", "--retry", "3", "--max-time", "240", "-o", zip, `https://services.gradle.org/distributions/gradle-${GRADLE.version}-bin.zip`]);
  if ((await sha256(zip)) !== GRADLE.sha256) throw new Error("the Gradle download does not match its checksum");
  // Windows' own tar: Git Bash puts GNU tar first, which reads "C:" as another computer's name.
  run(join(process.env.SystemRoot ?? "C:\\Windows", "System32", "tar.exe"), ["-xf", zip, "-C", dir]);
  rmSync(zip);
  return join(dir, `gradle-${GRADLE.version}`);
}

/** Bubblewrap reads icons only from a web address, so the art folder is served locally meanwhile. */
async function generateProject(app: ReturnType<typeof findApp>, art: string, project: string) {
  const { TwaManifest, TwaGenerator, ConsoleLog } = createRequire(join(WORKSHOP, "bw", "package.json"))("@bubblewrap/core");
  const server = createServer((req, res) => {
    const name = req.url === "/notify.png" ? "notify.png" : "icon.png";
    res.setHeader("content-type", "image/png").end(readFileSync(join(art, name)));
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  try {
    const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
    const twa = await TwaManifest.fromWebManifest("https://www.pyqvault.com/manifest.webmanifest");
    Object.assign(twa, {
      packageId: app.packageId, name: app.name, launcherName: app.name, startUrl: appStartPath(app.slug),
      appVersionCode: app.versionCode, appVersionName: `1.0.${app.versionCode}`, enableNotifications: true,
      iconUrl: `${base}/icon.png`, maskableIconUrl: `${base}/icon.png`, monochromeIconUrl: `${base}/notify.png`,
    });
    const problem = twa.validate();
    if (problem) throw new Error(problem);
    await new TwaGenerator().createTwaProject(project, twa, new ConsoleLog("bubblewrap"));
  } finally {
    server.close();
    server.closeAllConnections();
  }
  writeFileSync(join(project, "local.properties"), `sdk.dir=${SDK.replaceAll("\\", "/")}\n`);
}

async function main() {
  const list: AppsFile = JSON.parse(readFileSync(join(HERE, "apps.json"), "utf8"));
  const errors = validateApps(list);
  if (errors.length) throw new Error(`apps.json:\n  ${errors.join("\n  ")}`);

  if (process.argv.includes("--links")) {
    mkdirSync("public/.well-known", { recursive: true });
    writeFileSync("public/.well-known/assetlinks.json", `${JSON.stringify(buildAssetLinks(list), null, 2)}\n`);
    log(`assetlinks.json: ${list.apps.map((a) => a.packageId).join(", ")}`);
    return;
  }

  const app = findApp(list, arg("app") ?? "");
  const art = join(WORKSHOP, "brand", app.slug);
  run("python", [join(HERE, "icon.py"), app.logo ? join(HERE, "logos", app.logo) : "-", art]);
  log(`icon: look at ${join(art, "preview.png")}`);
  if (process.argv.includes("--icon")) return;

  const disk = statfsSync(WORKSHOP);
  const freeGb = (disk.bavail * disk.bsize) / 1024 ** 3;
  if (freeGb < FREE_GB_NEEDED) throw new Error(`only ${freeGb.toFixed(1)} GB free, a build needs ${FREE_GB_NEEDED} GB`);

  const jdk = join(WORKSHOP, "jdk", readdirSync(join(WORKSHOP, "jdk")).find((d) => d.startsWith("jdk-")) ?? "");
  const java = join(jdk, "bin", "java.exe");
  const work = join(WORKSHOP, `build-${app.slug}`);
  const project = join(work, "app");
  rmSync(work, { recursive: true, force: true });
  mkdirSync(project, { recursive: true });
  try {
    await generateProject(app, art, project);
    const gradle = await fetchGradle(join(work, "gradle"));
    log("building (about 4 minutes)");
    const env = { ...process.env, JAVA_HOME: jdk, GRADLE_USER_HOME: join(work, "gradle-home") };
    // Gradle's own main class, not gradle.bat: no shell, so no quoting trouble with paths.
    const launcher = readdirSync(join(gradle, "lib")).find((f) => /^gradle-gradle-cli-main-.*\.jar$|^gradle-launcher-.*\.jar$/.test(f));
    if (!launcher) throw new Error("Gradle's launcher jar was not found");
    run(java, ["-Xmx64m", "-cp", join(gradle, "lib", launcher), "org.gradle.launcher.GradleMain", "assembleRelease", "--no-daemon", "--console=plain"], { cwd: project, env });

    const aligned = join(work, "aligned.apk");
    const signed = join(work, "signed.apk");
    const signer = [ "-jar", join(TOOLS, "lib", "apksigner.jar")];
    run(join(TOOLS, "zipalign.exe"), ["-f", "-p", "4", join(project, "app/build/outputs/apk/release/app-release-unsigned.apk"), aligned]);
    run(java, [...signer, "sign", "--ks", join(WORKSHOP, "keys", "upload.keystore"), "--ks-key-alias", "pyqvault", "--ks-pass", `file:${join(WORKSHOP, "keys", "password.txt")}`, "--out", signed, aligned]);

    // Checked before it reaches Downloads: signed by the key the website names, right id, right name.
    const certs = run(java, [...signer, "verify", "--print-certs", signed]);
    const badging = run(join(TOOLS, "aapt2.exe"), ["dump", "badging", signed]);
    if (!certs.includes(list.fingerprint.replaceAll(":", "").toLowerCase())) throw new Error("signed with a key that is not the one in apps.json");
    if (!badging.includes(`package: name='${app.packageId}' versionCode='${app.versionCode}'`)) throw new Error("wrong package id or version in the APK");
    const strings = run(join(TOOLS, "aapt2.exe"), ["dump", "resources", signed]);
    if (!strings.includes(`"https://www.pyqvault.com${appStartPath(app.slug)}"`)) throw new Error("the APK opens on the wrong page");
    if (!badging.includes(`application-label:'${app.name}'`)) throw new Error("wrong name in the APK");

    const out = join(homedir(), "Downloads", `${app.name}.apk`);
    if (existsSync(out)) rmSync(out);
    renameSync(signed, out);
    log(`done: ${out} (${app.packageId}, version ${app.versionCode})`);
  } finally {
    rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 });
  }
}

main().catch((e: Error & { stdout?: string; stderr?: string }) => {
  process.stderr.write(`${e.message.slice(0, 2000)}\n${(e.stdout ?? "").slice(-2000)}\n${(e.stderr ?? "").slice(-3000)}\n`);
  process.exit(1);
});

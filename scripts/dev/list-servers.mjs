// `npm run dev:list`: every dev server running on this machine, in every
// project, with its port, start time (IST) and how many connections it has
// now. Run it before starting a dev server (stop the idle ones) and after
// stopping yours (prove it is gone from the process list, not just the port).
// Windows only: it reads the process and TCP tables through PowerShell.
import { spawnSync } from "node:child_process";
import { listDevServers } from "../lib/devServers.mjs";

if (process.platform !== "win32") {
  console.log("dev:list reads the Windows process table; on this platform use `ps` and `lsof -i`.");
  process.exit(0);
}

const PS = `
$p = Get-CimInstance Win32_Process | Where-Object { $_.CommandLine } | ForEach-Object {
  [pscustomobject]@{ pid=[int]$_.ProcessId; ppid=[int]$_.ParentProcessId; name=$_.Name; cmd=$_.CommandLine; started=$_.CreationDate.ToUniversalTime().ToString('o') } }
$c = Get-NetTCPConnection -ErrorAction SilentlyContinue | Where-Object { $_.State -in 'Listen','Established' } | ForEach-Object {
  [pscustomobject]@{ pid=[int]$_.OwningProcess; localPort=[int]$_.LocalPort; state=[string]$_.State } }
@{ procs=@($p); conns=@($c) } | ConvertTo-Json -Depth 3 -Compress
`;
const r = spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", PS], {
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
});
if (r.status !== 0) {
  console.error(`dev:list: could not read the process list: ${r.stderr || r.error?.message}`);
  process.exit(1);
}
const { procs, conns } = JSON.parse(r.stdout);
const rows = listDevServers(procs, conns);

if (rows.length === 0) {
  console.log("No dev servers running.");
  process.exit(0);
}
const ist = (iso) =>
  new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });
const ago = (iso) => {
  const m = Math.round((Date.now() - Date.parse(iso)) / 60_000);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
};
for (const s of rows) {
  const port = s.ports.length ? s.ports.join(",") : "no port yet";
  const use = s.connections === 0 ? "0 connections (looks idle)" : `${s.connections} connection(s)`;
  console.log(`${s.project}  ${s.kind}  port ${port}  started ${ist(s.started)} IST (${ago(s.started)} ago)  ${use}`);
  console.log(`    stop: taskkill /T /F /PID ${s.rootPid}    processes: ${s.pids.join(", ")}`);
}
console.log("\n0 connections is a hint, not proof: a session may be about to use it. Never stop one another session is working against.");

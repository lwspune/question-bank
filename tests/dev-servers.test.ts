import { describe, expect, it } from "vitest";
import { listDevServers } from "../scripts/lib/devServers.mjs";

// `npm run dev:list`: every running dev server on this machine, one row per
// server (the npm shell, its `next` child and start-server.js are ONE server),
// so a session can stop the idle ones by their whole tree (owner rule).

const NEXT = "C:\\Users\\v\\Downloads\\Question_Bank\\node_modules\\next\\dist\\bin\\next";
const procs = [
  { pid: 100, ppid: 1, name: "node.exe", cmd: '"node" npm-cli.js run dev', started: "2026-12-22T08:00:00Z" },
  { pid: 101, ppid: 100, name: "node.exe", cmd: `"node" ${NEXT} dev`, started: "2026-12-22T08:00:01Z" },
  {
    pid: 102,
    ppid: 101,
    name: "node.exe",
    cmd: '"node" C:\\Users\\v\\Downloads\\Question_Bank\\node_modules\\next\\dist\\server\\lib\\start-server.js',
    started: "2026-12-22T08:00:02Z",
  },
  { pid: 200, ppid: 1, name: "node.exe", cmd: '"node" node_modules/typescript/bin/tsc --noEmit', started: "2026-12-22T08:00:00Z" },
  {
    pid: 300,
    ppid: 1,
    name: "node.exe",
    cmd: '"node" C:\\Users\\v\\Downloads\\qb-fix\\node_modules\\vite\\bin\\vite.js',
    started: "2026-12-22T09:00:00Z",
  },
];
const conns = [
  { pid: 102, localPort: 3000, state: "Listen" },
  { pid: 102, localPort: 3000, state: "Established" },
  { pid: 300, localPort: 5173, state: "Listen" },
];

describe("listDevServers", () => {
  const rows = listDevServers(procs, conns);

  it("groups the npm shell, next and start-server.js into one server, rooted at the shell", () => {
    const next = rows.find((r) => r.project === "Question_Bank");
    expect(next).toMatchObject({ rootPid: 100, pids: [100, 101, 102], ports: [3000], kind: "next dev" });
  });

  it("counts connections to the port, so an idle server shows 0", () => {
    expect(rows.find((r) => r.project === "Question_Bank")?.connections).toBe(1);
    expect(rows.find((r) => r.project === "qb-fix")?.connections).toBe(0);
  });

  it("names the project from the path in the command line", () => {
    expect(rows.map((r) => r.project).sort()).toEqual(["Question_Bank", "qb-fix"]);
  });

  it("leaves out node processes that are not dev servers", () => {
    expect(rows.some((r) => r.pids.includes(200))).toBe(false);
  });

  it("reports the server's start time from its oldest process", () => {
    expect(rows.find((r) => r.project === "Question_Bank")?.started).toBe("2026-12-22T08:00:00Z");
  });
});

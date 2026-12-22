// Group a machine's processes into dev servers for `npm run dev:list`.
// Pure: the script feeds it Windows' process and TCP lists. One dev server is
// a TREE (npm shell -> next -> start-server.js), rooted at its topmost npm or
// node ancestor, because the owner's rule stops a server by its whole tree
// (`taskkill /T /F /PID <root>`). See tests/dev-servers.test.ts.

const NEXT_BIN = /next[\\/]dist[\\/]bin[\\/]next"?\s+(dev|start)\b/;
const START_SERVER = /next[\\/]dist[\\/]server[\\/]lib[\\/]start-server\.js/;
const VITE = /vite[\\/]bin[\\/]vite\.js|\bvite(\.cmd)?"?\s*$/;
const PROJECT = /([^\\/"\s]+)[\\/]node_modules[\\/]/;
const SHELL_NAMES = new Set(["node.exe", "node", "cmd.exe", "powershell.exe", "pwsh.exe"]);

function isServer(p) {
  return NEXT_BIN.test(p.cmd) || START_SERVER.test(p.cmd) || VITE.test(p.cmd);
}

function kindOf(cmds) {
  for (const c of cmds) {
    const m = c.match(NEXT_BIN);
    if (m) return `next ${m[1]}`;
  }
  if (cmds.some((c) => VITE.test(c))) return "vite";
  return "next";
}

/**
 * @param {{pid: number, ppid: number, name: string, cmd: string, started: string}[]} procs
 * @param {{pid: number, localPort: number, state: string}[]} conns
 */
export function listDevServers(procs, conns) {
  const byPid = new Map(procs.map((p) => [p.pid, p]));
  const children = new Map();
  for (const p of procs) {
    if (!children.has(p.ppid)) children.set(p.ppid, []);
    children.get(p.ppid).push(p);
  }
  // Climb to the topmost ancestor that is still part of the server's launch
  // (an npm/node shell or another server process).
  const rootOf = (p) => {
    let cur = p;
    for (;;) {
      const parent = byPid.get(cur.ppid);
      if (!parent || !SHELL_NAMES.has(parent.name.toLowerCase())) return cur;
      if (!isServer(parent) && !/npm|npx/.test(parent.cmd)) return cur;
      cur = parent;
    }
  };
  const tree = (root) => {
    const out = [];
    const stack = [root];
    while (stack.length) {
      const p = stack.pop();
      out.push(p);
      for (const c of children.get(p.pid) ?? []) stack.push(c);
    }
    return out;
  };

  const roots = new Map();
  for (const p of procs) if (isServer(p)) roots.set(rootOf(p).pid, rootOf(p));

  return [...roots.values()].map((root) => {
    const members = tree(root);
    const pids = members.map((m) => m.pid).sort((a, b) => a - b);
    const pidSet = new Set(pids);
    const mine = conns.filter((c) => pidSet.has(c.pid));
    const ports = [...new Set(mine.filter((c) => c.state === "Listen").map((c) => c.localPort))].sort((a, b) => a - b);
    const connections = mine.filter((c) => c.state === "Established" && ports.includes(c.localPort)).length;
    const project = members.map((m) => m.cmd.match(PROJECT)?.[1]).find(Boolean) ?? "unknown";
    const started = members.map((m) => m.started).sort()[0];
    return { rootPid: root.pid, pids, ports, connections, project, kind: kindOf(members.map((m) => m.cmd)), started };
  });
}

/**
 * The network calls every provider makes, by plain fetch and node:https (no
 * SDKs: the repo's rule for a handful of endpoints, src/lib/chat/anthropic.ts).
 */
import { request } from "node:https";

export function requireKey(env: string, label: string): string {
  const key = process.env[env];
  if (!key) throw new Error(`No ${env} in .env.local: add your ${label} API key there to grade with ${label}.`);
  return key;
}

/** A quick call (create a batch, read its status): fetch, error text kept short. */
export async function callJson<T>(url: string, init: RequestInit, label: string): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${label} API ${res.status}: ${(await res.text().catch(() => "")).slice(0, 500)}`);
  return (await res.json()) as T;
}

export async function callText(url: string, init: RequestInit, label: string): Promise<string> {
  const res = await fetch(url, init);
  if (!res.ok) throw new Error(`${label} API ${res.status}: ${(await res.text().catch(() => "")).slice(0, 300)}`);
  return res.text();
}

const LONG_MS = 30 * 60_000;

/**
 * One request that may think for many minutes before it answers. Not fetch:
 * Node's fetch gives up when the reply's headers take more than 5 minutes, and
 * a high-effort answer on six pages can take that long. Keep-alive stops a quiet
 * connection from being dropped on the way.
 */
export function postJsonLong<T>(url: string, headers: Record<string, string>, body: unknown, label: string): Promise<T> {
  const data = Buffer.from(JSON.stringify(body));
  return new Promise((resolve, reject) => {
    const req = request(url, { method: "POST", headers: { ...headers, "Content-Length": String(data.length) }, timeout: LONG_MS }, (res) => {
      const chunks: Buffer[] = [];
      res.on("data", (c: Buffer) => chunks.push(c));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        if ((res.statusCode ?? 0) >= 400) return reject(new Error(`${label} API ${res.statusCode}: ${text.slice(0, 500)}`));
        try {
          resolve(JSON.parse(text) as T);
        } catch {
          reject(new Error(`${label} API sent a reply that is not JSON: ${text.slice(0, 200)}`));
        }
      });
      res.on("error", reject);
    });
    req.on("socket", (s) => s.setKeepAlive(true, 60_000));
    req.on("timeout", () => req.destroy(new Error(`${label} API: no answer after ${LONG_MS / 60_000} minutes.`)));
    req.on("error", reject);
    req.end(data);
  });
}

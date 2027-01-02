/** One call to our own routes, from the browser. Throws the server's own words. */
export async function callApi<T>(url: string, body?: object): Promise<T> {
  const res = await fetch(url, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : { cache: "no-store" });
  const reply = (await res.json().catch(() => null)) as { ok: true; data: T } | { ok: false; error: string } | null;
  if (!reply?.ok) throw new Error(reply?.error ?? `The server did not answer (${res.status}).`);
  return reply.data;
}
export const ADMIN_API = "/api/admin/video-computers";

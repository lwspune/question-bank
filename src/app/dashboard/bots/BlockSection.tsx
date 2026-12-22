import { countryName } from "@/lib/visitors/botSignals";
import { blockState, blockVerdict, networkLookupUrl, type EdgeBlockRow, type EdgeFingerprint } from "@/lib/visitors/edgeBlocks";
import { BlockButton, UnblockButton } from "./BlockControls";

/**
 * Blocking at CloudFront (migration 0366): the networks and TLS fingerprints the
 * automated-looking visitor-days share, each with a Block button where the rules
 * allow one, and the blocks themselves with how far each has got to CloudFront.
 */

const fmt = (v: number) => v.toLocaleString("en-IN");
const LINK = "text-brand-accent underline underline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function fmtWhen(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
}

function FingerprintTable({ kind, rows }: { kind: "asn" | "ja4"; rows: EdgeFingerprint[] }) {
  const title = kind === "asn" ? "Networks" : "TLS fingerprints";
  if (rows.length === 0) {
    return (
      <div className="space-y-1">
        <h3 className="text-sm font-medium">{title}</h3>
        <p className="text-xs text-muted-foreground">None recorded yet in these days.</p>
      </div>
    );
  }
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium">{title}</h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[40rem] text-sm">
          <caption className="sr-only">{title} the automated-looking visitors share, with a Block button where allowed</caption>
          <thead>
            <tr className="border-b text-left text-xs text-muted-foreground">
              <th scope="col" className="py-1.5 pr-3 font-medium">{kind === "asn" ? "Network (AS)" : "Fingerprint (JA4)"}</th>
              <th scope="col" className="py-1.5 pr-3 font-medium">From</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Look automated</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Other visitors</th>
              <th scope="col" className="py-1.5 pr-3 text-right font-medium">Signed in</th>
              <th scope="col" className="py-1.5 text-right font-medium">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const verdict = blockVerdict(r);
              const lookup = kind === "asn" ? networkLookupUrl(r.value) : null;
              const label = kind === "asn" ? `network AS${r.value}` : `fingerprint ${r.value}`;
              return (
                <tr key={r.value} className="border-b last:border-0 align-top">
                  <th scope="row" className="py-1.5 pr-3 text-left font-mono text-xs font-normal">
                    {lookup ? (
                      <a href={lookup} target="_blank" rel="noreferrer" className={LINK} aria-label={`Who owns AS${r.value} (opens a new tab)`}>
                        AS{r.value}
                      </a>
                    ) : (
                      <span className="break-all">{r.value}</span>
                    )}
                  </th>
                  <td className="py-1.5 pr-3 text-xs text-muted-foreground">{r.countries.map(countryName).join(", ") || "unknown"}</td>
                  <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.automated)}</td>
                  <td className="py-1.5 pr-3 text-right tabular-nums">
                    {fmt(r.other)}
                    {r.india ? <span className="text-muted-foreground"> ({fmt(r.india)} India)</span> : null}
                  </td>
                  <td className="py-1.5 pr-3 text-right tabular-nums">{fmt(r.signedIn)}</td>
                  <td className="py-1.5 text-right">
                    {verdict.canBlock ? <BlockButton kind={kind} value={r.value} label={label} /> : <span className="text-xs text-muted-foreground">{verdict.why}</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BlocksTable({ blocks, now }: { blocks: EdgeBlockRow[]; now: Date }) {
  if (blocks.length === 0) return <p className="text-xs text-muted-foreground">No blocks yet.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[40rem] text-sm">
        <caption className="sr-only">Blocks, open first, then the 10 that ended most recently</caption>
        <thead>
          <tr className="border-b text-left text-xs text-muted-foreground">
            <th scope="col" className="py-1.5 pr-3 font-medium">Blocked</th>
            <th scope="col" className="py-1.5 pr-3 font-medium">Why</th>
            <th scope="col" className="py-1.5 pr-3 font-medium">Made</th>
            <th scope="col" className="py-1.5 pr-3 font-medium">Ends</th>
            <th scope="col" className="py-1.5 pr-3 font-medium">State</th>
            <th scope="col" className="py-1.5 text-right font-medium">
              <span className="sr-only">Action</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {blocks.map((b) => {
            const state = blockState(b, now);
            const label = b.kind === "asn" ? `AS${b.value}` : b.value;
            return (
              <tr key={b.id} className={`border-b last:border-0 align-top ${state.open ? "" : "text-muted-foreground"}`}>
                <th scope="row" className="max-w-[16rem] break-all py-1.5 pr-3 text-left font-mono text-xs font-normal">{label}</th>
                <td className="py-1.5 pr-3 text-xs">{b.reason}</td>
                <td className="py-1.5 pr-3 text-xs tabular-nums">{fmtWhen(b.createdAt)}</td>
                <td className="py-1.5 pr-3 text-xs tabular-nums">{fmtWhen(b.removedAt ?? b.expiresAt)}</td>
                <td className="py-1.5 pr-3 text-xs">{state.label}</td>
                <td className="py-1.5 text-right">{state.open ? <UnblockButton id={b.id} label={label} /> : null}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function BlockSection({
  fingerprints,
  blocks,
  now,
}: {
  fingerprints: { asn: EdgeFingerprint[]; ja4: EdgeFingerprint[] } | null;
  blocks: EdgeBlockRow[] | null;
  now: Date;
}) {
  return (
    <section className="space-y-5 rounded-lg border p-5">
      <div>
        <h2 className="text-sm font-semibold">Block at CloudFront</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          The networks and TLS fingerprints these visitors share, last 7 days. A block makes CloudFront answer every
          request from it with a refusal, on every page, for 30 days. It is refused when a signed-in visit used the
          same network or fingerprint in the last 7 days, when nothing came with it in that time, and always for search
          engines, AI assistants&apos; clouds, big CDNs and India&apos;s big networks. CloudFront gets a block, or drops
          one, within a few minutes. The counter records networks and fingerprints only from this change on, so these tables fill over a few days.
        </p>
      </div>
      {fingerprints ? (
        <div className="space-y-5">
          <FingerprintTable kind="asn" rows={fingerprints.asn} />
          <FingerprintTable kind="ja4" rows={fingerprints.ja4} />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">The networks could not be read just now.</p>
      )}
      <div className="space-y-2">
        <h3 className="text-sm font-medium">Blocks</h3>
        {blocks ? <BlocksTable blocks={blocks} now={now} /> : <p className="text-sm text-muted-foreground">The blocks could not be read just now.</p>}
      </div>
    </section>
  );
}

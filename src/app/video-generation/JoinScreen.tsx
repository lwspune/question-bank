"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { callApi } from "@/lib/videoComputers/client";
import { hashSecret, isHash, newSecret, pairNumber } from "@/lib/videoComputers/pair";
import { STARTER_NAME, starterFile } from "@/lib/videoComputers/starter";
import QrCode from "./QrCode";

const NEW_CODE_MS = 120_000;
const ASK_MS = 3_000;
/** A page left open stops asking; a button starts it again. */
const GIVE_UP_MS = 20 * 60_000;

type Joined = { key: string; name: string };
const join = (secret: string) => callApi<Joined | null>("/api/video-computers", { action: "join", secret });

function save({ key }: Joined) {
  const url = URL.createObjectURL(new Blob([starterFile(window.location.origin, key)], { type: "application/octet-stream" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = STARTER_NAME;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export default function JoinScreen() {
  const [code, setCode] = useState<string | null>(null);
  const [joined, setJoined] = useState<Joined | null>(null);
  const [problem, setProblem] = useState<string | null>(null);
  const [asleep, setAsleep] = useState(false);
  const begun = useRef(false);

  const finish = useCallback((got: Joined) => {
    setJoined(got);
    setProblem(null);
    save(got);
  }, []);

  /** Shows a code, asks whether it was approved, and makes a new one every two minutes. */
  const showCodes = useCallback(async () => {
    const end = Date.now() + GIVE_UP_MS;
    // The code before counts too: it may be on the phone while this screen moves on.
    let secrets: string[] = [];
    let made = 0;
    while (Date.now() < end) {
      if (Date.now() - made > NEW_CODE_MS) {
        secrets = [newSecret(), ...secrets].slice(0, 2);
        made = Date.now();
        setCode(await hashSecret(secrets[0]));
      }
      await new Promise((ok) => setTimeout(ok, ASK_MS));
      if (document.hidden) continue;
      try {
        for (const s of secrets) {
          const got = await join(s);
          if (got) return finish(got);
        }
        setProblem(null);
      } catch {
        setProblem("The internet is not answering. This page keeps trying.");
      }
    }
    setCode(null);
    setAsleep(true);
  }, [finish]);

  useEffect(() => {
    if (begun.current) return;
    begun.current = true;
    const link = window.location.hash.slice(1);
    if (!isHash(link)) {
      void showCodes();
      return;
    }
    join(link).then(
      (got) => (got ? finish(got) : setProblem("This link was already used, or it is too old. Make a new one on the Video computers page.")),
      (e: Error) => setProblem(`${e.message} Reload this page to try again.`),
    );
  }, [showCodes, finish]);

  if (joined) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-semibold tracking-tight">This is {joined.name}</h1>
        <p>A small file is downloading. Three steps, once only:</p>
        <ol className="list-decimal space-y-3 pl-5">
          <li>
            Open <span className="font-semibold">{STARTER_NAME}</span> from this browser&apos;s downloads.
          </li>
          <li>If the browser asks, choose Keep. If Windows asks, choose More info, then Run anyway.</li>
          <li>Leave the window that opens. You can make it small.</li>
        </ol>
        <p className="text-muted-foreground">It makes the videos by itself from now on, and starts again whenever this computer is switched on.</p>
        <Button type="button" variant="outline" className="h-11" onClick={() => save(joined)}>
          <Download className="h-4 w-4" aria-hidden="true" />
          Download the file again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold tracking-tight">Make lesson videos on this computer</h1>
      {code && (
        <>
          <p>Scan this with the phone that is signed in to PYQ Vault.</p>
          <div className="flex flex-wrap items-center gap-8">
            <QrCode text={`${window.location.origin}/video-generation/add?c=${code}`} label="Code to scan with a phone" />
            <div>
              <p className="text-sm text-muted-foreground">The phone shows this number too</p>
              <p className="text-7xl font-semibold tabular-nums">{pairNumber(code)}</p>
            </div>
          </div>
        </>
      )}
      {asleep && (
        <Button type="button" variant="brand" className="h-11" onClick={() => {
            setAsleep(false);
            void showCodes();
          }}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Show a new code
        </Button>
      )}
      <p role="status" className="text-sm text-muted-foreground">
        {problem ?? (code ? "Waiting for the phone. The code changes every two minutes." : "")}
      </p>
    </div>
  );
}

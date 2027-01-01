"use client";

/**
 * An open lesson (lib/study) in its full screen (StudyFrame): the chapter, the
 * minutes left and the four parts. The part inside is chosen by the server from
 * the student's stored answers; `useLesson().next()` asks it again. Every
 * answer is stored as it is given, so Close keeps the place by itself.
 */
import { createContext, useContext, useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import StudyFrame from "./StudyFrame";

const PARTS = ["Check", "Learn", "Practise", "Fix"] as const;

type LessonApi = { /** One more question of this part is answered. */ answered: () => void; next: () => void; loading: boolean };
const LessonContext = createContext<LessonApi>({ answered: () => {}, next: () => {}, loading: false });
export const useLesson = () => useContext(LessonContext);

export default function LessonShell({
  chapter,
  at,
  minutes,
  perItem,
  children,
}: {
  chapter: string;
  /** 0 Check to 3 Fix. */
  at: number;
  minutes: number;
  /** Minutes one question of this part takes. */
  perItem: number;
  children: ReactNode;
}) {
  const router = useRouter();
  const [loading, start] = useTransition();
  const [done, setDone] = useState(0);
  const next = () => start(() => router.refresh());
  const minutesNow = Math.max(1, Math.round(minutes - done * perItem));

  return (
    <LessonContext.Provider value={{ answered: () => setDone((n) => n + 1), next, loading }}>
      <StudyFrame
        title={chapter}
        chapter={chapter}
        sub={`About ${minutesNow} ${minutesNow === 1 ? "minute" : "minutes"} left`}
        subLive
        ask
        kept
        below={
          <ol className="mt-1.5 flex gap-1.5" aria-label="Parts of this lesson">
            {PARTS.map((p, i) => (
              <li key={p} aria-current={i === at ? "step" : undefined} className="flex-1">
                <span className={cn("block h-1.5 rounded-full", i < at ? "bg-foreground/50" : i === at ? "bg-foreground" : "bg-border")} />
                <span className={cn("mt-1 block text-xs", i === at ? "font-semibold" : "text-muted-foreground")}>
                  {p}
                  {i < at && <span className="sr-only"> (done)</span>}
                </span>
              </li>
            ))}
          </ol>
        }
      >
        <div className="space-y-4">
          {children}
          {loading && (
            <p role="status" className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Opening the next part
            </p>
          )}
        </div>
      </StudyFrame>
    </LessonContext.Provider>
  );
}

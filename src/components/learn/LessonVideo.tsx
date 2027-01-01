"use client";

import { type ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowRight, BookOpen, Captions, CaptionsOff, Loader2, Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clock, fillsOnPlay, type LessonVideo as Video, secondsPlayed, videoUrl } from "@/lib/learn/video";
import { LessonFrameHeader } from "./LessonFrameHeader";

const SPEEDS = [1, 1.25, 1.5, 2, 0.75];
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

// Read once the page is live: the server cannot know, and it does not change.
const never = () => () => {};
const isPhone = () =>
  fillsOnPlay({
    coarse: window.matchMedia("(pointer: coarse) and (hover: none)").matches,
    shortSide: Math.min(window.screen.width, window.screen.height),
  });

/** An iPhone fills the screen only with the video itself, through these. */
type IPhoneVideo = HTMLVideoElement & {
  webkitEnterFullscreen?: () => void;
  webkitExitFullscreen?: () => void;
  webkitDisplayingFullscreen?: boolean;
};
type Orientation = ScreenOrientation & { lock?: (to: string) => Promise<void> };

/**
 * A lesson's video, in place of its slides (2027-01-01, migration 0409), with the questions one
 * button away. On a phone Play fills the screen sideways, where the picture's writing can be read;
 * on a computer it plays in the page (owner, 2027-01-01). Out of full screen the subtitles are text
 * under the picture, at reading size, on by default on a phone. At the end it leaves full screen
 * and "Go to questions" becomes the main button.
 *
 * It stays mounted while the questions show, so coming back finds the same moment.
 */
export function LessonVideo({
  video,
  title,
  place,
  active,
  filled,
  closes,
  onLeave,
  idleLine,
  banner,
  intro,
  onPlay,
  onPlayed,
  onFail,
  onRead,
  onQuestions,
}: {
  video: Video;
  title: string;
  place: { index: number; total: number } | null;
  active: boolean;
  /** The lesson fills the screen already (V, or the page's full screen). */
  filled: boolean;
  closes: boolean;
  onLeave: () => void;
  idleLine: string;
  banner?: ReactNode;
  /** "Builds on", under the video. */
  intro?: ReactNode;
  /** Play was pressed, the first time. */
  onPlay: () => void;
  onPlayed: (length: number, played: number) => void;
  /** It could not be loaded at all: the lesson falls back to its slides. */
  onFail: () => void;
  onRead: () => void;
  onQuestions: () => void;
}) {
  const ref = useRef<IPhoneVideo>(null);
  const trackRef = useRef<HTMLTrackElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [broken, setBroken] = useState(false);
  const [time, setTime] = useState(0);
  const [speed, setSpeed] = useState(0);
  const phone = useSyncExternalStore(never, isPhone, () => false);
  const [captionsPick, setCaptionsPick] = useState<boolean | null>(null);
  const [cue, setCue] = useState("");
  const captions = video.captions && (captionsPick ?? phone);
  const captionsRef = useRef(captions);
  useEffect(() => {
    captionsRef.current = captions;
  }, [captions]);
  // Left full screen on purpose: the next Play stays in the page.
  const leftFull = useRef(false);
  const pausedAt = useRef(0);

  // "hidden" loads the subtitles without drawing them: the line under the picture shows them.
  useEffect(() => {
    const track = trackRef.current?.track;
    if (!track) return;
    track.mode = "hidden";
    const onCue = () => {
      const now = Array.from(track.activeCues ?? [], (c) => ("text" in c ? String(c.text) : ""));
      if (now.length > 0) setCue(now.join(" ").replace(/<[^>]+>/g, ""));
    };
    track.addEventListener("cuechange", onCue);
    return () => track.removeEventListener("cuechange", onCue);
  }, [video.captions]);

  // Full screen is the browser's own player: its controls, and the subtitles on the picture.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let on = false;
    const change = (full: boolean) => {
      if (full === on) return;
      on = full;
      v.controls = full;
      const track = trackRef.current?.track;
      if (track) {
        if (full) track.mode = captionsRef.current ? "showing" : "hidden";
        else {
          // Turned on or off in full screen: kept.
          setCaptionsPick(track.mode === "showing");
          track.mode = "hidden";
        }
      }
      if (!full && !v.ended) leftFull.current = true;
    };
    const onChange = () => change(document.fullscreenElement === v);
    const onBegin = () => change(true);
    const onEnd = () => {
      change(false);
      // An iPhone pauses as it leaves full screen; a pause the student made earlier stays.
      if (!v.ended && Date.now() - pausedAt.current < 800) void v.play().catch(() => {});
    };
    document.addEventListener("fullscreenchange", onChange);
    v.addEventListener("webkitbeginfullscreen", onBegin);
    v.addEventListener("webkitendfullscreen", onEnd);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      v.removeEventListener("webkitbeginfullscreen", onBegin);
      v.removeEventListener("webkitendfullscreen", onEnd);
    };
  }, []);

  // The page arrives with the video in it, so it can fail before onError is listening.
  const onFailRef = useRef(onFail);
  useEffect(() => {
    onFailRef.current = onFail;
  }, [onFail]);
  useEffect(() => {
    if (ref.current?.error) onFailRef.current();
  }, []);

  // Coming back from the questions: focus lands on Play. Going to them: it pauses.
  const wasActive = useRef(active);
  useEffect(() => {
    if (!active) ref.current?.pause();
    else if (!wasActive.current) playRef.current?.focus({ preventScroll: true });
    wasActive.current = active;
  }, [active]);

  async function fillScreen() {
    const v = ref.current;
    if (!v) return;
    leftFull.current = false;
    try {
      if (v.requestFullscreen && document.fullscreenEnabled) {
        await v.requestFullscreen();
        // Android only; anywhere else the student turns the phone.
        await (screen.orientation as Orientation | undefined)?.lock?.("landscape");
      } else v.webkitEnterFullscreen?.();
    } catch {
      // Refused (the browser, an app's own browser, or no turning): it plays where it is.
    }
  }

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (!v.paused) return v.pause();
    setBroken(false);
    if (!started) onPlay();
    setStarted(true);
    setEnded(false);
    void v.play().catch((e) => console.error("learn video: play failed", e));
    if (phone && !leftFull.current) void fillScreen();
  }

  function finish() {
    const v = ref.current;
    setEnded(true);
    setPlaying(false);
    if (!v) return;
    onPlayed(video.seconds, secondsPlayed(v.played));
    if (document.fullscreenElement === v) void document.exitFullscreen();
    else if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen?.();
  }

  function failed() {
    if (!started) return onFail();
    console.error("learn video: stopped loading", video.id, ref.current?.error?.message);
    setBroken(true);
    setPlaying(false);
  }

  function retry() {
    const v = ref.current;
    if (!v) return;
    const at = time;
    setBroken(false);
    v.load();
    v.currentTime = at;
    void v.play().catch(() => setBroken(true));
  }

  function nextSpeed() {
    const i = (speed + 1) % SPEEDS.length;
    setSpeed(i);
    if (ref.current) ref.current.playbackRate = SPEEDS[i];
  }

  const url = (part: "mp4" | "webp" | "vtt") => videoUrl(video, part, SUPABASE_URL);
  const playLabel = playing ? "Pause" : ended ? "Watch again" : "Play";
  const PlayIcon = playing ? Pause : ended ? RotateCcw : Play;
  const showCue = started && captions && !ended;

  return (
    <section
      aria-label={`${title} video lesson`}
      style={active ? undefined : { display: "none" }}
      className={filled ? "flex min-h-0 flex-1 flex-col overflow-hidden bg-card" : "overflow-hidden rounded-2xl border bg-card"}
    >
      {banner}
      {filled && <LessonFrameHeader title={title} line={place ? `Concept ${place.index} of ${place.total}` : "Video lesson"} edgeToEdge={closes} closes={closes} onLeave={onLeave} />}
      {filled && intro && <div className="px-4 pt-3">{intro}</div>}
      {/* White in dark mode too: the videos are. */}
      <div className={`relative bg-white ${filled ? "min-h-0 flex-1" : ""}`}>
        <video
          ref={ref}
          src={url("mp4")}
          poster={url("webp")}
          // The subtitles come from storage, another address: without this the browser refuses them.
          crossOrigin="anonymous"
          playsInline
          preload="metadata"
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
          }}
          onPause={() => {
            pausedAt.current = Date.now();
            setPlaying(false);
            if (ref.current) onPlayed(video.seconds, secondsPlayed(ref.current.played));
          }}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onTimeUpdate={(e) => {
            setTime(e.currentTarget.currentTime);
            if (started) onPlayed(video.seconds, secondsPlayed(e.currentTarget.played));
          }}
          onEnded={finish}
          onError={failed}
          className={
            filled
              ? "h-full w-full object-contain"
              : // On a computer the buttons stay on the first screen, with the subtitle line open too.
                `mx-auto aspect-video w-full object-contain ${showCue ? "md:max-h-[max(18rem,calc(100dvh-27rem))]" : "md:max-h-[max(18rem,calc(100dvh-23rem))]"}`
          }
        >
          {video.captions && <track ref={trackRef} kind="subtitles" srcLang="en" label="English" src={url("vtt")} />}
        </video>
        {!started && (
          <button
            type="button"
            onClick={toggle}
            aria-label="Play the video"
            // Low in the picture: the first frame's title is in the middle.
            className="absolute bottom-[5%] left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-brand text-brand-foreground shadow-lg hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:h-16 md:w-16"
          >
            <Play className="ml-0.5 h-6 w-6 fill-current md:h-7 md:w-7" aria-hidden="true" />
          </button>
        )}
        {started && waiting && playing && (
          <div className="pointer-events-none absolute inset-0 grid place-items-center" role="status">
            <Loader2 className="h-8 w-8 animate-spin text-brand" aria-hidden="true" />
            <span className="sr-only">Loading</span>
          </div>
        )}
        {ended && (
          <div className="pointer-events-none absolute inset-0 grid place-content-center bg-card px-4 text-center" role="status">
            <p className="text-xl font-semibold">Now try it yourself</p>
            <p className="mt-1 text-muted-foreground">3 right answers finish this concept</p>
          </div>
        )}
      </div>

      <div className="flex items-center border-y pl-1 pr-1 sm:pr-2">
        <Button ref={playRef} data-video-play type="button" variant="ghost" size="iconTap" onClick={toggle} aria-label={playLabel}>
          <PlayIcon className={`h-5 w-5 ${ended ? "" : "fill-current"}`} aria-hidden="true" />
        </Button>
        <input
          type="range"
          min={0}
          max={video.seconds}
          step={5}
          value={Math.min(time, video.seconds)}
          onChange={(e) => {
            const to = Number(e.target.value);
            setTime(to);
            setEnded(false);
            if (ref.current) ref.current.currentTime = to;
          }}
          aria-label="Place in the video"
          aria-valuetext={`${clock(time)} of ${clock(video.seconds)}`}
          className="h-11 min-w-0 flex-1 cursor-pointer accent-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <span className="whitespace-nowrap pl-2 pr-1 text-sm tabular-nums text-muted-foreground">
          {clock(time)} / {clock(video.seconds)}
        </span>
        <Button type="button" variant="ghost" size="iconTap" onClick={nextSpeed} aria-label={`Speed: ${SPEEDS[speed]} times. Change speed`}>
          {SPEEDS[speed]}×
        </Button>
        {video.captions && (
          <Button type="button" variant="ghost" size="iconTap" onClick={() => setCaptionsPick(!captions)} aria-pressed={captions} aria-label="Subtitles" className={captions ? "text-brand-accent" : "text-muted-foreground"}>
            {captions ? <Captions className="h-5 w-5" aria-hidden="true" /> : <CaptionsOff className="h-5 w-5" aria-hidden="true" />}
          </Button>
        )}
        <Button type="button" variant="ghost" size="iconTap" onClick={() => void fillScreen()} aria-label="Full screen video">
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      {broken ? (
        <p className="flex flex-wrap items-center gap-x-3 px-5 py-2 text-sm" role="alert">
          The video stopped loading.
          <Button type="button" variant="tertiary" className="h-11 px-0" onClick={retry}>
            Try again
          </Button>
        </p>
      ) : showCue ? (
        // Three lines kept, so the buttons below do not move with every sentence. Not announced: the voice says it.
        <p className="min-h-[6.5rem] px-5 py-3.5 text-base leading-relaxed md:min-h-[4.25rem] md:text-center">{cue}</p>
      ) : (
        !ended && <p className="px-5 py-3.5 text-muted-foreground md:hidden">{idleLine}</p>
      )}

      <div className={`flex items-center justify-between gap-3 bg-muted/40 px-5 py-3 ${filled ? "pb-[max(0.75rem,env(safe-area-inset-bottom))]" : ""}`}>
        <Button type="button" variant="tertiary" className="h-11 px-0" onClick={onRead}>
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Read instead
        </Button>
        {!started && <p className="hidden text-sm text-muted-foreground md:block">{idleLine}</p>}
        <Button type="button" variant={ended ? "brand" : "outline"} className="h-11" onClick={onQuestions}>
          Go to questions
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      {!filled && intro && <div className="border-t px-5 py-3">{intro}</div>}
    </section>
  );
}

/** What the upload page reads from a video before sending it. Browser only. */
export type VideoFacts = {
  seconds: number;
  /** The picture shown before Play. */
  poster: Blob;
  posterUrl: string;
};

/** Seconds in: past the title's fade-in. */
const POSTER_AT = 2.5;
const GIVE_UP_MS = 20_000;

const once = (el: HTMLVideoElement, event: string) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`no ${event} after ${GIVE_UP_MS / 1000} seconds`)), GIVE_UP_MS);
    el.addEventListener(
      event,
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
    el.addEventListener(
      "error",
      () => {
        clearTimeout(timer);
        reject(new Error(el.error?.message || "the file cannot be played"));
      },
      { once: true },
    );
  });

/** The video's length and opening picture. Throws when this browser cannot play it. */
export async function readVideo(file: File): Promise<VideoFacts> {
  const url = URL.createObjectURL(file);
  try {
    const v = document.createElement("video");
    v.muted = true;
    v.preload = "auto";
    const loaded = once(v, "loadeddata");
    v.src = url;
    await loaded;
    const seconds = Math.round(v.duration);
    if (!(seconds >= 5 && seconds <= 3600) || v.videoWidth === 0) throw new Error(`not a lesson video: ${v.duration} seconds, ${v.videoWidth} wide`);
    const sought = once(v, "seeked");
    v.currentTime = Math.min(POSTER_AT, v.duration / 2);
    await sought;
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = Math.round((1280 * v.videoHeight) / v.videoWidth);
    canvas.getContext("2d")?.drawImage(v, 0, 0, canvas.width, canvas.height);
    const poster = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
    // Safari makes a PNG when asked for WebP, and the bucket refuses it.
    if (poster?.type !== "image/webp") throw new Error("this browser cannot make the opening picture: use Chrome or Edge");
    return { seconds, poster, posterUrl: URL.createObjectURL(poster) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * The chat window's photo, made small before it is sent (photo questions,
 * 0364): a JPEG at most PHOTO_LONG_EDGE on its longer side (about 1,600
 * tokens to read, and well under the 2 MB limit), plus a tiny JPEG thumbnail
 * for the student's own message bubble, kept with the chat on the device.
 * Drawn through an <img>, which applies the photo's EXIF turn and decodes an
 * iPhone's HEIC where the browser can. Browser only.
 */
import { PHOTO_LONG_EDGE, PHOTO_MAX_BYTES, shrinkSize } from "./photo";

const THUMB_EDGE = 160;
const QUALITIES = [0.85, 0.7, 0.55] as const;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This photo could not be opened."));
    };
    img.src = url;
  });
}

function draw(img: HTMLImageElement, max: number): HTMLCanvasElement {
  const { width, height } = shrinkSize(img.naturalWidth, img.naturalHeight, max);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("This photo could not be opened.");
  ctx.drawImage(img, 0, 0, width, height);
  return canvas;
}

function toJpeg(canvas: HTMLCanvasElement, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("This photo could not be opened."))), "image/jpeg", quality)
  );
}

/** The photo to send and its thumbnail. Throws with a line for the student when it cannot be opened. */
export async function shrinkPhoto(file: File): Promise<{ blob: Blob; thumb: string }> {
  const img = await loadImage(file);
  const canvas = draw(img, PHOTO_LONG_EDGE);
  let blob: Blob | null = null;
  for (const q of QUALITIES) {
    blob = await toJpeg(canvas, q);
    if (blob.size <= PHOTO_MAX_BYTES) break;
  }
  if (!blob || blob.size > PHOTO_MAX_BYTES) throw new Error("That photo is too big. Please send one under 2 MB.");
  const thumb = draw(img, THUMB_EDGE).toDataURL("image/jpeg", 0.6);
  return { blob, thumb };
}

/** A thumbnail this window made (a small JPEG data URL), never anything else from the device's saved chat. */
export function isPhotoThumb(v: unknown): v is string {
  return typeof v === "string" && v.startsWith("data:image/jpeg;base64,") && v.length < 40_000;
}

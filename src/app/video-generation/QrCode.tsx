import { qrMatrix } from "@/lib/videoComputers/qr";

/** Dark squares on white in both themes: a phone's camera needs that, and a white margin of four squares. */
export default function QrCode({ text, label }: { text: string; label: string }) {
  const rows = qrMatrix(text);
  const size = rows.length + 8;
  const d = rows.flatMap((row, r) => row.map((dark, c) => (dark ? `M${c + 4} ${r + 4}h1v1h-1z` : ""))).join("");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges" className="aspect-square w-full max-w-72 rounded-lg border">
      <rect width={size} height={size} fill="#fff" />
      <path d={d} fill="#000" />
    </svg>
  );
}

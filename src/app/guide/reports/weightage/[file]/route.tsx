/**
 * A trends report's share image (2026-11-29): its five heaviest chapters as
 * questions per paper, with www.pyqvault.com printed on it, for Telegram posts
 * and video thumbnails, where a link cannot be pasted but a picture can.
 * `/guide/reports/weightage/<subject>.png`, linked from the Key numbers box.
 *
 * Built at deploy from the same numbers the page shows (lib/guide/weightageCard),
 * so a re-ingest that moves the page moves the image with the next deploy.
 * Spec tests/weightage-image-route.test.ts.
 */
import { ImageResponse } from "next/og";
import { weightageCard } from "@/lib/guide/weightageCard";
import { WEIGHTAGE_SUBJECTS, weightageSubject } from "@/lib/guide/weightageSubjects";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return WEIGHTAGE_SUBJECTS.map((s) => ({ file: `${s.slug}.png` }));
}

const SIZE = 1080;

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const subject = file.endsWith(".png") ? weightageSubject(file.slice(0, -4)) : undefined;
  if (!subject) return new Response("Not found", { status: 404 });
  const card = weightageCard(subject.insights, subject.paperQuestions);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "80px",
          background: "#0F1D4A",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#7AB0FF", letterSpacing: "0.06em", textTransform: "uppercase" }}>
          {card.kicker}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 64, lineHeight: 1.15, fontWeight: 700 }}>{card.headline}</div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 56 }}>
          {card.rows.map((r) => (
            <div key={r.chapter} style={{ display: "flex", alignItems: "center", marginBottom: 30 }}>
              {/* Fixed columns either side: a flexible bar must never squeeze the name or the number. */}
              <div style={{ display: "flex", width: 440, flexShrink: 0, fontSize: 29, lineHeight: 1.2, paddingRight: 28 }}>
                {r.chapter}
              </div>
              <div style={{ display: "flex", flexGrow: 1, flexBasis: 0, height: 34, borderRadius: 17, background: "#1E2F66" }}>
                <div
                  style={{
                    display: "flex",
                    width: `${Math.max(4, r.fraction * 100)}%`,
                    height: 34,
                    borderRadius: 17,
                    background: "#3B82F6",
                  }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", width: 100, flexShrink: 0, fontSize: 40, fontWeight: 700 }}>
                {r.value}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 24, color: "#CBD5E1" }}>{card.foot}</div>

        <div style={{ display: "flex", marginTop: "auto", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", fontSize: 36 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 60,
                height: 60,
                marginRight: 18,
                borderRadius: 16,
                background: "#2563EB",
                fontSize: 34,
              }}
            >
              V
            </div>
            PYQ Vault
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#7AB0FF" }}>www.pyqvault.com</div>
        </div>
      </div>
    ),
    {
      width: SIZE,
      height: SIZE,
      // A day, not the default year: the picture changes when a re-ingest moves the numbers.
      headers: { "Cache-Control": "public, max-age=86400" },
    },
  );
}

import { Camera, SendHorizontal } from "lucide-react";
import { CLIP_BASE_CSS, tapKeyframes } from "./clipBase";

/**
 * The Photo question preview clip (owner-approved mockup, 2026-12-26): the
 * camera tapped, the photo read, V's "Is this your question?" card, Yes, and
 * V starting on it. Last frame (Reduce Motion): V's first line. The card's
 * words follow components/chat/VQuestionCard. A drawing: aria-hidden.
 * Shared frame: ./clipBase.
 */
const CSS = `${CLIP_BASE_CSS}
.fpp-photo{right:10px;top:8px;display:flex;flex-direction:column;align-items:flex-end;gap:6px;opacity:0}
.fpp-paper{width:70px;height:60px;box-sizing:border-box;padding:8px 7px;border-radius:6px;background:#F4F1E8;border:1px solid hsl(var(--border));transform:rotate(-4deg);display:flex;flex-direction:column;gap:5px}
.fpp-ln{height:4px;border-radius:2px;background:#9AA3B8}
.fpp-card{left:10px;right:10px;top:8px;height:104px;box-sizing:border-box;padding:8px 10px;border:1px solid hsl(var(--border));border-radius:10px;background:hsl(var(--card));opacity:0}
.fpp-yes{position:static;border-color:hsl(var(--brand-accent)/.45);color:hsl(var(--brand-accent))}
.fpp-chat{left:10px;right:10px;top:8px;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:18px}
.fpp-me{align-self:flex-end;padding:5px 10px;border-radius:12px;background:hsl(var(--brand));color:hsl(var(--brand-foreground))}
.fpp-v{align-self:flex-start;max-width:300px;padding:6px 10px;border-radius:12px;background:hsl(var(--accent))}
.fpp-bar{left:10px;right:10px;bottom:6px;height:36px;display:flex;gap:6px}
.fpp-cam{width:36px;height:36px;flex-shrink:0;box-sizing:border-box;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));color:hsl(var(--brand-accent));display:flex;align-items:center;justify-content:center}
.fpp-in{flex:1;box-sizing:border-box;border:1px solid hsl(var(--border));border-radius:8px;padding:0 10px;display:flex;align-items:center;font-size:13px}
.fpp-send{width:36px;height:36px;flex-shrink:0;border-radius:8px;background:hsl(var(--brand));color:hsl(var(--brand-foreground));display:flex;align-items:center;justify-content:center}
@keyframes fpp-cam{0%,8%,16%,100%{background:hsl(var(--card))}10%,14%{background:hsl(var(--accent))}}
@keyframes fpp-photo{0%,12%{opacity:0;transform:translateY(6px)}18%,44%{opacity:1;transform:none}48%,100%{opacity:0}}
@keyframes fpp-card{0%,46%{opacity:0;transform:translateY(6px)}52%,70%{opacity:1;transform:none}74%,100%{opacity:0}}
@keyframes fpp-yes{0%,62%,72%,100%{background:hsl(var(--card))}64%,70%{background:hsl(var(--accent))}}
@keyframes fpp-chat{0%,72%{opacity:0;transform:translateY(6px)}78%,100%{opacity:1;transform:none}}
${tapKeyframes("fpp-tap", [
  { at: 8, x: 28, y: 132 },
  { at: 62, x: 90, y: 74 },
])}
@media (prefers-reduced-motion:no-preference){
.fpp-cam{animation:fpp-cam 8s infinite}.fpp-photo{animation:fpp-photo 8s infinite}.fpp-card{animation:fpp-card 8s infinite}
.fpp-yes{animation:fpp-yes 8s infinite}.fpp-chat{animation:fpp-chat 8s infinite}.fpp-dot{animation:fpp-tap 8s infinite}}
`;

export default function PhotoQuestionClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <div className="fpc-abs fpp-photo">
          <span className="fpp-paper">
            <span className="fpp-ln" style={{ width: 52 }} />
            <span className="fpp-ln" style={{ width: 44 }} />
            <span className="fpp-ln" style={{ width: 50 }} />
            <span className="fpp-ln" style={{ width: 30 }} />
          </span>
          <span className="fpc-muted" style={{ fontSize: 13 }}>
            Reading your photo…
          </span>
        </div>
        <div className="fpc-abs fpp-card">
          <div className="fpc-muted" style={{ fontSize: 12, fontWeight: 500 }}>
            Is this your question? · NDA 2023 (I) Q41
          </div>
          <div className="fpc-serif" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            A ball is thrown straight up at 20 m/s. How long…
          </div>
          <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
            <span className="fpc-btn fpp-yes">Yes, explain this one</span>
            <span className="fpc-muted" style={{ height: 30, display: "flex", alignItems: "center", fontSize: 13 }}>
              No, it is another one
            </span>
          </div>
        </div>
        <div className="fpc-abs fpp-chat">
          <span className="fpp-me">Yes, explain this one</span>
          <span className="fpp-v">
            <b style={{ color: "hsl(var(--brand-accent))" }}>V:</b> Let&apos;s work it out together. At the very top, what is the ball&apos;s speed?
          </span>
        </div>
        <div className="fpc-abs fpp-bar">
          <span className="fpp-cam">
            <Camera className="h-5 w-5" />
          </span>
          <span className="fpp-in fpc-muted">Type your question</span>
          <span className="fpp-send">
            <SendHorizontal className="h-4 w-4" />
          </span>
        </div>
        <span className="fpc-dot fpp-dot" />
      </div>
    </div>
  );
}

import { Target } from "lucide-react";
import { chapterFixLine } from "@/lib/drill/chapterFix";
import { CLIP_BASE_CSS, tapKeyframes } from "./clipBase";

/**
 * The Fix your mistakes preview clip (owner-approved mockup, 2026-12-26): the
 * chapter's Fix them line tapped, the drill opens on question 1 of 5, the
 * right option picked. Last frame (Reduce Motion): the drill question answered
 * right. The line's words come from lib/drill/chapterFix. A drawing:
 * aria-hidden. Shared frame: ./clipBase.
 */
const OPTIONS = ["(A) 1 s", "(B) 2 s", "(C) 4 s", "(D) 0.5 s"];

const CSS = `${CLIP_BASE_CSS}
.fpf-line{left:10px;right:10px;top:12px;height:44px;box-sizing:border-box;padding:0 8px 0 10px;display:flex;align-items:center;gap:8px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));opacity:0}
.fpf-go{height:30px;padding:0 12px;display:flex;align-items:center;border-radius:6px;background:hsl(var(--primary));color:hsl(var(--primary-foreground));font-weight:500}
.fpf-drill{inset:0;box-sizing:border-box;padding:8px 10px}
.fpf-bar{margin-top:4px;height:5px;border-radius:3px;background:hsl(var(--muted))}
.fpf-label{margin-top:8px;font-size:12px;font-weight:600;letter-spacing:.04em;color:hsl(var(--brand-accent))}
@keyframes fpf-line{0%,16%{opacity:1}20%,100%{opacity:0}}
@keyframes fpf-go{0%,10%,17%,100%{filter:none}12%,15%{filter:brightness(1.4)}}
@keyframes fpf-drill{0%,18%{opacity:0;transform:translateY(8px)}24%,100%{opacity:1;transform:none}}
@keyframes fpf-ok{0%,54%{border-color:hsl(var(--border));background:hsl(var(--card))}58%,100%{border-color:hsl(var(--result-right));background:hsl(var(--result-right)/.12)}}
@keyframes fpf-late{0%,56%{opacity:0}62%,100%{opacity:1}}
${tapKeyframes("fpf-tap", [
  { at: 10, x: 304, y: 34 },
  { at: 52, x: 144, y: 126 },
])}
@media (prefers-reduced-motion:no-preference){
.fpf-line{animation:fpf-line 8s infinite}.fpf-go{animation:fpf-go 8s infinite}.fpf-drill{animation:fpf-drill 8s infinite}
.fpf-right{animation:fpf-ok 8s infinite}.fpf-late{animation:fpf-late 8s infinite}.fpf-dot{animation:fpf-tap 8s infinite}}
`;

export default function FixMistakesClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <div className="fpc-abs fpf-line">
          <Target className="h-4 w-4 shrink-0" style={{ color: "hsl(var(--brand-accent))" }} />
          <span style={{ flex: 1, fontWeight: 500 }}>{chapterFixLine(3)}</span>
          <span className="fpf-go">Fix them</span>
        </div>
        <div className="fpc-abs fpf-drill">
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
            <span style={{ fontWeight: 600 }}>
              1 <span className="fpc-muted" style={{ fontWeight: 400 }}>of 5</span>
            </span>
            <span className="fpc-muted">3 mistakes · 2 new</span>
          </div>
          <div className="fpf-bar">
            <div style={{ width: "20%", height: 5, borderRadius: 3, background: "hsl(var(--brand))" }} />
          </div>
          <div className="fpf-label">MOTION · VERTICAL THROW</div>
          <div className="fpc-serif">Time to the top at 20 m/s?</div>
          <span className="fpc-abs fpc-ok fpf-late" style={{ right: 10, top: 72, fontSize: 13 }}>
            Correct. Next question
          </span>
          {OPTIONS.map((o, i) => (
            <span
              key={o}
              className={`fpc-chip fpc-serif${i === 1 ? " fpc-right fpf-right" : ""}`}
              style={{ left: 10 + i * 92, top: 108, width: 84, height: 36 }}
            >
              {o}
              {i === 1 && <span className="fpc-ok fpf-late">✓</span>}
            </span>
          ))}
        </div>
        <span className="fpc-dot fpf-dot" />
      </div>
    </div>
  );
}

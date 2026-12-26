import { Signpost } from "lucide-react";
import { CLIP_BASE_CSS, tapKeyframes } from "./clipBase";

/**
 * The Hint preview clip (owner-approved mockup, 2026-12-26): Hint tapped, the
 * hint opens where the solution would, then the right option is picked and
 * marked "with a hint". Last frame (Reduce Motion): hint open, (B) right.
 * A drawing: aria-hidden. Shared frame and rules: ./clipBase.
 */
const OPTIONS = ["(A) 1 s", "(B) 2 s", "(C) 4 s", "(D) 0.5 s"];

const CSS = `${CLIP_BASE_CSS}
.fph-hint{left:10px;top:10px;border-color:hsl(var(--brand-accent)/.45);background:hsl(var(--brand-accent)/.15);color:hsl(var(--brand-accent))}
.fph-panel{left:10px;right:10px;top:48px;height:58px;box-sizing:border-box;padding:6px 10px;border:1px solid hsl(var(--brand-accent)/.25);border-radius:10px;background:hsl(var(--brand-accent)/.06)}
.fph-label{font-size:12px;font-weight:700;letter-spacing:.04em;color:hsl(var(--brand-accent))}
@keyframes fph-press{0%,7%{background:hsl(var(--brand-accent)/.05)}9%,100%{background:hsl(var(--brand-accent)/.15)}}
@keyframes fph-in{0%,11%{opacity:0;transform:translateY(6px)}17%,100%{opacity:1;transform:none}}
@keyframes fph-ok{0%,52%{border-color:hsl(var(--border));background:hsl(var(--card))}56%,100%{border-color:hsl(var(--result-right));background:hsl(var(--result-right)/.12)}}
@keyframes fph-late{0%,54%{opacity:0}60%,100%{opacity:1}}
${tapKeyframes("fph-tap", [
  { at: 8, x: 46, y: 25 },
  { at: 50, x: 144, y: 130 },
])}
@media (prefers-reduced-motion:no-preference){
.fph-hint{animation:fph-press 8s infinite}.fph-panel{animation:fph-in 8s infinite}.fph-right{animation:fph-ok 8s infinite}
.fph-late{animation:fph-late 8s infinite}.fph-dot{animation:fph-tap 8s infinite}}
`;

export default function HintClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <span className="fpc-btn fph-hint">
          <Signpost className="h-4 w-4" />
          Hint
        </span>
        <span className="fpc-btn" style={{ left: 96, top: 10, fontWeight: 500 }}>
          Show solution
        </span>
        <span className="fpc-abs fpc-ok fph-late" style={{ right: 10, top: 17, fontSize: 12 }}>
          Correct, with a hint
        </span>
        <div className="fpc-abs fph-panel">
          <div className="fph-label">HINT</div>
          <div className="fpc-serif">At the top the ball stops, so v = 0. Put that into v = u − gt.</div>
        </div>
        {OPTIONS.map((o, i) => (
          <span
            key={o}
            className={`fpc-chip fpc-serif${i === 1 ? " fpc-right fph-right" : ""}`}
            style={{ left: 10 + i * 92, top: 112, width: 84, height: 36 }}
          >
            {o}
            {i === 1 && <span className="fpc-ok fph-late">✓</span>}
          </span>
        ))}
        <span className="fpc-dot fph-dot" />
      </div>
    </div>
  );
}

import { STEP_KIND_LABEL } from "@/lib/steps/core";
import { CLIP_BASE_CSS, tapKeyframes } from "./clipBase";

/**
 * The Step by step preview clip (owner-approved mockup, 2026-12-26): step 1,
 * a formula check holding step 2, the right answer tapped, "Right. Here is
 * the step.", step 2 opens. Last frame (Reduce Motion): the check answered
 * and step 2 showing. A drawing: aria-hidden. Shared frame: ./clipBase.
 */
const CHECK_OPTIONS = ["v = u − gt", "s = ut", "v² = 2gs"];

const CSS = `${CLIP_BASE_CSS}
.fps-num{width:20px;height:20px;flex-shrink:0;border-radius:50%;background:hsl(var(--brand-accent)/.15);color:hsl(var(--brand-accent));font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center}
.fps-row{left:10px;right:10px;display:flex;gap:8px;align-items:flex-start}
.fps-card{left:10px;right:10px;top:36px;height:84px;box-sizing:border-box;padding:6px 10px;border:1px solid hsl(var(--border));border-radius:10px;background:hsl(var(--card))}
.fps-lab{position:absolute;left:0;top:0;font-size:12px;font-weight:700}
.fps-ask{color:hsl(var(--brand-accent));opacity:0}
@keyframes fps-card{0%,6%{opacity:0;transform:translateY(6px)}12%,100%{opacity:1;transform:none}}
@keyframes fps-ok{0%,40%{border-color:hsl(var(--border));background:hsl(var(--card))}44%,100%{border-color:hsl(var(--result-right));background:hsl(var(--result-right)/.12)}}
@keyframes fps-ask{0%,42%{opacity:1}46%,100%{opacity:0}}
@keyframes fps-right{0%,42%{opacity:0}46%,100%{opacity:1}}
@keyframes fps-step{0%,52%{opacity:0;transform:translateY(6px)}60%,100%{opacity:1;transform:none}}
${tapKeyframes("fps-tap", [{ at: 38, x: 73, y: 99 }])}
@media (prefers-reduced-motion:no-preference){
.fps-card{animation:fps-card 8s infinite}.fps-pick{animation:fps-ok 8s infinite}.fps-ask{animation:fps-ask 8s infinite}
.fps-said{animation:fps-right 8s infinite}.fps-next{animation:fps-step 8s infinite}.fps-dot{animation:fps-tap 8s infinite}}
`;

export default function StepByStepClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <div className="fpc-abs fps-row" style={{ top: 8 }}>
          <span className="fps-num">1</span>
          <span className="fpc-serif">At the top the ball stops, so v = 0.</span>
        </div>
        <div className="fpc-abs fps-card">
          <div style={{ position: "relative", height: 18 }}>
            <span className="fps-lab fps-ask">{`${STEP_KIND_LABEL.formula} check`.toUpperCase()}</span>
            <span className="fps-lab fpc-ok fps-said">Right. Here is the step.</span>
          </div>
          <div>What do you use next?</div>
          <div style={{ position: "relative", height: 32, marginTop: 4 }}>
            {CHECK_OPTIONS.map((o, i) => (
              <span
                key={o}
                className={`fpc-chip fpc-serif${i === 0 ? " fpc-right fps-pick" : ""}`}
                style={{ left: i * 114, top: 0, width: 106, height: 30 }}
              >
                {o}
              </span>
            ))}
          </div>
        </div>
        <div className="fpc-abs fps-row fps-next" style={{ top: 128 }}>
          <span className="fps-num">2</span>
          <span className="fpc-serif">0 = 20 − 10t, so t = 2 s.</span>
        </div>
        <span className="fpc-dot fps-dot" />
      </div>
    </div>
  );
}

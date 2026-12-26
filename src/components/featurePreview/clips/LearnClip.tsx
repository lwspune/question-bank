import { CLIP_BASE_CSS, tapKeyframes } from "./clipBase";

/**
 * The Learn preview clip (owner-approved mockup, 2026-12-26): a slide whose
 * bars show the speed falling, Next, a question, the right answer, Correct!,
 * and the ring filling to Mastered. Last frame (Reduce Motion): the question
 * answered and Mastered. A drawing: aria-hidden. Shared frame: ./clipBase.
 */
const CSS = `${CLIP_BASE_CSS}
.fpl-slide{inset:0;opacity:0}
.fpl-row{left:10px;display:flex;align-items:center;gap:8px;font-size:13px}
.fpl-t{width:30px;color:hsl(var(--muted-foreground))}
.fpl-bar{display:block;height:14px;border-radius:4px;background:hsl(var(--brand))}
.fpl-next{right:10px;bottom:8px;background:hsl(var(--brand));border-color:hsl(var(--brand));color:hsl(var(--brand-foreground))}
.fpl-q{inset:0}
.fpl-ring{position:absolute;right:12px;top:6px;transform:rotate(-90deg)}
.fpl-mast{right:6px;top:54px;padding:1px 8px;border-radius:999px;background:hsl(var(--result-right)/.12);color:hsl(var(--result-right));font-size:12px;font-weight:700}
@keyframes fpl-slide{0%,28%{opacity:1}32%,100%{opacity:0}}
@keyframes fpl-b1{0%,4%{width:0}12%,100%{width:200px}}
@keyframes fpl-b2{0%,10%{width:0}18%,100%{width:100px}}
@keyframes fpl-zero{0%,18%{opacity:0}23%,100%{opacity:1}}
@keyframes fpl-next{0%,22%,29%,100%{filter:none}24%,27%{filter:brightness(1.4)}}
@keyframes fpl-q{0%,30%{opacity:0;transform:translateY(8px)}36%,100%{opacity:1;transform:none}}
@keyframes fpl-ok{0%,50%{border-color:hsl(var(--border));background:hsl(var(--card))}54%,100%{border-color:hsl(var(--result-right));background:hsl(var(--result-right)/.12)}}
@keyframes fpl-cor{0%,52%{opacity:0}57%,100%{opacity:1}}
@keyframes fpl-ring{0%,62%{stroke-dashoffset:33.5}72%,100%{stroke-dashoffset:0}}
@keyframes fpl-mast{0%,72%{opacity:0;transform:scale(.8)}78%,100%{opacity:1;transform:none}}
${tapKeyframes("fpl-tap", [
  { at: 24, x: 326, y: 133 },
  { at: 48, x: 176, y: 114 },
])}
@media (prefers-reduced-motion:no-preference){
.fpl-slide{animation:fpl-slide 8s infinite}.fpl-b1{animation:fpl-b1 8s infinite}.fpl-b2{animation:fpl-b2 8s infinite}
.fpl-zero{animation:fpl-zero 8s infinite}.fpl-next{animation:fpl-next 8s infinite}.fpl-q{animation:fpl-q 8s infinite}
.fpl-right{animation:fpl-ok 8s infinite}.fpl-cor{animation:fpl-cor 8s infinite}.fpl-arc{animation:fpl-ring 8s infinite}
.fpl-mast{animation:fpl-mast 8s infinite}.fpl-dot{animation:fpl-tap 8s infinite}}
`;

export default function LearnClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <div className="fpc-abs fpl-slide">
          <div className="fpc-abs" style={{ left: 10, right: 10, top: 8, fontWeight: 600 }}>
            Going up, the ball slows by 10 m/s every second.
          </div>
          <div className="fpc-abs fpl-row" style={{ top: 50 }}>
            <span className="fpl-t">0 s</span>
            <span className="fpl-bar fpl-b1" style={{ width: 200 }} />
          </div>
          <div className="fpc-abs fpl-row" style={{ top: 74 }}>
            <span className="fpl-t">1 s</span>
            <span className="fpl-bar fpl-b2" style={{ width: 100 }} />
          </div>
          <div className="fpc-abs fpl-row" style={{ top: 98 }}>
            <span className="fpl-t">2 s</span>
            <span className="fpl-zero" style={{ color: "hsl(var(--brand-accent))", fontWeight: 600 }}>
              0 m/s: the top
            </span>
          </div>
          <span className="fpc-btn fpl-next">Next</span>
        </div>
        <div className="fpc-abs fpl-q">
          <div className="fpc-abs" style={{ left: 10, top: 8, width: 270 }}>
            <div className="fpc-muted" style={{ fontSize: 12, fontWeight: 600 }}>
              Tap an answer
            </div>
            <div className="fpc-serif">Thrown up at 20 m/s. Time to the top?</div>
          </div>
          <svg className="fpl-ring" width="44" height="44" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r="16" fill="none" stroke="hsl(var(--border))" strokeWidth="5" />
            <circle
              className="fpl-arc"
              cx="22"
              cy="22"
              r="16"
              fill="none"
              stroke="hsl(var(--result-right))"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="100.5"
              strokeDashoffset="0"
            />
          </svg>
          <span className="fpc-abs fpl-mast">Mastered</span>
          <span className="fpc-abs fpc-ok fpl-cor" style={{ left: 10, top: 72, fontSize: 13 }}>
            Correct!
          </span>
          {["1 s", "2 s", "4 s"].map((o, i) => (
            <span
              key={o}
              className={`fpc-chip fpc-serif${i === 1 ? " fpc-right fpl-right" : ""}`}
              style={{ left: 10 + i * 114, top: 96, width: 104, height: 36 }}
            >
              {o}
            </span>
          ))}
        </div>
        <span className="fpc-dot fpl-dot" />
      </div>
    </div>
  );
}

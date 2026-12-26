import { ASK_BOX_COPY, ASK_BOX_REASONS, askBoxLead } from "@/lib/questions/askBox";

/**
 * The "How did you get it?" preview clip (owner-approved mockup, 2026-12-26): an
 * 8-second loop of the box being used. Working typed, Send to V tapped, V's
 * reply on the card. The box's words come from lib/questions/askBox, so the
 * drawing cannot drift from the real box.
 *
 * A DRAWING, not page text: aria-hidden, and drawn at 1.25x then scaled to
 * 0.8, like a notes diagram (DESIGN_SPEC.md Rule 4's diagram exception), so
 * no size in code is under 12 px. Its CSS ships inside this lazily loaded
 * chunk, so pages that never show the popup carry none of it. With Reduce
 * Motion on, the animations stop and the last frame (V's reply) stays: every
 * element's own style IS that frame; the keyframes only describe the way there.
 */

const CSS = `
.fpc{position:relative;width:290px;height:125px;overflow:hidden}
.fpc-s{position:absolute;left:0;top:0;width:362px;height:156px;transform:scale(.8);transform-origin:0 0;font-family:inherit;color:hsl(var(--foreground))}
.fpc-card{position:absolute;inset:0;box-sizing:border-box;padding:10px;border:1px dashed hsl(var(--brand-accent)/.45);border-radius:12px;background:hsl(var(--card));display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:20px}
.fpc-lead{font-weight:600}
.fpc-row{display:flex;gap:6px}
.fpc-chip{height:25px;display:flex;align-items:center;padding:0 7px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));font-size:12.5px;white-space:nowrap}
.fpc-in{height:35px;box-sizing:border-box;border:1px solid hsl(var(--border));border-radius:8px;padding:0 10px;display:flex;align-items:center}
.fpc-btn{height:30px;display:flex;align-items:center;padding:0 10px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));font-size:13px;font-weight:600}
.fpc-muted{color:hsl(var(--muted-foreground))}
.fpc-v{color:hsl(var(--brand-accent));font-weight:600}
.fpc-dot{position:absolute;left:-14px;top:-14px;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:2px solid hsl(var(--brand));background:hsl(var(--brand)/.3);opacity:0}
@keyframes fpc-clip{0%{opacity:0}4%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes fpc-box{0%,50%{opacity:1}53%,97%{opacity:0}100%{opacity:1}}
@keyframes fpc-type{0%,8%{clip-path:inset(0 100% 0 0)}35%,100%{clip-path:inset(0 0 0 0)}}
@keyframes fpc-send{0%,43%{background:hsl(var(--card));color:hsl(var(--foreground))}45%,48%{background:hsl(var(--brand));color:hsl(var(--brand-foreground))}50%,100%{background:hsl(var(--card));color:hsl(var(--foreground))}}
@keyframes fpc-reply{0%,52%{opacity:0;transform:translateY(10px)}58%,100%{opacity:1;transform:none}}
@keyframes fpc-tap{0%,37%{opacity:0;transform:translate(210px,175px) scale(1)}41%{opacity:1;transform:translate(53px,130px) scale(1)}44%{transform:translate(53px,130px) scale(.65)}46%{opacity:1;transform:translate(53px,130px) scale(1)}49%,100%{opacity:0;transform:translate(53px,130px)}}
@media (prefers-reduced-motion:no-preference){
.fpc-s{animation:fpc-clip 8s infinite}.fpc-box{animation:fpc-box 8s infinite}.fpc-typed{animation:fpc-type 8s steps(16,end) infinite}
.fpc-send{animation:fpc-send 8s infinite}.fpc-reply{animation:fpc-reply 8s infinite}.fpc-dot{animation:fpc-tap 8s infinite}}
`;

export default function AskBoxClip() {
  return (
    <div className="fpc" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpc-s">
        <div className="fpc-card fpc-box" style={{ opacity: 0 }}>
          <div className="fpc-lead">{askBoxLead("C")}</div>
          <div className="fpc-row">
            {ASK_BOX_REASONS.map((r) => (
              <span key={r.id} className="fpc-chip">
                {r.label}
              </span>
            ))}
          </div>
          <div className="fpc-in">
            <span className="fpc-typed">I did 2u/g = 4 s</span>
          </div>
          <div className="fpc-row">
            <span className="fpc-btn fpc-send">{ASK_BOX_COPY.send}</span>
            <span className="fpc-btn">{ASK_BOX_COPY.solution}</span>
          </div>
        </div>
        <div className="fpc-card fpc-reply" style={{ bottom: "auto" }}>
          <div className="fpc-muted">
            <b style={{ color: "hsl(var(--foreground))" }}>You:</b> I did 2u/g = 4 s
          </div>
          <div>
            <span className="fpc-v">V:</span> Close! 2u/g is the whole trip, up and back down. The top comes halfway, at u/g = 2 s.
          </div>
          <div className="fpc-row fpc-muted" style={{ alignItems: "center", fontSize: "13px" }}>
            {ASK_BOX_COPY.helped}
            <span className="fpc-chip" style={{ color: "hsl(var(--foreground))" }}>
              {ASK_BOX_COPY.yes}
            </span>
            <span className="fpc-chip" style={{ color: "hsl(var(--foreground))" }}>
              {ASK_BOX_COPY.notYet}
            </span>
          </div>
        </div>
        <span className="fpc-dot" />
      </div>
    </div>
  );
}

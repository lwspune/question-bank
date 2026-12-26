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
.fpa{position:relative;width:290px;height:125px;overflow:hidden}
.fpa-s{position:absolute;left:0;top:0;width:362px;height:156px;transform:scale(.8);transform-origin:0 0;font-family:inherit;color:hsl(var(--foreground))}
.fpa-card{position:absolute;inset:0;box-sizing:border-box;padding:10px;border:1px dashed hsl(var(--brand-accent)/.45);border-radius:12px;background:hsl(var(--card));display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:20px}
.fpa-lead{font-weight:600}
.fpa-row{display:flex;gap:6px}
.fpa-chip{height:25px;display:flex;align-items:center;padding:0 7px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));font-size:12.5px;white-space:nowrap}
.fpa-in{height:35px;box-sizing:border-box;border:1px solid hsl(var(--border));border-radius:8px;padding:0 10px;display:flex;align-items:center}
.fpa-btn{height:30px;display:flex;align-items:center;padding:0 10px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));font-size:13px;font-weight:600}
.fpa-muted{color:hsl(var(--muted-foreground))}
.fpa-v{color:hsl(var(--brand-accent));font-weight:600}
.fpa-dot{position:absolute;left:-14px;top:-14px;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:2px solid hsl(var(--brand));background:hsl(var(--brand)/.3);opacity:0}
@keyframes fpa-clip{0%{opacity:0}4%,92%{opacity:1}97%,100%{opacity:0}}
@keyframes fpa-box{0%,50%{opacity:1}53%,97%{opacity:0}100%{opacity:1}}
@keyframes fpa-type{0%,8%{clip-path:inset(0 100% 0 0)}35%,100%{clip-path:inset(0 0 0 0)}}
@keyframes fpa-send{0%,43%{background:hsl(var(--card));color:hsl(var(--foreground))}45%,48%{background:hsl(var(--brand));color:hsl(var(--brand-foreground))}50%,100%{background:hsl(var(--card));color:hsl(var(--foreground))}}
@keyframes fpa-reply{0%,52%{opacity:0;transform:translateY(10px)}58%,100%{opacity:1;transform:none}}
@keyframes fpa-tap{0%,37%{opacity:0;transform:translate(210px,175px) scale(1)}41%{opacity:1;transform:translate(53px,130px) scale(1)}44%{transform:translate(53px,130px) scale(.65)}46%{opacity:1;transform:translate(53px,130px) scale(1)}49%,100%{opacity:0;transform:translate(53px,130px)}}
@media (prefers-reduced-motion:no-preference){
.fpa-s{animation:fpa-clip 8s infinite}.fpa-box{animation:fpa-box 8s infinite}.fpa-typed{animation:fpa-type 8s steps(16,end) infinite}
.fpa-send{animation:fpa-send 8s infinite}.fpa-reply{animation:fpa-reply 8s infinite}.fpa-dot{animation:fpa-tap 8s infinite}}
`;

export default function AskBoxClip() {
  return (
    <div className="fpa" aria-hidden="true">
      <style>{CSS}</style>
      <div className="fpa-s">
        <div className="fpa-card fpa-box" style={{ opacity: 0 }}>
          <div className="fpa-lead">{askBoxLead("C")}</div>
          <div className="fpa-row">
            {ASK_BOX_REASONS.map((r) => (
              <span key={r.id} className="fpa-chip">
                {r.label}
              </span>
            ))}
          </div>
          <div className="fpa-in">
            <span className="fpa-typed">I did 2u/g = 4 s</span>
          </div>
          <div className="fpa-row">
            <span className="fpa-btn fpa-send">{ASK_BOX_COPY.send}</span>
            <span className="fpa-btn">{ASK_BOX_COPY.solution}</span>
          </div>
        </div>
        <div className="fpa-card fpa-reply" style={{ bottom: "auto" }}>
          <div className="fpa-muted">
            <b style={{ color: "hsl(var(--foreground))" }}>You:</b> I did 2u/g = 4 s
          </div>
          <div>
            <span className="fpa-v">V:</span> Close! 2u/g is the whole trip, up and back down. The top comes halfway, at u/g = 2 s.
          </div>
          <div className="fpa-row fpa-muted" style={{ alignItems: "center", fontSize: "13px" }}>
            {ASK_BOX_COPY.helped}
            <span className="fpa-chip" style={{ color: "hsl(var(--foreground))" }}>
              {ASK_BOX_COPY.yes}
            </span>
            <span className="fpa-chip" style={{ color: "hsl(var(--foreground))" }}>
              {ASK_BOX_COPY.notYet}
            </span>
          </div>
        </div>
        <span className="fpa-dot" />
      </div>
    </div>
  );
}

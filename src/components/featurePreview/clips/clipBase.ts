/**
 * What every preview clip shares (owner-approved mockups, 2026-12-26): the
 * 290 x 125 frame, a scene drawn at 362 x 156 and scaled to 0.8 (DESIGN_SPEC
 * Rule 4's diagram exception, so no size in code is under 12 px), the 8-second
 * loop that fades out and back in, and the tap dot.
 *
 * REDUCE MOTION: every animation sits under prefers-reduced-motion:
 * no-preference, so with it on nothing moves and each element's OWN style is
 * what shows. Each clip therefore styles every element as its LAST frame (the
 * hint open, the answer marked right) and the keyframes only describe the way
 * there. A clip's CSS ships inside the popup's lazily loaded chunk.
 */

export const CLIP_BASE_CSS = `
.fpc{position:relative;width:290px;height:125px;overflow:hidden}
.fpc-s{position:absolute;left:0;top:0;width:362px;height:156px;transform:scale(.8);transform-origin:0 0;color:hsl(var(--foreground));font-size:14px;line-height:19px}
.fpc-abs{position:absolute}
.fpc-serif{font-family:var(--font-serif),Georgia,serif}
.fpc-muted{color:hsl(var(--muted-foreground))}
.fpc-ok{color:hsl(var(--result-right));font-weight:600}
.fpc-chip{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));white-space:nowrap}
.fpc-right{border-color:hsl(var(--result-right));background:hsl(var(--result-right)/.12)}
.fpc-btn{position:absolute;box-sizing:border-box;height:30px;display:flex;align-items:center;gap:5px;padding:0 10px;border:1px solid hsl(var(--border));border-radius:8px;background:hsl(var(--card));font-size:13px;font-weight:600;white-space:nowrap}
.fpc-dot{position:absolute;left:-14px;top:-14px;width:28px;height:28px;box-sizing:border-box;border-radius:50%;border:2px solid hsl(var(--brand));background:hsl(var(--brand)/.3);opacity:0}
@keyframes fpc-loop{0%{opacity:0}4%,92%{opacity:1}97%,100%{opacity:0}}
@media (prefers-reduced-motion:no-preference){.fpc-s{animation:fpc-loop 8s infinite}}
`;

/**
 * Keyframes for the tap dot: it fades in at each tap's start (a percentage of
 * the 8 s loop), presses, and fades out. Taps must be at least 12 points apart
 * so the percentages keep rising. x and y are the tap's centre in the 362 x 156 scene.
 */
export function tapKeyframes(name: string, taps: readonly { at: number; x: number; y: number }[]): string {
  const f: string[] = [];
  const at = (p: number, o: number, x: number, y: number, s: number) =>
    f.push(`${p}%{opacity:${o};transform:translate(${x}px,${y}px) scale(${s})}`);
  at(0, 0, taps[0].x + 40, taps[0].y + 30, 1);
  for (const t of taps) {
    at(t.at - 4, 0, t.x + 40, t.y + 30, 1);
    at(t.at, 1, t.x, t.y, 1);
    at(t.at + 2, 1, t.x, t.y, 0.65);
    at(t.at + 4, 1, t.x, t.y, 1);
    at(t.at + 6, 0, t.x, t.y, 1);
  }
  const last = taps[taps.length - 1];
  at(100, 0, last.x, last.y, 1);
  return `@keyframes ${name}{${f.join("")}}`;
}

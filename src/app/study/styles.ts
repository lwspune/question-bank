/** The buttons of a lesson (DESIGN_SPEC rules 1, 2 and 10): one filled a screen, 44 px to tap. */
const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";
const BASE = `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors disabled:pointer-events-none disabled:opacity-60 ${FOCUS}`;
export const FILLED = `${BASE} bg-brand text-brand-foreground hover:bg-brand/90`;
export const OUTLINED = `${BASE} border bg-card hover:bg-accent`;
export const PLAIN = `${BASE} text-brand-accent underline-offset-4 hover:underline`;
/** The student's choices sit on the student's side, as in V's chat. */
export const CHOICES = "flex flex-col items-end gap-2";

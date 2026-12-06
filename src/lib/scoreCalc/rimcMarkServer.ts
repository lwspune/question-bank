/**
 * Mark one RIMC answer set on the server: the paper from the bank, another
 * booklet code put into code D's order (0324), then markRimc. Shared by the
 * score route and the report route, so the report can never mark differently
 * from the score the student saw. Server-only.
 */
import "server-only";
import { RIMC_PAPERS, RIMC_SITTING, isBookletOrder, markRimc, parseRimcInput, toReferenceOrder, type RawRimcInput } from "./rimc";
import { getRimcPaper, type RimcServerPaper } from "./rimcServer";
import { getBookletOrders } from "./bookletUploadsServer";

export type RimcMarkOutcome =
  | { ok: true; paper: RimcServerPaper; marked: Extract<ReturnType<typeof markRimc>, { ok: true }>; ref: number[] | null }
  | { ok: false; status: number; error: string };

export async function markRimcRequest(raw: RawRimcInput): Promise<RimcMarkOutcome> {
  let paper: RimcServerPaper;
  try {
    paper = await getRimcPaper();
  } catch (e) {
    console.error("[rimc] paper read failed", e);
    return { ok: false, status: 503, error: "We could not load the answer key just now. Try again in a minute." };
  }
  const parsed = parseRimcInput(paper, raw);
  if (!parsed.ok) return { ok: false, status: 400, error: parsed.error };

  let ref: number[] | null = null;
  if (!RIMC_SITTING.liveCodes.includes(raw.code)) {
    try {
      ref = (await getBookletOrders("rimc"))[raw.code] ?? null;
    } catch (e) {
      console.error("[rimc] booklet orders read failed", e);
    }
    if (!ref || !isBookletOrder(ref, RIMC_PAPERS.gk.questions)) {
      return { ok: false, status: 400, error: `We cannot mark GK booklet code ${raw.code} yet. Check your Maths and English, and send us your GK photos.` };
    }
    const inD = parseRimcInput(paper, { ...raw, gk: toReferenceOrder(raw.gk, ref) });
    if (!inD.ok) return { ok: false, status: 400, error: inD.error };
    parsed.value.gk = inD.value.gk;
  }
  const marked = markRimc(paper, parsed.value);
  if (!marked.ok) {
    console.error(`[rimc] marking refused: ${marked.error}`);
    return { ok: false, status: 503, error: "We could not mark your answers just now. Try again in a minute." };
  }
  return { ok: true, paper, marked, ref };
}

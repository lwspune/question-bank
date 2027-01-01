import "server-only";
import { conceptLabel } from "@/lib/basics/check";
import { getIdeaNote } from "@/lib/basics/checkService";
import type { IdeaRow } from "./query";
import { plainName } from "./words";

/** An idea's name as its notes card has it, for the ideas no quick question names. */
export async function nameOf(idea: Pick<IdeaRow, "idea" | "name">): Promise<string> {
  return plainName(idea.name ?? (await getIdeaNote(idea.idea))?.name ?? conceptLabel(idea.idea, null));
}

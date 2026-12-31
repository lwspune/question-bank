import RichText from "@/components/math/RichText";
import KatexRenderer from "@/components/math/KatexRenderer";
import FormulaBlock from "@/app/notes/_components/FormulaBlock";
import ReferenceTableBlock from "@/app/notes/_components/ReferenceTableBlock";
import type { ConceptUnit } from "@/app/notes/_types";

/** One idea as our notes teach it, short: Back to basics (0398) and Study with V's Learn part (0401). */
export default function IdeaNote({ note }: { note: ConceptUnit }) {
  const trap = note.traps?.[0];
  return (
    <div className="space-y-4 font-serif text-base leading-relaxed">
      <div>
        <KatexRenderer text={note.intuition} />
      </div>
      <div>
        <RichText text={note.definition} />
      </div>
      {note.kind === "formula" && note.formula && <FormulaBlock formula={note.formula} />}
      {note.kind === "reference" && <ReferenceTableBlock table={note.table} />}
      {trap && (
        <div>
          <p className="font-semibold">
            Watch out: <KatexRenderer text={trap.title} />
          </p>
          <div>
            <KatexRenderer text={trap.body} />
          </div>
        </div>
      )}
    </div>
  );
}

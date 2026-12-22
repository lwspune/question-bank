import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rrb-ntpc-undergraduate-chemistry");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rrb-ntpc-undergraduate-chemistry" />;
}

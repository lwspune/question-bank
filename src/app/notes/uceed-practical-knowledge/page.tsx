import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("uceed-practical-knowledge");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="uceed-practical-knowledge" />;
}

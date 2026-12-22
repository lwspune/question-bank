import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("ctet-paper-2-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="ctet-paper-2-science" />;
}

import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("mpsc-group-b-c-general-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="mpsc-group-b-c-general-science" />;
}

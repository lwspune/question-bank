import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("bihar-10-social-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="bihar-10-social-science" />;
}

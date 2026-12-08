import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rms-cet-9-social-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rms-cet-9-social-science" />;
}

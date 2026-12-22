import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rajasthan-10-social-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rajasthan-10-social-science" />;
}

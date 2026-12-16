import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("aissee-6-english");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="aissee-6-english" />;
}

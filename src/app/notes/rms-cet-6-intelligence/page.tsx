import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rms-cet-6-intelligence");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rms-cet-6-intelligence" />;
}

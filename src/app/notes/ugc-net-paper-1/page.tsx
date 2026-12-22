import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("ugc-net-paper-1");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="ugc-net-paper-1" />;
}

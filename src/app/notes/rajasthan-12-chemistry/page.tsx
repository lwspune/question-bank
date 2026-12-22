import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rajasthan-12-chemistry");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rajasthan-12-chemistry" />;
}

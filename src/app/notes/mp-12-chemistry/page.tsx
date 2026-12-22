import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("mp-12-chemistry");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="mp-12-chemistry" />;
}

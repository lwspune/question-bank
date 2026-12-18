import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("up-board-12-chemistry");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="up-board-12-chemistry" />;
}

import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("mpsc-state-services-decision-making");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="mpsc-state-services-decision-making" />;
}

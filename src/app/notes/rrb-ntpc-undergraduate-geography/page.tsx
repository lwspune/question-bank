import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("rrb-ntpc-undergraduate-geography");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="rrb-ntpc-undergraduate-geography" />;
}

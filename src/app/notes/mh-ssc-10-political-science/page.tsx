import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("mh-ssc-10-political-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="mh-ssc-10-political-science" />;
}

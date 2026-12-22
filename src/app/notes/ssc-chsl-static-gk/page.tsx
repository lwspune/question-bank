import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("ssc-chsl-static-gk");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="ssc-chsl-static-gk" />;
}

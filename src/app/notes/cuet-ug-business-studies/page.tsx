import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("cuet-ug-business-studies");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="cuet-ug-business-studies" />;
}

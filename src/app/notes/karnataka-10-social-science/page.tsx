import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("karnataka-10-social-science");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="karnataka-10-social-science" />;
}

import NotesSubjectLanding, {
  buildSubjectMetadata,
} from "@/app/notes/_components/NotesSubjectLanding";

export const revalidate = 86400;

export const metadata = buildSubjectMetadata("karnataka-12-chemistry");

export default function Page() {
  return <NotesSubjectLanding subjectRoute="karnataka-12-chemistry" />;
}

import { notesSubtopicRoute as route } from "@/app/notes/_components/notesRoutes";

// Every notes subtopic page of every subject, from one route file (ARCHITECTURE_SPEC.md 1.7).
export const revalidate = 86400;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

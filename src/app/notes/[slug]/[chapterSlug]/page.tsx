import { notesChapterRoute as route } from "@/app/notes/_components/notesRoutes";

// Every notes chapter of every subject, from one route file (ARCHITECTURE_SPEC.md 1.7).
export const revalidate = 86400;
// Only the registered chapters exist: any other slug (and anything under an exam hub) matches no
// route and gets the full site 404 (a notFound() inside the page renders an error shell).
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

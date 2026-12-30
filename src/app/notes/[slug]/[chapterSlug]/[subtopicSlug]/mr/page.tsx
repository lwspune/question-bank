import { notesTranslatedSubtopicRoute } from "@/app/notes/_components/notesRoutes";

// A notes topic in Marathi, at its own address (src/lib/notes/translationIndex.ts lists the chapters).
// Like the English topic page: a few are pre-built, the rest render on first visit, and an
// unknown one is a 404 from the page itself.
const route = notesTranslatedSubtopicRoute("mr");
export const revalidate = 86400;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

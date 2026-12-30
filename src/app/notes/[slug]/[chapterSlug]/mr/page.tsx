import { notesTranslatedChapterRoute } from "@/app/notes/_components/notesRoutes";

// A notes chapter in Marathi, at its own address (src/lib/notes/translationIndex.ts lists them).
const route = notesTranslatedChapterRoute("mr");
export const revalidate = 86400;
// Only the chapters written in Marathi exist here; any other gets the full site 404.
export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;

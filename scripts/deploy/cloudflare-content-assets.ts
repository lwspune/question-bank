/**
 * After `opennextjs-cloudflare build`: put the content files into the Worker's static assets
 * (.open-next/assets/_content/<set>/), where the site reads them on Cloudflare.
 * Why and checks: scripts/lib/cloudflareContentAssets.ts. Run by .github/workflows/deploy-cloudflare.yml.
 *
 *   npx tsx scripts/deploy/cloudflare-content-assets.ts     # exit 1 on any mismatch
 */
import path from "node:path";
import { copyContentAssets } from "../lib/cloudflareContentAssets";
import { NOTES_CONTENT_DIR } from "@/lib/notes/contentFiles";
import { GALLERY_CONTENT_DIR } from "@/lib/gallery/contentFilesBuild";

const REPO = path.resolve(__dirname, "../..");

try {
  const copied = copyContentAssets(
    [
      { set: "notes", from: path.join(REPO, NOTES_CONTENT_DIR) },
      { set: "gallery", from: path.join(REPO, GALLERY_CONTENT_DIR) },
    ],
    path.join(REPO, ".open-next/assets"),
  );
  for (const c of copied) console.log(`${c.set}: ${c.files} files, ${(c.bytes / 1048576).toFixed(1)} MiB into .open-next/assets/_content/${c.set}/`);
} catch (err) {
  console.error(String(err instanceof Error ? err.message : err));
  process.exit(1);
}

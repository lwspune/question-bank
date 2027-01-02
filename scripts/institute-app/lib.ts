/** The rules for the list of Android apps (apps.json). Pure: spec in tests/institute-app.test.ts. */
export type InstituteApp = {
  slug: string;
  /** Under the icon on the phone, and the APK's file name. */
  name: string;
  /** Android's permanent id. NEVER change one that students have: the phone sees a different app. */
  packageId: string;
  /** A file in logos/, or null for the plain PYQ Vault icon. */
  logo: string | null;
  /** Raise by 1 for every new APK handed out; Android refuses a lower one. */
  versionCode: number;
};
export type AppsFile = { fingerprint: string; apps: InstituteApp[] };

const repeated = (values: string[]) => [...new Set(values.filter((v, i) => values.indexOf(v) !== i))];

export function validateApps({ fingerprint, apps }: AppsFile): string[] {
  const errors: string[] = [];
  if (!/^([0-9A-F]{2}:){31}[0-9A-F]{2}$/.test(fingerprint)) errors.push("fingerprint is not a SHA-256 in AB:CD form");
  for (const a of apps) {
    if (!/^[a-z][a-z0-9-]*$/.test(a.slug)) errors.push(`${a.slug}: slug must be lowercase letters, digits and hyphens`);
    if (!/^com\.pyqvault\.[a-z][a-z0-9_]*$/.test(a.packageId)) errors.push(`${a.slug}: packageId must be com.pyqvault.<word>`);
    if (!/^[A-Za-z0-9][A-Za-z0-9 .&-]{0,29}$/.test(a.name)) errors.push(`${a.slug}: name must be 1-30 letters, digits, spaces, . & -`);
    if (a.logo !== null && !/^[a-z0-9-]+\.(png|jpg)$/.test(a.logo)) errors.push(`${a.slug}: logo must be a .png or .jpg in logos/`);
    if (!Number.isInteger(a.versionCode) || a.versionCode < 1) errors.push(`${a.slug}: versionCode must be a whole number from 1`);
  }
  for (const key of ["slug", "packageId", "name"] as const) {
    for (const v of repeated(apps.map((a) => a[key]))) errors.push(`two apps share the ${key} ${v}`);
  }
  return errors;
}

export function buildAssetLinks({ fingerprint, apps }: AppsFile) {
  return apps.map((a) => ({
    relation: ["delegate_permission/common.handle_all_urls"],
    target: { namespace: "android_app", package_name: a.packageId, sha256_cert_fingerprints: [fingerprint] },
  }));
}

export function findApp({ apps }: AppsFile, slug: string): InstituteApp {
  const app = apps.find((a) => a.slug === slug);
  if (!app) throw new Error(`no app "${slug}" in apps.json; there is: ${apps.map((a) => a.slug).join(", ")}`);
  return app;
}

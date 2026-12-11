// The routes that print PDFs with headless Chrome, and the CloudFront paths that reach them
// (owner 2026-12-10, bundle plan Part 2). open-next.aws.prod.config.ts packs them into their own
// function, `pdf`, so Chrome (67 MB) leaves the main server's 250 MB zip. Kept here, not in the
// config, so the test can read them: tsc leaves the config out (its imports need @opennextjs/aws).
//
// The routes are exactly the route files importing lib/export/pdf/printPdf, and the patterns catch
// those routes and no other (/api/export/access shares the path and does not print):
// tests/aws-pdf-function-config.test.ts.
export const PDF_ROUTES = [
  "app/api/export/route",
  "app/api/export/formula-sheet/route",
  "app/api/export/revision-sheet/route",
  "app/api/score/rimc/report/route",
];

export const PDF_PATTERNS = [
  "api/export",
  "api/export/formula-sheet*",
  "api/export/revision-sheet*",
  "api/score/rimc/report*",
];

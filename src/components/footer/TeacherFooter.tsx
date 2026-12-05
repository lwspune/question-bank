import QuietLink from "@/components/QuietLink";
import { legalLinks } from "@/lib/nav/footerLinks";

/**
 * The footer on the teacher site, createquestionpaper.pyqvault.com
 * (TEACHER_SITE_SPEC.md): what it is and the legal pages. No student links.
 */
export default function TeacherFooter() {
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="mx-auto max-w-7xl px-6 py-8 text-xs text-muted-foreground">
        <p>
          <span className="font-medium">PYQ Vault for teachers</span>. Question papers built from real
          past-year questions, with answer keys.
        </p>
        <nav aria-label="Legal" className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
          {legalLinks().map((l) => (
            <QuietLink key={l.href} href={l.href} className="transition-colors hover:text-foreground">
              {l.label}
            </QuietLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}

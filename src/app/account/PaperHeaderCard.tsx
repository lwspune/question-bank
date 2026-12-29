import PaperHeaderForm from "@/components/papers/PaperHeaderForm";
import type { SessionMember } from "@/lib/auth";
import type { HeaderProfile } from "@/lib/export/headerStore";

/**
 * Institute staff: the name and logo printed at the top of the institute's
 * papers (0394). Its admin edits; its other teachers see what prints. The
 * download boxes link here (#paper-header).
 */
export default function PaperHeaderCard({ member, profile }: { member: SessionMember; profile: HeaderProfile }) {
  const saved = profile.displayName !== null || profile.hasLogo;
  return (
    <section id="paper-header" aria-labelledby="paper-header-title" className="mb-6 scroll-mt-20 rounded-xl border bg-card p-6">
      <h2 id="paper-header-title" className="font-semibold">
        Name and logo on papers
      </h2>
      <p className="mt-1 text-sm text-muted-foreground">
        Printed at the top of every question paper and answer key your institute&apos;s staff download, in Word and PDF.
      </p>
      {member.role === "ADMIN" ? (
        <PaperHeaderForm
          className="mt-5"
          // Nothing saved yet: start from the institute's name. It prints only once saved.
          initialName={profile.displayName ?? (saved ? "" : member.orgName.slice(0, 80))}
          hasLogo={profile.hasLogo}
          endpoint="/api/institute/paper-header"
          logoUrl="/api/institute/logo"
          nameLabel="Institute name"
        />
      ) : (
        <div className="mt-4 flex items-center gap-4 text-sm">
          {profile.hasLogo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/api/institute/logo" alt="Your institute's logo" className="max-h-14 max-w-[5.5rem] object-contain" />
          )}
          <p>
            {profile.displayName && <span className="block font-medium">{profile.displayName}</span>}
            <span className="text-muted-foreground">
              {saved ? "Your institute's admin can change this." : "Not set yet. Your institute's admin can add it."}
            </span>
          </p>
        </div>
      )}
    </section>
  );
}

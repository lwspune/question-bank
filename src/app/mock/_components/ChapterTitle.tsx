/**
 * A test's title; with `name` (a chapter test), a phone shows the chapter's
 * name alone. The rest is hidden by CSS, so it stays in the HTML for search.
 */
export function ChapterTitle({ title, name }: { title: string; name?: string }) {
  const at = name ? title.indexOf(`${name} · `) : -1;
  if (!name || at < 0) return <>{title}</>;
  const lead = title.slice(0, at);
  return (
    <>
      {lead && <span className="max-sm:hidden">{lead}</span>}
      {name}
      <span className="max-sm:hidden">{title.slice(at + name.length)}</span>
    </>
  );
}

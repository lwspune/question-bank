export default function Hero({
  totalPublicQuestions,
  teacher = false,
}: {
  /** The teacher site's builder (createquestionpaper.pyqvault.com): a teacher's words. */
  teacher?: boolean;
  /** null = the count failed to load; the stat is left out, never shown as 0. */
  totalPublicQuestions: number | null;
}) {
  const stats = [
    ...(totalPublicQuestions === null
      ? []
      : [{ value: totalPublicQuestions.toLocaleString("en-IN"), label: "public questions" }]),
    { value: "Free", label: "to browse, forever" },
  ];

  return (
    <section className="hero-soft mb-5 rounded-2xl p-4 sm:mb-6 sm:p-6">
      <h1
        className="animate-fade-in-up text-2xl font-bold tracking-tight sm:text-4xl"
        style={{ animationDelay: "0ms" }}
      >
        {teacher ? "Make a question paper from real past-year questions." : "Practise every previous year question."}
      </h1>
      <p
        className="mt-2 max-w-2xl animate-fade-in-up text-sm text-muted-foreground max-sm:hidden sm:mt-3 sm:text-base"
        style={{ animationDelay: "80ms" }}
      >
        {teacher
          ? "Filter by exam, chapter, difficulty and year, tick the questions you want, then save or download the paper with its answer key."
          : "Filter by exam, chapter, difficulty and year, and reveal answers as you go. Teachers can export any set as a printable paper."}
      </p>

      {/* On a phone the sentence above is hidden (UI audit wave 2, 2026-12-23)
          so Filters and the exam list start higher. Stat band — gives the hero weight + the brand accent its first
          appearance on the page. */}
      <dl
        className="mt-2 flex animate-fade-in-up flex-wrap gap-x-4 gap-y-2 sm:mt-5 sm:gap-x-6"
        style={{ animationDelay: "120ms" }}
      >
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline gap-1.5">
            <dt className="sr-only">{s.label}</dt>
            {/* The visible label sits inside the <dd>: a <dl> group may hold
                only <dt> and <dd>. The <dt> already names it for screen
                readers, so the copy here is hidden from them. */}
            <dd className="flex items-baseline gap-1.5">
              <span className="stat-gradient text-xl font-bold tabular-nums tracking-tight sm:text-2xl">
                {s.value}
              </span>
              <span aria-hidden className="text-xs text-muted-foreground sm:text-sm">
                {s.label}
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

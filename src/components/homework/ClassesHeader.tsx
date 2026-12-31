import TabStrip from "@/components/TabStrip";

/** The top of the teacher pages that belong together: the batches, the homework
 *  set for them, and the class slides. One title, one row of tabs, one main button. */
export default function ClassesHeader({
  active,
  children,
}: {
  active: "batches" | "homework" | "lessons";
  /** The page's main button. */
  children?: React.ReactNode;
}) {
  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold tracking-tight">My classes</h1>
        {children}
      </div>
      <div className="mt-4">
        <TabStrip
          label="My classes"
          active={active}
          tabs={[
            { key: "batches", label: "Batches", href: "/dashboard/batches" },
            { key: "homework", label: "Homework", href: "/dashboard/homework" },
            { key: "lessons", label: "Class slides", href: "/dashboard/lessons" },
          ]}
        />
      </div>
    </header>
  );
}

"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { FOCUS_ALL, type FocusChoice } from "@/lib/me/focus";
import { focusChipClass } from "./focusChipClass";
import { useSaveFocus } from "./useSaveFocus";

/**
 * The exam focus switch for a student with two or more exams (2026-11-08):
 * "All" plus one chip per exam. A tap saves the focus (useSaveFocus) and Home
 * and Review follow it. Map and Progress show one exam at a time and carry
 * ExamPickChips here instead (2027-01-02).
 *
 * `readOnly` is the staff view of a student's /me: the same chips as plain
 * text, so nothing there can save as the student.
 */
export default function FocusChips({
  options,
  selected,
  readOnly,
}: {
  options: { slug: string; label: string }[];
  /** The exam in focus, or null for All. */
  selected: string | null;
  readOnly: boolean;
}) {
  const [current, setCurrent] = useState<string | null>(selected);
  const { saving, save } = useSaveFocus();

  async function choose(choice: FocusChoice) {
    const next = choice === FOCUS_ALL ? null : choice;
    if (saving || next === current) return;
    const before = current;
    setCurrent(next);
    if (!(await save(choice, options.find((o) => o.slug === next)?.label))) setCurrent(before);
  }

  const chips: { key: FocusChoice; label: string }[] = [
    { key: FOCUS_ALL, label: "All" },
    ...options.map((o) => ({ key: o.slug as FocusChoice, label: o.label })),
  ];
  const isOn = (key: FocusChoice) => (key === FOCUS_ALL ? current === null : current === key);

  if (readOnly) {
    return (
      <>
        {chips.map((c) => (
          <span key={c.key} className={focusChipClass(isOn(c.key))}>
            {c.label}
          </span>
        ))}
      </>
    );
  }

  return (
    <>
      {chips.map((c) => {
        const on = isOn(c.key);
        return (
          <button
            key={c.key}
            type="button"
            aria-pressed={on}
            disabled={saving}
            onClick={() => void choose(c.key)}
            className={cn(
              focusChipClass(on),
              !on && "hover:bg-accent",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-70"
            )}
          >
            {c.label}
          </button>
        );
      })}
    </>
  );
}

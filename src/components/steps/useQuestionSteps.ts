"use client";

/**
 * Loads a question's Step by step view (GET /api/steps/[questionId], 0374)
 * once the solution is on screen: a mock review mounts every solution closed,
 * so loading on mount would ask for dozens nobody opens. Kept per page so a
 * solution closed and reopened does not ask again. A slow or failed load counts
 * as no steps, so the solution falls back to Animated or Still.
 */
import { useEffect, useState, type RefObject } from "react";
import { parseStoredSteps, type StepSet } from "@/lib/steps/core";
import type { StepsState } from "@/lib/steps/view";

const TIMEOUT_MS = 4000;
const loaded = new Map<string, StepSet | null>();

async function fetchSteps(questionId: string): Promise<StepSet | null> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`/api/steps/${questionId}`, {
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const json = (await res.json().catch(() => null)) as {
      steps?: unknown;
    } | null;
    return parseStoredSteps(json?.steps);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export function useQuestionSteps(
  questionId: string | null,
  sentinel: RefObject<Element | null>,
): { state: StepsState; set: StepSet | null } {
  const known = questionId ? loaded.get(questionId) : undefined;
  const [set, setSet] = useState<StepSet | null>(known ?? null);
  const [state, setState] = useState<StepsState>(
    !questionId
      ? "off"
      : known === undefined
        ? "loading"
        : known
          ? "ready"
          : "none",
  );

  useEffect(() => {
    if (!questionId || loaded.has(questionId)) return;
    let live = true;
    const load = () => {
      void fetchSteps(questionId).then((s) => {
        loaded.set(questionId, s);
        if (!live) return;
        setSet(s);
        setState(s ? "ready" : "none");
      });
    };
    const el = sentinel.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      load();
      return () => {
        live = false;
      };
    }
    const seen = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        seen.disconnect();
        load();
      }
    });
    seen.observe(el);
    return () => {
      live = false;
      seen.disconnect();
    };
  }, [questionId, sentinel]);

  return { state, set };
}

import { Atom, Award, BookOpen, Briefcase, Cpu, FlaskConical, GraduationCap, Landmark, Presentation, Scale, Shield, Stethoscope, type LucideIcon } from "lucide-react";
import type { ExamGoal } from "@/lib/exam/examContext";

/**
 * One icon per exam goal, shared by the homepage exam cards, the /browse
 * landing's groups and the PYQs Exams menu headings (2026-12-14), so a student
 * sees the same symbol for "Medical" everywhere. Icons, not colours: the owner
 * declined per-exam colours, and an icon does not lean on colour alone.
 */
export const GOAL_ICON: Record<ExamGoal, LucideIcon> = {
  boards: BookOpen,
  science: FlaskConical,
  medical: Stethoscope,
  research: Atom,
  university: GraduationCap,
  government: Landmark,
  defence: Shield,
  management: Briefcase,
  law: Scale,
  scholarship: Award,
  engineering: Cpu,
  teaching: Presentation,
};

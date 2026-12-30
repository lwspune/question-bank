import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExamPage, { examMetadata } from "@/app/current-affairs/_components/ExamPage";
import MonthPage, { monthMetadata } from "@/app/current-affairs/_components/MonthPage";
import { CA_EXAMS, caExam } from "@/lib/currentAffairs/caExams";
import { monthFromSlug } from "@/lib/currentAffairs/month";

// /current-affairs/<month>/mr and /current-affairs/<exam>/mr. A month is built on its first visit, so a new one needs no deploy.
export const revalidate = 86400;
export const generateStaticParams = () => CA_EXAMS.map((e) => ({ slug: e.key }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exam = caExam(slug);
  const month = monthFromSlug(slug);
  return exam ? examMetadata(exam, "mr") : month ? monthMetadata(month, "mr") : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const exam = caExam(slug);
  const month = monthFromSlug(slug);
  if (exam) return <ExamPage exam={exam} lang="mr" />;
  if (month) return <MonthPage month={month} lang="mr" />;
  notFound();
}

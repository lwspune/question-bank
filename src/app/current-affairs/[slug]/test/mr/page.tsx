import type { Metadata } from "next";
import TestPage, { testMetadata } from "@/app/current-affairs/_components/TestPage";

export const revalidate = 86400;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return testMetadata((await params).slug, "mr");
}

export default async function Page({ params }: Props) {
  return <TestPage slug={(await params).slug} lang="mr" />;
}

import { notFound } from "next/navigation";
import { DOCTOR_NAME } from "@/types";
import { getCaseById, clinicalCases } from "@/data/cases";
import CaseDetails from "@/components/CaseDetails";
import Footer from "@/components/Footer";

interface CasePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return clinicalCases.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: CasePageProps) {
  const { id } = await params;
  const caseData = getCaseById(id);
  if (!caseData) return { title: "Case Not Found" };

  return {
    title: `${caseData.title} | ${DOCTOR_NAME}`,
    description: caseData.description,
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { id } = await params;
  const caseData = getCaseById(id);

  if (!caseData) {
    notFound();
  }

  return (
    <>
      <CaseDetails caseData={caseData} />
      <Footer />
    </>
  );
}

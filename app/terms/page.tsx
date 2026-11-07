import type { Metadata } from "next";
import LegalLayout from "../components/layout/LegalLayout";
import { legal } from "@/content/legal";

const doc = legal.terms;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.summary,
  alternates: { canonical: "/terms" },
  robots: doc.status === "draft" ? { index: false, follow: true } : undefined,
};

export default function TermsPage() {
  return <LegalLayout doc={doc} />;
}

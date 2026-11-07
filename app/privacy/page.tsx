import type { Metadata } from "next";
import LegalLayout from "../components/layout/LegalLayout";
import { legal } from "@/content/legal";

const doc = legal.privacy;

export const metadata: Metadata = {
  title: doc.title,
  description: doc.summary,
  alternates: { canonical: "/privacy" },
  robots: doc.status === "draft" ? { index: false, follow: true } : undefined,
};

export default function PrivacyPage() {
  return <LegalLayout doc={doc} />;
}

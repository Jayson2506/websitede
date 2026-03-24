import type { Metadata } from "next";
import { NavDe } from "@/components/de/NavDe";

export const metadata: Metadata = {
  title: "Velqor Solutions",
  description:
    "KI-Automatisierungsagentur – Workflow-Automatisierung, Chatbots und Reporting für Unternehmer.",
  openGraph: {
    title: "Velqor Solutions",
    description:
      "KI-Automatisierungsagentur – Workflow-Automatisierung, Chatbots und Reporting für Unternehmer.",
    url: "https://velqor.com/de",
    siteName: "Velqor Solutions",
    locale: "de_DE",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Velqor Solutions",
    description:
      "KI-Automatisierungsagentur – Workflow-Automatisierung, Chatbots und Reporting für Unternehmer.",
  },
  alternates: {
    canonical: "/de",
  },
};

export default function DeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NavDe />
      {children}
    </>
  );
}

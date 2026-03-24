import type { Metadata } from "next";
import { NavDe } from "@/components/de/NavDe";

export const metadata: Metadata = {
  title: "Impressum – Velqor Solutions",
  description: "Impressum und rechtliche Angaben von Velqor Solutions.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ImpressumLayout({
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

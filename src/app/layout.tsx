import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://velqor.com"),
  title: "Velqor Solutions",
  description:
    "AI automation agency — workflow automation, chatbots, and reporting for business owners.",
  openGraph: {
    title: "Velqor Solutions",
    description:
      "AI automation agency — workflow automation, chatbots, and reporting for business owners.",
    url: "https://velqor.com",
    siteName: "Velqor Solutions",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Velqor Solutions",
    description:
      "AI automation agency — workflow automation, chatbots, and reporting for business owners.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
          <Nav />
          {children}
        </body>
    </html>
  );
}

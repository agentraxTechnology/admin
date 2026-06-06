import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWidgets from "@/components/sections/FloatingWidgets";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentrax.com"),
  title: { default: "Agentrax – Intelligence That Delivers | Software Development & AI Agency", template: "%s | Agentrax" },
  description: "Agentrax is a global software development company specializing in custom software, web & mobile apps, SaaS, AI automation, DevOps, and cloud solutions. 100+ projects delivered worldwide.",
  keywords: ["Software Development Company","Custom Software Development","Mobile App Development","Web Development Services","SaaS Development Company","AI Automation Agency","DevOps Services","Cloud Hosting Solutions"],
  openGraph: { type: "website", locale: "en_US", siteName: "Agentrax", title: "Agentrax – Intelligence That Delivers", description: "We build websites, mobile apps, custom software, AI automation systems, and cloud solutions that help businesses scale faster." },
  twitter: { card: "summary_large_image", title: "Agentrax – Intelligence That Delivers", description: "Global software development company delivering custom software, AI, mobile apps, and cloud solutions." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050816]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWidgets />
      </body>
    </html>
  );
}

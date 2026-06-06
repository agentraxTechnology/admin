import type { Metadata } from "next";
import "./globals.css";
import AdminShell from "./admin-shell";

export const metadata: Metadata = {
  title: "Agentrax Admin",
  description: "Admin panel for Agentrax",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#050816] antialiased">
        <AdminShell>{children}</AdminShell>
      </body>
    </html>
  );
}

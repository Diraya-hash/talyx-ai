import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TALYX AI — Intelligent Learning & Development",
  description:
    "Identify capability gaps, design development plans, and track progress — powered by AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}

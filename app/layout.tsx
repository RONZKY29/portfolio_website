import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ronric Manguiat — Data Engineer",
  description:
    "Data engineer and automation specialist building data pipelines, APIs, and e-commerce analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-bg text-gray-200 antialiased">{children}</body>
    </html>
  );
}

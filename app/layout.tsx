import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ronric Manguiat — Data Engineer",
  description:
    "Data engineer and automation specialist building data pipelines, APIs, and e-commerce analytics.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ronric Manguiat — Business Automation & Transformation",
  description:
    "I automate businesses end to end and move them into emerging technologies — AI, MCP, modern data systems — without breaking the workflows that already work.",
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

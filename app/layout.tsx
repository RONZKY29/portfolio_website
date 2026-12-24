import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display, Space_Grotesk } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-grotesk", display: "swap" });
const jbm = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-jbm", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-playfair", display: "swap" });

const SITE = "https://portfolio-website-five-delta-67.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Ronric Manguiat — Business Automation & Transformation",
  description:
    "I automate businesses end to end and move them into emerging technologies — AI, MCP, modern data systems — without breaking the workflows that already work.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "Ronric Manguiat — Portfolio",
    title: "Ronric Manguiat — Business Automation & AI Systems Engineer",
    description:
      "End-to-end business automation: direct API pipelines, AI-queryable data (MCP), CRM machines and self-writing reports. Every case study is a live build.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Ronric Manguiat — portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ronric Manguiat — Business Automation & AI Systems Engineer",
    description:
      "End-to-end business automation: pipelines, MCP, CRM machines and self-writing reports — live builds, not mockups.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${grotesk.variable} ${jbm.variable} ${playfair.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme")||"dark";document.documentElement.classList.toggle("dark",t==="dark");if(sessionStorage.getItem("rm_loaded"))document.documentElement.classList.add("loader-done")}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Ronric Manguiat",
                  jobTitle: "Business Automation & AI Systems Engineer",
                  url: SITE,
                  email: "mailto:ronricmanguiat29@gmail.com",
                  sameAs: ["https://github.com/RONZKY29", "https://www.linkedin.com/in/ronricmanguiat"],
                },
                { "@type": "WebSite", name: "Ronric Manguiat — Portfolio", url: SITE },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-bg text-ink antialiased"><MotionProvider>{children}</MotionProvider></body>
    </html>
  );
}

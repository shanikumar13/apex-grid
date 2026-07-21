import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import ClientShell from "@/components/ClientShell";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "APEX // GRID — Autonomic Agent Cloud Orchestration Platform",
  description: "Deploy and manage autonomic AI agent grids with sub-second orchestration latency. Built for next-generation cognitive systems.",
  keywords: [
    "AI Orchestration",
    "Cognitive Compute Grids",
    "Autonomic Agent Cloud",
    "Apex Grid System",
    "GSAP Frontend",
    "Startup Landing Portal"
  ],
  authors: [{ name: "APEX Labs" }],
  openGraph: {
    title: "APEX // GRID",
    description: "Autonomic AI Agent Cloud Orchestrator.",
    url: "https://apexgrid.io",
    siteName: "APEX GRID",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "APEX // GRID",
    description: "Autonomic AI Agent Cloud Orchestrator.",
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
      className={`${spaceGrotesk.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground transition-colors duration-500">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}

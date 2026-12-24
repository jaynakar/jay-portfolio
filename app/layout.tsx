import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jay Nakar — Full-Stack Developer & AI/ML Engineer",
  description:
    "Jay Nakar is a full-stack developer and AI/ML engineer turning complex ideas into intelligent digital experiences. Explore selected projects, research, and the thinking behind them.",
  applicationName: "Jay Nakar Portfolio",
  openGraph: {
    title: "Jay Nakar — Think in systems.",
    description:
      "Full-stack engineering, applied intelligence, and human-centered products. Selected work by Jay Nakar.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: "Jay Nakar — Think in systems.",
    description:
      "Full-stack developer & AI/ML engineer. Selected work and research.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

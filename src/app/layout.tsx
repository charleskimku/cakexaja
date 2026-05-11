import type { Metadata } from "next";
import "./globals.css";
import SocialBubbles from "@/components/SocialBubbles";

export const metadata: Metadata = {
  title: "https.paceaja",
  description: "Award-winning web developer crafting premium digital experiences. Explore the portfolio of https.paceaja.",
  keywords: ["web developer", "portfolio", "https.paceaja", "frontend", "Next.js"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="min-h-full bg-black text-white">
        {children}
        <SocialBubbles />
      </body>
    </html>
  );
}

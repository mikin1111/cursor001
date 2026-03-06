import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GuardArt — Web3 Artist Portfolio",
  description:
    "Decentralized artist portfolio platform with AI-powered copyright protection",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0A0A0F] min-h-screen bg-noise">
        {children}
      </body>
    </html>
  );
}

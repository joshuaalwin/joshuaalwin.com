import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Joshua Alwin | Offensive Security Professional",
  description:
    "Offensive Security Professional with expertise in red team operations, penetration testing, cloud & application security, and AI security research.",
  keywords: [
    "offensive security",
    "penetration testing",
    "red team",
    "cybersecurity",
    "cloud security",
    "application security",
    "AI security",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${jetbrainsMono.variable} antialiased bg-background text-foreground font-mono`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

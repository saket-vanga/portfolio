import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Saket Vanga - Portfolio",
  description: "Tech Enthusiast - I love making fun and interactive websites and games. Passionate developer who loves building interactive and practical websites.",
  keywords: ["portfolio", "developer", "tech enthusiast", "interactive websites", "games", "web development"],
  authors: [{ name: "Saket Vanga" }],
  openGraph: {
    title: "Saket Vanga - Portfolio",
    description: "Tech Enthusiast - I love making fun and interactive websites and games",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}

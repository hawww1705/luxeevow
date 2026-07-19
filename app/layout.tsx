import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Luxee.Vow | Premium Wedding & Event Content Creator",
  description:
    "Luxee.Vow is a premium Wedding & Event Content Creator based in Central Java, specializing in cinematic wedding content, event reels, same-day edits, behind-the-scenes coverage, and social media-ready memories. Available throughout Indonesia.",
  keywords: [
    "Wedding Content Creator",
    "Wedding Reels",
    "Event Content Creator",
    "Wedding Instagram Reels",
    "Same Day Edit Wedding",
    "Wedding BTS",
    "Wedding Videography Companion",
    "Luxury Wedding Content",
    "Central Java Wedding Content Creator",
    "Indonesia Wedding Content Creator",
  ],
  authors: [{ name: "Luxee.Vow" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased scroll-smooth font-sans"
    >
      <body className="min-h-full flex flex-col bg-[#FFFFFF] text-[#111111] selection:bg-[#C6A76A] selection:text-white">
        {children}
      </body>
    </html>
  );
}


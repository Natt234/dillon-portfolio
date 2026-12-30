import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "I Kadek Dillon Satria Prabawa — Informatics Portfolio",
  description:
    "Udayana University Informatics student majoring in Knowledge Discovery and Management. Turning complex datasets into intuitive, user-friendly digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="font-sans antialiased selection:bg-[#5B5CE6]/15 selection:text-[#4338CA]">
        {children}
      </body>
    </html>
  );
}

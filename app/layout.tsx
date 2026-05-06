import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BintangChip | Semiconductor Supplier",
  description:
    "BintangChip delivers premium semiconductor components, electronic parts distribution, and consultation services for modern industry.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
     <html lang="en" className={`${inter.variable} scroll-smooth`} data-scroll-behavior="smooth">
       <body className="min-h-screen bg-linear-to-br from-slate-50 via-slate-100 to-sky-50 text-slate-950 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Navbar />
        <main className="flex min-h-[calc(100vh-144px)] flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

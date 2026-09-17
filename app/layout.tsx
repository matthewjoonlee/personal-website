import type { Metadata } from "next";
import { DM_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import ThemeStyles from "@/components/ThemeStyles";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap"
});

const neueMontreal = localFont({
  src: [
    { path: "./fonts/PPNeueMontreal-Regular.otf", weight: "400", style: "normal" },
    { path: "./fonts/PPNeueMontreal-Semibold.otf", weight: "600", style: "normal" }
  ],
  variable: "--font-neue-montreal",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Matthew Lee | Builder & Product Operator",
  description: "Exploring products, capital, and market structure."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <body className={`${neueMontreal.className} ${dmMono.variable} ${neueMontreal.variable} antialiased`}>
        <ThemeStyles />
        <Providers>
          <Navbar />
          <main className="shell">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

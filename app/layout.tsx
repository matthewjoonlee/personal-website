import type { Metadata } from "next";
import { DM_Mono, DM_Sans, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import ThemeStyles from "@/components/ThemeStyles";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-dm-sans",
  display: "swap"
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-dm-mono",
  display: "swap"
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Matthew Lee | Builder & Product Operator",
  description: "Exploring products, capital, and market structure."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className="dark" lang="en" suppressHydrationWarning>
      <body className={`${dmSans.className} ${dmSans.variable} ${dmMono.variable} ${sora.variable} antialiased`}>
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

import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Loader from "@/components/Loader";
import TransitionOverlay from "@/components/TransitionOverlay";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "STUDIO — 3D Motion Design",
  description:
    "3D motion design & visual storytelling for brands that demand attention.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <Loader />
        <CustomCursor />
        <div className="grain-fixed" />
        <TransitionOverlay>
          <Navbar />
          {children}
        </TransitionOverlay>
      </body>
    </html>
  );
}

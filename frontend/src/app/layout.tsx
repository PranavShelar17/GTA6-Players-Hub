import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import { ViceCityHUD } from "@/components/gta6/ViceCityHUD";
import { DynamicPageBackground } from "@/components/gta6/DynamicPageBackground";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GTA 6 Player Hub – Vice City Gaming Intelligence & Diagnostics",
  description: "Enterprise gaming platform for Grand Theft Auto VI: Verified news, 3D PC compatibility checker, global price tracker, AI technical problem solver, and player community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#04060d] text-slate-100 min-h-screen flex flex-col relative selection:bg-[#ff2d8d] selection:text-white`}
      >
        <AuthProvider>
          {/* Dynamic Background: Official GTA 6 Trailer on Home Page & Vice City Tactical Gaming Atmosphere on other pages */}
          <DynamicPageBackground />

          {/* Vice City Tactical HUD Ticker & Ambient Radio */}
          <ViceCityHUD />

          <Header />
          <main className="flex-1 relative z-10 overflow-x-clip w-full">{children}</main>
          <Footer />
        </AuthProvider>
        <Analytics />
      </body>
    </html>
  );
}

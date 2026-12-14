import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/top-bar";
import BottomNav from "@/components/bottom-nav";
import SplashScreen from "@/components/SplashScreen";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

export const metadata: Metadata = {
  title: "UiVerse",
  description: "Everything the university offers, in one place.",
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${bricolage.variable} font-sans antialiased`}>
        <SplashScreen />
        <TopBar />
        <main className="mx-auto max-w-2xl px-5 pb-36 pt-24">{children}</main>
        <BottomNav />
      </body>
    </html>
  );
}

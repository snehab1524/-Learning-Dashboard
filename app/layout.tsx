import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import { ProfileProvider } from "@/components/context/ProfileContext";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: "AI4Education — Student Dashboard",
  description: "Your personalised learning command centre",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${GeistMono.variable}`}>
      <body className="bg-[#08090c] text-white antialiased">
        <ProfileProvider>{children}</ProfileProvider>
      </body>
    </html>
  );
}

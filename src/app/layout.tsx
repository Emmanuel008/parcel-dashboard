import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Parcel Dashboard",
  description: "Parcel Dashboard provides real-time tracking and management of parcels in one centralized view",
  icons: {
    icon: [
      { url: "/images/parcellogo.png", type: "image/png" },
    ],
    apple: [
      { url: "/images/parcellogo.png", type: "image/png" },
    ],
    shortcut: "/images/parcellogo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

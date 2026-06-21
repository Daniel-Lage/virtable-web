import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Virtable",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex h-screen flex-col">
        <div className="flex h-16 w-screen items-center justify-center border-b-2 border-[#762CDC] py-2 text-2xl">
          <Link href="/">
            <Image
              src="/virtable.png"
              alt="Virtable Logo"
              priority
              style={{ width: 192, height: 48 }}
              width={192}
              height={48}
            ></Image>
          </Link>
        </div>
        {children}
      </body>
    </html>
  );
}

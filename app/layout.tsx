"use client";

import { Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SquareLines from "@/components/square-lines";
import { Toaster } from "react-hot-toast";
import { Inter as FontSans } from "next/font/google";
import ReactQueryProvider from "@/components/provider/react-query-provider";
import { usePathname } from "next/navigation";
import Head from "next/head";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const hideHeaderFooter = pathname === "/travel";

  return (
    <html lang="en">
      <Head>
        {/* Basic Meta Tags */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="Michael Kevin Montolalu - Full Stack Developer & Software Engineer. Passionate about creating innovative web solutions and modern applications."
        />
        <meta
          name="keywords"
          content="Michael Kevin Montolalu, Full Stack Developer, Software Engineer, Web Developer, React, Next.js, JavaScript, TypeScript"
        />
        <meta name="author" content="Michael Kevin Montolalu" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Meta Tags */}
        <meta
          property="og:title"
          content="Michael Kevin Montolalu - Full Stack Developer"
        />
        <meta
          property="og:description"
          content="Full Stack Developer & Software Engineer passionate about creating innovative web solutions and modern applications."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="http://localhost:3000" />
        <meta
          property="og:image"
          content="http://localhost:3000/og-image.jpg"
        />
        <meta
          property="og:image:alt"
          content="Michael Kevin Montolalu - Full Stack Developer"
        />
        <meta property="og:site_name" content="Michael Kevin Montolalu" />
        <meta property="og:locale" content="en_US" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@0xKaiBi" />
        <meta name="twitter:creator" content="@0xKaiBi" />
        <meta
          name="twitter:title"
          content="Michael Kevin Montolalu - Full Stack Developer"
        />
        <meta
          name="twitter:description"
          content="Full Stack Developer & Software Engineer passionate about creating innovative web solutions and modern applications."
        />
        <meta
          name="twitter:image"
          content="http://localhost:3000/twitter-image.jpg"
        />

        {/* Additional Meta Tags */}
        <meta name="theme-color" content="#ffffff" />
        <meta name="msapplication-TileColor" content="#ffffff" />
        <meta name="application-name" content="Michael Kevin Montolalu" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />

        {/* Canonical URL */}
        <link rel="canonical" href="http://localhost:3000" />

        {/* Page Title */}
        <title>Michael Kevin Montolalu - Full Stack Developer</title>
      </Head>

      <body
        className={`${fontSans.variable} ${geistMono.variable} font-sans antialiased max-w-7xl mx-auto`}
      >
        <ReactQueryProvider>
          <SquareLines />
          {!hideHeaderFooter && <Header />}
          <div className="flex flex-col min-h-screen">
            <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-4">
              <main className="flex-1">{children}</main>
              {!hideHeaderFooter && <Footer />}
            </div>
          </div>
          <Toaster position="top-right" />
        </ReactQueryProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bayerwald IT-Solutions | Wir machen IT einfach",
    template: "%s | Bayerwald IT-Solutions",
  },
  description:
    "IT-Dienstleistungen aus Niederbayern. Zuverlässig. Verständlich. Sicher. Support, Systembetreuung, Netzwerk, IT-Sicherheit und TISAX-Zertifizierung.",
  keywords: [
    "IT Support",
    "IT Dienstleister",
    "Niederbayern",
    "Passau",
    "Hutthurm",
    "Bayerischer Wald",
    "TISAX",
    "IT Sicherheit",
    "Netzwerk",
    "Systembetreuung",
  ],
  authors: [{ name: "Bayerwald IT-Solutions" }],
  creator: "Bayerwald IT-Solutions",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://bayerwald-it.com",
    siteName: "Bayerwald IT-Solutions",
    title: "Bayerwald IT-Solutions | Wir machen IT einfach",
    description:
      "IT-Dienstleistungen aus Niederbayern. Zuverlässig. Verständlich. Sicher.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.variable} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

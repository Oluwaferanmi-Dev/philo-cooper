import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import SpineLabel from "@/components/SpineLabel";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Philo Cooper | Model",
  description: "Philo Cooper — Philippines-based editorial & commercial model. Available for travel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable} antialiased h-full`}
    >
      <body className="flex min-h-full font-body text-off-white bg-near-black">
        <SpineLabel />
        <Nav />
        <main className="flex-1 ml-12 sm:ml-16 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}

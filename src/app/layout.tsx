import type { Metadata } from "next";
import { DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhijeetkc.com.np"),
  title: {
    default: "Abhijeet KC | ML and Backend Developer",
    template: "%s | Abhijeet KC",
  },
  description:
    "Portfolio of Abhijeet KC: machine learning, backend engineering, and product-focused software delivery.",
  keywords: [
    "Abhijeet KC",
    "Machine Learning Developer",
    "Backend Developer Nepal",
    "Computer Vision",
    "NLP Engineer",
    "Upwork Freelancer",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Abhijeet KC | ML and Backend Developer",
    description:
      "Creative portfolio featuring machine learning, backend systems, and project delivery highlights.",
    url: "https://abhijeetkc.com.np",
    siteName: "Abhijeet KC Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijeet KC | ML and Backend Developer",
    description:
      "Portfolio featuring machine learning, backend engineering, and live project snapshots.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

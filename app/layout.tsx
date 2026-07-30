import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nadia Syafiqah | Junior Functional Consultant & Data Analyst",
  description: "Personal portfolio website of Nadia Syafiqah, a Computer Science (Data Engineering) graduate from UTM specializing in Data Analytics, Power BI, SQL, and Microsoft Dynamics 365 Business Central.",
  keywords: [
    "Nadia Syafiqah",
    "Functional Consultant",
    "Data Analyst",
    "Data Engineering",
    "UTM",
    "Power BI",
    "Business Central",
    "Dynamics 365",
    "Next.js",
    "Portfolio"
  ],
  authors: [{ name: "Nadia Syafiqah" }],
  openGraph: {
    title: "Nadia Syafiqah | Junior Functional Consultant & Data Analyst",
    description: "Transforming business problems into data-driven solutions with Power BI, Business Central, and modern Web Technologies.",
    url: "https://nadiasyafiqah.dev",
    siteName: "Nadia Syafiqah Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${inter.className} bg-[#F8FAFC] text-slate-800 antialiased selection:bg-blue-100 selection:text-blue-600`}>
        {children}
      </body>
    </html>
  );
}

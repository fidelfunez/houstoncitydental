import type { Metadata } from "next";
import { Montserrat, DM_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Houston City Dental | Quality Dental Care in Houston, TX",
  description:
    "Trusted by 400+ Houston patients. Same-week appointments available. General dentistry, teeth whitening, implants, orthodontics & more.",
  openGraph: {
    title: "Houston City Dental | Quality Dental Care in Houston, TX",
    description:
      "Trusted by 400+ Houston patients. Same-week appointments available.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" className={`${montserrat.variable} ${dmSans.variable}`}>
      <body className="min-h-screen bg-background font-sans text-dark antialiased">
        {children}
      </body>
    </html>
  );
}

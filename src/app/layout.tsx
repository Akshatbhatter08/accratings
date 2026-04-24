import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/animations/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ACC Rating & Credit Advisors — Premier Credit Rating Advisory",
    template: "%s | ACC Ratings",
  },
  description:
    "Premier credit rating advisory firm delivering customized solutions across industries since 2013. Expert guidance for corporate credit ratings and financial advisory.",
  keywords: [
    "credit rating advisory",
    "corporate finance advisory",
    "credit rating India",
    "ACC Ratings",
    "financial advisory",
    "credit risk",
    "shadow rating",
  ],
  openGraph: {
    title: "ACC Rating & Credit Advisors — Premier Credit Rating Advisory",
    description:
      "Premier credit rating advisory firm delivering customized solutions across industries since 2013.",
    url: "https://accratings.com",
    siteName: "ACC Ratings",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-[family-name:var(--font-inter)] antialiased">
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}


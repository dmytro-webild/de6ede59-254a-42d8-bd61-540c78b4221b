import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Nexvora - Professional Website Design & Development Agency',
  description: 'Grow your business online with Nexvora. We craft modern, high-converting websites for clinics, restaurants, salons, and startups. Get a free consultation today!',
  keywords: ["website design agency, website development, professional website, business website, ecommerce website, web design services, Nexvora, online presence, digital solutions"],
  openGraph: {
    "title": "Nexvora - Professional Website Design & Development Agency",
    "description": "Grow your business online with Nexvora. We craft modern, high-converting websites for clinics, restaurants, salons, and startups. Get a free consultation today!",
    "url": "https://www.nexvora.com",
    "siteName": "Nexvora",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/empty-boardroom-space-within-enterprise-designed-productivity_482257-114714.jpg",
        "alt": "Modern digital agency workspace with website designs"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Nexvora - Professional Website Design & Development Agency",
    "description": "Grow your business online with Nexvora. We craft modern, high-converting websites for clinics, restaurants, salons, and startups. Get a free consultation today!",
    "images": [
      "http://img.b2bpic.net/free-photo/empty-boardroom-space-within-enterprise-designed-productivity_482257-114714.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${publicSans.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

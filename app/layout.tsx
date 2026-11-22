import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import { profileData, siteUrl } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Natnael Yohannes · Full-Stack Engineer (TypeScript, React, Node.js)";
const description =
  "Full-stack engineer open to remote roles (UTC+3). Builder of SiteProof, a paid Chrome extension for website QA on the Chrome Web Store. React, Next.js, Node.js, NestJS, PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profileData.name}` },
  description,
  applicationName: `${profileData.name} Portfolio`,
  authors: [{ name: profileData.name, url: siteUrl }],
  creator: profileData.name,
  keywords: [
    "Natnael Yohannes",
    "full-stack engineer",
    "remote software engineer",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Chrome extension developer",
    "SiteProof",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profileData.name} Portfolio`,
    title,
    description,
    locale: "en_US",
    firstName: "Natnael",
    lastName: "Yohannes",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profileData.name,
  jobTitle: profileData.title,
  url: siteUrl,
  image: `${siteUrl}${profileData.headshot}`,
  email: `mailto:${profileData.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
  alumniOf: profileData.education.institution,
  sameAs: [profileData.contact.github, profileData.contact.linkedin],
  knowsAbout: ["TypeScript", "React", "Next.js", "Node.js", "NestJS", "PostgreSQL", "Chrome extensions"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen selection:bg-red-900 selection:text-white`}
      >
        <div aria-hidden="true" className="fixed inset-0 z-0 pointer-events-none opacity-20"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-zinc-950"
        >
          Skip to content
        </a>
        <div className="relative z-10">
          <MotionProvider>{children}</MotionProvider>
        </div>
      </body>
    </html>
  );
}

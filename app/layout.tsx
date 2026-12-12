import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/JsonLd";
import { ProjectModalProvider } from "@/components/ProjectModal";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

// Self-hosted by Next.js at build time: no request to Google from visitors' browsers.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  ...pageMetadata({ title: site.title, description: site.description, path: "/", absoluteTitle: true }),
  title: { default: site.title, template: `%s | ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.mainSiteUrl }],
  creator: site.name,
  publisher: site.name,
};

export const viewport: Viewport = {
  themeColor: "#344499",
};

const serviceLinks = services.map(({ slug, title }) => ({ slug, title }));

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <ProjectModalProvider>
          <Header services={serviceLinks} />
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </ProjectModalProvider>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
      </body>
    </html>
  );
}

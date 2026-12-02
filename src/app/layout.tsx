import type { Metadata, Viewport } from "next";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const description =
  "Développeur web à Anglet, je crée des sites sur mesure qui ressemblent vraiment à votre entreprise, pour les artisans et les indépendants du Pays basque. Devis gratuit.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.brand.name} · Création de sites internet à Anglet, Bayonne et Biarritz`, template: `%s · ${siteConfig.brand.name}` },
  keywords: ["création site internet Anglet", "développeur web Anglet", "création site internet Bayonne", "création site internet Biarritz", "création site internet Saint-Jean-de-Luz", "création site internet Hossegor", "site vitrine Pays basque", "développeur freelance Pays basque"],
  formatDetection: { telephone: false },
  description,
  applicationName: siteConfig.brand.name,
  authors: [{ name: `${siteConfig.person.firstName} ${siteConfig.person.lastName}` }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "fr_FR", siteName: siteConfig.brand.name, description },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f6f5f1", colorScheme: "light" };

const sameAs = Object.values(siteConfig.socials).filter(Boolean);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brand.name,
  slogan: siteConfig.brand.tagline,
  description,
  url: siteConfig.url,
  areaServed: [
    { "@type": "City", name: "Anglet" },
    { "@type": "City", name: "Bayonne" },
    { "@type": "City", name: "Biarritz" },
    { "@type": "City", name: "Saint-Jean-de-Luz" },
    { "@type": "City", name: "Soorts-Hossegor" },
    { "@type": "City", name: "Capbreton" },
    { "@type": "AdministrativeArea", name: "Pays basque" },
    { "@type": "Country", name: "France" },
  ],
  address: { "@type": "PostalAddress", addressLocality: "Anglet", postalCode: "64600", addressRegion: "Nouvelle-Aquitaine", addressCountry: "FR" },
  knowsAbout: ["Création de site internet", "Site vitrine", "Application web", "Référencement local", "Next.js", "React", "TypeScript", "PHP"],
  founder: {
    "@type": "Person",
    name: `${siteConfig.person.firstName} ${siteConfig.person.lastName}`,
    jobTitle: "Développeur web",
    alumniOf: { "@type": "CollegeOrUniversity", name: siteConfig.person.school },
    ...(sameAs.length ? { sameAs } : {}),
  },
  ...(sameAs.length ? { sameAs } : {}),
  ...(siteConfig.email ? { email: siteConfig.email } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Header />
        <main id="contenu" className="relative z-10 pb-32">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

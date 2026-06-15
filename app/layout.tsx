import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ojas Enterprises | Industrial Engineering Solutions",
  description:
    "Ojas Enterprises delivers industrial dismantling, DG & gas engine rental solutions, and safe engineered execution.",
  keywords: [
    "Ojas Enterprises",
    "industrial engineering",
    "power plant dismantling",
    "DG set rental",
    "gas engine",
    "transformer",
    "turbine",
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ojas Enterprises",
  url: "https://ojasenterprises.in",
  telephone: "+91-99999-99999",
  description:
    "Industrial engineering company offering dismantling, rental solutions, and safe engineered execution.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Industrial Area",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <body className="min-h-full bg-white text-slate-800">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}

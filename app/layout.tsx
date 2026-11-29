import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "@/components/Navbar.tsx";
import Footer from "@/components/Footer.tsx";

export const metadata: Metadata = {
  title: "Dynasty — Ekosistem Platform Digital & Layanan Terpadu | Oasis Group",
  description:
    "Dynasty menghadirkan solusi platform digital modern yang cepat, aman, dan didukung penuh oleh ekosistem Oasis Group serta layanan pelanggan 24/7.",
  keywords: ["Dynasty", "Oasis Group", "Platform Digital", "Layanan Digital"],
  authors: [{ name: "Dynasty — Oasis Group" }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://dynasty-brand.example.com",
  },
  icons: {
    icon: "/dynasty-logo.png",
  },
  openGraph: {
    type: "website",
    title: "Dynasty — Ekosistem Platform Digital Modern",
    description:
      "Akses layanan digital terpadu dengan sistem keamanan berlapis, performa tinggi, dan dukungan penuh 24 jam dari Oasis Group.",
    url: "https://dynasty-brand.example.com",
    images: [
      {
        url: "https://dynasty-brand.example.com/dynasty-hero.jpg",
        alt: "Brand Dynasty - Oasis Group",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynasty — Ekosistem Platform Digital Modern",
    description:
      "Akses layanan digital terpadu dengan sistem keamanan berlapis dan dukungan penuh 24 jam.",
    images: ["https://dynasty-brand.example.com/dynasty-hero.jpg"],
  },
};

const jsonLdSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Dynasty",
    parentOrganization: {
      "@type": "Organization",
      name: "Oasis Group",
    },
    url: "https://dynasty-brand.example.com",
    logo: "https://dynasty-brand.example.com/dynasty-logo.png",
    description:
      "Dynasty adalah platform ekosistem digital modern di bawah naungan Oasis Group.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      availableLanguage: ["Indonesian", "English"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Apa itu platform Dynasty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dynasty adalah ekosistem layanan digital terpadu yang dirancang untuk memberikan akses cepat, aman, dan stabil bagi pengguna di bawah dukungan Oasis Group.",
        },
      },
      {
        "@type": "Question",
        name: "Bagaimana keamanan data dan transaksi di Dynasty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Seluruh aktivitas dilindungi enkripsi standar modern, pemantauan sistem real-time, serta verifikasi berlapis.",
        },
      },
      {
        "@type": "Question",
        name: "Kapan layanan bantuan pelanggan tersedia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tim dukungan resmi Dynasty beroperasi 24 jam sehari, 7 hari seminggu melalui kanal bantuan resmi.",
        },
      },
    ],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        {jsonLdSchemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="d-flex flex-column min-vh-100">
        <Navbar />
        <div className="flex-grow-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

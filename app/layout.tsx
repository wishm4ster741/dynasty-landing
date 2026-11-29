import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import appIcon from "./dynasty.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const SITE_URL = "https://dynasty-land.netlify.app/";
const LOGO_URL = "https://dynasty-land.netlify.app/dynasty.png";
const BRAND_NAME = "Dynasty";
const PARENT_BRAND = "Oasis Group";

export const metadata: Metadata = {
  title: `${BRAND_NAME} — Profil Resmi, Login Dynasty, Dynasty WAP & Download Apk Dynasty | ${PARENT_BRAND}`,
  description: `Halaman profil resmi ${BRAND_NAME} di bawah ekosistem ${PARENT_BRAND}. Panduan akses login Dynasty, Dynasty WAP, alur daftar Dynasty, dan informasi Download Apk Dynasty dengan keamanan berlapis.`,
  keywords: [
    "login Dynasty",
    "Dynasty WAP",
    "daftar Dynasty",
    "Download Apk Dynasty",
    PARENT_BRAND,
    BRAND_NAME,
  ],
  authors: [{ name: `${BRAND_NAME} — ${PARENT_BRAND}` }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: appIcon.src,
    shortcut: appIcon.src,
    apple: appIcon.src,
  },
  verification: {
    google: "xSCB9DWFLMe2CHraZQ2aMMaqcVaSKtxF39-RO_7HsTw",
  },
  openGraph: {
    type: "website",
    title: `${BRAND_NAME} — Profil Resmi & Ekosistem ${PARENT_BRAND}`,
    description: `Akses cepat login Dynasty, Dynasty WAP, pendaftaran akun daftar Dynasty, serta panduan Download Apk Dynasty dalam ekosistem ${PARENT_BRAND}.`,
    url: SITE_URL,
    images: [
      {
        url: LOGO_URL,
        alt: `Profil Resmi ${BRAND_NAME} - ${PARENT_BRAND}`,
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} — Profil Resmi & Ekosistem ${PARENT_BRAND}`,
    description: `Panduan login Dynasty, Dynasty WAP, daftar Dynasty, dan Download Apk Dynasty di bawah naungan ${PARENT_BRAND}.`,
    images: [LOGO_URL],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: BRAND_NAME,
  parentOrganization: {
    "@type": "Organization",
    name: PARENT_BRAND,
  },
  url: SITE_URL,
  logo: LOGO_URL,
  description: `${BRAND_NAME} adalah platform ekosistem digital di bawah naungan ${PARENT_BRAND} yang menyediakan akses login Dynasty, Dynasty WAP, daftar Dynasty, dan Download Apk Dynasty.`,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["Indonesian", "English"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Bagaimana cara melakukan login Dynasty dan akses Dynasty WAP?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Pengguna dapat mengakses portal resmi atau versi ringan Dynasty WAP melalui tautan terverifikasi, lalu memasukkan kredensial akun untuk login Dynasty dengan perlindungan sesi terenkripsi di bawah ekosistem ${PARENT_BRAND}.`,
      },
    },
    {
      "@type": "Question",
      name: "Bagaimana langkah daftar Dynasty bagi pengguna baru?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Proses daftar Dynasty dirancang ringkas: buka halaman pendaftaran resmi, lengkapi informasi akun sesuai ketentuan, dan aktifkan keamanan akun sebelum mulai menggunakan layanan ${BRAND_NAME}.`,
      },
    },
    {
      "@type": "Question",
      name: "Apa yang perlu diperhatikan saat Download Apk Dynasty?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `Pastikan proses Download Apk Dynasty dilakukan dari kanal resmi agar berkas aplikasi terverifikasi, aman, dan mendukung pembaruan sistem secara stabil.`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="d-flex flex-column min-vh-100">
        <script
          id="jsonld-organization"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          id="jsonld-faq"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <Navbar />
        <div className="flex-grow-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}

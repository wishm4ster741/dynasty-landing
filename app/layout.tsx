import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title:
    "Dynasty — Profil Resmi, Login Dynasty, Dynasty WAP & Download Apk Dynasty | Oasis Group",
  description:
    "Halaman profil resmi Dynasty di bawah ekosistem Oasis Group. Panduan akses login Dynasty, Dynasty WAP, alur daftar Dynasty, dan informasi Download Apk Dynasty dengan keamanan berlapis.",
  keywords: [
    "login Dynasty",
    "Dynasty WAP",
    "daftar Dynasty",
    "Download Apk Dynasty",
    "Oasis Group",
    "Dynasty",
  ],
  authors: [{ name: "Dynasty — Oasis Group" }],
  robots: { index: true, follow: true },
  alternates: {
    canonical: "https://dynasty-land.netlify.app/",
  },
  icons: {
    icon: "/dynasty.png",
  },
  openGraph: {
    type: "website",
    title: "Dynasty — Profil Resmi & Ekosistem Oasis Group",
    description:
      "Akses cepat login Dynasty, Dynasty WAP, pendaftaran akun daftar Dynasty, serta panduan Download Apk Dynasty dalam ekosistem Oasis Group.",
    url: "https://dynasty-land.netlify.app/",
    images: [
      {
        url: "https://dynasty-land.netlify.app/dynasty.png",
        alt: "Profil Resmi Dynasty - Oasis Group",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynasty — Profil Resmi & Ekosistem Oasis Group",
    description:
      "Panduan login Dynasty, Dynasty WAP, daftar Dynasty, dan Download Apk Dynasty di bawah naungan Oasis Group.",
    images: ["https://dynasty-land.netlify.app/dynasty.png"],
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
    url: "https://dynasty-land.netlify.app/",
    logo: "https://dynasty-land.netlify.app/dynasty.png",
    description:
      "Dynasty adalah platform ekosistem digital di bawah naungan Oasis Group yang menyediakan akses login Dynasty, Dynasty WAP, daftar Dynasty, dan Download Apk Dynasty.",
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
        name: "Bagaimana cara melakukan login Dynasty dan akses Dynasty WAP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pengguna dapat mengakses portal resmi atau versi ringan Dynasty WAP melalui tautan terverifikasi, lalu memasukkan kredensial akun untuk login Dynasty dengan perlindungan sesi terenkripsi di bawah ekosistem Oasis Group.",
        },
      },
      {
        "@type": "Question",
        name: "Bagaimana langkah daftar Dynasty bagi pengguna baru?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Proses daftar Dynasty dirancang ringkas: buka halaman pendaftaran resmi, lengkapi informasi akun sesuai ketentuan, dan aktifkan keamanan akun sebelum mulai menggunakan layanan Dynasty.",
        },
      },
      {
        "@type": "Question",
        name: "Apa yang perlu diperhatikan saat Download Apk Dynasty?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Pastikan proses Download Apk Dynasty dilakukan dari kanal resmi agar berkas aplikasi terverifikasi, aman, dan mendukung pembaruan sistem secara stabil.",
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

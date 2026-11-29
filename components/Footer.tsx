import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-4 mt-auto">
      <div className="container">
        <div className="row gy-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div className="col-lg-5">
            <h5 className="fw-bold mb-2">DYNASTY</h5>
            <p className="text-secondary small mb-0">
              Ekosistem platform digital terpadu dari{" "}
              <span className="text-light fw-semibold">Oasis Group</span>.
              Mengutamakan kecepatan akses, keamanan sistem, dan keandalan
              layanan setiap saat.
            </p>
          </div>

          <div className="col-6 col-lg-3">
            <h6 className="fw-semibold text-uppercase small mb-3">Navigasi</h6>
            <ul className="list-unstyled small d-grid gap-2 mb-0">
              <li>
                <a href="#tentang" className="text-secondary text-decoration-none">
                  Tentang Brand
                </a>
              </li>
              <li>
                <a href="#layanan" className="text-secondary text-decoration-none">
                  Layanan Utama
                </a>
              </li>
              <li>
                <a href="#faq" className="text-secondary text-decoration-none">
                  Pertanyaan Umum
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-4">
            <h6 className="fw-semibold text-uppercase small mb-3">Informasi</h6>
            <ul className="list-unstyled small d-grid gap-2 mb-0">
              <li>
                <Link href="/privacy" className="text-secondary text-decoration-none">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-secondary text-decoration-none">
                  Syarat &amp; Ketentuan
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary text-decoration-none">
                  Hubungi Tim Kami
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center pt-3 small text-secondary">
          <p className="mb-1 mb-sm-0">
            &copy; 2026 <strong className="text-light">Dynasty</strong> &mdash;
            Oasis Group. Hak Cipta Dilindungi.
          </p>
          <span>Dukungan Sistem 24/7</span>
        </div>
      </div>
    </footer>
  );
}
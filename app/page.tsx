export default function HomePage() {
  const features = [
    {
      code: "01",
      title: "Akses Portal Resmi & Cepat",
      description:
        "Infrastruktur jaringan terdistribusi memastikan halaman dapat diakses dengan latensi rendah dan stabilitas tinggi dari berbagai perangkat.",
      actionLabel: "Buka Portal Resmi",
      actionHref: "#mulai",
    },
    {
      code: "02",
      title: "Dukungan Pelanggan 24/7",
      description:
        "Tim spesialis dukungan siap membantu kebutuhan teknis dan informasi akun Anda kapan saja melalui kanal komunikasi resmi.",
      actionLabel: "Hubungi Bantuan",
      actionHref: "#mulai",
    },
    {
      code: "03",
      title: "Analitik & Pemantauan Real-Time",
      description:
        "Dasbor performa terkini membantu pengguna memantau status layanan dan metrik aktivitas secara transparan dan akurat.",
      actionLabel: "Lihat Ringkasan",
      actionHref: "#keunggulan",
    },
  ];

  const faqs = [
    {
      question: "Apa itu platform Dynasty?",
      answer:
        "Dynasty adalah ekosistem layanan digital terpadu yang dirancang untuk memberikan akses cepat, aman, dan stabil bagi pengguna di bawah dukungan Oasis Group.",
    },
    {
      question: "Bagaimana keamanan data dan transaksi di Dynasty?",
      answer:
        "Seluruh aktivitas dilindungi enkripsi standar modern, pemantauan sistem real-time, serta verifikasi berlapis untuk menjaga privasi pengguna.",
    },
    {
      question: "Kapan layanan bantuan pelanggan tersedia?",
      answer:
        "Tim dukungan resmi Dynasty beroperasi 24 jam sehari, 7 hari seminggu melalui kanal bantuan resmi.",
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="hero-dynasty py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center gy-4">
            <div className="col-lg-7">
              <span className="badge badge-dynasty rounded-pill px-3 py-2 mb-3">
                Bagian dari Ekosistem Oasis Group
              </span>
              <h1 className="display-5 fw-bold mb-3">
                Selamat Datang di <span className="text-warning">Dynasty</span>
              </h1>
              <p className="lead text-light text-opacity-75 mb-4">
                Platform digital modern dengan standar keandalan tinggi,
                keamanan berlapis, dan pengalaman pengguna yang dirancang cepat
                serta responsif di setiap perangkat.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#mulai" className="btn btn-light btn-lg fw-semibold px-4">
                  Gabung Sekarang
                </a>
                <a
                  href="#layanan"
                  className="btn btn-outline-light btn-lg px-4"
                >
                  Pelajari Layanan
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card bg-dark text-white border-secondary border-opacity-25 shadow-lg rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="fw-bold fs-5">DYNASTY CORE</span>
                    <span className="badge bg-success">Sistem Aktif</span>
                  </div>
                  <p className="small text-secondary mb-4">
                    Ringkasan kesiapan infrastruktur dan standar operasional
                    ekosistem Dynasty:
                  </p>
                  <div className="row g-3 text-center">
                    <div className="col-4">
                      <div className="p-2 rounded-3 bg-secondary bg-opacity-10">
                        <div className="fw-bold fs-5 text-warning">99.9%</div>
                        <div className="small text-secondary">Uptime</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3 bg-secondary bg-opacity-10">
                        <div className="fw-bold fs-5 text-info">24/7</div>
                        <div className="small text-secondary">Dukungan</div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-2 rounded-3 bg-secondary bg-opacity-10">
                        <div className="fw-bold fs-5 text-success">SSL</div>
                        <div className="small text-secondary">Terenkripsi</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang Brand */}
      <section id="tentang" className="py-5 bg-light border-bottom">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="fw-bold mb-3">Tentang Brand Dynasty</h2>
              <p className="text-secondary mb-0">
                <strong>Dynasty</strong> hadir sebagai identitas digital utama
                yang menggabungkan teknologi antarmuka ringan, proses pendaftaran
                ringkas, serta dukungan operasional penuh dari{" "}
                <strong>Oasis Group</strong>. Fokus utama kami adalah
                menciptakan pengalaman akses yang mulus tanpa hambatan teknis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Unggulan */}
      <section id="layanan" className="py-5">
        <div className="container py-lg-2">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Layanan Unggulan</h2>
            <p className="text-secondary">
              Tiga pilar utama yang mendukung kenyamanan pengguna di ekosistem
              Dynasty.
            </p>
          </div>

          <div className="row g-4">
            {features.map((item) => (
              <div className="col-md-4" key={item.code}>
                <div className="card h-100 feature-card p-4">
                  <div className="icon-box bg-primary bg-opacity-10 text-primary mb-3">
                    {item.code}
                  </div>
                  <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                  <p className="text-secondary small flex-grow-1 mb-4">
                    {item.description}
                  </p>
                  <div>
                    <a
                      href={item.actionHref}
                      className="btn btn-outline-primary btn-sm fw-semibold"
                    >
                      {item.actionLabel}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keunggulan */}
      <section id="keunggulan" className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">
                Mengapa Memilih Ekosistem Dynasty?
              </h2>
              <p className="text-secondary">
                Setiap komponen sistem dirancang untuk menjawab kebutuhan
                pengguna modern akan kecepatan, transparansi, dan keamanan data.
              </p>
              <ul className="list-group list-group-flush bg-transparent">
                <li className="list-group-item bg-transparent px-0">
                  <strong>Registrasi Ringkas:</strong> Alur aktivasi akun cepat
                  dalam beberapa langkah sederhana.
                </li>
                <li className="list-group-item bg-transparent px-0">
                  <strong>Keamanan Berlapis:</strong> Perlindungan sesi dan
                  validasi data dengan standar enkripsi modern.
                </li>
                <li className="list-group-item bg-transparent px-0">
                  <strong>Kompatibel Multi-Perangkat:</strong> Tampilan optimal
                  di ponsel, tablet, maupun desktop.
                </li>
              </ul>
            </div>

            <div className="col-lg-6" id="mulai">
              <div className="card border-0 shadow rounded-4 p-4 p-lg-5 text-center">
                <h3 className="h4 fw-bold mb-2">
                  Siap Bergabung dengan Dynasty?
                </h3>
                <p className="text-secondary small mb-4">
                  Akses layanan resmi kami sekarang dan rasakan pengalaman
                  platform digital terpadu dari Oasis Group.
                </p>
                <div className="d-grid gap-2 col-sm-9 mx-auto">
                  <a
                    href="/register"
                    className="btn btn-primary btn-lg fw-semibold"
                  >
                    Buat Akun Sekarang
                  </a>
                  <a
                    href="/contact"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Konsultasi dengan Tim Dukungan
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Sinkron dengan FAQPage JSON-LD) */}
      <section id="faq" className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="fw-bold text-center mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
              <div className="d-grid gap-3">
                {faqs.map((faq, idx) => (
                  <div className="card border rounded-3 p-3 p-md-4" key={idx}>
                    <h3 className="h6 fw-bold mb-2">{faq.question}</h3>
                    <p className="text-secondary small mb-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
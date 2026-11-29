import dynastyLogo from "../components/dynasty.png";

export default function HomePage() {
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
                Profil Resmi <span className="text-warning">Dynasty4DToto</span>
              </h1>
              <p className="lead text-light text-opacity-75 mb-4">
                Pusat informasi ekosistem <strong>Dynasty</strong> di bawah
                naungan <strong>Oasis Group</strong>. Temukan panduan akses{" "}
                <strong>login Dynasty</strong>, versi ringan{" "}
                <strong>Dynasty WAP</strong>, alur <strong>daftar Dynasty</strong>
                , serta informasi <strong>Download Apk Dynasty</strong> dengan
                standar keamanan berlapis.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#mulai" className="btn btn-light btn-lg fw-semibold px-4">
                  Login &amp; Daftar Dynasty
                </a>
                <a
                  href="#layanan"
                  className="btn btn-outline-light btn-lg px-4"
                >
                  Akses WAP &amp; APK
                </a>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="card bg-dark text-white border-secondary border-opacity-25 shadow-lg rounded-4">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div className="d-flex align-items-center gap-2">
                      <img
                        src={dynastyLogo.src}
                        alt="Logo Resmi Dynasty - Oasis Group"
                        width={36}
                        height={36}
                        className="rounded-2 object-fit-cover"
                      />
                      <span className="fw-bold fs-5">DYNASTY CORE</span>
                    </div>
                    <span className="badge bg-success">Sistem Aktif</span>
                  </div>
                  <p className="small text-secondary mb-4">
                    Ringkasan kesiapan infrastruktur dan kanal akses resmi
                    ekosistem <strong>Oasis Group</strong>:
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

      {/* Tentang Section */}
      <section id="tentang" className="py-5 bg-light border-bottom">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="fw-bold mb-3">Tentang Brand Dynasty &amp; Oasis Group</h2>
              <p className="text-secondary mb-0">
                <strong>Dynasty</strong> hadir sebagai lini layanan digital yang
                dikembangkan dan didukung penuh oleh{" "}
                <strong>Oasis Group</strong>. Kami menyediakan pengalaman akses
                yang konsisten baik melalui portal utama,{" "}
                <strong>Dynasty WAP</strong> untuk koneksi hemat data, maupun
                aplikasi mobile melalui <strong>Download Apk Dynasty</strong>,
                dengan alur <strong>login Dynasty</strong> dan{" "}
                <strong>daftar Dynasty</strong> yang terstruktur dan aman.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan Section */}
      <section id="layanan" className="py-5">
        <div className="container py-lg-2">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Kanal Utama &amp; Layanan Dynasty</h2>
            <p className="text-secondary">
              Tiga jalur akses utama untuk mendukung kenyamanan pengguna di
              ekosistem Oasis Group.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 feature-card p-4">
                <div className="icon-box bg-primary bg-opacity-10 text-primary mb-3">
                  01
                </div>
                <h3 className="h5 fw-bold mb-2">
                  Login Dynasty &amp; Dynasty WAP
                </h3>
                <p className="text-secondary small flex-grow-1 mb-4">
                  Masuk ke akun Anda melalui portal <strong>login Dynasty</strong>{" "}
                  atau gunakan <strong>Dynasty WAP</strong> yang dioptimalkan
                  untuk kecepatan muat tinggi di berbagai kondisi jaringan.
                </p>
                <div>
                  <a
                    href="#mulai"
                    className="btn btn-outline-primary btn-sm fw-semibold"
                  >
                    Panduan Login Dynasty
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 feature-card p-4">
                <div className="icon-box bg-primary bg-opacity-10 text-primary mb-3">
                  02
                </div>
                <h3 className="h5 fw-bold mb-2">
                  Daftar Dynasty &amp; Aktivasi Akun
                </h3>
                <p className="text-secondary small flex-grow-1 mb-4">
                  Ikuti proses <strong>daftar Dynasty</strong> secara ringkas dan
                  terarah untuk mulai mengakses fitur anggota resmi di bawah
                  standar layanan <strong>Oasis Group</strong>.
                </p>
                <div>
                  <a
                    href="#mulai"
                    className="btn btn-outline-primary btn-sm fw-semibold"
                  >
                    Mulai Daftar Dynasty
                  </a>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 feature-card p-4">
                <div className="icon-box bg-primary bg-opacity-10 text-primary mb-3">
                  03
                </div>
                <h3 className="h5 fw-bold mb-2">Download Apk Dynasty</h3>
                <p className="text-secondary small flex-grow-1 mb-4">
                  Dapatkan informasi resmi terkait{" "}
                  <strong>Download Apk Dynasty</strong> untuk perangkat Android
                  dengan antarmuka responsif dan pemantauan keamanan berkala.
                </p>
                <div>
                  <a
                    href="#keunggulan"
                    className="btn btn-outline-primary btn-sm fw-semibold"
                  >
                    Info Download Apk Dynasty
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keunggulan & CTA Section */}
      <section id="keunggulan" className="py-5 bg-light">
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-3">
                Mengapa Memilih Ekosistem Dynasty?
              </h2>
              <p className="text-secondary">
                Dikembangkan dengan standar operasional{" "}
                <strong>Oasis Group</strong> untuk menjaga keandalan akses{" "}
                <strong>Dynasty WAP</strong>, <strong>login Dynasty</strong>,{" "}
                <strong>daftar Dynasty</strong>, dan{" "}
                <strong>Download Apk Dynasty</strong>.
              </p>
              <ul className="list-group list-group-flush bg-transparent">
                <li className="list-group-item bg-transparent px-0">
                  <strong>Akses Ringan Dynasty WAP:</strong> Dirancang agar tetap
                  responsif dan hemat kuota di koneksi seluler.
                </li>
                <li className="list-group-item bg-transparent px-0">
                  <strong>Keamanan Login &amp; Daftar Dynasty:</strong>{" "}
                  Perlindungan sesi terenkripsi dan validasi akun yang terjaga.
                </li>
                <li className="list-group-item bg-transparent px-0">
                  <strong>Dukungan Download Apk Dynasty &amp; Bantuan 24/7:</strong>{" "}
                  Panduan instalasi jelas serta tim dukungan aktif sepanjang
                  hari.
                </li>
              </ul>
            </div>

            <div className="col-lg-6" id="mulai">
              <div className="card border-0 shadow rounded-4 p-4 p-lg-5 text-center">
                <h3 className="h4 fw-bold mb-2">
                  Akses Resmi Dynasty &amp; Oasis Group
                </h3>
                <p className="text-secondary small mb-4">
                  Pilih langkah yang sesuai untuk <strong>login Dynasty</strong>,{" "}
                  <strong>daftar Dynasty</strong>, atau menghubungi tim
                  dukungan kami.
                </p>
                <div className="d-grid gap-2 col-sm-9 mx-auto">
                  <a
                    href="https://dynasty4dtotoslot.com/new/register?reff=kukumacan02"
                    className="btn btn-primary btn-lg fw-semibold"
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    Daftar Dynasty Sekarang
                  </a>
                  <a
                    href="/contact"
                    className="btn btn-outline-secondary btn-sm"
                  >
                    Bantuan Login Dynasty &amp; APK
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h2 className="fw-bold text-center mb-4">
                Pertanyaan yang Sering Diajukan
              </h2>
              <div className="d-grid gap-3">
                <div className="card border rounded-3 p-3 p-md-4">
                  <h3 className="h6 fw-bold mb-2">
                    Bagaimana cara login Dynasty dan mengakses Dynasty WAP?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Buka kanal resmi <strong>login Dynasty</strong> atau versi{" "}
                    <strong>Dynasty WAP</strong>, masukkan data akun Anda, dan
                    pastikan koneksi menggunakan HTTPS yang aman di bawah
                    ekosistem <strong>Oasis Group</strong>.
                  </p>
                </div>

                <div className="card border rounded-3 p-3 p-md-4">
                  <h3 className="h6 fw-bold mb-2">
                    Bagaimana proses daftar Dynasty untuk pengguna baru?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Proses <strong>daftar Dynasty</strong> dilakukan melalui alur
                    pendaftaran resmi dengan mengisi detail akun yang valid
                    sebelum melakukan <strong>login Dynasty</strong> pertama
                    kali.
                  </p>
                </div>

                <div className="card border rounded-3 p-3 p-md-4">
                  <h3 className="h6 fw-bold mb-2">
                    Apa tips aman sebelum Download Apk Dynasty?
                  </h3>
                  <p className="text-secondary small mb-0">
                    Pastikan Anda melakukan <strong>Download Apk Dynasty</strong>{" "}
                    dari sumber resmi yang terhubung dengan{" "}
                    <strong>Oasis Group</strong> dan memeriksa izin aplikasi di
                    perangkat sebelum pemasangan.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

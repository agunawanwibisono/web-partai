export const SITE_CONFIG = {
  name: "PartaiOS",
  title: "PartaiOS — Sistem Administrasi & Persuratan Terpusat Organisasi Partai",
  description:
    "Solusi digital administrasi dan persuratan modern untuk seluruh tingkatan pengurus partai politik: surat masuk, surat keluar, disposisi, arsip, agenda, struktur organisasi, dan persetujuan terpusat.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://partaios.id",
  ogImage: "/og-image.png",
  organizationLevels: [
    { value: "pusat", label: "Dewan Pimpinan Pusat (DPP)" },
    { value: "provinsi", label: "Dewan Pimpinan Wilayah/Daerah (DPW/DPD Prov)" },
    { value: "kabupaten_kota", label: "Dewan Pimpinan Cabang (DPC Kab/Kota)" },
    { value: "kecamatan", label: "Pengurus Anak Cabang (PAC/Kecamatan)" },
    { value: "sekretariat", label: "Sekretariat Jenderal / Badan Administrasi" },
    { value: "lainnya", label: "Sayap Partai / Badan Otonom Lainnya" },
  ] as const,
  navItems: [
    { label: "Fitur", href: "#fitur" },
    { label: "Alur Kerja", href: "#alur-kerja" },
    { label: "Preview", href: "#preview" },
    { label: "Tingkatan", href: "#tingkatan" },
    { label: "FAQ", href: "#faq" },
  ],
  features: [
    {
      id: "surat-masuk",
      title: "Surat Masuk",
      description:
        "Pencatatan digital, scan dokumen otomatis, pelabelan kategori, dan penomoran agenda surat masuk dari eksternal maupun internal secara terstruktur.",
      badge: "Administrasi",
    },
    {
      id: "surat-keluar",
      title: "Surat Keluar",
      description:
        "Penyusunan naskah dinas, penomoran otomatis terstandar kode partai, verifikasi berjenjang, dan distribusi naskah resmi.",
      badge: "Persuratan",
    },
    {
      id: "disposisi",
      title: "Disposisi Cepat",
      description:
        "Instruksi pimpinan langsung dari gawai ke struktur di bawahnya, tenggat waktu penugasan, dan pelacakan status tindak lanjut.",
      badge: "Koordinasi",
    },
    {
      id: "arsip",
      title: "Arsip Dokumen",
      description:
        "Penyimpanan berkas SK, hasil muktamar/rakernas, dokumen legalitas, dan naskah dinas dengan enkripsi dan indeks pencarian instan.",
      badge: "Keamanan",
    },
    {
      id: "agenda",
      title: "Agenda & Kegiatan",
      description:
        "Sinkronisasi jadwal rapat pimpinan, konsolidasi wilayah, kunjungan kerja, dan peringatan kegiatan strategis partai.",
      badge: "Manajemen",
    },
    {
      id: "struktur",
      title: "Struktur Organisasi",
      description:
        "Pemetaan jabatan pengurus pusat hingga ranting, masa bakti SK kepengurusan, dan hak akses bertingkat sesuai fungsi peran.",
      badge: "Hierarki",
    },
    {
      id: "persetujuan",
      title: "Persetujuan & Tanda Tangan",
      description:
        "Alur verifikasi multi-tingkat (Sekretaris, Ketua Bidang, Ketua Umum) dengan riwayat audit trail yang tidak dapat diubah.",
      badge: "Otorisasi",
    },
    {
      id: "laporan",
      title: "Dashboard & Laporan",
      description:
        "Statistik volume surat, performa penyelesaian disposisi per wilayah, dan laporan eksekutif siap cetak/ekspor.",
      badge: "Analisis",
    },
  ],
  workflowSteps: [
    {
      step: 1,
      title: "Surat Diterima",
      description: "Surat fisik atau digital diterima oleh tim sekretariat melalui kanal resmi.",
    },
    {
      step: 2,
      title: "Dicatat & Diregister",
      description: "Sekretariat memindai naskah, memberi nomor agenda, dan mencatat perihal serta asal surat.",
    },
    {
      step: 3,
      title: "Didisposisikan",
      description: "Pimpinan menelaah surat dan memberikan catatan instruksi tindak lanjut kepada penanggung jawab.",
    },
    {
      step: 4,
      title: "Diproses & Ditindaklanjuti",
      description: "Pengurus bidang atau wilayah menyiapkan draf balasan, telaah staf, atau tindakan lapangan.",
    },
    {
      step: 5,
      title: "Disetujui & Divalidasi",
      description: "Naskah balasan atau keputusan final diverifikasi dan disetujui sesuai wewenang kepengurusan.",
    },
    {
      step: 6,
      title: "Diarsipkan Terpusat",
      description: "Seluruh berkas, riwayat disposisi, dan naskah akhir disimpan secara otomatis dalam arsip aman.",
    },
  ],
  organizationalBenefits: [
    {
      level: "Dewan Pimpinan Pusat (DPP)",
      description:
        "Kendali penuh kebijakan, pengawasan naskah dinas nasional, distribusi instruksi cepat ke 38 provinsi, dan repositori SK terpusat.",
      highlights: [
        "Monitoring disposisi lintas provinsi secara real-time",
        "Penomoran SK dan instruksi DPP otomatis",
        "Audit trail dan otorisasi berjenjang",
      ],
    },
    {
      level: "Dewan Pimpinan Wilayah (DPW / Provinsi)",
      description:
        "Koordinasi efektif dengan DPC kabupaten/kota binaan, pelaporan kegiatan berkala, dan tindak lanjut instruksi DPP.",
      highlights: [
        "Penerusan disposisi DPP ke DPC terkait",
        "Pusat arsip muswil dan rapat kerja daerah",
        "Integrasi agenda pengurus tingkat provinsi",
      ],
    },
    {
      level: "Dewan Pimpinan Cabang (DPC / Kab-Kota)",
      description:
        "Tata kelola administrasi surat pengurus cabang yang rapi, pendataan PAC, dan pengarsipan kegiatan konsolidasi.",
      highlights: [
        "Pencatatan surat masuk/keluar tingkat cabang",
        "Templat surat resmi standar partai",
        "Akses mudah dari smartphone pengurus",
      ],
    },
    {
      level: "Sekretariat & Operasional",
      description:
        "Otomasi kerja harian sekretariat: pencatatan buku agenda, pembuatan tanda terima surat, dan pencarian dokumen instan.",
      highlights: [
        "Eliminasi buku agenda manual kertas",
        "Notifikasi disposisi dan deadline mendesak",
        "Pencarian arsip dalam hitungan detik",
      ],
    },
  ],
  faqs: [
    {
      question: "Apakah sistem ini dapat disesuaikan dengan struktur dan tata naskah partai kami?",
      answer:
        "Ya, sistem dirancang fleksibel untuk mengakomodasi format penomoran kode surat, hierarki kepengurusan (DPP, DPW/DPD, DPC, PAC), serta alur persetujuan sesuai AD/ART dan Peraturan Organisasi masing-masing partai.",
    },
    {
      question: "Bagaimana keamanan data dan dokumen partai di dalam sistem?",
      answer:
        "Keamanan adalah prioritas tertinggi. Dokumen disimpan dengan enkripsi saat diam (at-rest) dan saat transit (in-transit). Hak akses diatur ketat berdasarkan peran jabatan dan wilayah penugasan kepengurusan.",
    },
    {
      question: "Apakah pengurus di daerah dapat mengakses sistem melalui smartphone?",
      answer:
        "Ya. Antarmuka sepenuhnya responsif dan dioptimalkan untuk peramban ponsel, tablet, maupun komputer desktop tanpa perlu instalasi aplikasi berat.",
    },
    {
      question: "Bagaimana proses demonstrasi produk setelah form diajukan?",
      answer:
        "Tim teknis kami akan menghubungi kontak terdaftar dalam kurun waktu 1x24 jam kerja untuk menjadwalkan sesi demo interaktif online atau pertemuan tatap muka bersama pimpinan sekretariat Anda.",
    },
    {
      question: "Apakah sistem mendukung penanganan arsip fisik lama?",
      answer:
        "Tentu. Sistem memiliki modul digitalisasi arsip di mana dokumen fisik lampau dapat dipindai, diunggah, diberi metadata, dan diindeks agar mudah ditelusuri kembali kapan pun dibutuhkan.",
    },
  ],
};

export interface SkillDetail {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  methods: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
}

export interface FlowchartNode {
  id: string;
  step: string;
  title: string;
  shortDesc: string;
  type: 'start' | 'process' | 'decision' | 'outcome';
  keyQuestion: string;
  dataChecked: string[];
  decisionOutput: string;
}

export interface PlatformTimingPreset {
  id: 'instagram' | 'tiktok' | 'linkedin';
  label: string;
  peakWindow: string;
  secondaryWindow: string;
  firstHourGoal: string;
  audienceBehavior: string;
}

export interface SchedulingPhase {
  id: string;
  step: string;
  title: string;
  description: string;
  focusPoint: string;
  output: string;
}

export interface WeeklySlot {
  day: string;
  pillar: string;
  format: string;
  timeSlot: string;
  objective: string;
  rationale: string;
}

export interface EvaluationStage {
  id: string;
  step: string;
  title: string;
  timeframe: string;
  description: string;
  checklist: string[];
  actionTaken: string;
}

export interface ContentBenchmark {
  pillar: string;
  format: string;
  reach: string;
  engagementRate: number;
  saveRate: number;
  shareRatio: number;
  verdict: string;
}

export const ABOUT_TABS = [
  {
    id: 'profil',
    label: 'Profil Singkat',
    heading: 'Menghubungkan empati komunikasi publik dengan ketelitian data digital.',
    paragraphs: [
      'Saya Virgie Issabel, mahasiswa program studi Sarjana Terapan (D4) Hubungan Masyarakat dan Komunikasi Digital di Universitas Negeri Jakarta. Ketertarikan saya berfokus pada bagaimana sebuah pesan organisasi atau merek dapat diterima secara relevan di tengah arus informasi digital yang padat.',
      'Melalui pendidikan vokasi di UNJ, saya terbiasa memadukan penyusunan narasi kehumasan yang strategis dengan pembacaan data perilaku audiens—mulai dari menentukan siapa yang disasar, kapan pesan paling tepat hadir, hingga mengevaluasi dampaknya setelah dipublikasikan.',
    ],
  },
  {
    id: 'pendekatan',
    label: 'Pendekatan Kerja',
    heading: 'Setiap unggahan berangkat dari pertanyaan, bukan sekadar mengikuti tren.',
    paragraphs: [
      'Dalam mengelola komunikasi digital, saya menghindari penjadwalan konten yang bersifat tebak-tebakan. Setiap kalender konten disusun berdasarkan segmentasi audiens, pola jam aktif historis, serta keseimbangan antara konten edukatif, informatif, dan interaktif.',
      'Setelah konten tayang, proses kerja belum selesai. Saya melakukan pemantauan pada jam-jam krusial pertama untuk membaca sinyal interaksi—seperti rasio simpan dan bagikan—sebagai bahan perbaikan siklus konten berikutnya.',
    ],
  },
  {
    id: 'akademik',
    label: 'Fokus Akademik',
    heading: 'Terlatih dalam praktik kehumasan digital, riset media, dan tata kelola konten.',
    paragraphs: [
      'Sebagai mahasiswa D4 Hubungan Masyarakat dan Komunikasi Digital UNJ, kurikulum terapan membentuk cara kerja saya agar sistematis, komunikatif, dan siap beradaptasi dengan kebutuhan industri maupun komunikasi institusional.',
      'Area yang paling sering saya dalami meliputi riset perilaku audiens media sosial, manajemen editorial kalender, penulisan naskah digital (copywriting), serta pelaporan evaluasi kampanye kehumasan.',
    ],
  },
];

export const SKILLS_DATA: SkillDetail[] = [
  {
    id: 'analisis-audiens',
    number: '01',
    title: 'Analisis Audiens',
    subtitle: 'Memahami karakteristik, kebutuhan informasi, dan ritme online audiens.',
    summary:
      'Memetakan profil demografis dan psikografis pengikut untuk memastikan setiap pesan komunikasi hadir dengan nada bahasa, format visual, dan konteks yang tepat sasaran.',
    methods: [
      'Pemetaan segmentasi usia, minat utama, dan kebiasaan konsumsi media digital',
      'Identifikasi jam aktif puncak (prime time) berdasarkan data historis harian',
      'Analisis komentar, pesan masuk, dan sentimen audiens terhadap topik tertentu',
    ],
    deliverables: [
      'Dokumen Persona Audiens',
      'Peta Jam Aktif Mingguan',
      'Rangkuman Preferensi Format Konten',
    ],
    metrics: [
      { label: 'Variabel Utama', value: 'Demografi · Minat · Jam Aktif' },
      { label: 'Fokus Pembacaan', value: 'Pola Interaksi Organik' },
    ],
  },
  {
    id: 'perencanaan-penjadwalan',
    number: '02',
    title: 'Perencanaan & Penjadwalan Konten',
    subtitle: 'Menata alur pesan yang konsisten tanpa mengorbankan relevansi momentum.',
    summary:
      'Merancang kalender editorial yang menyeimbangkan pilar informasi, edukasi, dan kedekatan merek, lengkap dengan penentuan slot waktu unggah yang teruji.',
    methods: [
      'Penyusunan proporsi pilar konten mingguan agar audiens tidak mengalami kejenuhan topik',
      'Penyelarasan jenis format (carousel, video pendek, infografis) dengan tujuan komunikasi',
      'Pengaturan jeda unggah dan slot cadangan untuk merespons isu atau tren terkini',
    ],
    deliverables: [
      'Kalender Editorial Bulanan',
      'Matriks Pilar & Format Konten',
      'Alur Penentuan Jam Tayang',
    ],
    metrics: [
      { label: 'Struktur Kalender', value: '4 Pilar Konten Seimbang' },
      { label: 'Ritme Distribusi', value: 'Konsisten & Adaptif' },
    ],
  },
  {
    id: 'monitoring-evaluasi',
    number: '03',
    title: 'Monitoring & Evaluasi Performa Konten',
    subtitle: 'Mengubah angka interaksi menjadi keputusan strategis untuk periode berikutnya.',
    summary:
      'Memantau pergerakan jangkauan dan keterlibatan audiens secara berkala guna membedakan konten yang sekadar ramai dilihat dengan konten yang benar-benar berdampak.',
    methods: [
      'Pemantauan performa awal 1–24 jam pertama pasca-unggah sebagai indikator respons cepat',
      'Evaluasi metrik kualitas interaksi: Engagement Rate, Save Rate, dan Share Ratio',
      'Penyusunan laporan komparasi antar-pilar untuk menentukan format yang perlu dipertahankan atau diubah',
    ],
    deliverables: [
      'Laporan Performa Mingguan & Bulanan',
      'Matriks Diagnosis Konten',
      'Rekomendasi Optimasi Siklus Berikutnya',
    ],
    metrics: [
      { label: 'Indikator Kritis', value: 'ER · Save Rate · Share Ratio' },
      { label: 'Siklus Tinjauan', value: '24 Jam · Mingguan · Bulanan' },
    ],
  },
];

export const PLATFORM_TIMING_PRESETS: PlatformTimingPreset[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    peakWindow: '11.30–13.00 & 18.30–20.30 WIB',
    secondaryWindow: '07.30–08.30 WIB (Slot Edukasi Ringan)',
    firstHourGoal: 'Save & Share >= 3,5% dari total jangkauan awal',
    audienceBehavior:
      'Audiens mahasiswa & profesional muda aktif membuka feed saat jeda makan siang serta jam santai malam hari.',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    peakWindow: '16.00–17.30 & 19.30–21.30 WIB',
    secondaryWindow: '12.00–13.00 WIB (Video Durasi < 30 Detik)',
    firstHourGoal: 'Completion Rate >= 42% & Komentar awal aktif',
    audienceBehavior:
      'Konsumsi hiburan dan micro-learning meningkat tajam selepas jam kuliah atau jam kerja menuju malam.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    peakWindow: '08.00–09.30 & 12.00–13.00 WIB',
    secondaryWindow: '17.00–18.00 WIB (Selasa–Kamis)',
    firstHourGoal: 'Komentar substantif & klik profil dalam 90 menit pertama',
    audienceBehavior:
      'Pembaca profesional aktif menyimak artikel ringkas dan studi kasus pada jam produktif pagi hari kerja.',
  },
];

export const FLOWCHART_NODES: FlowchartNode[] = [
  {
    id: 'node-1',
    step: 'Tahap 01',
    title: 'Audit Data Historis Audiens',
    shortDesc: 'Tarik laporan insight 30 hari terakhir dari platform terkait.',
    type: 'start',
    keyQuestion: 'Kapan mayoritas pengikut benar-benar membuka aplikasi selama 4 minggu terakhir?',
    dataChecked: [
      'Grafik aktivitas pengikut per jam dan per hari',
      'Daftar 10 unggahan dengan jangkauan organik tertinggi',
      'Zona waktu utama audiens target',
    ],
    decisionOutput: 'Terbentuk peta 3 rentang jam potensial dengan kepadatan audiens tertinggi.',
  },
  {
    id: 'node-2',
    step: 'Tahap 02',
    title: 'Klasifikasi Tujuan & Format Konten',
    shortDesc: 'Cocokkan jenis pesan dengan suasana konsumsi audiens.',
    type: 'process',
    keyQuestion: 'Apakah konten menuntut konsentrasi tinggi (edukasi) atau interaksi cepat (ringan)?',
    dataChecked: [
      'Durasi baca atau durasi tonton rata-rata yang dibutuhkan',
      'Tingkat kompleksitas informasi pada visual dan takarir',
      'Ajakan bertindak (CTA) yang diharapkan dari audiens',
    ],
    decisionOutput: 'Konten edukasi diarahkan ke jam istirahat/sore; konten ringan ke pagi atau malam.',
  },
  {
    id: 'node-3',
    step: 'Tahap 03',
    title: 'Evaluasi Titik Jenuh Kompetitor',
    shortDesc: 'Cek apakah slot waktu terlalu padat oleh akun sejenis.',
    type: 'decision',
    keyQuestion: 'Apakah slot puncak memiliki tingkat persaingan unggahan yang terlalu tinggi?',
    dataChecked: [
      'Kepadatan unggahan akun referensi pada jam puncak',
      'Selisih performa ketika mengunggah 15–30 menit lebih awal',
      'Hari dengan persaingan feed lebih longgar (misal Rabu & Minggu)',
    ],
    decisionOutput:
      'Jika terlalu padat, geser waktu unggah 20 menit sebelum jam puncak untuk mencuri perhatian awal.',
  },
  {
    id: 'node-4',
    step: 'Tahap 04',
    title: 'Uji Coba A/B Slot Waktu',
    shortDesc: 'Publikasikan dua konten sejenis pada dua jendela waktu berbeda.',
    type: 'process',
    keyQuestion: 'Slot mana yang menghasilkan interaksi lebih cepat dalam 60 menit pertama?',
    dataChecked: [
      'Kecepatan kenaikan impresi di 1 jam pertama',
      'Rasio tayangan non-pengikut dibanding pengikut',
      'Jumlah simpan (save) dan bagikan (share) pada 6 jam pertama',
    ],
    decisionOutput: 'Terpilih satu slot pemenang berbasis bukti performa nyata, bukan asumsi.',
  },
  {
    id: 'node-5',
    step: 'Tahap 05',
    title: 'Validasi 24 Jam & Penetapan Jadwal',
    shortDesc: 'Kunci slot waktu efektif ke dalam kalender editorial tetap.',
    type: 'outcome',
    keyQuestion: 'Apakah hasil konsisten selama minimal dua minggu pengujian berulang?',
    dataChecked: [
      'Konsistensi Engagement Rate setelah 24 jam tayang',
      'Stabilitas jangkauan pada minggu pertama dan kedua',
      'Kesiapan tim merespons komentar di jam tayang tersebut',
    ],
    decisionOutput: 'Jadwal unggah resmi dikunci dalam kalender dan ditinjau ulang tiap akhir bulan.',
  },
];

export const SCHEDULING_PHASES: SchedulingPhase[] = [
  {
    id: 'fase-1',
    step: '01',
    title: 'Pemetaan Pilar & Proporsi Pesan',
    description:
      'Membagi seluruh ide konten ke dalam empat pilar seimbang: Edukasi (40%), Informasi & Aktivitas (25%), Cerita Merek/Humanis (20%), dan Interaktif (15%) agar kanal tidak terasa monoton atau terlalu promosional.',
    focusPoint: 'Keseimbangan nilai informasi bagi audiens',
    output: 'Rasio distribusi topik mingguan',
  },
  {
    id: 'fase-2',
    step: '02',
    title: 'Penyelarasan Format & Kedalaman Materi',
    description:
      'Menentukan format visual sesuai beban informasi. Materi teknis atau langkah-langkah ditempatkan pada Carousel/Infografis, sementara pemantik diskusi dan storytelling dikemas melalui Reels atau video pendek.',
    focusPoint: 'Kesesuaian format dengan kebiasaan konsumsi',
    output: 'Brief format per slot kalender',
  },
  {
    id: 'fase-3',
    step: '03',
    title: 'Penjadwalan Ritme & Jeda Napas Konten',
    description:
      'Mengatur jarak antar-unggahan (minimal 24–36 jam untuk unggahan feed utama) supaya satu konten memiliki ruang bernapas untuk menjangkau audiens baru sebelum tertimpa unggahan berikutnya.',
    focusPoint: 'Optimalisasi umur distribusi tiap unggahan',
    output: 'Kalender tayang Senin–Minggu terstruktur',
  },
  {
    id: 'fase-4',
    step: '04',
    title: 'Penyediaan Slot Fleksibel (Buffer Momentum)',
    description:
      'Menyisakan 1 slot cadangan setiap minggu untuk merespons isu kehumasan terkini, liputan kegiatan kampus/organisasi, atau tren komunikasi yang relevan tanpa merusak rencana utama.',
    focusPoint: 'Ketangkasan merespons momen aktual',
    output: 'Slot respons cepat tanpa mengacaukan jadwal inti',
  },
];

export const WEEKLY_SLOTS: WeeklySlot[] = [
  {
    day: 'Senin',
    pillar: 'Edukasi Digital',
    format: 'Carousel 6 Slide',
    timeSlot: '12.00 WIB',
    objective: 'Mendorong penyimpanan (Save) di awal pekan produktif',
    rationale:
      'Audiens mencari referensi ringkas di jam istirahat siang; format carousel memudahkan pembacaan bertahap.',
  },
  {
    day: 'Rabu',
    pillar: 'Cerita & Perspektif',
    format: 'Video Pendek / Reels',
    timeSlot: '18.45 WIB',
    objective: 'Memperluas jangkauan ke audiens non-pengikut',
    rationale:
      'Pertengahan minggu sore menuju malam memiliki retensi tonton tinggi untuk narasi studi kasus singkat.',
  },
  {
    day: 'Jumat',
    pillar: 'Interaktif & Opini',
    format: 'Single Post + Story Poll',
    timeSlot: '16.30 WIB',
    objective: 'Meningkatkan komentar dan diskusi dua arah',
    rationale:
      'Menjelang akhir pekan, audiens lebih santai dan bersedia menanggapi pertanyaan reflektif atau jajak pendapat.',
  },
  {
    day: 'Minggu',
    pillar: 'Rangkuman & Inspirasi',
    format: 'Infografis Ringkas',
    timeSlot: '19.30 WIB',
    objective: 'Membangun afinitas dan kesiapan menyambut pekan baru',
    rationale:
      'Waktu santai Minggu malam efektif untuk konten rangkuman ringan yang mudah dibagikan ulang ke Story.',
  },
];

export const EVALUATION_STAGES: EvaluationStage[] = [
  {
    id: 'eval-1',
    step: 'Tahap 01',
    title: 'Pengumpulan Metrik Terstruktur',
    timeframe: '1 Jam · 24 Jam · 7 Hari Pasca-Unggah',
    description:
      'Mencatat seluruh indikator secara konsisten pada tiga titik waktu agar perbandingan antar-konten bersifat adil dan tidak bias usia unggahan.',
    checklist: [
      'Jangkauan (Reach) dan Impresi total',
      'Interaksi pasif (Like) vs interaksi aktif (Comment, Save, Share)',
      'Rasio kunjungan profil dan klik tautan',
    ],
    actionTaken: 'Seluruh angka dimasukkan ke lembar rekap mingguan menggunakan rasio persentase.',
  },
  {
    id: 'eval-2',
    step: 'Tahap 02',
    title: 'Segmentasi Pola Engagement',
    timeframe: 'Evaluasi Mingguan',
    description:
      'Memisahkan metrik kesadaran (Reach/Views) dari metrik kedekatan (Save/Share/Komentar) untuk melihat konten mana yang benar-benar memicu aksi audiens.',
    checklist: [
      'Save Rate = (Jumlah Simpan / Reach) x 100%',
      'Share Ratio = (Jumlah Bagikan / Reach) x 100%',
      'Kualitas komentar: pertanyaan lanjutan vs respons singkat',
    ],
    actionTaken: 'Menandai konten dengan Save/Share tinggi sebagai acuan format unggulan.',
  },
  {
    id: 'eval-3',
    step: 'Tahap 03',
    title: 'Diagnosis Hambatan & Akar Masalah',
    timeframe: 'Evaluasi Dua Mingguan',
    description:
      'Menelusuri penyebab konten berperforma di bawah rata-rata: apakah masalahnya terletak pada hook visual 3 detik pertama, takarir terlalu panjang, atau salah jam tayang.',
    checklist: [
      'Retention drop pada 3 detik awal video atau slide 1–2 carousel',
      'Perbandingan performa antara slot waktu pagi, siang, dan malam',
      'Kesesuaian CTA dengan isi materi konten',
    ],
    actionTaken: 'Menetapkan satu variabel perbaikan spesifik sebelum produksi batch berikutnya.',
  },
  {
    id: 'eval-4',
    step: 'Tahap 04',
    title: 'Rekomendasi Iterasi Strategi',
    timeframe: 'Siklus Bulanan',
    description:
      'Menyusun keputusan konkret untuk kalender bulan berikutnya: mempertahankan topik pemenang, memodifikasi sudut pandang materi yang lesu, dan menyegarkan jam unggah.',
    checklist: [
      'Daftar 3 topik paling diminati untuk dibuat seri lanjutan',
      'Penyesuaian ulang bobot pilar konten bila ditemukan kejenuhan',
      'Pembaruan standar hook visual dan template takarir',
    ],
    actionTaken: 'Rekomendasi langsung diintegrasikan ke dalam Tahap 01 penjadwalan bulan baru.',
  },
];

export const CONTENT_BENCHMARKS: ContentBenchmark[] = [
  {
    pillar: 'Edukasi & Tips Praktis',
    format: 'Carousel 6 Slide',
    reach: '4.820',
    engagementRate: 6.4,
    saveRate: 4.1,
    shareRatio: 2.3,
    verdict: 'Pertahankan & buat seri lanjutan',
  },
  {
    pillar: 'Studi Kasus Kehumasan',
    format: 'Reels 45 Detik',
    reach: '7.150',
    engagementRate: 5.8,
    saveRate: 2.9,
    shareRatio: 3.4,
    verdict: 'Efektif menjangkau audiens baru',
  },
  {
    pillar: 'Interaktif & Jajak Pendapat',
    format: 'Single Post + Story',
    reach: '3.190',
    engagementRate: 7.2,
    saveRate: 1.4,
    shareRatio: 1.8,
    verdict: 'Kuat memicu diskusi komentar',
  },
  {
    pillar: 'Informasi Agenda & Profil',
    format: 'Infografis Statis',
    reach: '2.460',
    engagementRate: 3.5,
    saveRate: 1.1,
    shareRatio: 0.9,
    verdict: 'Perlu perkuat hook slide pertama',
  },
];

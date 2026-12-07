/**
 * ============================================================
 *  DATA PORTOFOLIO
 *  ------------------------------------------------------------
 *  Edit file ini untuk mengganti seluruh isi website.
 *  Semua teks dwibahasa dengan format: { id: '...', en: '...' }
 *  Komponen & layout tidak perlu diubah saat mengubah konten.
 * ============================================================
 */

/** Teks dwibahasa (Indonesia & English) */
export interface Bi {
  id: string;
  en: string;
}

/* ---------------------------------------------------------- */
/*  Profil                                                     */
/* ---------------------------------------------------------- */
export const profile = {
  /** Nama lengkap (tidak perlu diterjemahkan) */
  name: 'Khairul Rizky',
  /** Inisial — dipakai untuk avatar & logo */
  initials: 'KR',
  role: {
    id: 'Full-Stack Web & Mobile Developer',
    en: 'Full-Stack Web & Mobile Developer',
  },
  greeting: {
    id: 'Halo, saya 👋',
    en: "Hi, I'm 👋",
  },
  tagline: {
    id: 'Saya merancang dan membangun aplikasi web & mobile yang cepat, rapi, dan nyaman digunakan — dari antarmuka di layar sampai API di balik layar.',
    en: 'I design and build fast, polished web and mobile apps that are a joy to use — from the interface on screen to the API behind it.',
  },
  location: {
    id: 'Padang, Indonesia',
    en: 'Padang, Indonesia',
  },
  email: 'halo@khairulrizky.dev',
  availability: {
    id: 'Tersedia untuk proyek & kolaborasi',
    en: 'Available for projects & collaboration',
  },
  about: [
    {
      id: 'Saya adalah full-stack web dan mobile developer yang terbiasa menggarap produk dari ujung ke ujung — merancang antarmuka, membangun API, hingga merilis aplikasi ke production. Beberapa tahun terakhir saya membangun aplikasi web dan mobile untuk startup dan perusahaan, dari landing page dan dashboard internal sampai aplikasi yang dipakai ribuan pengguna.',
      en: "I'm a full-stack web and mobile developer used to owning products end to end — designing interfaces, building APIs, and shipping apps to production. Over the past few years I've built web and mobile applications for startups and companies, from landing pages and internal dashboards to apps used by thousands of people.",
    },
    {
      id: 'Di web, saya paling sering bekerja dengan ekosistem JavaScript/TypeScript: React dan Astro di frontend, Node.js di backend. Di mobile, saya mengembangkan aplikasi lintas platform dengan Flutter dan React Native. Di luar ngoding, saya suka menulis artikel teknologi dan berkontribusi pada open source.',
      en: 'On the web, I mostly work in the JavaScript/TypeScript ecosystem: React and Astro on the frontend, Node.js on the backend. On mobile, I build cross-platform apps with Flutter and React Native. Outside of coding, I enjoy writing tech articles and contributing to open source.',
    },
  ],
  stats: [
    { value: '5+', label: { id: 'Tahun Pengalaman', en: 'Years of Experience' } },
    { value: '40+', label: { id: 'Proyek Selesai', en: 'Projects Completed' } },
    { value: '15+', label: { id: 'Klien Puas', en: 'Happy Clients' } },
  ],
};

/* ---------------------------------------------------------- */
/*  Keahlian                                                   */
/* ---------------------------------------------------------- */
export const skillGroups: {
  title: Bi;
  icon: string;
  skills: { name: string; level: number }[];
}[] = [
  {
    title: { id: 'Frontend', en: 'Frontend' },
    icon: 'monitor',
    skills: [
      { name: 'HTML & CSS', level: 95 },
      { name: 'JavaScript / TypeScript', level: 90 },
      { name: 'React & Next.js', level: 88 },
      { name: 'Astro', level: 82 },
      { name: 'Tailwind CSS', level: 92 },
    ],
  },
  {
    title: { id: 'Backend', en: 'Backend' },
    icon: 'server',
    skills: [
      { name: 'Node.js & Express', level: 85 },
      { name: 'PostgreSQL & Prisma', level: 80 },
      { name: 'REST & GraphQL API', level: 84 },
      { name: 'Redis & Caching', level: 72 },
    ],
  },
  {
    title: { id: 'Mobile', en: 'Mobile' },
    icon: 'smartphone',
    skills: [
      { name: 'Flutter & Dart', level: 85 },
      { name: 'React Native', level: 80 },
      { name: 'Firebase', level: 82 },
      { name: 'Android & iOS Deployment', level: 75 },
    ],
  },
  {
    title: { id: 'Tools & Lainnya', en: 'Tools & Others' },
    icon: 'wrench',
    skills: [
      { name: 'Git & GitHub', level: 92 },
      { name: 'Docker & CI/CD', level: 76 },
      { name: 'Figma & Desain UI', level: 78 },
      { name: 'Testing (Vitest, Playwright)', level: 75 },
    ],
  },
];

/* ---------------------------------------------------------- */
/*  Proyek                                                     */
/* ---------------------------------------------------------- */
export const projects: {
  title: string;
  year: string;
  description: Bi;
  tags: string[];
  /** Warna gradient sampul proyek [awal, akhir] */
  colors: [string, string];
  demo: string;
  repo: string;
  featured?: boolean;
}[] = [
  {
    title: 'KasirKu',
    year: '2025',
    description: {
      id: 'Aplikasi kasir (POS) berbasis web untuk UMKM: manajemen produk, laporan penjualan real-time, mode offline dengan sinkronisasi otomatis, dan cetak struk thermal.',
      en: 'Web-based point-of-sale app for small businesses: product management, real-time sales reports, offline mode with automatic sync, and thermal receipt printing.',
    },
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'PWA'],
    colors: ['#8b5cf6', '#22d3ee'],
    demo: '#',
    repo: '#',
    featured: true,
  },
  {
    title: 'SewaKost',
    year: '2024',
    description: {
      id: 'Platform pencarian & booking kamar kos se-Indonesia dengan filter peta, pembayaran online, dan dashboard pemilik kos.',
      en: 'Room rental search & booking platform across Indonesia with map filters, online payments, and an owner dashboard.',
    },
    tags: ['React', 'Node.js', 'Mapbox', 'Midtrans'],
    colors: ['#f472b6', '#8b5cf6'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'CuacaNusa',
    year: '2024',
    description: {
      id: 'Aplikasi prakiraan cuaca untuk kota-kota di Indonesia dengan visual data yang ringan dan notifikasi cuaca ekstrem.',
      en: 'Weather forecast app for cities across Indonesia with lightweight data visuals and extreme-weather notifications.',
    },
    tags: ['Astro', 'API BMKG', 'Chart.js'],
    colors: ['#22d3ee', '#34d399'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'LombokDev Blog',
    year: '2023',
    description: {
      id: 'Blog teknologi berisi artikel & tutorial, dibangun dengan Astro + content collections, skor Lighthouse 100 di semua metrik.',
      en: 'Tech blog with articles & tutorials, built with Astro + content collections, scoring 100 Lighthouse on every metric.',
    },
    tags: ['Astro', 'Markdown', 'RSS'],
    colors: ['#f59e0b', '#f472b6'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'TugasKu',
    year: '2023',
    description: {
      id: 'Aplikasi manajemen tugas tim dengan papan kanban drag-and-drop, komentar, dan integrasi Slack.',
      en: 'Team task management app with drag-and-drop kanban board, comments, and Slack integration.',
    },
    tags: ['Vue 3', 'Express', 'Socket.io'],
    colors: ['#34d399', '#22d3ee'],
    demo: '#',
    repo: '#',
  },
  {
    title: 'Portofolio v1',
    year: '2022',
    description: {
      id: 'Versi pertama website portofolio pribadi — desain sederhana yang jadi awal perjalanan saya di dunia web.',
      en: 'The first version of my personal portfolio website — a simple design that started my journey on the web.',
    },
    tags: ['HTML', 'SCSS', 'GSAP'],
    colors: ['#a78bfa', '#f472b6'],
    demo: '#',
    repo: '#',
  },
];

/* ---------------------------------------------------------- */
/*  Pengalaman kerja                                           */
/* ---------------------------------------------------------- */
export const experiences: {
  role: Bi;
  company: string;
  period: Bi;
  description: Bi;
  current?: boolean;
}[] = [
  {
    role: { id: 'Senior Frontend Developer', en: 'Senior Frontend Developer' },
    company: 'PT Teknologi Nusantara',
    period: { id: '2023 — Sekarang', en: '2023 — Present' },
    description: {
      id: 'Memimpin tim frontend 4 orang, mendorong migrasi ke Next.js App Router, dan memangkas LCP halaman utama hingga 45% melalui code-splitting dan caching.',
      en: 'Leading a 4-person frontend team, driving the migration to Next.js App Router, and cutting homepage LCP by 45% through code-splitting and caching.',
    },
    current: true,
  },
  {
    role: { id: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    company: 'Rintisan Digitalo',
    period: { id: '2021 — 2023', en: '2021 — 2023' },
    description: {
      id: 'Membangun MVP marketplace dari nol hingga 10.000+ pengguna aktif; merancang skema database dan sistem pembayaran yang andal.',
      en: 'Built a marketplace MVP from zero to 10,000+ active users; designed the database schema and a dependable payment system.',
    },
  },
  {
    role: { id: 'Junior Web Developer', en: 'Junior Web Developer' },
    company: 'Agensi Karya Kreatif',
    period: { id: '2020 — 2021', en: '2020 — 2021' },
    description: {
      id: 'Mengerjakan 20+ website company profile dan landing page untuk klien dari berbagai industri.',
      en: 'Delivered 20+ company-profile websites and landing pages for clients across industries.',
    },
  },
];

/* ---------------------------------------------------------- */
/*  Media sosial                                               */
/* ---------------------------------------------------------- */
export const socials: { name: string; url: string; icon: string }[] = [
  { name: 'GitHub', url: 'https://github.com/khairulrizky', icon: 'github' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/khairulrizky', icon: 'linkedin' },
  { name: 'X (Twitter)', url: 'https://x.com/khairulrizky', icon: 'x' },
  { name: 'Instagram', url: 'https://instagram.com/khairulrizky', icon: 'instagram' },
];

/* ---------------------------------------------------------- */
/*  Teks antarmuka (UI)                                        */
/* ---------------------------------------------------------- */
export const ui = {
  /** Navigasi & aksesibilitas */
  skipToContent: { id: 'Lompat ke konten utama', en: 'Skip to main content' },
  switchLang: { id: 'Ganti ke Bahasa Inggris', en: 'Switch to Indonesian' },
  socialsAria: { id: 'Media sosial', en: 'Social media' },
  nav: [
    { href: '#about', label: { id: 'Tentang', en: 'About' } },
    { href: '#skills', label: { id: 'Keahlian', en: 'Skills' } },
    { href: '#projects', label: { id: 'Proyek', en: 'Projects' } },
    { href: '#experience', label: { id: 'Pengalaman', en: 'Experience' } },
    { href: '#contact', label: { id: 'Kontak', en: 'Contact' } },
  ],

  /** Hero */
  viewProjects: { id: 'Lihat Proyek', en: 'View Projects' },
  contactMe: { id: 'Hubungi Saya', en: 'Contact Me' },
  chipExperience: { id: '5+ Tahun', en: '5+ Years' },

  /** Judul & ringkasan tiap bagian */
  aboutSection: {
    index: '01',
    title: { id: 'Tentang Saya', en: 'About Me' },
    lead: {
      id: 'Sedikit cerita tentang siapa saya dan cara saya bekerja.',
      en: 'A little story about who I am and how I work.',
    },
  },
  skillsSection: {
    index: '02',
    title: { id: 'Keahlian & Tools', en: 'Skills & Tools' },
    lead: {
      id: 'Teknologi yang saya gunakan sehari-hari untuk mengubah ide menjadi produk.',
      en: 'The technologies I use every day to turn ideas into products.',
    },
  },
  projectsSection: {
    index: '03',
    title: { id: 'Proyek Pilihan', en: 'Featured Projects' },
    lead: {
      id: 'Beberapa karya yang paling saya banggakan.',
      en: 'A selection of work I am proud of.',
    },
  },
  experienceSection: {
    index: '04',
    title: { id: 'Pengalaman Kerja', en: 'Work Experience' },
    lead: {
      id: 'Perjalanan profesional saya sejauh ini.',
      en: 'My professional journey so far.',
    },
  },
  contactSection: {
    index: '05',
    title: { id: 'Kontak', en: 'Contact' },
    lead: {
      id: 'Punya ide proyek atau sekadar ingin menyapa? Kotak masuk saya selalu terbuka.',
      en: "Got a project idea or just want to say hi? My inbox is always open.",
    },
  },

  /** Kartu info (bagian Tentang) */
  infoTitle: { id: 'Info Singkat', en: 'Quick Info' },
  roleLabel: { id: 'Peran', en: 'Role' },
  locationLabel: { id: 'Lokasi', en: 'Location' },
  emailLabel: { id: 'Email', en: 'Email' },
  statusLabel: { id: 'Status', en: 'Status' },

  /** Proyek */
  viewDemo: { id: 'Lihat Demo', en: 'View Demo' },
  viewSource: { id: 'Kode Sumber', en: 'Source Code' },

  /** Pengalaman */
  currently: { id: 'Sekarang', en: 'Current' },

  /** Kontak */
  contactText: {
    id: 'Saya selalu terbuka untuk diskusi proyek baru, kolaborasi, atau peluang kerja. Balasan biasanya dalam 1×24 jam.',
    en: "I'm always open to discussing new projects, collaborations, or job opportunities. I usually reply within 24 hours.",
  },
  or: { id: 'atau temukan saya di', en: 'or find me on' },

  /** Footer */
  backToTop: { id: 'Kembali ke atas', en: 'Back to top' },
  madeWith: { id: 'Dibuat dengan', en: 'Built with' },
  rights: { id: 'Semua hak dilindungi.', en: 'All rights reserved.' },
  footerNote: {
    id: 'Portofolio dwibahasa — gunakan tombol EN/ID di kanan atas.',
    en: 'Bilingual portfolio — use the EN/ID button at the top right.',
  },
};

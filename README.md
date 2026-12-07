# Portofolio — Astro

Website portofolio pribadi bertema **dark modern**, dibangun dengan [Astro](https://astro.build).
Dukungan **dua bahasa (ID/EN)** dengan tombol toggle di kanan atas — pilihan bahasa tersimpan di `localStorage`.

## ✨ Fitur

- ⚡ Static-first, tanpa framework JS — hanya sedikit vanilla JS untuk interaksi ringan
- 🌐 Dwibahasa (Indonesia & Inggris) tanpa reload halaman
- 🎨 Tema gelap dengan aksen gradient violet → cyan, glassmorphism header
- 📱 Responsif penuh (menu mobile, grid adaptif)
- 🎬 Animasi *reveal on scroll* (menghormati `prefers-reduced-motion`)
- ♿ Fokus aksesibilitas: skip link, `aria-label`, navigasi keyboard

## 📂 Struktur

```
src/
├── data/
│   └── portfolio.ts      ← SEMUA konten ada di sini (profil, skill, proyek, pengalaman, teks UI)
├── components/
│   ├── Bi.astro          ← helper teks dwibahasa
│   ├── Icon.astro        ← kumpulan ikon SVG inline
│   ├── Section.astro     ← pembungkus bagian (judul bernomor)
│   ├── Header.astro      ← navigasi + toggle bahasa + menu mobile
│   ├── Hero.astro        ← bagian pembuka + statistik
│   ├── About.astro       ← tentang + kartu info
│   ├── Skills.astro      ← keahlian dengan bar level
│   ├── Projects.astro    ← kartu proyek (grid + kartu unggulan)
│   ├── Experience.astro  ← linimasa pengalaman kerja
│   ├── Contact.astro     ← ajakan kontak + email
│   └── Footer.astro
├── layouts/
│   └── Layout.astro      ← <head>, meta SEO, font, latar dekoratif, script reveal
├── pages/
│   └── index.astro       ← penyusun halaman
└── styles/
    └── global.css        ← token desain & utilitas bersama
```

## ✏️ Cara mengubah isi

Semua konten terpusat di **`src/data/portfolio.ts`** — cukup edit satu file ini,
tanpa menyentuh komponen/layout:

- **Profil**: nama, peran, tagline, tentang, statistik → objek `profile`
- **Keahlian**: nama & level (0–100) → `skillGroups`
- **Proyek**: judul, deskripsi, tag, warna gradient, link → `projects`
- **Pengalaman**: → `experiences`
- **Media sosial & label UI**: → `socials` dan `ui`

Teks dwibahasa memakai format `{ id: '...', en: '...' }`.
Ganti inisial `AP` di `public/favicon.svg` bila ingin logo pribadi.

## 🧞 Perintah

| Perintah           | Fungsi                                       |
| ------------------ | -------------------------------------------- |
| `npm install`      | Memasang dependensi                          |
| `npm run dev`      | Server dev di `localhost:4321`               |
| `npm run build`    | Build produksi ke folder `./dist/`           |
| `npm run preview`  | Pratinjau hasil build secara lokal           |

## 🚀 Deploy

Output build adalah situs statis murni di `dist/` — bisa langsung di-deploy ke
[Vercel](https://vercel.com), [Netlify](https://netlify.com),
[Cloudflare Pages](https://pages.cloudflare.com), atau hosting statis apa pun.
Panduan resmi: [docs.astro.build/en/guides/deploy](https://docs.astro.build/en/guides/deploy/)

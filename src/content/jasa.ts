import type { StaticImageData } from "next/image";
import demoPandunata from "../../public/jasa/demo-pandunata.webp";
import demoYoan from "../../public/jasa/demo-yoan.webp";
import { whatsappLink } from "./site";

/**
 * Content for /jasa, the Indonesian services page for photographers and videographers.
 * All facts (prices, scope, terms) come from the owner's brief of 2026-12-24.
 * No testimonials, client counts or other numbers without a real source.
 */

export type Demo = {
  title: string;
  description: string;
  kind: "photo" | "video";
  /** Full https URL of the live demo. Leave empty ("") to show "Segera". */
  href: string;
  /** Screenshot of the live demo, 16:10. Without one the card shows an abstract sketch. */
  image?: { src: StaticImageData; alt: string };
};

/** Edit the demo links here. */
export const demos: Demo[] = [
  {
    title: "Demo Fotografer",
    description: "Yoan Avilla, street photographer fiktif. Pita foto yang berputar saat di-scroll, galeri, dan daftar harga.",
    kind: "photo",
    href: "https://yoan-avilla.irhamchandra99.workers.dev",
    image: { src: demoYoan, alt: "Web demo Yoan Avilla: judul besar dan pita foto hitam putih Yogyakarta di latar merah" },
  },
  {
    title: "Demo Videografer",
    description: "Pandunata Ashidiqi, videografer fiktif. Sosok besar di pembuka, barisan karya, dan daftar harga.",
    kind: "video",
    href: "https://pandunata-ashidiqi.irhamchandra99.workers.dev",
    image: { src: demoPandunata, alt: "Web demo Pandunata Ashidiqi: nama besar warna oranye di atas foto videografer dengan kameranya" },
  },
];

export const demoLabel = "Demo, bukan klien";

export const jasa = {
  title: "Jasa Web Portofolio Fotografer & Videografer",
  description:
    "Web portofolio buat fotografer dan videografer, mulai Rp600.000. Klien bisa lihat karya, harga, dan langsung chat kamu dari satu link.",
  heroText:
    "Web portofolio buat fotografer dan videografer. Klien bisa lihat karya, harga, dan langsung chat kamu dari satu link.",
  ctaLabel: "Chat di WhatsApp",
} as const;

/** General WhatsApp link, with the default message. */
export const chatLink = whatsappLink();

export const benefits = [
  { title: "Rapi di HP", body: "Kebanyakan orang buka link dari HP, jadi tampilan HP aku kerjakan duluan." },
  { title: "Galeri foto dan video", body: "Karya terbaikmu tampil besar dan gampang dilihat." },
  { title: "Tombol WhatsApp", body: "Klien yang tertarik tinggal pencet, langsung masuk ke chat kamu." },
  { title: "Jadi sekitar 3 hari", body: "Nggak perlu nunggu lama buat punya link yang bisa kamu bagikan." },
];

export type Package = {
  name: string;
  price: string;
  summary: string;
  /** Owner's own recommendation. Never a sales claim such as "Paling laris". */
  label?: string;
  features: string[];
  theme: "white" | "blue" | "dark";
  href: string;
};

const packageLink = (name: string) => whatsappLink(`Halo Irham, aku mau tanya soal web porto paket ${name}`);

export const packages: Package[] = [
  {
    name: "Starter Link",
    price: "Rp650.000",
    summary: "Portofolio online sederhana untuk menampilkan karya secara profesional dan mudah dibagikan kepada calon klien.",
    features: [
      "1 halaman website (one-page)",
      "Hingga 20 foto terkompresi WebP",
      "Embed hingga 2 video showreel",
      "Profil dan rate card ringkas",
      "Tombol WhatsApp otomatis",
      "Desain responsif HP & desktop",
      "Subdomain gratis (domain pribadi bisa dihubungkan kapan saja)",
      "Revisi 1x minor",
    ],
    theme: "white",
    href: packageLink("Starter Link"),
  },
  {
    name: "Pro Showcase",
    price: "Rp1.450.000",
    summary: "Portofolio kredibel dengan filter karya, lightbox, dan domain sendiri.",
    label: "Paling Laris",
    features: [
      "4–5 halaman (Home, Works, Pricelist, About, Contact)",
      "Hingga 50 foto + filter kategori & lightbox",
      "Embed hingga 5 video showreel",
      "Form cek tanggal / inquiry ke WA & email",
      "Gratis domain .com / .my.id tahun pertama",
      "SEO dasar & Open Graph rapi",
      "Desain responsif HP & desktop",
      "Galeri karya berdasarkan kategori layanan",
      "Revisi 2x minor"
    ],
    theme: "blue",
    href: packageLink("Pro Showcase"),
  },
  {
    name: "Studio System",
    price: "Rp2.850.000",
    summary: "Sistem album mandiri dan halaman proyek untuk studio atau vendor.",
    features: [
      "Multi-halaman + halaman album per proyek",
      "Hingga 100+ foto & case study proyek",
      "Unlimited embed video per album",
      "Dashboard admin + video panduan update",
      "Form booking & peta lokasi studio",
      "Gratis domain .com tahun pertama",
      "SEO dasar & maintenance 30 hari",
      "Revisi 3x minor",
      "Galeri karya berdasarkan kategori layanan"
    ],
    theme: "dark",
    href: packageLink("Studio System"),
  },
];


export const steps = [
  { title: "Chat", body: "Ceritain kebutuhanmu dan pilih paketnya." },
  { title: "DP 50%", body: "Bayar setengah dulu, lalu aku mulai." },
  { title: "Aku kerjakan", body: "Kamu kirim karya, aku susun jadi web." },
  { title: "Revisi", body: "Kamu cek hasilnya. Jatah revisinya sesuai paket." },
  { title: "Pelunasan", body: "Kalau sudah cocok, bayar sisanya." },
  { title: "Online", body: "Web kamu siap dibagikan ke klien." },
];

export const faqs = [
  {
    question: "Apa perbedaan setiap paket?",
    answer:
      "Setiap paket memiliki perbedaan pada jumlah halaman, kapasitas karya, dan tingkat kustomisasi desain. Starter mendapatkan 1 halaman dengan maksimal 8 karya, Professional mendapatkan maksimal 3 halaman dengan 20 karya, sedangkan Signature mendapatkan maksimal 5 halaman dengan 40 karya.",
  },
  {
    question: "Apa saja yang termasuk dalam satu halaman website?",
    answer:
      "Halaman website dapat berisi beberapa bagian seperti Home, About, Portfolio, Services, dan Contact. Jumlah halaman dihitung berdasarkan halaman yang memiliki URL tersendiri, bukan berdasarkan jumlah bagian di dalamnya.",
  },
  {
    question: "Apakah saya bisa memilih desain website sendiri?",
    answer:
      "Bisa. Desain akan disesuaikan dengan karakter dan kebutuhan brand kamu. Tingkat kustomisasi desain mengikuti paket yang dipilih.",
  },
  {
    question: "Apa yang dimaksud dengan maksimal jumlah karya?",
    answer:
      "Jumlah karya merupakan total foto atau video yang dapat ditampilkan di gallery website. Starter maksimal 8 karya, Professional 20 karya, dan Signature 40 karya. Satu karya dihitung sebagai satu item gallery.",
  },
  {
    question: "Apakah harga sudah termasuk domain dan hosting?",
    answer:
      "Semua paket mendapatkan alamat website melalui subdomain gratis. Jika ingin menggunakan domain pribadi seperti namakamu.com, biaya pembelian dan perpanjangan domain ditanggung pelanggan. Paket Signature mendapatkan bantuan konfigurasi domain.",
  },
  {
    question: "Domain website akan menjadi milik siapa?",
    answer:
      "Domain pribadi dapat didaftarkan atas nama pelanggan agar kepemilikannya berada di tangan kamu. Biaya pembelian dan perpanjangan domain menjadi tanggung jawab pelanggan.",
  },
  {
    question: "Berapa lama proses pengerjaan website?",
    answer:
      "Estimasi pengerjaan sekitar 3–7 hari kerja setelah pembayaran DP diterima dan seluruh materi yang dibutuhkan sudah lengkap. Waktu pengerjaan dapat menyesuaikan tingkat kompleksitas website.",
  },
  {
    question: "Apa saja yang harus saya siapkan?",
    answer:
      "Kamu perlu menyiapkan foto atau video karya, nama brand, deskripsi profil, informasi layanan, kontak WhatsApp, serta logo atau referensi desain jika tersedia. Materi tersebut akan digunakan untuk membangun website portofoliomu.",
  },
  {
    question: "Bagaimana sistem pembayaran dan revisinya?",
    answer:
      "Pembayaran dilakukan dengan DP 50% sebelum pengerjaan dimulai dan pelunasan 50% sebelum website dipublikasikan. Jumlah revisi mengikuti paket yang dipilih. Revisi berlaku untuk penyesuaian dalam lingkup pekerjaan yang sudah disepakati.",
  },
  {
    question: "Apakah saya bisa mengubah isi website setelah selesai?",
    answer:
      "Untuk saat ini, perubahan konten setelah website selesai dapat diajukan melalui saya. Penambahan atau perubahan konten di luar kesepakatan awal dapat dikenakan biaya tambahan.",
  },
  {
    question: "Bagaimana jika website mengalami error?",
    answer:
      "Tersedia garansi perbaikan bug selama 30 hari setelah website dipublikasikan. Garansi mencakup kesalahan teknis dari hasil pengerjaan, bukan penambahan fitur atau perubahan desain baru.",
  },
  {
    question: "Bagaimana jika saya ingin menampilkan video?",
    answer:
      "Video dapat diunggah ke YouTube atau Vimeo, kemudian ditampilkan di website melalui embed. Dengan begitu, kamu tidak perlu mengunggah file video langsung ke hosting website.",
  },
];

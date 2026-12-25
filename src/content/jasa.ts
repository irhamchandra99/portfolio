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
    "Web portofolio buat fotografer dan videografer, mulai Rp400.000. Klien bisa lihat karya, harga, dan langsung chat kamu dari satu link.",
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
    name: "Basic",
    price: "Rp400.000",
    summary: "Semua yang penting dalam satu halaman.",
    features: [
      "1 halaman",
      "Sampai 12 karya",
      "Desain dari template dengan warna pilihanmu",
      "Tombol WhatsApp",
      "Alamat web gratis",
      "Revisi 2x",
    ],
    theme: "white",
    href: packageLink("Basic"),
  },
  {
    name: "Standar",
    price: "Rp600.000",
    summary: "Lebih banyak karya, dengan gaya kamu sendiri.",
    label: "Rekomendasiku",
    features: [
      "Sampai 3 halaman",
      "Sampai 30 karya",
      "Desain disesuaikan gayamu",
      "Halaman paket harga",
      "Tombol WhatsApp",
      "Alamat web gratis",
      "Revisi 2x",
    ],
    theme: "blue",
    href: packageLink("Standar"),
  },
  {
    name: "Pro",
    price: "Rp900.000",
    summary: "Paling lengkap, dengan alamat web sendiri.",
    features: [
      "Sampai 5 halaman",
      "Sampai 60 karya",
      "Desain custom",
      "Animasi pembuka",
      "Tombol WhatsApp",
      "Domain .com 1 tahun",
      "Revisi 3x",
    ],
    theme: "dark",
    href: packageLink("Pro"),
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
    question: "Domain itu apa, dan ada biaya perpanjangannya?",
    answer:
      "Domain itu alamat web kamu, misalnya yang berakhiran .com. Di paket Pro, tahun pertama sudah termasuk. Mulai tahun kedua, biaya perpanjangannya kamu yang tanggung. Basic dan Standar bisa tambah domain sendiri, biayanya sesuai harga domain.",
  },
  {
    question: "Domainnya atas nama siapa?",
    answer: "Atas nama kamu. Jadi alamat web itu memang punyamu.",
  },
  {
    question: "Kalau ada yang error gimana?",
    answer: "Perbaikan bug gratis 30 hari sejak web kamu online.",
  },
  {
    question: "Videoku ditaruh di mana?",
    answer: "Videonya kamu upload ke YouTube atau Vimeo, lalu aku tampilkan di web kamu.",
  },
];

"use client";

import { useEffect, useState } from "react";
import NeedsAssistant from "./components/NeedsAssistant";

type Project = {
  num: string;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  role: string;
  stack: string[];
  link?: string;
  isLive?: boolean;
  details: string[];
  cardStyle: string;
};

const projects: Project[] = [
  {
    num: "01",
    badge: "Proyek Magang • Live",
    title: "SIMPEL-BONEBOL",
    subtitle:
      "Portal Literasi Digital • Dinas Perpustakaan & Kearsipan Bone Bolango",
    summary:
      "Sistem informasi perpustakaan digital berbasis web untuk mendigitalisasi buku tamu, sirkulasi peminjaman buku fisik, katalog publik, dan publikasi E-Book lokal di Kabupaten Bone Bolango.",
    role: "Full-Stack Developer (dari analisis hingga deployment)",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Supabase (PostgreSQL & Storage)",
      "SheetJS (.xlsx)",
    ],
    link: "https://simpel-bonebol.vercel.app/",
    isLive: true,
    details: [
      "Portal katalog publik untuk pencarian buku fisik (lengkap dengan lokasi rak), berita, dan E-Book lokal yang melengkapi data INLISLite (2.421 judul).",
      "Buku tamu digital real-time & sirkulasi peminjaman maksimal 3 hari dengan deteksi jatuh tempo otomatis dan pengingat via WhatsApp.",
      "Alur pendaftaran kontributor & moderasi E-Book (PDF/cover atau URL, gratis/berbayar) yang terhubung ke Supabase Storage.",
      "Role-Based Access Control (RBAC) untuk 5 peran: Publik, Kontributor, Pengelola Perpustakaan, Petugas, dan Master Admin.",
      "Fitur Import/Export massal Excel (.xlsx) menggunakan SheetJS serta notifikasi internal lintas panel dan CMS berita.",
    ],
    cardStyle: "bg-[#2563EB] text-white border-[#0F172A]",
  },
  {
    num: "02",
    badge: "Konsep • Landing Page",
    title: "Website Usaha Lokal & UMKM",
    subtitle: "Landing Page + Integrasi WhatsApp",
    summary:
      "Konsep halaman promosi 1 halaman yang ringan di HP, menampilkan layanan utama dengan jelas, dan mengarahkan pengunjung langsung ke WhatsApp.",
    role: "UI/UX & Frontend Developer",
    stack: ["Next.js", "Tailwind CSS", "WA Integration"],
    details: [
      "Dirancang mobile-first karena mayoritas pengunjung membuka link dari WhatsApp.",
      "Struktur cepat dipahami: profil singkat, layanan, FAQ, dan tombol kontak.",
      "Cocok untuk bimbel privat, kafe lokal, atau jasa profesional.",
    ],
    cardStyle: "bg-[#FACC15] text-[#0F172A] border-[#0F172A]",
  },
  {
    num: "03",
    badge: "Segera Hadir",
    title: "Ruang Proyek Berikutnya",
    subtitle: "Siap diisi proyek klien atau eksplorasi baru",
    summary:
      "Punya ide website atau butuh bantuan merapikan tampilan digital usahamu? Proyek kamu bisa tampil di slot ini!",
    role: "Web / Frontend / Full-Stack Developer",
    stack: ["React", "TypeScript", "Modern UI"],
    details: [
      "Diskusi santai tanpa ribet tentang kebutuhan website kamu.",
      "Proses transparan dari sketsa awal sampai website online.",
      "Bisa dikembangkan sesuai kebutuhan dan budget.",
    ],
    cardStyle: "bg-white text-[#0F172A] border-[#0F172A]",
  },
];

const faqs = [
  {
    q: "Apakah saya harus sudah punya desain atau tulisan sebelum diskusi?",
    a: "Tidak harus kok! Kita bisa mulai dari cerita singkat soal usaha atau ide kamu. Nanti struktur halaman, arah tampilan, dan susunan teksnya kita rapikan sama-sama.",
  },
  {
    q: "Berapa lama proses pembuatan satu website?",
    a: "Tergantung tingkat kebutuhannya. Kalau hanya landing page 1 halaman dengan materi yang sudah siap, sehari pun bisa selesai. Untuk sistem full-stack (dengan database, login multi-peran, dan fitur khusus), biasanya memakan waktu bulanan menyesuaikan kompleksitasnya.",
  },
  {
    q: "Apakah website yang dibuat nyaman dibuka di HP?",
    a: "Pasti. Semua tampilan dirancang mobile-first supaya tetap rapi, cepat dibuka, dan enak diklik baik di layar smartphone maupun laptop.",
  },
  {
    q: "Apakah Alya hanya mengerjakan tampilan depan (frontend) saja?",
    a: "Fokus utamaku ada di web & frontend development (tampilan modern dan interaktif), tapi aku juga bisa membantu kebutuhan full-stack seperti formulir, integrasi database, atau dashboard sederhana.",
  },
];

const marqueeItems = [
  "Web Development",
  "Frontend UI",
  "Full-Stack Ready",
  "Mobile-First",
  "Interactive & Playful",
  "Fast Performance",
];

const workflowSteps = [
  {
    step: "01",
    title: "Ngobrol Kebutuhan",
    desc: "Cerita santai soal usaha, ide, atau masalah yang ingin diselesaikan lewat website.",
  },
  {
    step: "02",
    title: "Rancang Tampilan",
    desc: "Susun struktur halaman, arah visual, dan alur pengguna sebelum mulai ngoding.",
  },
  {
    step: "03",
    title: "Bangun & Revisi",
    desc: "Proses coding tampilan & fitur, lalu kita cek bareng dan rapikan revisi yang perlu.",
  },
  {
    step: "04",
    title: "Website Online",
    desc: "Siap diakses lewat HP maupun laptop, lengkap dengan link live yang bisa langsung dibagikan.",
  },
];

const socialLinks = [
  { label: "GitHub", href: "https://github.com/username-kamu" },
  { label: "LinkedIn", href: "https://linkedin.com/in/username-kamu" },
  { label: "Instagram", href: "https://instagram.com/yafellas" },
  { label: "Email", href: "mailto:alya1_s1sisfo@mahasiswa.ung.ac.id" },
];

const services = [
  {
    tag: "Paling Cepat",
    title: "Landing Page 1 Halaman",
    estimate: "Bisa 1 hari (materi siap)",
    desc: "Cocok untuk promosi usaha lokal, UMKM, jasa, atau event yang butuh tampil resmi dalam satu halaman dan langsung terhubung ke WhatsApp.",
    points: [
      "Desain modern & nyaman di HP",
      "Info layanan, FAQ, dan tombol WA",
      "Siap online dengan link live",
    ],
    style: "bg-white text-[#0F172A]",
  },
  {
    tag: "Populer",
    title: "Website Profil & Katalog",
    estimate: "Beberapa hari – minggu",
    desc: "Pas untuk sekolah, instansi, komunitas, atau bisnis yang punya banyak informasi, daftar layanan, dan katalog produk agar tertata rapi.",
    points: [
      "Struktur beberapa halaman / section",
      "Formulir pendaftaran atau kontak",
      "Tampilan rapi di HP & laptop",
    ],
    style: "bg-[#FACC15] text-[#0F172A]",
  },
  {
    tag: "Custom",
    title: "Sistem Web Full-Stack",
    estimate: "Bulanan (sesuai fitur)",
    desc: "Untuk kebutuhan sistem khusus seperti perpustakaan digital, buku tamu online, dashboard admin, atau pengelolaan data berbasis database.",
    points: [
      "Login multi-peran (RBAC) & database",
      "Fitur Import/Export Excel (.xlsx)",
      "Dibangun dari analisis hingga online",
    ],
    style: "bg-[#2563EB] text-white",
  },
];

export default function Home() {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showSplash, setShowSplash] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showMusic, setShowMusic] = useState(false);

  const waNumber = "6281543272065";
  const makeWaLink = (msg: string) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

  const defaultWaLink = makeWaLink(
    "Halo Alya, aku lihat portofolio kamu dan ingin ngobrol soal pembuatan website!"
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowSplash(false), 260);
          return 100;
        }
        return prev + 8;
      });
    }, 55);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-paper-grid relative min-h-screen overflow-x-clip text-[#0F172A] selection:bg-[#2563EB] selection:text-white">
      {/* Playful Loading Screen (Splash Intro) */}
      {showSplash && (
        <div
          className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0F172A] px-6 text-white transition-all duration-500 ${
            loadingProgress >= 100
              ? "pointer-events-none -translate-y-4 opacity-0"
              : "opacity-100"
          }`}
        >
          <div className="animate-float-a mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border-2 border-[#0F172A] bg-[#FACC15] font-display text-4xl font-extrabold text-[#0F172A] shadow-[6px_6px_0px_#2563EB]">
            A.
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FACC15]">
            Menyiapkan meja kerja Alya...
          </p>

          <div className="mt-4 h-3 w-64 overflow-hidden rounded-full border-2 border-white/20 bg-white/10 p-0.5">
            <div
              className="h-full rounded-full bg-[#FACC15] transition-all duration-100"
              style={{ width: `${Math.min(loadingProgress, 100)}%` }}
            />
          </div>

          <span className="mt-3 font-mono text-sm font-bold text-white">
            {Math.min(loadingProgress, 100)}%
          </span>
        </div>
      )}

      {/* Floating Capsule Navbar */}
      <header className="sticky top-4 z-40 px-4">
        <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border-2 border-[#0F172A] bg-[#0F172A] px-4 py-2.5 text-white shadow-[4px_4px_0px_#2563EB]">
          <a
            href="#"
            className="group flex items-center gap-2 font-display text-lg font-extrabold tracking-tight"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FACC15] font-display text-sm font-black text-[#0F172A] transition-transform duration-300 group-hover:rotate-12">
              A.
            </span>
            <span>Alya</span>
          </a>

          <div className="hidden items-center gap-7 font-mono text-xs font-medium text-white/80 md:flex">
            <a href="#tentang" className="transition hover:text-[#FACC15]">
              Tentang
            </a>
            <a href="#layanan" className="transition hover:text-[#FACC15]">
              Layanan
            </a>
            <a href="#proyek" className="transition hover:text-[#FACC15]">
              Portofolio
            </a>
            <a href="#alur" className="transition hover:text-[#FACC15]">
              Alur
            </a>
            <a href="#faq" className="transition hover:text-[#FACC15]">
              FAQ
            </a>
          </div>

          <a
            href={defaultWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#FACC15] px-4 py-1.5 font-sans text-xs font-bold text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
          >
            Ngobrol Yuk →
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-20 pt-12 md:pt-16">
        {/* Hero Section: Split 2 Columns */}
        <section className="grid items-center gap-12 md:grid-cols-12 animate-fade-up">
          {/* Left: Creative Typography */}
          <div className="md:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#0F172A] bg-white px-3.5 py-1 font-mono text-xs font-bold text-[#0F172A] shadow-[3px_3px_0px_#FACC15]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              Web & Frontend Developer • Gorontalo
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-[#0F172A] md:text-7xl">
              Halo, aku{" "}
              <span className="relative inline-flex items-center border-x-4 border-[#2563EB] bg-[#2563EB]/10 px-2 text-[#2563EB]">
                Alya
                <span className="animate-cursor ml-1 inline-block h-[0.82em] w-[4px] bg-[#2563EB]" />
              </span>
              <br />
              bikin web yang{" "}
              <span className="inline-block -rotate-1 rounded-xl border-2 border-[#0F172A] bg-[#FACC15] px-3 pb-1 text-[#0F172A] shadow-[4px_4px_0px_#0F172A]">
                seru & rapi
              </span>
              .
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#0F172A]/80 md:text-lg">
              Fokus di web & frontend development (plus siap kebutuhan{" "}
              <span className="font-semibold text-[#2563EB]">full-stack</span>).
              Aku bantu ubah idemu jadi website yang ringan, responsif di HP,
              dan nyaman dipakai pengunjung.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-6 py-3 text-sm font-bold text-[#0F172A] shadow-[4px_4px_0px_#0F172A] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0F172A] active:translate-y-0.5 active:shadow-none"
              >
                Lihat Karya ↓
              </a>
              <a
                href={defaultWaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border-2 border-[#0F172A] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] shadow-[4px_4px_0px_#2563EB] transition-all hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white active:translate-y-0.5 active:shadow-none"
              >
                Diskusi via WA
              </a>
            </div>
          </div>

          {/* Right: Avatar / Photo Placeholder + Floating Tech Icons */}
          <div className="relative flex justify-center md:col-span-5">
            {/* Floating Icon Stickers */}
            <div className="animate-float-a absolute -left-1 top-4 z-20 rounded-xl border-2 border-[#0F172A] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#0F172A] shadow-[3px_3px_0px_#2563EB]">
              ⚛ React
            </div>
            <div className="animate-float-b absolute -right-1 top-10 z-20 rounded-xl border-2 border-[#0F172A] bg-[#FACC15] px-3 py-1.5 font-mono text-xs font-bold text-[#0F172A] shadow-[3px_3px_0px_#0F172A]">
              ▲ Next.js
            </div>
            <div className="animate-float-c absolute -left-2 bottom-10 z-20 rounded-xl border-2 border-[#0F172A] bg-[#2563EB] px-3 py-1.5 font-mono text-xs font-bold text-white shadow-[3px_3px_0px_#0F172A]">
              TS / JS
            </div>
            <div className="animate-float-a absolute -right-2 bottom-6 z-20 rounded-xl border-2 border-[#0F172A] bg-white px-3 py-1.5 font-mono text-xs font-bold text-[#2563EB] shadow-[3px_3px_0px_#FACC15]">
              Tailwind
            </div>

            {/* Avatar / Photo Frame (Ready to drop in your photo later) */}
            <div className="relative w-full max-w-[300px] rotate-1 rounded-[2rem] border-2 border-[#0F172A] bg-white p-4 shadow-[8px_8px_0px_#0F172A] transition-transform duration-300 hover:rotate-0">
              <div className="flex aspect-[4/5] flex-col items-center justify-center rounded-[1.4rem] border-2 border-dashed border-[#2563EB] bg-[#2563EB]/5 p-6 text-center">
                {/* Simple playful SVG character placeholder */}
                <svg
                  viewBox="0 0 120 120"
                  className="mb-3 h-28 w-28"
                  aria-label="Placeholder karakter Alya"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="50"
                    fill="#FACC15"
                    stroke="#0F172A"
                    strokeWidth="4"
                  />
                  <path
                    d="M28 60 C28 32, 92 32, 92 60 C92 48, 82 38, 60 38 C38 38, 28 48, 28 60 Z"
                    fill="#0F172A"
                  />
                  <circle cx="46" cy="64" r="4.5" fill="#0F172A" />
                  <circle cx="74" cy="64" r="4.5" fill="#0F172A" />
                  <path
                    d="M47 78 Q60 88 73 78"
                    fill="none"
                    stroke="#0F172A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="font-display text-lg font-bold text-[#0F172A]">
                  Ruang Foto / Karakter
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#0F172A]/65">
                  Ganti dengan foto atau ilustrasi Alya nanti
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <span className="font-display text-sm font-bold">Alya.dev</span>
                <span className="rounded-full bg-[#FACC15] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0F172A]">
                  OPEN
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Infinite Marquee Strip */}
        <section className="marquee-wrapper my-16 overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] py-3.5 text-white shadow-[5px_5px_0px_#FACC15]">
          <div className="animate-marquee flex items-center gap-8 whitespace-nowrap pr-8 font-mono text-xs font-bold uppercase tracking-wider">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, idx) => (
                <span key={idx} className="inline-flex items-center gap-3">
                  <span
                    className={
                      idx % 2 === 0 ? "text-[#FACC15]" : "text-[#2563EB]"
                    }
                  >
                    ✦
                  </span>
                  <span>{item}</span>
                </span>
              )
            )}
          </div>
        </section>

        {/* About Me Section */}
        <section id="tentang" className="my-20">
          <div className="grid items-center gap-8 rounded-[2rem] border-2 border-[#0F172A] bg-white p-6 shadow-[7px_7px_0px_#0F172A] md:grid-cols-12 md:p-10">
            {/* Polaroid Photo Slot */}
            <div className="md:col-span-4">
              <div className="-rotate-2 rounded-2xl border-2 border-[#0F172A] bg-[#FACC15] p-3 shadow-[4px_4px_0px_#0F172A] transition-transform duration-300 hover:rotate-0">
                <div className="flex aspect-square items-center justify-center rounded-xl border-2 border-dashed border-[#0F172A]/40 bg-white text-center">
                  <div>
                    <p className="font-mono text-xs font-bold text-[#2563EB]">
                      [ FOTO ABOUT ME ]
                    </p>
                    <p className="mt-1 text-xs text-[#0F172A]/60">
                      Bisa diisi foto santai kamu
                    </p>
                  </div>
                </div>
                <p className="mt-2.5 text-center font-mono text-xs font-bold text-[#0F172A]">
                  Alya • Gorontalo
                </p>
              </div>
            </div>

            {/* Bio Content */}
            <div className="md:col-span-8">
              <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-3 py-0.5 font-mono text-xs font-bold text-white">
                01 / Tentang Aku
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Kenalan dikit, aku{" "}
                <span className="text-[#2563EB]">Alya Awaliyah Tokalang</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#0F172A]/80 md:text-base">
                Teman-teman biasanya memanggilku Alya (atau Aya / Lili). Aku
                suka membangun website yang tidak cuma jalan dengan baik secara
                teknis, tapi juga enak dilihat dan tidak bikin pengunjung
                bingung. Mulai dari tampilan antarmuka (frontend), halaman
                promosi bisnis, sampai kebutuhan sistem web full-stack.
              </p>

              <div className="mt-5 flex flex-wrap gap-2 font-mono text-xs font-bold">
                <span className="rounded-lg border-2 border-[#0F172A] bg-[#FACC15] px-3 py-1">
                  Frontend & UI
                </span>
                <span className="rounded-lg border-2 border-[#0F172A] bg-white px-3 py-1">
                  Full-Stack Ready
                </span>
                <span className="rounded-lg border-2 border-[#0F172A] bg-white px-3 py-1">
                  Ramah & Kolaboratif
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="layanan" className="my-20">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-3 py-0.5 font-mono text-xs font-bold text-white">
                Layanan Jasa
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Yang Bisa Aku Bantu Buat
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[#0F172A]/75">
              Harga fleksibel menyesuaikan kebutuhan. Pilih yang paling pas atau
              diskusi santai dulu via WhatsApp.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className={`flex flex-col justify-between rounded-[1.75rem] border-2 border-[#0F172A] p-6 shadow-[6px_6px_0px_#0F172A] transition-all duration-300 hover:-translate-y-1.5 ${service.style}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#0F172A] bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0F172A]">
                      {service.tag}
                    </span>
                    <span className="font-mono text-[11px] font-bold opacity-85">
                      {service.estimate}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-extrabold leading-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed opacity-90">
                    {service.desc}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-current/20 pt-4 text-sm">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="font-bold">✦</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={makeWaLink(
                    `Halo Alya, aku tertarik dengan layanan "${service.title}" dan ingin tanya informasi harga.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block rounded-full border-2 border-[#0F172A] bg-[#0F172A] px-4 py-2.5 text-center font-mono text-xs font-bold text-white transition hover:bg-white hover:text-[#0F172A]"
                >
                  Tanya Harga & Diskusi →
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Portfolio / Case Studies */}
        <section id="proyek" className="my-20">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-3 py-0.5 font-mono text-xs font-bold text-[#0F172A]">
                02 / Portofolio
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Yang Sudah Aku Buat
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[#0F172A]/75">
              Klik kartu untuk melihat ringkasan proyek atau langsung kunjungi
              link live-nya.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <div
                key={project.num}
                onClick={() => setSelectedProject(project)}
                className={`group flex cursor-pointer flex-col justify-between rounded-[1.75rem] border-2 p-6 shadow-[6px_6px_0px_#0F172A] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[9px_9px_0px_#0F172A] ${project.cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-bold opacity-90">
                      {project.num}
                    </span>
                    <span
                      className={`rounded-full border border-[#0F172A] px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        project.isLive
                          ? "bg-[#FACC15] text-[#0F172A]"
                          : "bg-white text-[#0F172A]"
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-medium opacity-80">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed opacity-90">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-current/20 pt-4 font-mono text-xs font-bold">
                  <span>Lihat detail →</span>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="rounded-full bg-[#0F172A] px-3 py-1 text-white transition hover:bg-[#FACC15] hover:text-[#0F172A]"
                    >
                      Live ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Workflow Section */}
        <section id="alur" className="my-20">
          <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-3 py-0.5 font-mono text-xs font-bold text-white">
                Alur Kerja
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
                Cara Kerja Bareng Alya
              </h2>
            </div>
            <p className="max-w-xs text-sm text-[#0F172A]/75">
              Biar tidak bingung setelah chat WhatsApp, ini 4 langkah simpelnya.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {workflowSteps.map((item, idx) => (
              <div
                key={item.step}
                className={`rounded-3xl border-2 border-[#0F172A] p-5 shadow-[5px_5px_0px_#0F172A] transition-all duration-300 hover:-translate-y-1 ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#FACC15]"
                }`}
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0F172A] bg-[#0F172A] font-mono text-sm font-bold text-[#FACC15]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/85">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Needs Assistant */}
        <NeedsAssistant />

        {/* FAQ Section */}
        <section id="faq" className="my-20">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-3 py-0.5 font-mono text-xs font-bold text-white">
              03 / FAQ
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
              Pertanyaan yang Sering Ditanyakan
            </h2>
          </div>

          <div className="mx-auto max-w-3xl space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`overflow-hidden rounded-2xl border-2 border-[#0F172A] transition-all duration-300 ${
                    isOpen
                      ? "bg-[#FACC15] shadow-[5px_5px_0px_#0F172A]"
                      : "bg-white hover:bg-[#2563EB]/5"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-[#0F172A]">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#0F172A] bg-white font-mono text-sm font-bold text-[#0F172A]">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t-2 border-[#0F172A]/15 px-5 pb-5 pt-3 text-sm leading-relaxed text-[#0F172A]/90">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact / CTA Footer */}
        <section className="mt-20 rounded-[2rem] border-2 border-[#0F172A] bg-[#0F172A] p-8 text-center text-white shadow-[8px_8px_0px_#2563EB] md:p-14">
          <span className="inline-block rounded-full bg-[#FACC15] px-3 py-1 font-mono text-xs font-bold text-[#0F172A]">
            Yuk Ngobrol!
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl">
            Punya ide website?{" "}
            <span className="text-[#FACC15]">Cerita aja dulu.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
            Tidak harus langsung deal — diskusi santai soal kebutuhan usaha atau
            proyek kamu juga boleh banget.
          </p>
          <a
            href={defaultWaLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-full border-2 border-[#FACC15] bg-[#FACC15] px-7 py-3.5 text-sm font-bold text-[#0F172A] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-white"
          >
            Chat WhatsApp: 0815-4327-2065 →
          </a>
        </section>
      </main>

      <footer className="border-t-2 border-[#0F172A] bg-white py-8 text-center">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  social.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="rounded-full border-2 border-[#0F172A] bg-white px-4 py-1.5 font-mono text-xs font-bold text-[#0F172A] shadow-[3px_3px_0px_#0F172A] transition-all hover:-translate-y-0.5 hover:bg-[#FACC15]"
              >
                {social.label} ↗
              </a>
            ))}
          </div>
          <p className="font-mono text-xs font-medium text-[#0F172A]/70">
            © 2026 Alya Awaliyah Tokalang • Dibuat dengan Next.js & Tailwind CSS
          </p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-modal w-full max-w-lg rounded-[2rem] border-2 border-[#0F172A] bg-white p-6 shadow-[8px_8px_0px_#FACC15] md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-3 py-0.5 font-mono text-xs font-bold text-white">
                {selectedProject.num} • {selectedProject.badge}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0F172A] bg-white font-mono text-xs font-bold text-[#0F172A] transition hover:bg-[#FACC15]"
              >
                ✕
              </button>
            </div>

            <h3 className="mt-4 font-display text-3xl font-extrabold text-[#0F172A]">
              {selectedProject.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-bold text-[#2563EB]">
              Peran: {selectedProject.role}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#0F172A]/80">
              {selectedProject.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border-2 border-[#0F172A] bg-[#FACC15] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#0F172A]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <ul className="mt-5 space-y-2 rounded-2xl border-2 border-[#0F172A]/15 bg-[#0F172A]/5 p-4 text-sm text-[#0F172A]/85">
              {selectedProject.details.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="font-bold text-[#2563EB]">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#0F172A]"
                >
                  Kunjungi Website ↗
                </a>
              )}
              <a
                href={makeWaLink(
                  `Halo Alya, aku tertarik diskusi tentang proyek "${selectedProject.title}" di portofolio kamu.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-5 py-3 text-center text-sm font-bold text-[#0F172A] transition hover:bg-white"
              >
                Tanya via WA
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Official Spotify Audio Player */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showMusic && (
          <div className="animate-modal w-[310px] overflow-hidden rounded-2xl border-2 border-[#0F172A] bg-[#0F172A] shadow-[6px_6px_0px_#FACC15]">
            <div className="flex items-center justify-between px-3 py-1.5 text-white">
              <span className="font-mono text-[10px] font-bold text-[#FACC15]">
                ♫ Spotify Player
              </span>
              <button
                type="button"
                onClick={() => setShowMusic(false)}
                className="font-mono text-xs font-bold text-white/80 hover:text-[#FACC15]"
              >
                ✕
              </button>
            </div>
            <iframe
              className="border-0"
              src="https://open.spotify.com/embed/track/0pMoUGdpD8nupNP1mSdZUn?utm_source=generator&theme=0"
              width="100%"
              height="80"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="ILLIT - You're Under Arrest"
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowMusic((prev) => !prev)}
          className={`flex items-center gap-2 rounded-full border-2 border-[#0F172A] px-4 py-2.5 font-mono text-xs font-bold shadow-[4px_4px_0px_#0F172A] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-none ${
            showMusic
              ? "bg-[#2563EB] text-white"
              : "bg-[#FACC15] text-[#0F172A]"
          }`}
        >
          <span className={showMusic ? "animate-spin" : ""}>
            {showMusic ? "💿" : "🎵"}
          </span>
          <span>{showMusic ? "Tutup Musik" : "Putar ILLIT"}</span>
        </button>
      </div>
    </div>
  );
}
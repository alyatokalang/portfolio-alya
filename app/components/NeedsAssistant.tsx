"use client";

import { useState } from "react";

const projectTypes = [
  "UMKM / Jasa Lokal",
  "Sekolah / Instansi / Organisasi",
  "Personal / Portofolio / Event",
  "Ide Aplikasi Web / Sistem",
];

const mainGoals = [
  {
    id: "landing",
    label: "Tampil resmi & langsung arahkan ke WhatsApp",
    desc: "Cocok untuk promosi cepat dalam 1 halaman.",
  },
  {
    id: "catalog",
    label: "Tampilkan profil lengkap, layanan, atau katalog",
    desc: "Beberapa halaman agar informasi lebih tertata.",
  },
  {
    id: "fullstack",
    label: "Kelola data, login admin, atau fitur khusus",
    desc: "Sistem interaktif dengan database dan hak akses.",
  },
];

const extraFeatures = [
  "Integrasi WhatsApp",
  "Form Pendaftaran / Buku Tamu",
  "Import / Export Excel",
  "Login Multi-Peran (RBAC)",
  "Animasi Interaktif",
];

export default function NeedsAssistant() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("");
  const [goalId, setGoalId] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const [clientName, setClientName] = useState("");

  const toggleFeature = (feature: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(feature)
        ? prev.filter((item) => item !== feature)
        : [...prev, feature]
    );
  };

  const isComplexFeature =
    selectedFeatures.includes("Login Multi-Peran (RBAC)") ||
    selectedFeatures.includes("Import / Export Excel");

  const getRecommendation = () => {
    if (goalId === "fullstack" || isComplexFeature) {
      return {
        type: "Sistem Web Full-Stack",
        estimate: "Bulanan (menyesuaikan kompleksitas fitur)",
        stackHint: "React / Next.js + Tailwind CSS + Supabase / Database",
        summary:
          "Kebutuhanmu melibatkan pengelolaan data atau hak akses khusus. Paling pas dibangun bertahap dari perancangan alur sampai siap dipakai.",
      };
    }

    if (
      goalId === "catalog" ||
      selectedFeatures.includes("Form Pendaftaran / Buku Tamu")
    ) {
      return {
        type: "Website Multi-Halaman / Katalog",
        estimate: "Beberapa hari – beberapa minggu",
        stackHint: "Next.js + Tailwind CSS (Mobile-First)",
        summary:
          "Struktur beberapa halaman akan membuat profil usaha, daftar layanan, atau formulirmu lebih rapi dan mudah dicari pengunjung.",
      };
    }

    return {
      type: "Landing Page 1 Halaman",
      estimate: "Bisa 1 hari (jika materi sudah siap)",
      stackHint: "Next.js + Tailwind CSS + Tombol WhatsApp",
      summary:
        "Ringkas, cepat dibuka di HP, dan langsung fokus mengarahkan pengunjung untuk menghubungi WhatsApp kamu.",
    };
  };

  const result = getRecommendation();
  const goalLabel = mainGoals.find((g) => g.id === goalId)?.label || "-";

  const waMessage = [
    `Halo Alya!${clientName ? ` Aku ${clientName}.` : ""}`,
    "Aku baru coba Asisten Analisis Kebutuhan di portofoliomu, ini hasilnya:",
    "",
    `• Jenis proyek: ${projectType}`,
    `• Tujuan utama: ${goalLabel}`,
    `• Fitur tambahan: ${
      selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "Belum ada"
    }`,
    `• Rekomendasi: ${result.type}`,
    `• Estimasi waktu: ${result.estimate}`,
    "",
    "Boleh diskusi santai soal proyek ini?",
  ].join("\n");

  const waLink = `https://wa.me/6281543272065?text=${encodeURIComponent(
    waMessage
  )}`;

  const resetAssistant = () => {
    setStep(1);
    setProjectType("");
    setGoalId("");
    setSelectedFeatures([]);
    setClientName("");
  };

  return (
    <section id="analisis" className="my-20">
      <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-3 py-0.5 font-mono text-xs font-bold text-[#0F172A]">
            Interaktif • Tanpa Login
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Asisten Analisis Kebutuhan
          </h2>
        </div>
        <p className="max-w-xs text-sm text-[#0F172A]/75">
          Bingung mulai dari mana? Jawab 3 pertanyaan singkat untuk dapat
          rekomendasi website & estimasi waktunya.
        </p>
      </div>

      <div className="rounded-[2rem] border-2 border-[#0F172A] bg-white p-6 shadow-[7px_7px_0px_#2563EB] md:p-8">
        {/* Progress Bar */}
        {step <= 3 && (
          <div className="mb-6 flex items-center justify-between gap-4">
            <span className="font-mono text-xs font-bold text-[#2563EB]">
              Langkah {step} dari 3
            </span>
            <div className="h-2.5 flex-1 overflow-hidden rounded-full border-2 border-[#0F172A] bg-[#0F172A]/10">
              <div
                className="h-full rounded-full bg-[#FACC15] transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
              1. Website ini untuk kebutuhan apa?
            </h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {projectTypes.map((type) => {
                const active = projectType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setProjectType(type)}
                    className={`rounded-2xl border-2 border-[#0F172A] p-4 text-left font-display text-base font-bold transition-all ${
                      active
                        ? "bg-[#2563EB] text-white shadow-[4px_4px_0px_#0F172A]"
                        : "bg-white text-[#0F172A] hover:bg-[#FACC15]/30"
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                disabled={!projectType}
                onClick={() => setStep(2)}
                className="rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-6 py-2.5 text-sm font-bold text-[#0F172A] shadow-[4px_4px_0px_#0F172A] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Lanjut →
              </button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
              2. Apa tujuan utamamu?
            </h3>
            <div className="mt-5 space-y-3">
              {mainGoals.map((goal) => {
                const active = goalId === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setGoalId(goal.id)}
                    className={`w-full rounded-2xl border-2 border-[#0F172A] p-4 text-left transition-all ${
                      active
                        ? "bg-[#FACC15] text-[#0F172A] shadow-[4px_4px_0px_#0F172A]"
                        : "bg-white text-[#0F172A] hover:bg-[#2563EB]/5"
                    }`}
                  >
                    <p className="font-display text-base font-bold">
                      {goal.label}
                    </p>
                    <p className="mt-1 text-xs text-[#0F172A]/75">
                      {goal.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-full border-2 border-[#0F172A] bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#0F172A]/5"
              >
                ← Kembali
              </button>
              <button
                type="button"
                disabled={!goalId}
                onClick={() => setStep(3)}
                className="rounded-full border-2 border-[#0F172A] bg-[#FACC15] px-6 py-2.5 text-sm font-bold text-[#0F172A] shadow-[4px_4px_0px_#0F172A] transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Lanjut →
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="animate-fade-up">
            <h3 className="font-display text-2xl font-extrabold text-[#0F172A]">
              3. Ada fitur tambahan yang diinginkan? (opsional)
            </h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {extraFeatures.map((feat) => {
                const active = selectedFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`rounded-full border-2 border-[#0F172A] px-4 py-2 font-mono text-xs font-bold transition-all ${
                      active
                        ? "bg-[#2563EB] text-white shadow-[3px_3px_0px_#0F172A]"
                        : "bg-white text-[#0F172A] hover:bg-[#FACC15]/40"
                    }`}
                  >
                    {active ? "✓ " : "+ "}
                    {feat}
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <label className="mb-2 block font-mono text-xs font-bold text-[#0F172A]/75">
                Nama kamu (opsional, biar sapaan WA makin akrab)
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Mis. Budi"
                className="w-full max-w-xs rounded-xl border-2 border-[#0F172A] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] outline-none focus:border-[#2563EB]"
              />
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-full border-2 border-[#0F172A] bg-white px-5 py-2.5 text-sm font-bold text-[#0F172A] hover:bg-[#0F172A]/5"
              >
                ← Kembali
              </button>
              <button
                type="button"
                onClick={() => setStep(4)}
                className="rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0px_#0F172A] transition hover:-translate-y-0.5"
              >
                Lihat Hasil Analisis ✦
              </button>
            </div>
          </div>
        )}

        {/* Result */}
        {step === 4 && (
          <div className="animate-fade-up">
            <div className="rounded-2xl border-2 border-[#0F172A] bg-[#FACC15] p-5 shadow-[5px_5px_0px_#0F172A]">
              <span className="inline-block rounded-full bg-[#0F172A] px-3 py-0.5 font-mono text-[10px] font-bold uppercase text-[#FACC15]">
                Rekomendasi Untukmu
              </span>
              <h3 className="mt-3 font-display text-2xl font-extrabold text-[#0F172A] md:text-3xl">
                {result.type}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#0F172A]/90">
                {result.summary}
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-[#0F172A] bg-white p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#2563EB]">
                    Estimasi Waktu
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">
                    {result.estimate}
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[#0F172A] bg-white p-3">
                  <p className="font-mono text-[10px] font-bold uppercase text-[#2563EB]">
                    Saran Teknologi
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">
                    {result.stackHint}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-full border-2 border-[#0F172A] bg-[#2563EB] px-6 py-3 text-center text-sm font-bold text-white shadow-[4px_4px_0px_#0F172A] transition hover:-translate-y-0.5"
              >
                Kirim Hasil ke WhatsApp →
              </a>
              <button
                type="button"
                onClick={resetAssistant}
                className="rounded-full border-2 border-[#0F172A] bg-white px-6 py-3 text-sm font-bold text-[#0F172A] transition hover:bg-[#FACC15]"
              >
                Ulangi Analisis
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
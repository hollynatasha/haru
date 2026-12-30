import Link from "next/link";
import { BackToHome } from "@/components/BackToHome";
import { PromptBlock } from "@/components/PromptBlock";
import { CopyPromptButton } from "@/components/CopyPromptButton";

const VIDEO_ID = "suIHOhNhgao";
const VIDEO_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const DOWNLOAD_URL = "https://chatgpt.com/download/";
const HELP_URL =
  "https://help.openai.com/en/articles/20001745-using-skydive-on-mac-and-windows";
const PROMO_URL =
  "https://help.openai.com/en/articles/20001753-skydive-holiday-promo";

const SKYDIVE_PROMPT = `Bantu aku pakai aplikasi yang ada di layar. Kerjain satu tahap dulu, lalu tunggu sampai aku bilang “lanjut”. Kalau perlu login, berhenti supaya aku bisa masuk sendiri. Jangan buka nilai, pesan, atau data orang lain. Jangan submit tugas, share desain, atau hapus file.

TAHAP 1 — AMBIL PDF
Buka Chrome dan masuk ke [URL PORTAL KELAS]. Buka kelas [NAMA KELAS] dan cari [NAMA TUGAS]. Kalau ada beberapa versi, tunjukin nama dan tanggalnya dulu supaya aku bisa pilih. Download satu PDF yang sudah aku konfirmasi, buka, dan tunjukin judulnya. Kalau PDF latihan sudah terbuka, lewati portal. Berhenti di sini.

TAHAP 2 — BAHAS SOAL NOMOR 1
Baca soal nomor 1 aja. Tulis apa yang diketahui, apa yang ditanya, dan langkah penyelesaiannya. Kalau soalnya mekanika, jelasin arah gaya dan letak tumpuannya sebelum masuk ke rumus. Cantumkan satuan. Kalau diagram atau angkanya nggak kebaca, tanya aku, jangan ditebak. Ini draft belajar, jangan di-submit. Berhenti di sini.

TAHAP 3 — BIKIN SLIDE CANVA
Buka Canva di Chrome dan buat presentasi baru 16:9 dengan judul “Kenapa penggaris lebih susah ditekuk kalau diberdirikan?”

Slide 1: Tulis pertanyaannya dan gambar penggaris datar vs. penggaris berdiri.
Slide 2: Buat dua ilustrasi dengan jarak antartumpuan yang sama dan panah gaya ke bawah di tengah. Pakai penggaris yang sama; yang berubah cuma orientasinya.
Slide 3: Jelasin dalam satu kalimat: kalau sisi yang lebih lebar berdiri, penggaris lebih kaku terhadap gaya ke bawah. Pakai gambar sederhana, font besar, dan maksimal dua warna aksen.

Buka preview dari slide pertama. Jangan publish atau share. Berhenti di preview.

OPSIONAL — CAPCUT
Kerjain cuma kalau aku bilang “lanjut CapCut”. Buka CapCut dan buat project baru. Impor dua klip penggaris yang aku pilih, susun datar dulu lalu berdiri, dan potong bagian sebelum percobaan mulai. Putar hasilnya di preview. Jangan export.`;

export const metadata = {
  title: "cara pakai chatgpt skydive, Holly Natasha",
  description:
    "Setup Skydive di ChatGPT Desktop, izin Mac dan Windows, plus satu prompt tiga tahap: dari PDF tugas sampai slide Canva.",
};

const STEPS = [
  { href: "#setup", label: "1 · Cari Skydive" },
  { href: "#izin", label: "2 · Aktifkan izin" },
  { href: "#tes", label: "3 · Tes perintah" },
  { href: "#prompt", label: "4 · Salin prompt" },
];

/** Inline link in body copy. */
function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="font-medium text-jacarta underline decoration-jacarta/35 underline-offset-4 transition-colors hover:text-black-coffee hover:decoration-black-coffee/50"
    >
      {children}
    </a>
  );
}

function SectionHeading({ id, step, children }: { id: string; step: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4" id={id}>
      <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-jacarta-soft">
        {step}
      </span>
      <h2 className="font-serif italic text-2xl sm:text-3xl leading-tight text-black-coffee">
        {children}
      </h2>
    </div>
  );
}

/** Numbered permission list, one per platform. */
function Platform({ name, items }: { name: string; items: React.ReactNode[] }) {
  return (
    <div className="rounded-xl border border-line bg-[#fbfaf8] p-5 sm:p-6">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-jacarta">
        {name}
      </p>
      <ol className="mt-4 space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 text-base leading-[1.7] text-black-coffee/85">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-jacarta/10 font-mono text-[10px] font-semibold text-jacarta">
              {i + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function SkydivePage() {
  return (
    <>
      <section className="bg-white px-6 pt-10 pb-12 sm:pt-12 sm:pb-16">
        <div className="mx-auto max-w-3xl">
          <BackToHome variant="light" />

          <p className="mt-14 text-[11px] font-semibold uppercase tracking-[0.35em] text-jacarta">
            panduan &middot; chatgpt skydive
          </p>
          <h1 className="mt-5 text-3xl sm:text-5xl font-bold uppercase tracking-[-0.03em] text-black-coffee leading-[1.05]">
            Cara pakai ChatGPT Skydive: dari PDF tugas sampai slide Canva
          </h1>
          <p className="mt-6 font-serif italic text-base text-black-coffee/65">
            21 Desember 2026 &middot; 7 menit baca
          </p>

          <p className="mt-8 text-lg sm:text-xl leading-[1.75] text-black-coffee/90">
            Biasanya aku buka Chrome, download PDF, pindah ke Canva, terus bikin
            slide satu-satu. Kalau pakai Skydive, aku bisa bilang apa yang aku
            mau dan lihat ChatGPT ngeklik, ngetik, dan pindah aplikasi di layar.
            Sini aku tunjukkin cara setup-nya, plus prompt yang bisa langsung
            kalian coba.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#setup"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-jacarta px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-black-coffee"
            >
              Mulai setup
              <span aria-hidden>↓</span>
            </a>
            <CopyPromptButton
              text={SKYDIVE_PROMPT}
              label="Salin prompt"
              copiedLabel="Tersalin!"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-jacarta/35 bg-white px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-jacarta transition-colors hover:border-jacarta hover:bg-jacarta hover:text-cream"
            />
          </div>
        </div>
      </section>

      <nav
        aria-label="Daftar langkah"
        className="bg-white border-y border-line px-6"
      >
        <div className="mx-auto flex max-w-3xl gap-5 overflow-x-auto py-4 sm:justify-between sm:gap-3">
          {STEPS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-black-coffee/70 transition-colors hover:text-jacarta"
            >
              {s.label}
            </a>
          ))}
        </div>
      </nav>

      <article className="bg-white px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-14">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blog/skydive/filmstrip-mobile.png"
              alt="Diagram OpenAI: computer use lama kirim screenshot satu per satu, Skydive streaming video dan suara terus-menerus."
              className="mx-auto w-full max-w-sm h-auto sm:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/blog/skydive/filmstrip.png"
              alt="Diagram OpenAI: computer use lama kirim screenshot satu per satu, Skydive streaming video dan suara terus-menerus."
              className="hidden w-full h-auto sm:block"
            />
            <figcaption className="mt-3 font-serif italic text-sm text-black-coffee/60 text-center">
              Bedanya sama computer use yang lama: Skydive lihat layar terus,
              bukan screenshot satu-satu. Diagram resmi OpenAI.
            </figcaption>
          </figure>

          <div>
            <SectionHeading id="setup" step="01">
              Cari Skydive di ChatGPT Desktop
            </SectionHeading>
            <div className="mt-5 space-y-5 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              <p>
                Download atau update{" "}
                <A href={DOWNLOAD_URL}>ChatGPT Desktop</A> untuk Mac atau
                Windows. Kalau di Mac, perlu{" "}
                <strong className="font-semibold text-black-coffee">
                  macOS 26 atau lebih baru
                </strong>
                . Buka{" "}
                <strong className="font-semibold text-black-coffee">
                  ChatGPT
                </strong>
                , bukan{" "}
                <strong className="font-semibold text-black-coffee">
                  ChatGPT Classic
                </strong>
                .
              </p>
              <p>
                Cari ikon{" "}
                <strong className="font-semibold text-black-coffee">
                  Skydive di bawah sidebar, dekat profil
                </strong>
                . Bukan di{" "}
                <strong className="font-semibold text-black-coffee">
                  + → Applications
                </strong>
                . Akses tergantung paket, wilayah, dan workspace. Skydive
                termasuk di paket Pro yang memenuhi syarat dan Business Premium.
                Sebagian pengguna Plus dan Business Standard mendapat trial
                sementara. <A href={HELP_URL}>Cek syarat akses terbaru</A>{" "}
                &middot; <A href={PROMO_URL}>Cek promo</A>
              </p>
            </div>
            <figure className="mt-8">
              <div className="grid gap-4 sm:grid-cols-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/blog/skydive/sidebar.png"
                  alt="Sidebar ChatGPT Desktop dengan ikon Skydive di dekat nama profil dan tooltip Open Skydive."
                  loading="lazy"
                  className="w-full h-auto rounded-lg border border-line"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/blog/skydive/dock.png"
                  alt="Ikon aplikasi Skydive di Dock macOS, di sebelah ikon ChatGPT."
                  loading="lazy"
                  className="w-full h-auto rounded-lg border border-line"
                />
              </div>
              <figcaption className="mt-3 font-serif italic text-sm text-black-coffee/60 text-center">
                Kiri: ikon Skydive di bawah sidebar, dekat profil. Kanan: ikon
                aplikasinya di Dock. Dua-duanya screenshot resmi OpenAI.
              </figcaption>
            </figure>
          </div>

          <div>
            <SectionHeading id="izin" step="02">
              Aktifkan izin
            </SectionHeading>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Platform
                name="Mac"
                items={[
                  <>Klik ikon Skydive di sidebar dan ikuti setup.</>,
                  <>
                    Izinkan{" "}
                    <strong className="font-semibold text-black-coffee">
                      Screen Recording
                    </strong>{" "}
                    supaya Skydive bisa lihat layar.
                  </>,
                  <>
                    Supaya bisa ngeklik dan ngetik, ikuti prompt untuk buka{" "}
                    <strong className="font-semibold text-black-coffee">
                      Accessibility
                    </strong>{" "}
                    atau{" "}
                    <strong className="font-semibold text-black-coffee">
                      Device Control and Data Access
                    </strong>
                    . Aktifkan switch Skydive. Kalau belum ada di daftar, drag
                    ikon Skydive{" "}
                    <strong className="font-semibold text-black-coffee">
                      dari jendela setup
                    </strong>{" "}
                    ke daftar, lalu aktifkan.
                  </>,
                  <>
                    Izinkan mikrofon kalau mau pakai suara. Kalau mau ngetik
                    aja, lewati. Shortcut default di Mac:{" "}
                    <strong className="font-semibold text-black-coffee">
                      Control + Space
                    </strong>
                    .
                  </>,
                ]}
              />
              <Platform
                name="Windows"
                items={[
                  <>
                    Klik Skydive di bagian bawah sidebar ChatGPT Desktop dan
                    ikuti setup yang muncul.
                  </>,
                  <>
                    Izinkan mikrofon kalau mau pakai suara. Kamu juga bisa kasih
                    instruksi lewat teks.
                  </>,
                ]}
              />
            </div>
            <figure className="mt-8">
              {/* Portrait variant keeps the card text readable on phones. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/skydive/izin-mobile.png"
                alt="Diagram tiga izin Skydive: lihat layar, klik dan ketik, mikrofon opsional."
                loading="lazy"
                className="w-full h-auto rounded-lg border border-line bg-white sm:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/skydive/izin.png"
                alt="Diagram tiga izin Skydive: lihat layar, klik dan ketik, mikrofon opsional."
                loading="lazy"
                className="hidden w-full h-auto rounded-lg border border-line bg-white sm:block"
              />
              <figcaption className="mt-3 font-serif italic text-sm text-black-coffee/60 text-center">
                Dua izin pertama wajib. Mikrofon cuma kalau kamu mau ngomong.
              </figcaption>
            </figure>
            <p className="mt-6 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              Kalau mau menghentikan tugas, klik{" "}
              <strong className="font-semibold text-black-coffee">Stop</strong>.
              Di Mac, kamu juga bisa tekan{" "}
              <strong className="font-semibold text-black-coffee">
                Esc dua kali dalam satu detik
              </strong>
              . <A href={HELP_URL}>Panduan resmi Mac dan Windows</A>
            </p>
          </div>

          <div>
            <SectionHeading id="tes" step="03">
              Tes satu perintah dulu
            </SectionHeading>
            <div className="mt-5 space-y-5 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              <p>
                Tutup tab yang ada data pribadinya. Pilih mikrofon atau ketik:{" "}
                <strong className="font-semibold text-black-coffee">
                  &ldquo;Buka Chrome, buka Canva, dan berhenti di halaman
                  utama.&rdquo;
                </strong>{" "}
                Kalau Canva minta login, masuk sendiri dulu. Jangan sebut
                password atau kode login.
              </p>
              <p>
                Kalau itu berhasil, coba alur lengkap:{" "}
                <strong className="font-semibold text-black-coffee">
                  download satu PDF → bahas satu soal → bikin tiga slide Canva
                </strong>
                . Pakai PDF latihan yang boleh kamu buka dan tunjukkan. Kalau
                nggak punya portal kelas, buka PDF-nya dulu dan lewati tahap
                portal.
              </p>
            </div>
            <figure className="mt-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/skydive/alur-mobile.png"
                alt="Alur Skydive dari portal kelas, PDF tugas, pembahasan soal, tiga slide Canva, sampai CapCut opsional."
                loading="lazy"
                className="w-full h-auto rounded-lg border border-line bg-white sm:hidden"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/blog/skydive/alur.png"
                alt="Alur Skydive dari portal kelas, PDF tugas, pembahasan soal, tiga slide Canva, sampai CapCut opsional."
                loading="lazy"
                className="hidden w-full h-auto rounded-lg border border-line bg-white sm:block"
              />
              <figcaption className="mt-3 font-serif italic text-sm text-black-coffee/60 text-center">
                Satu alur, empat perhentian. Skydive berhenti di tiap garis
                putus-putus dan nungguin kamu.
              </figcaption>
            </figure>
          </div>

          <div>
            <SectionHeading id="prompt" step="04">
              Salin prompt Skydive
            </SectionHeading>
            <p className="mt-5 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              Ganti bagian dalam kurung siku. Kalau mau pakai contoh yang sama,
              isi nama kelas dengan{" "}
              <strong className="font-semibold text-black-coffee">
                Fundamentals of Mechanics
              </strong>{" "}
              dan tugas dengan{" "}
              <strong className="font-semibold text-black-coffee">HW11</strong>.
            </p>
            <div className="mt-6">
              <PromptBlock
                prompt={{
                  label: "prompt skydive · 3 tahap",
                  title: "Dari PDF tugas sampai slide Canva",
                  note: "Berhenti tiap tahap, nunggu kamu bilang “lanjut”. Nggak nge-submit, nggak nge-share, nggak nge-export.",
                  body: SKYDIVE_PROMPT,
                  copyLabel: "Salin",
                  copiedLabel: "Tersalin!",
                }}
              />
            </div>
            <p className="mt-8 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              Kalau mau pakai suara, nggak perlu bacain prompt panjangnya.
              Bilang aja satu-satu:{" "}
              <strong className="font-semibold text-black-coffee">
                &ldquo;Buka Chrome. Masuk ke Fundamentals of Mechanics. Download
                HW11.&rdquo;
              </strong>{" "}
              Tunggu PDF-nya kebuka. Setelah bahas soalnya, baru bilang,{" "}
              <strong className="font-semibold text-black-coffee">
                &ldquo;Sekarang buka Canva. Bikin tiga slide soal penggaris
                ini.&rdquo;
              </strong>
            </p>
          </div>

          <div id="video">
            <h2 className="font-serif italic text-2xl sm:text-3xl leading-tight text-black-coffee">
              Tonton demo Skydive
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              Lihat gimana Skydive beraksi di layar di{" "}
              <A href={VIDEO_URL}>demo resmi OpenAI di YouTube</A>.
            </p>
            <div className="mt-6 overflow-hidden rounded-xl border border-line bg-black-coffee">
              <div className="relative aspect-video">
                {/* Shows through when YouTube cannot load, so the frame is never a blank box. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/blog/skydive/video-poster.jpg"
                  alt="Kartu judul demo resmi OpenAI Skydive."
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <p className="absolute inset-x-0 bottom-4 px-6 text-center font-serif italic text-sm text-white drop-shadow">
                  Video nggak kebuka di sini? Pakai tombol di bawah.
                </p>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
                  title="Demo resmi OpenAI: ChatGPT Skydive"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
            <a
              href={VIDEO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-jacarta/35 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-jacarta transition-colors hover:border-jacarta hover:bg-jacarta hover:text-cream"
            >
              Tonton di YouTube
              <span aria-hidden>→</span>
            </a>
          </div>

          <div id="troubleshoot">
            <h2 className="font-serif italic text-2xl sm:text-3xl leading-tight text-black-coffee">
              Skydive nggak muncul di sidebar?
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-[1.8] text-black-coffee/85">
              Cek akun atau workspace yang aktif, update ChatGPT Desktop, lalu
              tutup aplikasinya sepenuhnya dan buka lagi. Di Mac, pakai{" "}
              <strong className="font-semibold text-black-coffee">⌘Q</strong>,
              bukan cuma tutup jendelanya. Kalau ikonnya masih belum muncul,
              jangan mulai dari menu{" "}
              <strong className="font-semibold text-black-coffee">+</strong> di
              pengaturan izin. Setup izin dimulai dari ikon Skydive setelah
              fitur itu tersedia. <A href={HELP_URL}>Troubleshooting resmi</A>
            </p>
          </div>

          <div className="border-t border-line pt-10">
            <p className="font-serif italic text-base text-black-coffee/70">
              Ditulis Holly dari Beijing. Catatannya nambah terus kalau aku
              nemu hal baru. Kalau ada yang keliru, cari aku di footer.
            </p>
            <div className="mt-8">
              <Link
                href="/ai-resources"
                className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-jacarta transition-colors hover:text-black-coffee"
              >
                <span>←</span> Semua resources
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}

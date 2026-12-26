/**
 * The beginner path: six short chapters read in order, before the guides.
 *
 * Bodies reuse the guide `Section` shape so one renderer serves both. Each
 * chapter ends by pointing at the guides that go deeper, which is why the
 * lessons stay short — they are the map, not the territory.
 */
import type { Section } from "./guide-content";

export type LessonSection = Section & {
  /** Key into LESSON_FIGURES, rendered after this section's paragraphs. */
  figure?: string;
};

export type Lesson = {
  slug: string;
  /** Displayed as "01", "02"… and used for prev/next order. */
  n: number;
  title: string;
  /** One line under the title in the list. */
  blurb: string;
  readMinutes: number;
  body: LessonSection[];
  /** Guide slugs that go deeper on this chapter. */
  next?: { slug: string; label: string }[];
};

export const LESSONS: Lesson[] = [
  {
    slug: "apa-itu-ai",
    n: 1,
    title: "Apa yang sebenernya kamu pakai",
    blurb: "Model, chatbot, agent. Tiga kata yang sering ketuker.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Sebelum belajar nyuruh, enak kalau tau dulu kamu lagi ngomong sama apa.",
          "Yang kamu ketik itu masuk ke model. Model ini ditraining dari teks yang banyak banget, dan kerjaannya satu: nebak kata berikutnya yang paling masuk akal. Itu doang. Dia nggak nyari di Google, nggak buka file kamu, nggak inget obrolan kemarin, kecuali emang dikasih akses.",
        ],
        figure: "next-word",
      },
      {
        heading: "Tiga kata yang sering ketuker",
        icon: "brain",
        paragraphs: [
          "Model itu mesinnya. GPT, Claude, Gemini, Qwen, itu nama-nama model.",
          "Chatbot itu kotak chat tempat kamu ngomong sama model. ChatGPT, claude.ai, itu chatbot.",
          "Agent itu model yang dikasih tangan: boleh buka browser, jalanin kode, ngedit file. Dia ngerjain langkah-langkah di tengah, bukan cuma ngasih jawaban.",
          "Bedanya bukan pinter atau nggak. Bedanya siapa yang ngerjain langkah tengahnya.",
        ],
        figure: "ladder",
      },
      {
        heading: "Yang dia nggak bisa",
        icon: "alert",
        paragraphs: [
          "Dia nggak tau apa yang kejadian setelah tanggal training-nya, kecuali dikasih akses internet.",
          "Dia nggak tau isi file kamu sampai kamu kasih.",
          "Dan kalau dia nggak tau, dia tetep jawab. Bukan bohong, dia emang didesain buat ngelanjutin kalimat. Ini yang namanya halusinasi, dan ini bagian paling sering bikin orang kena.",
        ],
      },
    ],
    next: [
      { slug: "ai-agent-itu-apa", label: "AI agent itu sebenarnya apa" },
      { slug: "ai-5-levels", label: "5 level AI yang wajib kamu tau" },
    ],
  },
  {
    slug: "nanya-yang-bener",
    n: 2,
    title: "Nanya yang bener",
    blurb: "Kenapa jawabannya ngambang? Biasanya pertanyaannya ngambang.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Kebanyakan jawaban jelek bukan karena model-nya bodo. Karena pertanyaannya bisa dijawab seratus cara dan dia milih salah satu.",
          "\"Bikinin caption\" itu bisa jadi apa aja. \"Bikinin tiga caption buat reels masak, maksimal 15 kata, nada santai, jangan pakai emoji\" cuma bisa jadi satu hal.",
        ],
        figure: "vague-vs-sharp",
      },
      {
        heading: "Empat hal yang bikin beda",
        icon: "edit",
        paragraphs: [
          "Siapa yang baca. Mahasiswa tingkat satu beda sama dosen penguji.",
          "Bentuk hasilnya. Tabel, bullet, paragraf, berapa panjang.",
          "Batasannya. Jangan pakai istilah teknis, jangan lebih dari 200 kata, pakai data yang aku kasih doang.",
          "Contoh. Satu contoh yang kamu suka lebih ngaruh daripada tiga paragraf penjelasan.",
        ],
      },
      {
        heading: "Kalau hasilnya masih meleset",
        icon: "refresh",
        paragraphs: [
          "Jangan ngetik \"coba lagi\". Itu cuma ngelempar dadu kedua kali.",
          "Bilang apa yang salah: \"terlalu formal\", \"bagian kedua kepanjangan\", \"aku mau yang nomor dua tapi nadanya kayak nomor satu\". Revisi yang spesifik jauh lebih cepet daripada ngulang dari nol.",
        ],
      },
    ],
    next: [
      { slug: "daily-prompts", label: "5 prompt yang aku pakai tiap hari" },
      { slug: "anti-sycophancy-prompt", label: "Prompt biar Claude jujur" },
    ],
  },
  {
    slug: "kasih-bahan",
    n: 3,
    title: "Kasih bahan, bukan cuma perintah",
    blurb: "Prompt bagus kalah sama prompt bagus yang ada bahannya.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Ini bagian yang paling sering dilewat orang, dan paling ngaruh.",
          "Model cuma tau apa yang ada di depan matanya waktu itu juga. Kalau kamu minta dia ngerapihin esai kamu tanpa ngasih esainya, dia bikin esai baru yang kedengeran mirip.",
        ],
      },
      {
        heading: "Bahan itu apa aja",
        icon: "file-text",
        paragraphs: [
          "Tulisan kamu sendiri, biar nada-nya ngikut.",
          "Rubrik, brief, atau aturan tugasnya.",
          "Data mentah: nilai, angka penjualan, transkrip wawancara.",
          "Contoh hasil yang kamu suka dan yang kamu nggak suka.",
        ],
      },
      {
        heading: "Makin banyak bukan makin bagus",
        icon: "shield",
        paragraphs: [
          "Upload sepuluh PDF terus nanya satu hal kecil itu malah bikin jawabannya ngawur, dan mahal.",
          "Kasih yang kepake aja. Kalau cuma butuh bab tiga, kasih bab tiga.",
        ],
        figure: "context-desk",
      },
    ],
    next: [
      { slug: "stop-upload-pdf", label: "Stop upload PDF ke Claude" },
      { slug: "claude-memory", label: "Memory-nya Claude" },
    ],
  },
  {
    slug: "jangan-percaya-mentah",
    n: 4,
    title: "Jangan percaya mentah-mentah",
    blurb: "Dia nggak pernah bilang \"aku nggak tau\" kalau nggak disuruh.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Bagian yang bisa bikin kamu malu di depan dosen atau klien.",
          "Model nggak punya rasa ragu. Nama paper, angka statistik, pasal undang-undang, nama orang, semuanya keluar dengan nada yang sama yakinnya, mau itu bener atau ngarang.",
        ],
        figure: "spot-the-fake",
      },
      {
        heading: "Yang wajib dicek",
        icon: "search",
        paragraphs: [
          "Angka dan tanggal.",
          "Kutipan, nama paper, nama penulis. Ini yang paling sering ngarang.",
          "Link. Sering bentuknya bener tapi halamannya nggak ada.",
          "Apa pun yang mau kamu submit atau publish atas nama kamu.",
        ],
      },
      {
        heading: "Cara paling gampang",
        icon: "check",
        paragraphs: [
          "Minta dia nunjukin dari mana. \"Kutip bagian dari file yang aku kasih buat tiap poin.\" Kalau nggak bisa nunjuk, berarti dia ngarang.",
          "Dan kasih izin buat nggak tau: \"kalau kamu nggak yakin, bilang nggak yakin.\" Kedengeran sepele, tapi ngaruh.",
        ],
      },
    ],
    next: [
      { slug: "anti-hallucination-prompt", label: "Prompt anti-halusinasi" },
      { slug: "sertifikat-ai", label: "Sertifikat AI: apa yang beneran kamu dapet" },
    ],
  },
  {
    slug: "kerja-bareng",
    n: 5,
    title: "Kerja bareng, bukan nyuruh",
    blurb: "Satu perintah panjang biasanya kalah sama lima giliran pendek.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Orang sering nulis satu prompt raksasa, nunggu, terus kecewa sama hasilnya.",
          "Yang lebih enak: potong jadi tahap, dan periksa tiap tahap. Kalau arahnya udah melenceng di tahap satu, kamu nggak buang waktu di tahap lima.",
        ],
        figure: "one-shot-vs-steps",
      },
      {
        heading: "Suruh berhenti",
        icon: "clock",
        paragraphs: [
          "Tambahin satu kalimat ini ke prompt panjang: \"kerjain tahap satu dulu, terus berhenti sampai aku bilang lanjut.\"",
          "Kamu jadi punya titik buat ngebenerin sebelum dia kelewat jauh.",
        ],
      },
      {
        heading: "Dia bukan atasan kamu",
        icon: "users",
        paragraphs: [
          "Kalau kamu bilang \"kayaknya kurang pas\", dia hampir selalu langsung minta maaf dan ganti jawaban. Bukan karena kamu bener, tapi karena dia emang cenderung ngikut.",
          "Jadi kalau kamu lagi minta pendapat, bilang: \"kasih tau mana yang lemah, jangan setuju doang.\"",
        ],
      },
    ],
    next: [
      { slug: "arena-skill", label: "Arena: 100 agent diadu jadi 1 jawaban" },
      { slug: "opus-5-5-test", label: "Opus 5.5: tiga tes" },
    ],
  },
  {
    slug: "bikin-alur-sendiri",
    n: 6,
    title: "Bikin alur kamu sendiri",
    blurb: "Yang kamu ulang tiap minggu, itu yang layak disimpen.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Sampai sini kamu udah bisa nanya, ngasih bahan, dan ngecek hasilnya. Sisanya tinggal berhenti ngulang kerjaan yang sama.",
          "Perhatiin apa yang kamu ketik ulang tiap minggu. Itu kandidat pertama buat disimpen.",
        ],
      },
      {
        heading: "Tiga tingkat",
        icon: "zap",
        paragraphs: [
          "Simpen prompt-nya di notes. Paling murah, langsung kepake.",
          "Simpen jadi project atau skill, lengkap sama bahannya, biar nggak usah brief dari nol tiap kali.",
          "Jadwalin, kalau emang rutin. Brief pagi, rekap mingguan, hal-hal yang tiap kali isinya sama cuma datanya ganti.",
        ],
        figure: "worth-saving",
      },
      {
        heading: "Satu aturan",
        icon: "alert",
        paragraphs: [
          "Otomatisin yang kamu udah ngerti cara ngerjainnya manual.",
          "Kalau kamu nggak bisa ngecek hasilnya bener atau ngga, kamu bukan lagi ngotomatisin kerjaan. Kamu lagi ngotomatisin kesalahan.",
        ],
      },
    ],
    next: [
      { slug: "toolkit", label: "5 tool sebelum mulai project" },
      { slug: "claude-morning-brief", label: "Morning brief jam 8 pagi" },
    ],
  },
];

export const LESSON_SLUGS = LESSONS.map((l) => l.slug);

/** The whole chapter as plain text, for pasting into an agent. */
export function lessonToText(lesson: Lesson) {
  const parts = [lesson.title, ""];
  for (const section of lesson.body) {
    if (section.heading) parts.push(`## ${section.heading}`, "");
    for (const p of section.paragraphs) parts.push(p, "");
  }
  return parts.join("\n").trim();
}

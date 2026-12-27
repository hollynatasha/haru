/**
 * The beginner path: six short chapters read in order, before the guides.
 *
 * Bodies reuse the guide `Section` shape so one renderer serves both. Each
 * chapter ends by pointing at the guides that go deeper, which is why the
 * lessons stay short — they are the map, not the territory.
 */
import type { Section } from "./guide-content";
import type { LessonIconName } from "@/components/LessonIcon";

export type LessonSection = Section & {
  /** Key into LESSON_FIGURES, rendered after this section's paragraphs. */
  figure?: string;
  /** Numbered setup actions, one concrete step each. */
  steps?: string[];
};

/** Chapter groups, in the order they appear on the index. */
export const LESSON_GROUPS = [
  "Dasar",
  "Belajar",
  "Produktivitas",
  "Bikin konten",
  "Desain",
] as const;

export type LessonGroup = (typeof LESSON_GROUPS)[number];

export type Lesson = {
  slug: string;
  /** Displayed as "01", "02"… and used for prev/next order. */
  n: number;
  group: LessonGroup;
  icon: LessonIconName;
  tone: "purple" | "pink" | "amber" | "green" | "blue" | "rose";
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
    group: "Dasar",
    icon: "compass",
    tone: "purple",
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
    group: "Dasar",
    icon: "stack",
    tone: "blue",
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
    group: "Dasar",
    icon: "cards",
    tone: "green",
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
    group: "Dasar",
    icon: "hex",
    tone: "pink",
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
    group: "Dasar",
    icon: "grid",
    tone: "purple",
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
    group: "Dasar",
    icon: "spark",
    tone: "amber",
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
  {
    slug: "belajar-pakai-ai",
    group: "Belajar",
    icon: "note",
    tone: "blue",
    n: 7,
    title: "Belajar tanpa nyerahin otak",
    blurb: "Minta dijelasin, bukan minta jawaban.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Ini bagian yang paling gampang bikin kamu ngerasa produktif padahal nggak belajar apa-apa.",
          "Kalau kamu nyalin jawaban, yang pinter dia. Kalau kamu minta dia ngetes kamu, yang pinter kamu.",
        ],
      },
      {
        heading: "Suruh dia nanya duluan",
        paragraphs: [
          "Paste materinya, terus minta dia bikin lima soal dari situ. Jangan minta jawabannya. Kamu jawab dulu, baru minta dia koreksi dan jelasin mana yang salah.",
          "Bedanya kerasa pas ujian. Yang kamu inget itu yang kamu salah jawab, bukan yang kamu baca.",
        ],
      },
      {
        heading: "Minta dia bikin halaman latihan",
        paragraphs: [
          "Kalau materinya rumus atau konsep yang perlu diotak-atik, minta dia bikin satu file HTML yang bisa kamu buka di browser. Slider buat ganti angka, grafik yang ikut berubah, soal yang ngacak sendiri.",
          "Satu file, nggak usah install apa-apa. Simpen di laptop, buka pas mau ngulang.",
        ],
      },
      {
        heading: "Yang tetep kamu kerjain sendiri",
        paragraphs: [
          "Nentuin mana yang belum kamu ngerti. Itu cuma kamu yang tau.",
          "Dan ngecek jawabannya. Kalau kamu nggak bisa ngecek, kamu nggak lagi belajar, kamu lagi percaya.",
        ],
      },
    ],
    next: [
      { slug: "study-with-chatgpt", label: "ChatGPT buat belajar: 13 slash command" },
      { slug: "study-with-ai-tsinghua", label: "Study with AI: Tsinghua edition" },
    ],
  },
  {
    slug: "rapihin-hari",
    group: "Produktivitas",
    icon: "clock",
    tone: "green",
    n: 8,
    title: "Rapihin hari kamu",
    blurb: "Satu halaman buat semua yang biasanya kececer.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Yang bikin hari berantakan biasanya bukan kerjaannya banyak. Tapi datanya kececer di lima tempat.",
          "Kalender di satu app, tugas di app lain, catatan di notes, deadline di chat grup.",
        ],
      },
      {
        heading: "Kumpulin dulu, baru minta diringkes",
        paragraphs: [
          "Paste apa yang kamu punya: jadwal, daftar tugas, catatan ngambang. Minta dia kelompokin dan tandain mana yang mendesak.",
          "Jangan minta dia nebak prioritas kamu. Kasih tau mana yang nggak bisa diundur, biar dia nyusun di sekitar itu.",
        ],
      },
      {
        heading: "Kalau tiap hari sama, jadiin satu halaman",
        paragraphs: [
          "Minta dia bikin dashboard sederhana yang nunjukin hari ini apa aja, minggu ini apa aja, sama tiga hal yang harus kelar.",
          "Isinya kamu update manual juga nggak apa-apa. Yang penting satu tempat, bukan lima.",
        ],
      },
      {
        heading: "Rutin bukan berarti harus otomatis",
        paragraphs: [
          "Brief pagi atau rekap mingguan baru layak dijadwalin kalau formatnya udah stabil dan kamu masih baca hasilnya.",
          "Kalau udah nggak pernah dibaca, matiin. Notifikasi yang dilewatin tiap hari itu bukan sistem, itu suara.",
        ],
      },
    ],
    next: [
      { slug: "life-dashboard", label: "Life dashboard: satu prompt, semua hidup kamu" },
      { slug: "claude-calendar", label: "3 cara Claude handle calendar kamu" },
    ],
  },
  {
    slug: "bikin-konten",
    group: "Bikin konten",
    icon: "play",
    tone: "rose",
    n: 9,
    title: "Bikin konten lebih cepet",
    blurb: "Yang dipercepat bagian ngulangnya, bukan bagian mikirnya.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Idenya tetep dari kamu. Yang bisa dipercepat itu bagian yang kamu kerjain berulang-ulang.",
          "Nulis ulang skrip biar lebih pendek, bikin caption lima versi, nyari di mana potongan yang enak dipakai.",
        ],
      },
      {
        heading: "Mulai dari transkrip, bukan dari kosong",
        paragraphs: [
          "Rekam dulu kamu ngomongin topiknya apa adanya, terus transkrip. Minta dia rapihin jadi skrip, bukan nulisin dari nol.",
          "Hasilnya kedengeran kayak kamu, karena emang dari kamu. Yang dia kerjain cuma motong bagian yang muter-muter.",
        ],
      },
      {
        heading: "Kasih contoh yang kamu suka",
        paragraphs: [
          "Paste dua tiga caption lama kamu yang performanya bagus. Bilang: ikutin nada yang ini.",
          "Satu contoh lebih ngaruh daripada tiga paragraf kamu jelasin maunya gimana.",
        ],
      },
      {
        heading: "Bagian yang jangan dikasih",
        paragraphs: [
          "Pendapat kamu soal sesuatu. Cerita yang kejadian ke kamu. Angka yang kamu belum cek.",
          "Itu bagian yang bikin orang nonton kamu, bukan nonton yang lain.",
        ],
      },
    ],
    next: [
      { slug: "what-if", label: "Bikin video what if / in this town" },
      { slug: "short-form-video-faster", label: "Bikin video pendek lebih cepet" },
    ],
  },
  {
    slug: "desain-grafis",
    group: "Desain",
    icon: "pencil",
    tone: "pink",
    n: 10,
    title: "Desain tanpa bisa desain",
    blurb: "Dia bisa bikin versi. Kamu yang mutusin mana yang bener.",
    readMinutes: 4,
    body: [
      {
        paragraphs: [
          "Yang bikin desain jelek biasanya bukan kurang ide. Tapi kebanyakan hal yang beda-beda di satu halaman.",
          "Dua font, lima warna, empat ukuran judul. Ganti itu dulu sebelum minta tolong apa pun.",
        ],
      },
      {
        heading: "Kasih batasan, bukan selera",
        paragraphs: [
          "\"Bikin yang bagus\" itu nggak bisa dikerjain. \"Dua warna, satu font, judul paling besar 40px\" bisa.",
          "Sebutin juga ukurannya mau dipakai di mana. Feed, story, sama thumbnail YouTube beda semua.",
        ],
      },
      {
        heading: "Screenshot lebih cepet daripada ngejelasin",
        paragraphs: [
          "Kalau kamu punya referensi, kasih gambarnya. Terus bilang bagian mana yang kamu suka: tata letaknya, jarak antar elemennya, atau warnanya.",
          "Kalau kamu nggak nyebut bagian mana, dia nebak, dan biasanya nebak yang salah.",
        ],
      },
      {
        heading: "Mata kamu masih yang nentuin",
        paragraphs: [
          "Dia nggak tau kapan sesuatu kerasa sesek atau kegedean. Dia cuma tau kamu minta apa.",
          "Jadi liat hasilnya beneran, jangan cuma baca deskripsinya. Kalau kerasa ada yang aneh, biasanya emang ada.",
        ],
      },
    ],
    next: [
      { slug: "recreate-ui", label: "Recreate UI: satu flow, bukan seluruh app" },
      { slug: "motion", label: "Bikin motion graphics pakai Claude Code" },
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

export const WHATSAPP = {
  raw: "+62 821-2349-8761",
  href: "https://wa.me/6282123498761?text=Hi%20Holly%2C%20I%27d%20love%20to%20talk%20about%20a%20collaboration.",
};

export const INSTAGRAM_URL = "https://instagram.com/hollynst";
export const TIKTOK_URL = "https://www.tiktok.com/@hollynst";
export const YOUTUBE_URL = "https://www.youtube.com/@hollynst";
export const LINKEDIN_URL = "https://www.linkedin.com/in/holly-natasha-txt/";

export const HERO = {
  name: ["HOLLY", "NATASHA"] as const,
  location: "beijing",
  tagline: "18 year old student @ tsinghua engineering",
  topics: ["AI & Tech", "SELF DEVELOPMENT", "TEDx Speaker"],
  domain: "hollynatasha.com",
};

export const VENTURES = [
  {
    name: "hanzhi.id",
    href: "https://hanzhi.id",
    logoSrc: "/ventures/hanzhi.png",
  },
  {
    name: "Haru Studio",
    href: "https://instagram.com/harustudio.idn",
    logoSrc: "/ventures/haru.png",
  },
  {
    name: "csca.id",
    href: "https://csca.id",
  },
  {
    name: "Eclipse Learns",
    href: "https://eclipselearns.com/",
    logoSrc: "/ventures/eclipse.png",
  },
] as const;

export const ABOUT_ME = {
  fields: [
    { label: "NAME", value: "Holly Natasha" },
    { label: "AGE", value: "18" },
    { label: "LOCATION", value: "Beijing, China | Surabaya, Indonesia" },
    { label: "OCCUPATION", value: "student, speaker, content creator" },
    {
      label: "STATUS",
      value: "open to projects & internship opportunities",
      highlight: true,
    },
  ] as const,
  highlights: [
    {
      tag: "01",
      title: "tsinghua engineering",
      points: [
        "China National Winner (Top ~5%), Student Innovation Training Program",
        "1st Rank, Challenge Cup Scientific Research Competition, Tsinghua University",
        "Finalist (Top ~10%), Challenge Cup Entrepreneurship Competition, Tsinghua University",
      ],
    },
    {
      tag: "02",
      title: "creator",
      points: [
        "36k on instagram, 2M+ monthly views",
        "14k on tiktok",
      ],
    },
    {
      tag: "03",
      title: "prev growth & product intern",
      points: [],
    },
  ] as const,
  technicalSkills: [
    "C++",
    "Final Cut Pro",
    "Adobe Illustrator",
    "Photoshop",
    "After Effects",
    "Premiere Pro",
    "Canva",
    "Microsoft Office",
  ] as const,
  languages: [
    "Indonesian (Native)",
    "English (IELTS 8.0)",
    "Chinese (HSK 5)",
  ] as const,
  education: [
    {
      line1: "B.S. Mechanical Engineering",
      line2: "Tsinghua University, Beijing",
      dates: "Aug 2025 – Present",
    },
    {
      line1: "Pre-college Credit Program",
      line2: "University of Pennsylvania",
      dates: "Jun – Aug 2023",
    },
    {
      line1: "Summer Immersion",
      line2: "University of California, Los Angeles",
      dates: "Jun – Jul 2022",
    },
  ] as const,
};

export const GUIDES = [
  {
    slug: "motion",
    category: "WORKFLOW",
    title: "BIKIN MOTION GRAPHICS PAKAI CLAUDE CODE",
    description:
      "Storyboard, animasi, revisi, render. Plus tiga prompt buat motong talking head. Semuanya tinggal copy.",
    readMinutes: 11,
    publishedAt: "2026-11-30",
  },
  {
    slug: "what-if",
    category: "COPY PASTE",
    title: "BIKIN VIDEO WHAT IF / IN THIS TOWN",
    description:
      "Yang huss huss huss itu. Referensi jadi skrip kamu, voice-over, catat timing, rakit, export. Empat prompt, tinggal copy.",
    readMinutes: 8,
    publishedAt: "2026-11-30",
  },
  {
    slug: "recreate-ui",
    category: "AI TUTORIAL",
    title: "RECREATE UI: SATU FLOW, BUKAN SELURUH APP",
    description:
      "Claude baca screenshot desain kamu terus bikin ulang alurnya. Simpan aturannya jadi skill, besok tinggal panggil.",
    readMinutes: 5,
    publishedAt: "2026-11-30",
  },
  {
    slug: "photobooth-natal",
    category: "COPY PASTE",
    title: "PHOTOBOOTH NATAL, TINGGAL COPY PROMPTNYA",
    description:
      "Webcam kamu dipake jadi photobooth. Lagunya Last Christmas, tiap baris satu pose. Promptnya aku taro di bawah, tinggal copy terus kasih ke Claude Code atau Cursor.",
    readMinutes: 12,
    publishedAt: "2026-11-24",
  },
  {
    slug: "sertifikat-ai",
    category: "SAVE THIS",
    title: "SERTIFIKAT AI: 5 LINK, DAN APA YANG BENERAN KAMU DAPET",
    description:
      "Anthropic, OpenAI, Microsoft, NVIDIA, Harvard. Tiga gratis, satu belum aku verifikasi, satu berbayar. Link resminya plus apa yang sebenernya kamu dapet: badge, certificate of completion, atau bukan dua-duanya.",
    readMinutes: 5,
    publishedAt: "2026-11-04",
  },
  {
    slug: "life-dashboard",
    category: "COPY PASTE",
    title: "LIFE DASHBOARD: SATU PROMPT, SEMUA HIDUP KAMU DI SATU HALAMAN",
    description:
      "Copy prompt-nya, isi [kurung siku], kirim. Dia baca kalender, email, Notion, atau data yang kamu tempel, terus ngasih satu file dashboard.html: prioritas hari ini, deadline, uang, target 7 hari. Versi Indonesia dan English, lengkap sama aturan baca-aja biar dia ga nyentuh apa pun.",
    readMinutes: 14,
    publishedAt: "2026-10-30",
  },
  {
    slug: "gemini-4-argon",
    category: "NEW FEATURE",
    title: "GEMINI 4 ARGON: ANGKANYA, DAN YANG GA MASUK THREAD HYPE",
    description:
      "Angkanya dulu sebentar, terus langsung ke bagian yang kepake: demo resmi Google satu-satu, plus empat prompt panjang yang bisa kamu copy langsung buat ngulangin sendiri — sketsa 2D jadi arsitektur 3D, sketsa tangan jadi desain hardware, game pixel-art, dan simulasi interaktif.",
    readMinutes: 22,
    publishedAt: "2026-10-15",
  },
  {
    slug: "claude-watermark",
    category: "SAVE THIS",
    title: "CLAUDE SEKARANG NANDAIN TEKSNYA. INI ARTINYA BUAT TUGAS KAMU",
    description:
      "Bukan karakter tersembunyi, tapi pola di pilihan kata, dan ga bisa dimatiin. Ini cara kerjanya, apa yang sebenernya ketahuan dari hasil deteksi, dan workflow proofreading yang prosesnya tetep bisa kamu jelasin.",
    readMinutes: 9,
    publishedAt: "2026-10-15",
  },
  {
    slug: "toolkit",
    category: "WORKFLOW",
    title: "5 TOOL SEBELUM MULAI PROJECT DI CLAUDE CODE ATAU CODEX",
    description:
      "Claude Mem, Find Skills, AnyDoc, Claude Code Setup, sama Agent Skills. Ga satu pun wajib. Ini tugas masing-masing, jalan di client mana, perintah install-nya, dan prompt buat milih yang kamu beneran butuh.",
    readMinutes: 11,
    publishedAt: "2026-10-15",
  },
  {
    slug: "lockin",
    category: "SETUP GUIDE",
    title: "LOCK IN: WEBCAM YANG TERIAK KALAU KAMU PEGANG HP",
    description:
      "Webcam kamu ngeliatin tangan kamu. Begitu kamu angkat hp, ada kucing yang mulai teriak dan ga berhenti sampai hp-nya kamu taruh. Ini cara pasangnya, 3 langkah, ga usah ngetik satu baris pun.",
    readMinutes: 7,
    publishedAt: "2026-10-15",
  },
  {
    slug: "fog-mirror",
    category: "COPY PASTE",
    title: "FOG MIRROR: PROMPT LENGKAPNYA, TINGGAL COPY",
    description:
      "Kaca kamar mandi yang ngembun, di satu tab browser. Hembus napas, gambar pakai ujung jari, hapus pakai telapak. Halaman ini isinya satu hal: prompt build lengkapnya, siap kamu kasih ke AI coding agent.",
    readMinutes: 15,
    publishedAt: "2026-10-08",
  },
  {
    slug: "arena-skill",
    category: "AI TUTORIAL",
    title: "ARENA: 100 AGENT CLAUDE DIADU JADI 1 JAWABAN",
    description:
      "Daripada ngetik \"coba lagi\" lima kali, Arena Skill bikin 100 agent ngerjain task yang sama persis dengan 100 strategi beda, terus diadu sampai tinggal satu. Ini cara install-nya, angka biayanya yang sebenernya, dan satu file yang nentuin hasilnya.",
    readMinutes: 14,
    publishedAt: "2026-10-02",
  },
  {
    slug: "dots-setup",
    category: "SETUP GUIDE",
    title: "OPENAI DOTS: CARA SETUP + PROMPT LENGKAP",
    description:
      "Dots tetep kerja walau chat-nya kamu tutup. Yang nentuin kepake atau ngga bukan fiturnya, tapi prompt pertamanya. Ini 8 blok yang harus ada, prompt copy-paste lengkapnya, 4 level Custom Rules, dan cara nilai hasilnya.",
    readMinutes: 12,
    publishedAt: "2026-10-02",
  },
  {
    slug: "stop-upload-pdf",
    category: "SAVE THIS",
    title: "STOP UPLOAD PDF KE CLAUDE",
    description:
      "Satu halaman PDF masuk dua kali: sebagai gambar, dan sebagai teks. 1.500 sampai 3.000 token per halaman menurut dokumentasi resminya. Ini cara benerin pakai MarkItDown dari Microsoft, plus satu hal soal MCP yang perlu aku luruskan.",
    readMinutes: 10,
    publishedAt: "2026-10-02",
  },
  {
    slug: "ai-agent-itu-apa",
    category: "AI TUTORIAL",
    title: "AI AGENT ITU SEBENARNYA APA",
    description:
      "Meta rilis Muse, OpenAI ngenalin dots, dua-duanya disebut agent. Ini penjelasan pelan-pelannya: loop empat langkah yang bikin agent beda dari chatbot, dan dua saklar izin yang paling sering kelewat.",
    readMinutes: 7,
    publishedAt: "2026-10-02",
  },
  {
    slug: "study-with-chatgpt",
    category: "SAVE THIS",
    title: "CHATGPT BUAT BELAJAR: 13 SLASH COMMAND",
    description:
      "Kamu bisa bikin slash command kamu sendiri di ChatGPT. Ini 13 command yang aku pakai buat fisika sama machine learning di Tsinghua: tempel sekali di awal, abis itu tinggal ngetik /breakdown, /quizme, atau /firststep. Lengkap sama blok setup-nya.",
    readMinutes: 12,
    publishedAt: "2026-09-30",
  },
  {
    slug: "chatgpt-7-fitur",
    category: "AI TUTORIAL",
    title: "CHATGPT: 7 FITUR DAN KAPAN KEPAKAI",
    description:
      "Kebanyakan orang berhenti di kolom chat, padahal enam surface lainnya kepakai buat hal yang beda-beda. Disusun dari masalah yang lagi kamu hadapi, lengkap sama prompt copy-paste tiap fitur.",
    readMinutes: 11,
    publishedAt: "2026-09-29",
  },
  {
    slug: "opus-5-5-test",
    category: "AI TUTORIAL",
    title: "OPUS 5.5: 3 TES + PROMPT COPY-PASTE",
    description:
      "Claude baru rilis Opus 5.5, tapi banyak orang ngetesnya pakai cara yang salah. Ini apa yang beneran berubah (angka resminya), 4 kesalahan paling sering, plus 3 tes lengkap sama prompt copy-paste dan rubrik buat nilainya.",
    readMinutes: 18,
    publishedAt: "2026-09-27",
  },
  {
    slug: "chatgpt-to-claude",
    category: "SETUP GUIDE",
    title: "PINDAH DARI CHATGPT KE CLAUDE",
    description:
      "Kalau kamu pindah cold, Claude treat kamu kayak orang asing. Ini 2 step migration (30 menit) buat mindahin profil sama 2 tahun history chat kamu, lengkap sama prompt copy-paste dan checklist tesnya.",
    readMinutes: 13,
    publishedAt: "2026-08-28",
  },
  {
    slug: "claude-morning-brief",
    category: "WORKFLOW",
    title: "MORNING BRIEF JAM 8 PAGI DI CLAUDE",
    description:
      "Tiap jam 8 Claude ngerangkum hari aku jadi satu halaman: cuaca, jadwal, tugas, inbox triage, sampai berita saham. Ini setup lengkapnya + prompt full tinggal copy-paste.",
    readMinutes: 8,
    publishedAt: "2026-07-20",
  },
  {
    slug: "claude-weekly-limit",
    category: "SAVE THIS",
    title: "3 CARA STOP KENA WEEKLY LIMIT CLAUDE",
    description:
      "Kamu pake Claude Pro, ga ngerasa heavy user, tapi tiap Rabu kena limit. Ada 3 hal yang diem-diem ngabisin usage kamu — plus template handoff doc, cheat sheet buat di-screenshot, dan rencana 7 hari biar ga ngulang.",
    readMinutes: 13,
    publishedAt: "2026-07-08",
  },
  {
    slug: "fable-5-guide",
    category: "AI TUTORIAL",
    title: "PANDUAN FABLE 5: 5 USE CASE + PROMPT",
    description:
      "Model paling canggih dari Claude, context 1 juta token. Kuota gratis Pro/Max/Team 50% cuma sampai 7 Juli. Ini 5 use case + prompt copy-paste yang detail biar kamu manfaatin sebelum ditutup.",
    readMinutes: 9,
    publishedAt: "2026-07-06",
  },
  {
    slug: "5-day-claude-setup",
    category: "WORKFLOW",
    title: "5-DAY CLAUDE SETUP: NOOB KE EXPERT",
    description:
      "Roadmap 5 hari yang aku wish ada waktu aku baru mulai. 15-30 menit per hari, plus prompt yang ngajarin Claude soal kamu otomatis.",
    readMinutes: 11,
    publishedAt: "2026-05-18",
  },
  {
    slug: "claude-free-resources",
    category: "SAVE THIS",
    title: "5 RESOURCE GRATIS CLAUDE",
    description:
      "Aku urutin dari ROI tercepat, bukan dari yang paling viral. Plus prompt buat dapet rekomendasi personalized.",
    readMinutes: 9,
    publishedAt: "2026-05-18",
  },
  {
    slug: "claude-calendar",
    category: "WORKFLOW",
    title: "3 CARA CLAUDE HANDLE CALENDAR KAMU",
    description:
      "2 jam per minggu balik ke aku setelah Claude handle calendar Haru. Plus setup prompt buat dia ngerti konteks kamu.",
    readMinutes: 8,
    publishedAt: "2026-05-18",
  },
  {
    slug: "ai-5-levels",
    category: "AI TUTORIAL",
    title: "5 LEVEL AI YANG WAJIB KAMU TAU",
    description:
      "Stage 1 ke Stage 5: cuma 2 yang bisa kamu sentuh hari ini. Plus prompt buat level up dari LLM ke agentic.",
    readMinutes: 10,
    publishedAt: "2026-05-16",
  },
  {
    slug: "resume-ats-prompts",
    category: "SAVE THIS",
    title: "4 PROMPTS BUAT CV LOLOS ATS",
    description:
      "75 persen CV ke-reject ATS sebelum manusia liat. Ini 4 prompt Claude yang aku pake buat fix itu, plus contoh real pake format Harvard.",
    readMinutes: 12,
    publishedAt: "2026-05-13",
  },
  {
    slug: "anti-hallucination-prompt",
    category: "SAVE THIS",
    title: "PROMPT ANTI-HALLUCINATION",
    description:
      "Bulan lalu aku hampir submit skripsi dengan paper yang Claude ngarang sendiri. Ini 1 prompt yang aku paste tiap kali pake AI buat research.",
    readMinutes: 6,
    publishedAt: "2026-05-13",
  },
  {
    slug: "claude-full-setup",
    category: "SETUP GUIDE",
    title: "FULL SETUP: CHAT, COWORK, CODE & DESIGN",
    description:
      "Ini guide yang aku kirim buat kamu yang udah comment 'CLAUDE' di video. Breakdown lengkap 4 produk Claude: setup dari mana, buat apa, dan cara aku pake di Haru.",
    readMinutes: 12,
    publishedAt: "2026-05-12",
  },
  {
    slug: "claude-memory",
    category: "NEW FEATURE",
    title: "CLAUDE'S NEW MEMORY FEATURE",
    description:
      "Anthropic just shipped memory across conversations. Here's how I'm using it for my studies and content workflow.",
    readMinutes: 6,
    publishedAt: "2026-04-22",
  },
  {
    slug: "daily-prompts",
    category: "AI TUTORIAL",
    title: "THE 5 PROMPTS I RUN DAILY",
    description:
      "My exact daily prompt stack for research, video scripts, and learning Mandarin faster.",
    readMinutes: 8,
    publishedAt: "2026-04-08",
  },
  {
    slug: "anti-sycophancy-prompt",
    category: "SAVE THIS",
    title: "THE ANTI-SYCOPHANCY PROMPT",
    description:
      "Stop Claude from agreeing with everything you say. One paragraph that fixes 90 percent of bad AI advice.",
    readMinutes: 4,
    publishedAt: "2026-03-26",
  },
  {
    slug: "study-with-ai-tsinghua",
    category: "WORKFLOW",
    title: "STUDY WITH AI: TSINGHUA EDITION",
    description:
      "How I prep for engineering exams with AI without becoming dependent on it.",
    readMinutes: 9,
    publishedAt: "2026-03-12",
  },
  {
    slug: "short-form-video-faster",
    category: "AI TUTORIAL",
    title: "MAKE SHORT-FORM VIDEO FASTER",
    description:
      "My script-to-edit pipeline using Claude, CapCut, and one secret prompt.",
    readMinutes: 7,
    publishedAt: "2026-02-28",
  },
  {
    slug: "building-with-claude-code",
    category: "NEW FEATURE",
    title: "BUILDING APPS WITH CLAUDE CODE",
    description:
      "How a non-CS student is shipping real products with AI as a co-pilot.",
    readMinutes: 10,
    publishedAt: "2026-02-10",
  },
] as const;

export type Guide = (typeof GUIDES)[number];

export const SPEAKING = {
  headline: "Talks, panels, and keynotes.",
  body: "Booked for conversations on entrepreneurship, student life, and AI & tech innovations. Comfortable on stage in English, Mandarin, and Bahasa Indonesia.",
  topics: ["Entrepreneurship", "Student life", "AI & Tech Innovations"],
  pastStages: [
    { name: "TEDx", logoSrc: "/brands/tedx.png", invert: false },
    { name: "IdeaCloud", logoSrc: "/brands/ideacloud.png", invert: true },
  ],
};

export const BRAND_KIT = {
  statsDate: "May 2026",
  /** Shown beside every figure so nobody has to guess the denominator. */
  statsWindow: "Instagram professional dashboard, 30 days",

  hero: {
    label: "for brands",
    title: "Let's work together.",
    intro:
      "I'm Holly. I make short-form video about AI tools, tech, and student life. 80.6 percent of the people it reaches are in Indonesia, 65 percent of them are 25 or older, and 85 percent of my reach comes from accounts that don't follow me. I'm Indonesian, based in Beijing while I study mechanical engineering at Tsinghua, so China-market filming is on the table too.",
    /** The three facts that decide whether a brand keeps reading. */
    proof: [
      { value: "80.6%", label: "audience in Indonesia" },
      { value: "65.3%", label: "audience aged 25+" },
      { value: "85%", label: "reach from non-followers" },
    ],
  },

  workedWith: [
    {
      name: "HARMAY",
      sector: "beauty retail",
      logoSrc: "/brands/harmay.png",
      logoWide: true,
    },
    {
      name: "Qwen",
      sector: "AI model",
      logoSrc: "/brands/qwen.png",
    },
    {
      name: "Dola AI",
      sector: "AI assistant",
      logoSrc: "/brands/dola-ai.png",
    },
    {
      name: "HIX AI",
      sector: "AI writing",
      logoSrc: "/brands/hix-ai.png",
    },
    {
      name: "Trip.com",
      sector: "travel booking",
      logoSrc: "/brands/tripcom.png",
      logoWide: true,
    },
    {
      name: "Gauth AI",
      sector: "study app",
      logoSrc: "/brands/gauth.png",
    },
    {
      name: "Western Sydney University",
      sector: "university",
      logoSrc: "/brands/western-sydney.png",
    },
    {
      name: "ICAN Education",
      sector: "study abroad",
      logoSrc: "/brands/ican.png",
      logoWide: true,
    },
  ],

  funnel: {
    // Not "HIGH CONVERSION RATE": there is no conversion figure on this page,
    // and that is the one word a performance marketer scans for.
    banner: "85% DON'T FOLLOW ME.",
    headline: "What you're buying is distribution, not a follower list.",
    body: "487,190 accounts reached, and about 414,000 of them don't follow me. That reach is roughly 15 times my follower count. Interaction rate is 72,975 divided by 487,190 reached, so 15.0 percent. Engaged-account rate is 62,578 divided by 487,190, so 12.8 percent. I divide by reach, not by followers, because dividing by 33,000 followers would give 221 percent, which is not a real engagement rate.",
  },

  funnelStats: [
    {
      value: "487,190",
      label: "Accounts reached",
      note: "+13.6% month over month",
    },
    {
      value: "72,975",
      label: "Interactions",
      note: "likes, comments, shares, saves",
    },
    {
      value: "62,578",
      label: "Accounts engaged",
      note: "real humans, not impressions",
    },
  ],

  topStats: [
    { value: "33K", label: "Followers" },
    { value: "1.59M", label: "Views" },
    { value: "85%", label: "Reach from non-followers" },
  ],

  /** Said out loud, because the chart alone never makes the argument. */
  audienceNote:
    "I live in Beijing. My audience doesn't. 80.6 percent of it is in Indonesia, and nearly a third sits in two cities: Surabaya 17.0 percent and Jakarta 14.7 percent. I'm 18, and my audience isn't: the biggest band is 25 to 34 at 38.4 percent, and 65.3 percent is 25 or older. 7.8 percent is 13 to 17, which matters most if your product is age-gated.",

  demographics: {
    gender: { women: 55.4, men: 44.6 },
    age: [
      { range: "13–17", pct: 7.8 },
      { range: "18–24", pct: 26.8 },
      { range: "25–34", pct: 38.4 },
      { range: "35–44", pct: 19.0 },
      { range: "45–54", pct: 6.0 },
      { range: "55–64", pct: 1.1 },
      { range: "65+", pct: 0.8 },
    ],
    countries: [
      { name: "Indonesia", pct: 80.6 },
      { name: "United States", pct: 5.2 },
      { name: "Australia", pct: 1.6 },
      { name: "China", pct: 1.6 },
    ],
    cities: [
      { name: "Surabaya", pct: 17.0 },
      { name: "Jakarta", pct: 14.7 },
      { name: "Tangerang", pct: 4.0 },
      { name: "Medan", pct: 2.6 },
      { name: "Semarang", pct: 1.6 },
    ],
  },

  videoPortfolio: [
    {
      tag: "HARMAY",
      category: "Beauty & Retail",
      logoSrc: "/brands/harmay.png",
      logoWide: true,
      href: "https://www.instagram.com/p/DgXUI3SSHSc/",
      format: "Store feature",
    },
    {
      tag: "QWEN",
      category: "AI & Tech",
      logoSrc: "/brands/qwen.png",
      href: "https://www.instagram.com/reel/DY6wesYtWiY/",
      format: "AI tool review",
    },
    {
      tag: "DOLA AI",
      category: "AI & Tech",
      logoSrc: "/brands/dola-ai.png",
      href: "https://www.instagram.com/reel/DbakQQrygoZ/",
      format: "Brand demonstration",
    },
    {
      tag: "HIX AI",
      category: "AI & Tech",
      logoSrc: "/brands/hix-ai.png",
      href: "https://www.instagram.com/reel/DbDZ962hynG/",
      format: "Brand demonstration",
    },
    {
      tag: "GAUTH AI",
      category: "AI & Tech",
      logoSrc: "/brands/gauth.png",
      href: INSTAGRAM_URL,
      format: "Tutorial feature",
    },
    {
      tag: "TRIP.COM",
      category: "Travel & Tour",
      logoSrc: "/brands/tripcom.png",
      logoWide: true,
      href: "https://www.instagram.com/reel/DcqKGRgp4j2/",
      format: "Travel feature",
    },
    {
      tag: "CHINA LUXE TOUR",
      category: "Travel & Tour",
      logoSrc: "/brands/china-luxe-tour.png",
      href: "https://www.instagram.com/reel/DcLpu9khMQi/",
      format: "Travel feature",
    },
    {
      tag: "SENLY CHINA",
      category: "Travel & Tour",
      logoSrc: "/brands/senly-china.png",
      href: "https://www.instagram.com/reel/DOszhdmCOWw/",
      format: "Travel feature",
    },
    {
      tag: "WESTERN SYDNEY UNI",
      category: "Education",
      logoSrc: "/brands/western-sydney.png",
      href: INSTAGRAM_URL,
      format: "Campus feature",
    },
    {
      tag: "ICAN EDUCATION",
      category: "Education",
      logoSrc: "/brands/ican.png",
      logoWide: true,
      href: INSTAGRAM_URL,
      format: "Brand lifestyle",
    },
  ],

  contentTypes: [
    {
      tag: "BRAND LIFESTYLE",
      blurb:
        "Day-in-the-life storytelling that integrates your product into a real routine.",
    },
    {
      tag: "BRAND DEMONSTRATION",
      blurb: "Honest walkthroughs and how-tos that show, not tell.",
    },
    {
      tag: "BRAND PAID AD",
      blurb:
        "Hook-first, native-feeling ads built for the FYP, not the brief deck.",
    },
    {
      tag: "TUTORIAL FEATURE",
      blurb:
        "Long-form tutorials with your product as the supporting tool, not the topic.",
    },
    {
      tag: "AI / TECH REVIEW",
      blurb:
        "Honest first-impressions of AI tools and tech products from a student-builder POV.",
    },
    {
      tag: "CAMPUS / TRAVEL FEATURE",
      blurb:
        "On-location features in Beijing, Tsinghua, or anywhere I'm filming next.",
    },
  ],

  cta: {
    headline: "Collaborate with Holly.",
    body: "Send a quick note over WhatsApp. Tell me your brand, your timeline, and the vibe you're going for. I'll reply within 48 hours.",
    buttonLabel: "Message me on WhatsApp",
  },
};

export const FOOTER = {
  tagline: "Beijing-based. Building, filming, writing.",
  contacts: [
    {
      kind: "instagram" as const,
      label: "@hollynst",
      href: INSTAGRAM_URL,
    },
    {
      kind: "tiktok" as const,
      label: "@hollynst",
      href: TIKTOK_URL,
    },
    {
      kind: "youtube" as const,
      label: "@hollynst",
      href: YOUTUBE_URL,
    },
    {
      kind: "mail" as const,
      label: "hollysinq@gmail.com",
      href: "mailto:hollysinq@gmail.com",
    },
    {
      kind: "whatsapp" as const,
      label: WHATSAPP.raw,
      href: WHATSAPP.href,
    },
    {
      kind: "linkedin" as const,
      label: "holly-natasha-txt",
      href: LINKEDIN_URL,
    },
  ],
  links: [
    { label: "Resources", href: "/ai-resources" },
    { label: "Work with me", href: "/work-with-me" },
  ],
  bottomLine: "© 2026 Holly Natasha. Built in Beijing.",
};

import { Course } from '../types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Digital Marketing Mastery 2024',
    description: 'Kuasai strategi pemasaran digital dari SEO, SEM hingga Social Media Ads untuk melejitkan bisnis Anda.',
    longDescription: 'Dalam kursus ini, Anda akan mempelajari fundamental pemasaran digital yang modern. Kami mencakup segala hal mulai dari pemahaman audiens, optimasi mesin pencari (SEO), iklan berbayar (Google Ads & Facebook Ads), hingga analitik data untuk mengukur kesuksesan kampanye Anda.',
    category: 'Digital Marketing',
    price: 450000,
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    instructor: 'Andi Pratama',
    duration: '12 Jam',
    level: 'Pemula',
    rating: 4.8,
    students: 1250,
    syllabus: [
      'Pendahuluan Digital Marketing',
      'Riset Pasar & Kompetitor',
      'SEO (Search Engine Optimization) Dasar',
      'Copywriting untuk Iklan',
      'Google Ads & Meta Ads',
      'Analisis Data & Report'
    ]
  },
  {
    id: '2',
    title: 'Menjadi Influencer Profesional',
    description: 'Panduan lengkap membangun personal branding dan konten yang menarik di Instagram dan TikTok.',
    longDescription: 'Ingin menjadi wajah di balik brand besar atau membangun audiens Anda sendiri? Kursus ini akan membongkar rahasia algoritma media sosial dan bagaimana membuat konten viral yang tetap berkualitas.',
    category: 'Influencer',
    price: 0,
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800',
    instructor: 'Siska Sari',
    duration: '5 Jam',
    level: 'Pemula',
    rating: 4.7,
    students: 3100,
    syllabus: [
      'Membangun Personal Brand',
      'Content Planning & Strategy',
      'Psikologi Audiens Media Sosial',
      'Teknik Pengambilan Gambar & Video',
      'Kolaborasi dengan Brand'
    ]
  },
  {
    id: '3',
    title: 'Sukses Menjadi Streamer Gaming',
    description: 'Teknik live streaming, setup peralatan, dan cara membangun komunitas penonton yang setia.',
    longDescription: 'Streaming lebih dari sekadar bermain game. Ini adalah tentang hiburan dan interaksi. Pelajari cara setup OBS, berinteraksi dengan chat, dan memonetisasi channel Anda.',
    category: 'Streamer',
    price: 350000,
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800',
    instructor: 'Rian Gaming',
    duration: '8 Jam',
    level: 'Menengah',
    rating: 4.9,
    students: 850,
    syllabus: [
      'Setup Hardware & Software',
      'Membangun Persona Streamer',
      'Interaksi & Engagement Penonton',
      'Manajemen Komunitas Discord',
      'Monetisasi (Donasi & Iklan)'
    ]
  },
  {
    id: '4',
    title: 'Business Analyst Fundamentals',
    description: 'Belajar menganalisis kebutuhan bisnis dan merancang solusi IT yang tepat sasaran.',
    longDescription: 'Jembatani kesenjangan antara bisnis dan teknologi. Belajar cara mendokumentasikan requirement, membuat diagram proses bisnis, dan memastikan solusi yang dibangun memberikan nilai nyata.',
    category: 'Business Analyst',
    price: 550000,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bbda1828d3d9?auto=format&fit=crop&q=80&w=800',
    instructor: 'Budi Santoso',
    duration: '15 Jam',
    level: 'Menengah',
    rating: 4.6,
    students: 600,
    syllabus: [
      'Peran Business Analyst',
      'Elisitasi Persyaratan',
      'Pemodelan Proses Bisnis (BPMN)',
      'User Story & Acceptance Criteria',
      'Software Development Life Cycle (SDLC)'
    ]
  },
  {
    id: '5',
    title: 'Data Science dengan Python',
    description: 'Dari nol hingga mahir mengolah data, visualisasi, dan machine learning menggunakan Python.',
    longDescription: 'Data adalah emas baru. Kuasai kemampuan untuk menggali insight dari data mentah. Kita akan belajar Python dari dasar hingga membangun model prediksi machine learning.',
    category: 'Data Scientist',
    price: 750000,
    imageUrl: 'https://images.unsplash.com/photo-1653564142048-d5af2cf9b50f?auto=format&fit=crop&q=80&w=800',
    instructor: 'Dr. Linda Wahyuni',
    duration: '20 Jam',
    level: 'Ahli',
    rating: 4.9,
    students: 450,
    syllabus: [
      'Dasar-dasar Python untuk Data',
      'Manipulasi Data dengan Pandas',
      'Visualisasi Data (Matplotlib & Seaborn)',
      'Statistik Dasar untuk Data Science',
      'Machine Learning: Regresi & Klasifikasi'
    ]
  },
  {
    id: '6',
    title: 'Membangun Startup dari Ide',
    description: 'Langkah demi langkah validasi ide, membangun MVP, hingga mencari pendanaan awal.',
    longDescription: 'Punya ide tapi bingung mulai dari mana? Kursus ini didesain untuk para founder. Belajar cara memvalidasi masalah di pasar sebelum menulis satu baris kode pun.',
    category: 'Startup',
    price: 0,
    imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=800',
    instructor: 'Kevin Wijaya',
    duration: '6 Jam',
    level: 'Pemula',
    rating: 4.5,
    students: 2200,
    syllabus: [
      'Mindset Seorang Founder',
      'Validasi Masalah & Market Fit',
      'Lean Canvas & Business Model',
      'Membangun MVP (Minimum Viable Product)',
      'Pitch Deck & Fundraising'
    ]
  },
  {
    id: '7',
    title: 'Seni Kerja Remote & Freelancing',
    description: 'Tips mendapatkan klien internasional dan mengelola waktu kerja dari rumah dengan produktif.',
    longDescription: 'Bekerja dari mana saja bukan lagi mimpi. Kami akan tunjukkan cara membangun profil Upwork/Fiverr yang menonjol dan bagaimana memenangkan project internasional.',
    category: 'Remote Work',
    price: 250000,
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    instructor: 'Maya Putri',
    duration: '10 Jam',
    level: 'Pemula',
    rating: 4.8,
    students: 1800,
    syllabus: [
      'Dasar-dasar Kerja Remote',
      'Personal Branding di LinkedIn',
      'Strategi Bidding di Platform Freelance',
      'Manajemen Waktu & Produktivitas',
      'Aspek Hukum & Pajak Freelancer'
    ]
  }
];

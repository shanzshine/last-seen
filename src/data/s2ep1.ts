import type { CaseData } from '../types/case';

export const S2_EP1: CaseData = {
  id: 's2-ep1-satpam',
  number: 1,
  title: 'Lobi Mati Lampu',
  subtitle: 'Episode 01 • Menara Langit — Pemadaman Pukul 23.40 WIB',
  difficulty: 'Mudah',
  ownerName: 'Reno Pratama (Unit 12A)',
  lastSeenTime: '23:48 WIB',
  briefing:
    'Reno Pratama (29), penghuni Unit 12A Apartemen Menara Langit, menghilang setelah turun ke lobi mengecek pemadaman listrik mendadak pukul 23.40 WIB. Kepala Satpam Pak Joko bersikeras CCTV lobi mati total karena korsleting—namun grup penghuni mencurigai sesuatu lewat dari basement.',
  recap: {
    title: 'Season 2 • Apartemen Menara Langit',
    points: [
      'Selamat datang di Apartemen Menara Langit—gedung 30 lantai yang tampak mewah dari luar, namun menyimpan jaringan rahasia di baliknya.',
      'Malam ini pukul 23:40 WIB, listrik lantai lobi & basement padam serentak. Satu penghuni yang turun mengecek meteran tidak pernah kembali ke unitnya.',
      'Ponsel Reno ditemukan tergeletak dekat pintu darurat basement. Bongkar siapa orang dalam di lobi yang membuka jalan malam itu!',
    ],
  },
  wallpaperGradient: 'from-slate-950 via-zinc-900 to-amber-950',
  hints: [
    'Periksa pesan terhapus di chat Pak Joko (Satpam)—kata kunci 1 kata berhubungan dengan sistem kamera pengawas.',
    'Gunakan jam terakhir Reno terlihat (format 4 digit HHMM) sebagai PIN untuk membuka Catatan darurat yang terkunci.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e1-joko',
    delayMs: 10000,
    senderName: 'Pak Joko (Satpam)',
    text: 'Mas Reno jangan lapor pengelola dulu ya, itu cuma teknisi angkut barang biasa kok.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e1-joko',
      name: 'Pak Joko (Satpam)',
      avatarInitials: 'PJ',
      avatarColor: 'bg-amber-700',
      statusText: 'terakhir dilihat 23:55',
      unreadCount: 1,
      messages: [
        {
          id: 's2e1-j1',
          senderName: 'Reno Pratama',
          senderType: 'owner',
          text: 'Pak Joko, kok cuma lantai lobi sama basement aja yang mati lampu? Di unit 12A nyala normal.',
          time: '23:41',
        },
        {
          id: 's2e1-j2',
          senderName: 'Pak Joko (Satpam)',
          senderType: 'contact',
          text: 'Iya Mas Reno, panel bawah lagi korslet. Saya di pos depan terus kok, CCTV juga otomatis mati.',
          time: '23:43',
          clueId: 's2e1-clue-alibi',
          clueLabel: 'Pak Joko mengklaim panel bawah korslet dan CCTV mati otomatis',
        },
      ],
      deletedMessages: [
        {
          id: 's2e1-jd1',
          senderName: 'Pak Joko (Satpam)',
          senderType: 'contact',
          text: 'Beres, Bos Dimas. Breaker CCTV lobi sudah saya matikan manual 15 menit. Gerbang basement B1 terbuka.',
          time: '23:36',
          clueId: 's2e1-clue-deleted',
          clueLabel: 'Pesan terhapus membuktikan Pak Joko mematikan breaker CCTV secara manual untuk kurir bernama Dimas',
        },
      ],
      recoveryKeyword: 'CCTV',
      recoveryHint: 'Singkatan 4 huruf untuk kamera pengawas gedung',
    },
    {
      id: 's2e1-grup',
      name: 'Warga Menara Langit 🏢',
      avatarInitials: 'ML',
      avatarColor: 'bg-sky-700',
      isGroup: true,
      statusText: '42 penghuni',
      messages: [
        {
          id: 's2e1-g1',
          senderName: 'Tari (Unit 08C)',
          senderType: 'contact',
          text: 'Ada yang denger suara troli besi berat masuk lewat ramp basement barusan?',
          time: '23:44',
        },
        {
          id: 's2e1-g2',
          senderName: 'Reno Pratama',
          senderType: 'owner',
          text: 'Voice Note (0:11)',
          time: '23:47',
          voiceNote: {
            duration: '0:11',
            transcript:
              '"Guys, panel listriknya nggak korslet—saklar utamanya sengaja diturunin! Pak Joko lagi ngawal kurir masukin peti hitam ke lift barang—eh dia noleh!"',
            backgroundCue: 'Suara pintu besi berdecit dan langkah cepat menuruni tangga.',
          },
          clueId: 's2e1-clue-vn',
          clueLabel: 'Voice Note 23:47 mengungkap pemadaman disengaja oleh Pak Joko untuk kurir peti hitam',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e1-p1',
      title: 'IMG_BASEMENT_GATE.jpg',
      timestamp: '23:45 WIB',
      location: 'Akses Basement B1',
      visualType: 'side-gate',
      caption: 'Foto gerbang akses barang Basement B1 yang terbuka lebar tanpa penjagaan.',
      clueId: 's2e1-clue-photo',
      clueLabel: 'Foto 23:45 memperlihatkan gerbang barang B1 sengaja dibuka lebar',
    },
  ],
  callLogs: [
    {
      id: 's2e1-c1',
      callerName: 'Dimas (Kurir Internal)',
      phoneNumber: '+62 813-5501-0218',
      type: 'incoming',
      time: '23:32 WIB',
      duration: '0:38',
      note: 'Panggilan ke pos satpam sesaat sebelum listrik lobi dipadamkan.',
    },
  ],
  files: [
    {
      id: 's2e1-f1',
      filename: 'LOG_PANEL_LISTRIK_B1.doc',
      fileType: 'doc',
      size: '48 KB',
      date: '23:37 WIB',
      content:
        'SISTEM KELISTRIKAN MENARA LANGIT\nStatus: Manual Override (Saklar Lobi & CCTV dimatikan menggunakan kunci pos satpam #JOKO-01).',
      clueId: 's2e1-clue-file',
      clueLabel: 'Log panel membuktikan listrik & CCTV dimatikan manual dengan kunci pos Pak Joko',
    },
  ],
  notes: [
    {
      id: 's2e1-n1',
      title: 'Catatan Cepat — Lobi',
      updatedAt: '23:48 WIB',
      isLocked: true,
      pinCode: '2348',
      pinHint: 'Jam terakhir Reno aktif (format 4 digit HHMM)',
      content:
        'Kalau terjadi apa-apa sama aku: Pak Joko terima amplop dari kurir bernama Dimas yang sering naik ke Lantai 18. Foto pelat & resi paketnya dipegang Salsa (resepsionis malam).',
      clueId: 's2e1-clue-note',
      clueLabel: 'Catatan darurat menyebut kurir Dimas rutin mengirim paket ke Lantai 18',
    },
  ],
  locations: [
    {
      id: 's2e1-l1',
      time: '23:40 WIB',
      place: 'Lobi Utama Menara Langit',
      address: 'Lantai Dasar • Area Resepsionis',
      note: 'Reno turun dari Unit 12A menuju panel listrik.',
    },
    {
      id: 's2e1-l2',
      time: '23:48 WIB',
      place: 'Pintu Darurat Basement B1',
      address: 'B1 • Dekat Lift Barang',
      note: 'Sinyal terakhir Reno sebelum ponselnya tertinggal.',
    },
  ],
  deductions: [
    {
      id: 's2e1-q1',
      question: 'Siapa petugas keamanan yang sengaja mematikan listrik & CCTV lobi?',
      options: [
        { id: 'a', label: 'Tari (Penghuni Unit 08C)' },
        { id: 'b', label: 'Pak Joko (Kepala Satpam Lobi)' },
        { id: 'c', label: 'Teknisi PLN' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 's2e1-q2',
      question: 'Apa tujuan utama pemadaman listrik pukul 23.40 WIB?',
      options: [
        { id: 'a', label: 'Perbaikan rutin gardu listrik' },
        { id: 'b', label: 'Meloloskan kurir (Dimas) membawa peti hitam lewat lift barang menuju Lantai 18' },
        { id: 'c', label: 'Menghemat biaya listrik apartemen' },
      ],
      correctOptionId: 'b',
    },
  ],
  epilogueSuccess:
    'TEPAT! Pak Joko langsung diamankan di pos satpam. Dari interogasi awal, ia mengaku hanya dibayar untuk membutakan CCTV agar kurir bernama Dimas bisa naik ke Lantai 18 tanpa tercatat. Namun, resepsionis malam Salsa—yang sempat memfoto resi paket Dimas—kini mendadak menghilang!',
  epiloguePartial:
    'Sebagian analisismu tepat, namun periksa kembali log panel listrik dan pesan terhapus Pak Joko untuk memastikan siapa kurir yang lolos malam itu.',
};

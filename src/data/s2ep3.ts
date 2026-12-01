import type { CaseData } from '../types/case';

export const S2_EP3: CaseData = {
  id: 's2-ep3-manajer',
  number: 3,
  title: 'Audit Menara',
  subtitle: 'Episode 03 • Menara Langit — Server Rahasia di Lantai 20',
  difficulty: 'Sulit',
  ownerName: 'Bagus Wicaksono (IT Gedung)',
  lastSeenTime: '01:36 WIB',
  briefing:
    'Bagus Wicaksono (30), teknisi IT Menara Langit, menghilang setelah menemukan server tersembunyi di ruang kontrol Lantai 20. Manajer Gedung Bu Ratna mengklaim ia sedang cuti di luar kota sejak sore—padahal akses ruang server baru saja dibuka pukul 01:28 WIB.',
  recap: {
    title: 'Lanjutan Episode 02 • Menara Langit',
    points: [
      'Dari penangkapan kurir Dimas, terungkap bahwa Manajer Gedung Bu Ratna menyewa Unit 18B secara fiktif.',
      'Malam ini teknisi IT Bagus memergoki aliran dana pemeliharaan gedung yang dialihkan ke satu penthouse di lantai puncak.',
      'Ponsel Bagus ditemukan terkunci di ruang server Lt. 20 pukul 01:36 WIB. Patahkan alibi Bu Ratna dan temukan siapa bos di Penthouse 30!',
    ],
  },
  wallpaperGradient: 'from-zinc-950 via-purple-950 to-slate-950',
  hints: [
    'Cek pesan terhapus di chat Bu Ratna—kata kunci 1 kata adalah nama lantai tertinggi di apartemen.',
    'Gunakan PIN 4 digit dari jam terakhir Bagus aktif untuk membuka Catatan darurat, lalu cek Berkas & Telepon.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e3-ratna',
    delayMs: 11000,
    senderName: 'Bu Ratna (Manajer)',
    text: 'Bagus, jangan sentuh server cadangan Lantai 20! Saya sudah di Bandung dari sore, itu urusan pemilik Penthouse.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e3-ratna',
      name: 'Bu Ratna (Manajer)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'terakhir dilihat 01:40',
      unreadCount: 1,
      messages: [
        {
          id: 's2e3-r1',
          senderName: 'Bu Ratna (Manajer)',
          senderType: 'contact',
          text: 'Bagus, saya lagi cuti ke Bandung sampai besok. Jangan masuk ruang server Lt. 20 tanpa izin saya.',
          time: '01:10',
          clueId: 's2e3-clue-alibi',
          clueLabel: 'Bu Ratna mengaku sedang di Bandung dan melarang Bagus masuk ruang server Lt. 20',
        },
        {
          id: 's2e3-r2',
          senderName: 'Bagus Wicaksono',
          senderType: 'owner',
          text: 'Bu, tagihan listrik gedung bengkak Rp 400 juta per bulan tapi lari ke server Penthouse 30!',
          time: '01:15',
        },
      ],
      deletedMessages: [
        {
          id: 's2e3-rd1',
          senderName: 'Bu Ratna (Manajer)',
          senderType: 'contact',
          text: 'Pak Victor, IT kita mengendus aliran dana Penthouse. Saya sudah naik ke Lt. 20 untuk amankan harddisk-nya.',
          time: '01:26',
          clueId: 's2e3-clue-deleted',
          clueLabel: 'Pesan terhapus membuktikan Bu Ratna ada di Lt. 20 dan melapor ke Pak Victor (Penthouse)',
        },
      ],
      recoveryKeyword: 'PENTHOUSE',
      recoveryHint: 'Sebutan unit mewah paling atas gedung (1 kata)',
    },
    {
      id: 's2e3-security',
      name: 'Sistem Keamanan Gedung',
      avatarInitials: 'SK',
      avatarColor: 'bg-zinc-700',
      statusText: 'otomatis',
      messages: [
        {
          id: 's2e3-s1',
          senderName: 'Sistem Keamanan Gedung',
          senderType: 'contact',
          text: '[ALERT] Kartu Akses MGR-RATNA-01 membuka Pintu Ruang Server Lt. 20 pukul 01:28 WIB.',
          time: '01:28',
          clueId: 's2e3-clue-access',
          clueLabel: 'Notifikasi akses 01:28 membuktikan kartu Bu Ratna membuka ruang server Lt. 20',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e3-p1',
      title: 'IMG_AUDIT_TRANSFER.jpg',
      timestamp: '01:22 WIB',
      location: 'Ruang Server Lt. 20',
      visualType: 'audit-transfer',
      caption: 'Foto laporan dana pemeliharaan gedung yang dialihkan ke rekening Victor Halim (Penthouse 30).',
      clueId: 's2e3-clue-photo',
      clueLabel: 'Foto audit menunjukkan dana gedung dialihkan ke Victor Halim di Penthouse 30',
    },
  ],
  callLogs: [
    {
      id: 's2e3-c1',
      callerName: 'Victor Halim (Penthouse 30)',
      phoneNumber: 'Private Number',
      type: 'incoming',
      time: '01:30 WIB',
      duration: '0:54',
      voicemailTranscript:
        '"Ratna, pastikan teknisi itu tidak keluar dari Lantai 20. Saya tunggu laporannya di Penthouse."',
      clueId: 's2e3-clue-call',
      clueLabel: 'Rekaman telepon 01:30 membuktikan Victor Halim memerintahkan Bu Ratna menahan Bagus di Lt. 20',
    },
  ],
  files: [
    {
      id: 's2e3-f1',
      filename: 'KONTRAK_PENTHOUSE_30.pdf',
      fileType: 'pdf',
      size: '510 KB',
      date: '01:18 WIB',
      content:
        'PENGELOLAAN MENARA LANGIT\nPemilik Mayoritas & Penthouse 30: Victor Halim.\nOtoritas Penuh: Bu Ratna (Manajer Gedung).',
    },
  ],
  notes: [
    {
      id: 's2e3-n1',
      title: 'DARURAT — SERVER LT. 20',
      updatedAt: '01:36 WIB',
      isLocked: true,
      pinCode: '0136',
      pinHint: 'Jam terakhir Bagus aktif (format 4 digit HHMM)',
      content:
        'Bu Ratna tidak di Bandung! Dia barusan masuk ruang server pakai kartu MGR-RATNA-01. Bos besarnya di Penthouse Lt. 30 bernama Victor Halim!',
      clueId: 's2e3-clue-note',
      clueLabel: 'Catatan darurat menyebut Victor Halim di Penthouse Lt. 30 sebagai bos besar',
    },
  ],
  locations: [
    {
      id: 's2e3-l1',
      time: '01:20 WIB',
      place: 'Ruang Kontrol IT — Lantai 20',
      address: 'Menara Langit • Sayap Utara',
      note: 'Lokasi terakhir Bagus sebelum akses pintu dikunci dari luar.',
    },
  ],
  alibiChallenge: {
    suspectName: 'Bu Ratna (Manajer Gedung)',
    suspectClaim:
      'Saya sedang cuti di Bandung sejak sore dan sama sekali tidak berada di Menara Langit malam ini.',
    prompt: 'Bukti mana yang paling telak membantah alibi Bu Ratna?',
    options: [
      { id: 'a', label: 'Kontrak kepemilikan Penthouse 30' },
      { id: 'b', label: 'Log akses kartu MGR-RATNA-01 membuka ruang server Lt. 20 pukul 01:28 & pesan terhapus ke Pak Victor' },
      { id: 'c', label: 'Tagihan listrik gedung yang membengkak' },
    ],
    correctOptionId: 'b',
  },
  deductions: [
    {
      id: 's2e3-q1',
      question: 'Siapa pengelola gedung yang memanipulasi dana dan menahan Bagus di Lantai 20?',
      options: [
        { id: 'a', label: 'Bu Ratna (Manajer Gedung)' },
        { id: 'b', label: 'Pak Joko (Satpam)' },
        { id: 'c', label: 'Reno Pratama' },
      ],
      correctOptionId: 'a',
    },
    {
      id: 's2e3-q2',
      question: 'Siapakah bos utama di Penthouse Lantai 30 yang memberi perintah kepada Bu Ratna?',
      options: [
        { id: 'a', label: 'Dimas (Kurir)' },
        { id: 'b', label: 'Victor Halim' },
        { id: 'c', label: 'Bagus Wicaksono' },
      ],
      correctOptionId: 'b',
    },
  ],
  epilogueSuccess:
    'TEPAT! Bu Ratna diringkus saat mencoba menghapus log server Lantai 20, dan seluruh saksi (Reno, Salsa, Bagus) berhasil ditemukan dalam kondisi selamat di ruang arsip terkunci! Kini hanya tersisa satu orang di puncak menara: Victor Halim di Penthouse Lantai 30!',
  epiloguePartial:
    'Hampir tepat, namun periksa kembali log akses MGR-RATNA-01 dan rekaman telepon di Telepon.',
};

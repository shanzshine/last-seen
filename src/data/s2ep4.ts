import type { CaseData } from '../types/case';

export const S2_EP4: CaseData = {
  id: 's2-ep4-penthouse',
  number: 4,
  title: 'Penthouse 30',
  subtitle: 'SEASON 2 FINALE • Menara Langit — Puncak Jaringan Victor Halim',
  difficulty: 'Sulit',
  ownerName: 'Victor Halim (Penthouse 30)',
  lastSeenTime: '02:55 WIB',
  briefing:
    'SEASON 2 FINALE: Setelah Pak Joko, Dimas, dan Bu Ratna tertangkap, polisi menggerebek Penthouse Lantai 30—namun Victor Halim sempat kabur meninggalkan ponsel pribadinya di meja kerja. Bongkar seluruh bukti di ponsel sang Bos Utama dan tutup jaringan Menara Langit!',
  recap: {
    title: 'SEASON 2 FINALE • Menara Langit',
    points: [
      'Tiga kaki tangan—Pak Joko (Satpam), Dimas (Kurir), dan Bu Ratna (Manajer)—sudah diamankan.',
      'Semua bukti mengarah ke satu nama di puncak menara: Victor Halim, pemilik Penthouse Lantai 30.',
      'Ponsel Victor berhasil disita pukul 02:55 WIB. Pecahkan enkripsi berkasnya, patahkan alibinya, dan hentikan pelariannya!',
    ],
  },
  wallpaperGradient: 'from-black via-red-950 to-zinc-950',
  hints: [
    'Buka Catatan terkunci dengan PIN 4 digit dari jam terakhir Victor aktif untuk mendapatkan kunci sandi arsip di Berkas.',
    'Pulihkan pesan terhapus di chat Bu Ratna dengan kata kunci 1 kata nama tempat pelabuhan/helipad, lalu cek Telepon & Browser.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e4-pilot',
    delayMs: 11000,
    senderName: 'Pilot Helikopter',
    text: 'Pak Victor, mesin sudah siap di Helipad Rooftop Lt. 31! Polisi baru masuk lobi!',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e4-ratna',
      name: 'Bu Ratna (Manajer)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'terakhir dilihat 01:32',
      messages: [
        {
          id: 's2e4-r1',
          senderName: 'Victor Halim',
          senderType: 'owner',
          text: 'Ratna, kalau ada penghuni yang ikut campur lagi, suruh Joko & Dimas bersihkan. Jangan sampai nama saya keluar.',
          time: '23:15',
          clueId: 's2e4-clue-orders',
          clueLabel: 'Victor memerintahkan Ratna mengerahkan Joko & Dimas demi melindungi namanya',
        },
      ],
      deletedMessages: [
        {
          id: 's2e4-rd1',
          senderName: 'Victor Halim',
          senderType: 'owner',
          text: 'Semua berkas fisik sudah saya bawa ke Helipad Lantai 31. Jika polisi naik, saya langsung lepas landas.',
          time: '02:50',
          clueId: 's2e4-clue-deleted',
          clueLabel: 'Pesan terhapus membuktikan Victor menyiapkan pelarian lewat Helipad Lantai 31',
        },
      ],
      recoveryKeyword: 'HELIPAD',
      recoveryHint: 'Landasan helikopter di atap gedung (1 kata)',
    },
    {
      id: 's2e4-pilot',
      name: 'Pilot Helikopter',
      avatarInitials: 'PH',
      avatarColor: 'bg-red-800',
      statusText: 'online',
      unreadCount: 1,
      messages: [
        {
          id: 's2e4-p1',
          senderName: 'Pilot Helikopter',
          senderType: 'contact',
          text: 'Pak Victor, rute udara ke Singapura sudah kami ajukan pukul 03:15 WIB dari atap Menara Langit.',
          time: '02:42',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e4-p1',
      title: 'SCAN_PENTHOUSE_LEDGER.jpg',
      timestamp: '02:35 WIB',
      location: 'Penthouse Lt. 30',
      visualType: 'audit-transfer',
      isPuzzle: true,
      caption: 'Catatan transaksi peti hitam dari Basement B1 ke Unit 18B hingga Penthouse 30.',
      clueId: 's2e4-clue-photo',
      clueLabel: 'Foto puzzle membuktikan alur penuh penyelundupan dari B1 ke 18B lalu Penthouse 30',
    },
  ],
  callLogs: [
    {
      id: 's2e4-c1',
      callerName: 'Pilot Helikopter',
      phoneNumber: '+62 811-9988-031',
      type: 'outgoing',
      time: '02:51 WIB',
      duration: '0:45',
      note: 'Victor mengonfirmasi keberangkatan darurat dari Helipad Lt. 31.',
      clueId: 's2e4-clue-call',
      clueLabel: 'Log telepon 02:51 mengonfirmasi rencana kabur Victor lewat Helipad Lt. 31',
    },
  ],
  files: [
    {
      id: 's2e4-f1',
      filename: 'ARSIP_MENARA_LANGIT.zip',
      fileType: 'zip',
      size: '3.2 MB',
      date: '02:48 WIB',
      isLocked: true,
      password: 'HALIM-30',
      passwordHint: 'Kode kunci server di Catatan Ledger Penthouse 30',
      content:
        'STRUKTUR JARINGAN MENARA LANGIT\nDalang Utama: Victor Halim (Penthouse 30)\nManajer Operasi: Bu Ratna\nKurir & Akses: Dimas & Pak Joko\nTotal Pencucian Dana: Rp 14 Miliar.',
      clueId: 's2e4-clue-file',
      clueLabel: 'Arsip terenkripsi mengunci Victor Halim sebagai bos utama jaringan Menara Langit',
    },
  ],
  notes: [
    {
      id: 's2e4-n1',
      title: 'LEDGER PENTHOUSE 30',
      updatedAt: '02:55 WIB',
      isLocked: true,
      pinCode: '0255',
      pinHint: 'Jam terakhir ponsel Victor aktif (format 4 digit HHMM)',
      content:
        'Jika pengelola gagal menahan saksi, aktifkan protokol pelarian ke Singapura via Helipad Lt. 31. Sandi arsip cadangan: HALIM-30.',
      clueId: 's2e4-clue-note',
      clueLabel: 'Catatan terenkripsi berisi sandi arsip HALIM-30 dan rencana kabur ke Singapura',
    },
  ],
  locations: [
    {
      id: 's2e4-l1',
      time: '02:40 WIB',
      place: 'Penthouse Lantai 30',
      address: 'Menara Langit • Puncak Menara',
      note: 'Posisi kerja Victor sebelum tim Satgas tiba.',
    },
    {
      id: 's2e4-l2',
      time: '02:55 WIB',
      place: 'Akses Tangga Helipad Lt. 31',
      address: 'Menara Langit • Rooftop',
      note: 'Titik terakhir sinyal ponsel sebelum disita.',
    },
  ],
  browserHistory: [
    {
      id: 's2e4-b1',
      time: '02:38 WIB',
      title: 'Izin Terbang Malam — Helipad Menara Langit',
      url: 'flight-charter.id/rooftop-31',
      snippet: 'Penerbangan privat rute Jakarta – Singapura pukul 03:15 WIB.',
    },
  ],
  alibiChallenge: {
    suspectName: 'Victor Halim (Penthouse 30)',
    suspectClaim:
      'Saya hanya pemilik unit yang tidak tahu-menahu soal operasional Bu Ratna, Dimas, maupun Pak Joko, dan saya tidak berniat kabur.',
    prompt: 'Bukti mana yang paling telak membongkar peran & pelarian Victor Halim?',
    options: [
      { id: 'a', label: 'Daftar penghuni Menara Langit lantai 12' },
      { id: 'b', label: 'Chat Victor memerintahkan Ratna mengerahkan Joko & Dimas, Arsip HALIM-30, & panggilan Helipad Lt. 31' },
      { id: 'c', label: 'Tagihan air bulanan Penthouse 30' },
    ],
    correctOptionId: 'b',
  },
  deductions: [
    {
      id: 's2e4-q1',
      question: 'Apa peran Victor Halim dalam jaringan kejahatan Apartemen Menara Langit?',
      options: [
        { id: 'a', label: 'Penghuni biasa yang dijebak' },
        { id: 'b', label: 'Dalang utama sekaligus pemilik dana pencucian Rp 14 Miliar' },
        { id: 'c', label: 'Teknisi listrik gedung' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 's2e4-q2',
      question: 'Lewat mana Victor Halim berencana melarikan diri dari Menara Langit?',
      options: [
        { id: 'a', label: 'Helipad Rooftop Lantai 31 menuju Singapura' },
        { id: 'b', label: 'Kereta api dari Stasiun Gambir' },
        { id: 'c', label: 'Mobil boks lewat Basement B1' },
      ],
      correctOptionId: 'a',
    },
  ],
  epilogueSuccess:
    'SEASON 2 SELESAI! Berkat deduksimu, tim Satgas langsung menutup akses Rooftop Lantai 31 dan menangkap Victor Halim sebelum helikopternya lepas landas! Seluruh jaringan Menara Langit—dari Pak Joko, Dimas, Bu Ratna, hingga sang Bos Utama—berhasil diringkus!',
  epiloguePartial:
    'Sebagian analisismu tepat, namun pastikan kamu membuka Catatan Ledger dan Arsip HALIM-30 untuk mengunci semua bukti Season 2.',
};

import type { CaseData } from '../types/case';

export const S2_EP2: CaseData = {
  id: 's2-ep2-kurir',
  number: 2,
  title: 'Paket Lantai 18',
  subtitle: 'Episode 02 • Menara Langit — Resi Tanpa Nama di Unit 18B',
  difficulty: 'Menengah',
  ownerName: 'Salsa Widya (Resepsionis)',
  lastSeenTime: '00:24 WIB',
  briefing:
    'Salsa Widya (23), resepsionis malam Menara Langit, menghilang usai shift malam—tak lama setelah Pak Joko tertangkap. Sebelum menghilang, Salsa sempat memfoto kartu akses kurir Dimas dan menemukan paket misterius tujuan Unit 18B.',
  recap: {
    title: 'Lanjutan Episode 01 • Menara Langit',
    points: [
      'Pak Joko telah ditahan, namun kurir bernama Dimas berhasil menghilang bersama peti hitam menuju Lantai 18.',
      'Resepsionis malam Salsa sempat memotret kartu akses internal yang dipakai Dimas di meja depan.',
      'Pukul 00:24 WIB, ponsel Salsa ditemukan di ruang paket. Lacak pergerakan Dimas dan siapa yang menunggunya di Lantai 18!',
    ],
  },
  wallpaperGradient: 'from-zinc-950 via-sky-950 to-slate-950',
  hints: [
    'Susun ulang foto rusak di Galeri untuk melihat kartu akses kurir, lalu cek Maps untuk melacak lift barang.',
    'Di chat Dimas ada pesan terhapus—kata kunci 1 kata adalah unit tujuan paketnya (huruf dan angka).',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e2-dimas',
    delayMs: 11000,
    senderName: 'Dimas (Kurir)',
    text: 'Salsa, foto resi yang tadi kamu ambil hapus sekarang juga. Itu perintah langsung dari Bu Ratna.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e2-dimas',
      name: 'Dimas (Kurir)',
      avatarInitials: 'DM',
      avatarColor: 'bg-sky-700',
      statusText: 'terakhir dilihat 00:29',
      unreadCount: 1,
      messages: [
        {
          id: 's2e2-d1',
          senderName: 'Dimas (Kurir)',
          senderType: 'contact',
          text: 'Sal, jangan catat paket yang barusan di buku tamu ya. Ini titipan rutin pengelola.',
          time: '00:08',
          clueId: 's2e2-clue-chat',
          clueLabel: 'Dimas meminta Salsa tidak mencatat paket malam di buku tamu resepsionis',
        },
        {
          id: 's2e2-d2',
          senderName: 'Salsa Widya',
          senderType: 'owner',
          text: 'Nggak bisa Mas, tadi Mas Reno udah ribut di lobi. Lagipula paketnya nggak ada nama pengirimnya.',
          time: '00:11',
        },
      ],
      deletedMessages: [
        {
          id: 's2e2-dd1',
          senderName: 'Dimas (Kurir)',
          senderType: 'contact',
          text: 'Bu Ratna, paket peti hitam sudah masuk Unit 18B. Resepsionisnya rewel, mau saya bereskan sebelum subuh?',
          time: '00:21',
          clueId: 's2e2-clue-deleted',
          clueLabel: 'Pesan terhapus Dimas menyebut Bu Ratna dan pengiriman peti hitam ke Unit 18B',
        },
      ],
      recoveryKeyword: '18B',
      recoveryHint: 'Kode unit apartemen di Lantai 18 (3 karakter)',
    },
    {
      id: 's2e2-ratna',
      name: 'Bu Ratna (Manajer Gedung)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'online',
      messages: [
        {
          id: 's2e2-r1',
          senderName: 'Bu Ratna (Manajer Gedung)',
          senderType: 'contact',
          text: 'Salsa, kalau ada kurir atas nama Dimas datang malam ini, langsung kasih akses lift barang. Tidak perlu tanya isi paketnya.',
          time: '23:20',
          clueId: 's2e2-clue-ratna',
          clueLabel: 'Bu Ratna memberi izin khusus akses lift barang untuk Dimas pukul 23:20',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e2-p1',
      title: 'IMG_KARTU_KURIR.jpg',
      timestamp: '00:14 WIB',
      location: 'Meja Resepsionis',
      visualType: 'access-card',
      isPuzzle: true,
      caption: 'Kartu akses VIP gedung yang tertinggal/terfoto saat Dimas memindai lift barang.',
      clueId: 's2e2-clue-photo',
      clueLabel: 'Foto puzzle membuktikan Dimas memakai kartu akses VIP yang diterbitkan pengelola',
    },
  ],
  callLogs: [
    {
      id: 's2e2-c1',
      callerName: 'Dimas (Kurir)',
      phoneNumber: '+62 813-5501-0218',
      type: 'missed',
      time: '00:23 WIB',
      duration: '0:00',
      voicemailTranscript:
        '"Salsa, keluar dari ruang paket sekarang. Bu Ratna cuma mau kartunya balik, jangan bikin susah."',
    },
  ],
  files: [
    {
      id: 's2e2-f1',
      filename: 'MANIFEST_UNIT_18B.pdf',
      fileType: 'pdf',
      size: '190 KB',
      date: '00:18 WIB',
      isLocked: true,
      password: '0024',
      passwordHint: 'Jam terakhir Salsa aktif (4 digit HHMM)',
      content:
        'CATATAN PENGIRIMAN KHUSUS\nKurir: Dimas\nTujuan: Unit 18B (Kosong — disewa atas nama fiktif oleh Manajer Gedung Bu Ratna untuk transit barang dari Penthouse Lt. 30).',
      clueId: 's2e2-clue-file',
      clueLabel: 'Manifest membuktikan Unit 18B disewa fiktif oleh Bu Ratna untuk transit barang Penthouse Lt. 30',
    },
  ],
  notes: [
    {
      id: 's2e2-n1',
      title: 'Shift Malam — Resepsionis',
      updatedAt: '00:20 WIB',
      isLocked: false,
      content: 'Serah terima kunci ruang paket ke shift pagi. Catat setiap kurir yang lewat lobi.',
    },
  ],
  locations: [
    {
      id: 's2e2-l1',
      time: '00:12 WIB',
      place: 'Meja Resepsionis Lobi',
      address: 'Menara Langit • Lantai 1',
      note: 'Salsa memfoto kartu akses Dimas.',
    },
    {
      id: 's2e2-l2',
      time: '00:24 WIB',
      place: 'Ruang Paket & Lift Barang',
      address: 'Menara Langit • Koridor Belakang',
      note: 'Lokasi terakhir Salsa sebelum sinyal terputus.',
      clueId: 's2e2-clue-loc',
      clueLabel: 'GPS 00:24 menunjukkan Salsa terakhir berada di koridor Lift Barang',
    },
  ],
  deductions: [
    {
      id: 's2e2-q1',
      question: 'Siapa kurir internal yang menyelundupkan peti hitam menggunakan kartu VIP?',
      options: [
        { id: 'a', label: 'Dimas (Kurir Internal)' },
        { id: 'b', label: 'Reno Pratama' },
        { id: 'c', label: 'Satpam Shift Pagi' },
      ],
      correctOptionId: 'a',
    },
    {
      id: 's2e2-q2',
      question: 'Siapa atasan yang memberi izin akses lift barang dan menyewa Unit 18B secara fiktif?',
      options: [
        { id: 'a', label: 'Bu Ratna (Manajer Gedung)' },
        { id: 'b', label: 'Tari (Unit 08C)' },
        { id: 'c', label: 'Salsa Widya' },
      ],
      correctOptionId: 'a',
    },
  ],
  epilogueSuccess:
    'TEPAT! Kurir Dimas ditangkap di area parkir barang bersama sisa resi Unit 18B. Kini jelas bahwa pengelola gedung—Bu Ratna—sendirilah yang mengatur akses gelap itu. Teknisi IT gedung bernama Bagus kabarnya baru saja menemukan sesuatu di server Lantai 20!',
  epiloguePartial:
    'Sebagian analisismu benar, tetapi pastikan kamu membuka berkas MANIFEST_UNIT_18B.pdf dan pesan terhapus Dimas.',
};

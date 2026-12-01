import type { CaseData } from '../types/case';

export const CASE_3: CaseData = {
  id: 'case-03-penumpang',
  number: 3,
  title: 'Penumpang Terakhir',
  subtitle: 'Jebakan Malam & Peniruan Identitas Korban',
  difficulty: 'Sulit',
  ownerName: 'Keisha Amanda',
  lastSeenTime: '00:52 WIB',
  briefing:
    'Keisha Amanda (24), seorang konten kreator, hilang usai menghadiri acara di Kemang tengah malam. Anehnya, HP Keisha sempat membalas chat ibunya seolah ia sudah sampai apartemen dengan selamat—padahal pagi harinya HP itu ditemukan di pinggir tol. Periksa gaya ketik, lacak Maps, dan pulihkan pesan terhapus.',
  wallpaperGradient: 'from-rose-950 via-zinc-950 to-slate-950',
  hints: [
    'Perhatikan perubahan gaya ketik Keisha di chat Mama pukul 00:48, lalu cek foto plat mobil di Galeri untuk memulihkan pesan terhapus di Nomor Tidak Dikenal.',
    'Cari tanggal ulang tahun Mama di chat untuk membuka Catatan terkunci (DDMM), dan cocokkan rute Maps pukul 00:15 WIB.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 'chat-unknown',
    delayMs: 8000,
    senderName: 'Nomor Tidak Dikenal',
    text: 'Jangan coba-coba lacak HP ini. Kami tahu kamu sedang membukanya.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 'chat-mama',
      name: 'Mama ❤️',
      avatarInitials: 'MM',
      avatarColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      statusText: 'online',
      unreadCount: 1,
      messages: [
        {
          id: 'c3-m1',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'ma happy bday ke-52 yaa maaf br sempet ngucapin tgl 12/04 kmrn sibuk bgt 😭',
          time: '18:20',
        },
        {
          id: 'c3-m2',
          senderName: 'Mama',
          senderType: 'contact',
          text: 'Makasih sayang. Nanti pulang acara Kemang kabari Mama ya kalau udah naik taksi.',
          time: '18:25',
        },
        {
          id: 'c3-m3',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'ma ak brusan naik taksi nihh, bntr lg nyampe apart kok',
          time: '23:30',
        },
        {
          id: 'c3-m4',
          senderName: 'Mama',
          senderType: 'contact',
          text: 'Kei udah sampai belum nak? Kok lama banget?',
          time: '00:40',
        },
        {
          id: 'c3-m5',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'Maaf Ma, saya sudah sampai apartemen dengan aman. Saya tidur dulu ya.',
          time: '00:48',
          clueId: 'clue3-typing-style',
          clueLabel: 'Pesan pukul 00:48 memakai gaya ketik formal ("saya", huruf kapital & titik)—diduga diketik pelaku',
        },
      ],
    },
    {
      id: 'chat-aldi',
      name: 'Aldi (Manager)',
      avatarInitials: 'AL',
      avatarColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      statusText: 'terakhir dilihat 01:10',
      unreadCount: 1,
      messages: [
        {
          id: 'c3-a1',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'di ak udh tau soal fee endorse yg km potong 40% tanpa bilang2. bsk ak mau audit sm brand nya langsung',
          time: '21:15',
          clueId: 'clue3-aldi-conflict',
          clueLabel: 'Keisha mengancam akan mengaudit Aldi karena memotong fee endorse 40%',
        },
        {
          id: 'c3-a2',
          senderName: 'Aldi (Manager)',
          senderType: 'contact',
          text: 'Kei jangan gegabah dong, bisa kita omongin baik-baik besok pagi. Hati-hati pulangnya.',
          time: '21:24',
        },
      ],
    },
    {
      id: 'chat-unknown',
      name: 'Nomor Tidak Dikenal',
      avatarInitials: '??',
      avatarColor: 'bg-zinc-700/40 text-zinc-200 border-zinc-600/40',
      statusText: 'tersembunyi',
      recoveryKeyword: '2841',
      recoveryHint: 'Masukkan 4 digit angka plat nomor mobil taksi dari Galeri.',
      messages: [
        {
          id: 'c3-u1',
          senderName: 'Nomor Tidak Dikenal',
          senderType: 'contact',
          text: 'Order #TX-904: Saya sudah menunggu di depan lobby Kemang Selatan.',
          time: '23:26',
        },
      ],
      deletedMessages: [
        {
          id: 'c3-ud1',
          senderName: 'Nomor Tidak Dikenal',
          senderType: 'contact',
          text: 'Bos, target sudah naik mobil B 2841 KJL. Saya arahkan ke tol Cikunir sesuai perintah.',
          time: '23:35',
          clueId: 'clue3-driver-plot',
          clueLabel: 'Chat terhapus membuktikan supir taksi B 2841 KJL diarahkan ke Tol Cikunir oleh "Bos"',
        },
        {
          id: 'c3-ud2',
          senderName: 'Nomor Tidak Dikenal',
          senderType: 'contact',
          text: 'HP korban sudah saya pakai buat balas chat ibunya biar nggak curiga. Saya buang HP-nya di KM 19.',
          time: '00:51',
          clueId: 'clue3-phone-dumped',
          clueLabel: 'Pelaku mengaku memalsukan balasan ke Mama dan membuang HP di KM 19',
        },
      ],
    },
  ],
  photos: [
    {
      id: 'photo3-plate',
      title: 'IMG_PLAT_TAKSI.jpg',
      timestamp: 'Kemarin • 23:29',
      location: 'Kemang Selatan',
      visualType: 'taxi-plate',
      isPuzzle: true,
      caption: 'Kebiasaan Keisha memfoto plat nomor mobil sebelum naik malam hari: B 2841 KJL.',
    },
    {
      id: 'photo3-event',
      title: 'IMG_KEMANG_LAUNCH.jpg',
      timestamp: 'Kemarin • 22:10',
      location: 'Kemang Selatan',
      visualType: 'cafe-receipt',
      caption: 'Struk & dokumentasi acara brand launch sebelum Keisha pulang.',
    },
  ],
  callLogs: [
    {
      id: 'call3-1',
      callerName: 'Ibu',
      phoneNumber: '+62 811-4402-119',
      type: 'missed',
      time: '00:48 WIB',
      duration: '0:00',
      voicemailTranscript:
        '"Nak, kok telepon Ibu nggak diangkat tapi kamu nge-chat? Ibu khawatir, tolong angkat sebentar aja..."',
    },
  ],
  files: [
    {
      id: 'file3-order',
      filename: 'RIWAYAT_ORDER_TAKSI.doc',
      fileType: 'doc',
      size: '76 KB',
      date: 'Kemarin • 23:31',
      content:
        'ORDER TAKSI MALAM\nPenjemputan: Kemang Selatan -> Apartemen Sudirman\nStatus: Dibatalkan sepihak pukul 23:33 (Keisha masuk ke taksi lain yang menunggu di pinggir jalan).',
    },
  ],
  notes: [
    {
      id: 'note3-kontrak',
      title: 'Daftar Endorse Bulan Ini',
      updatedAt: '2 hari lalu',
      isLocked: false,
      content:
        '• Brand Skincare Luminé: Rp 45.000.000\n• Kopi Senja: Rp 15.000.000\nCatatan: Aldi ngakunya cuma masuk Rp 36.000.000. Besok wajib minta rekening koran.',
    },
    {
      id: 'note3-darurat',
      title: '🔒 Firasat Buruk (Terkunci)',
      updatedAt: 'Hari ini, 00:05',
      isLocked: true,
      pinCode: '1204',
      pinHint: '4 digit (DDMM) tanggal ulang tahun Mama. Cek chat Mama.',
      content:
        'Supir taksi B 2841 KJL ini nggak lewat jalan ke apartemenku di Kuningan, malah masuk tol arah timur!\nPas aku tegur dia langsung kunci pintu dan bilang: "Ini perintah Mas Aldi biar kamu nggak macem-macem soal kontrak."\n\nTolong siapapun yang nemu HP ini, Aldi dalangnya!',
      clueId: 'clue3-secret-note',
      clueLabel: 'Catatan darurat Keisha mengungkap Aldi sebagai dalang yang menyuruh supir taksi',
    },
  ],
  locations: [
    {
      id: 'c3-loc-1',
      time: '22:45 WIB',
      place: 'Kemang Selatan — Venue Event',
      address: 'Jakarta Selatan',
      note: 'Acara brand launch selesai.',
    },
    {
      id: 'c3-loc-2',
      time: '23:32 WIB',
      place: 'Jl. TB Simatupang',
      address: 'Jakarta Selatan',
      note: 'Keisha naik taksi B 2841 KJL.',
    },
    {
      id: 'c3-loc-3',
      time: '00:15 WIB',
      place: 'Tol JORR — Arah Cikunir / Bekasi',
      address: 'Tol Lingkar Luar',
      note: 'Rute menyimpang jauh dari apartemen Keisha di Kuningan.',
      clueId: 'clue3-maps-route',
      clueLabel: 'Maps menunjukkan rute menyimpang ke Tol Cikunir pukul 00:15 WIB',
    },
    {
      id: 'c3-loc-4',
      time: '00:52 WIB',
      place: 'Rest Area KM 19 Tol Cikampek',
      address: 'Tambun, Bekasi',
      note: 'Sinyal HP terhenti setelah pelaku membuangnya.',
    },
  ],
  deductions: [
    {
      id: 'c3-q1',
      question: 'Siapa dalang utama di balik penculikan Keisha?',
      options: [
        { id: 'aldi', label: 'Aldi (Manager Keisha)' },
        { id: 'mama', label: 'Mama Keisha' },
        { id: 'brand', label: 'Pihak Brand Skincare' },
      ],
      correctOptionId: 'aldi',
    },
    {
      id: 'c3-q2',
      question: 'Apa yang membuktikan chat ke Mama pukul 00:48 bukan diketik oleh Keisha?',
      options: [
        { id: 'battery', label: 'Baterai HP tersisa 4%' },
        { id: 'typing', label: 'Gaya ketik berubah menjadi formal ("saya", kapital & titik rapi)' },
        { id: 'photo', label: 'Keisha tidak mengirim foto selfie' },
      ],
      correctOptionId: 'typing',
    },
    {
      id: 'c3-q3',
      question: 'Ke arah mana Keisha sebenarnya dibawa sebelum HP-nya dibuang di KM 19?',
      options: [
        { id: 'kuningan', label: 'Apartemen Kuningan' },
        { id: 'cikunir', label: 'Tol Lingkar Luar arah Cikunir / Bekasi' },
        { id: 'bandung', label: 'Stasiun Gambir arah Bandung' },
      ],
      correctOptionId: 'cikunir',
    },
  ],
  epilogueSuccess:
    'Berkat analisis gaya ketik, pelacakan rute Tol Cikunir, dan catatan darurat Keisha, tim siber polisi segera melacak plat B 2841 KJL melalui kamera ETLE! Supir taksi dibekuk di Bekasi, Keisha berhasil diselamatkan dari gudang penyekapan, dan Aldi ditangkap di kantornya malam itu juga.',
  epiloguePartial:
    'Laporanmu membantu polisi mencurigai rute Tol Cikunir, namun beberapa detail yang terlewat membuat proses pelacakan plat B 2841 KJL memakan waktu lebih lama sebelum Keisha akhirnya ditemukan.',
};


import type { CaseData } from '../types/case';

export const CASE_3_EN: CaseData = {
  id: 'case-03-penumpang',
  number: 3,
  title: 'The Last Passenger',
  subtitle: 'Midnight Trap & Victim Impersonation',
  difficulty: 'Sulit',
  ownerName: 'Keisha Amanda',
  lastSeenTime: '00:52 WIB',
  briefing:
    'Keisha Amanda (24), a lifestyle creator, vanished after leaving a midnight event in Kemang. Strangely, her phone replied to her mother claiming she reached her apartment safely—yet the next morning her phone was found along the highway. Analyze typing styles, trace Maps, and recover deleted chats.',
  wallpaperGradient: 'from-rose-950 via-zinc-950 to-slate-950',
  hints: [
    'Notice the sudden change in Keisha’s typing style to her Mom at 00:48, then check the license plate photo in Gallery to recover the deleted chat in Unknown Number.',
    'Find Mom’s birthday in chat to unlock the private Note (DDMM), and check the Maps route at 00:15 WIB.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 'chat-unknown',
    delayMs: 8000,
    senderName: 'Unknown Number',
    text: 'Do not try to trace this phone. We know you are reading it.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 'chat-mama',
      name: 'Mom ❤️',
      avatarInitials: 'MM',
      avatarColor: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      statusText: 'online',
      unreadCount: 1,
      messages: [
        {
          id: 'c3-m1',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'mom happy 52nd bdayyy sorry just texted u abt 12/04 been super busy 😭',
          time: '18:20',
        },
        {
          id: 'c3-m2',
          senderName: 'Mom',
          senderType: 'contact',
          text: 'Thank you sweetie. Text Mom once you get in a cab after the Kemang event.',
          time: '18:25',
        },
        {
          id: 'c3-m3',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'mom just got in the cab, almost at my apt',
          time: '23:30',
        },
        {
          id: 'c3-m4',
          senderName: 'Mom',
          senderType: 'contact',
          text: 'Kei are you home yet? Why is it taking so long?',
          time: '00:40',
        },
        {
          id: 'c3-m5',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'Apologies Mom, I have arrived safely at my apartment. I am going to sleep now.',
          time: '00:48',
          clueId: 'clue3-typing-style',
          clueLabel: 'The 00:48 message uses formal punctuation & phrasing—likely typed by the culprit',
        },
      ],
    },
    {
      id: 'chat-aldi',
      name: 'Aldi (Manager)',
      avatarInitials: 'AL',
      avatarColor: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      statusText: 'last seen 01:10',
      unreadCount: 1,
      messages: [
        {
          id: 'c3-a1',
          senderName: 'Keisha Amanda',
          senderType: 'owner',
          text: 'di i already know u took a 40% cut from my endorsement fee without telling me. tmrw im auditing directly w the brand',
          time: '21:15',
          clueId: 'clue3-aldi-conflict',
          clueLabel: 'Keisha threatened to audit Aldi for secretly skimming 40% of her endorsement fee',
        },
        {
          id: 'c3-a2',
          senderName: 'Aldi (Manager)',
          senderType: 'contact',
          text: 'Kei don’t act rashly, we can talk this out nicely tomorrow morning. Get home safe.',
          time: '21:24',
        },
      ],
    },
    {
      id: 'chat-unknown',
      name: 'Unknown Number',
      avatarInitials: '??',
      avatarColor: 'bg-zinc-700/40 text-zinc-200 border-zinc-600/40',
      statusText: 'hidden',
      recoveryKeyword: '2841',
      recoveryHint: 'Enter the 4-digit number from the taxi license plate photo in Gallery.',
      messages: [
        {
          id: 'c3-u1',
          senderName: 'Unknown Number',
          senderType: 'contact',
          text: 'Order #TX-904: I am waiting in front of the Kemang Selatan lobby.',
          time: '23:26',
        },
      ],
      deletedMessages: [
        {
          id: 'c3-ud1',
          senderName: 'Unknown Number',
          senderType: 'contact',
          text: 'Boss, target is inside car B 2841 KJL. Heading toward Cikunir toll as ordered.',
          time: '23:35',
          clueId: 'clue3-driver-plot',
          clueLabel: 'Recovered chat proves driver B 2841 KJL was ordered by "Boss" toward Cikunir Toll',
        },
        {
          id: 'c3-ud2',
          senderName: 'Unknown Number',
          senderType: 'contact',
          text: 'Used the victim’s phone to text her mom so nobody gets suspicious. Dumping the phone at KM 19.',
          time: '00:51',
          clueId: 'clue3-phone-dumped',
          clueLabel: 'Culprit admitted faking the reply to Mom and dumping the phone at KM 19',
        },
      ],
    },
  ],
  photos: [
    {
      id: 'photo3-plate',
      title: 'IMG_TAXI_PLATE.jpg',
      timestamp: 'Yesterday • 23:29',
      location: 'Kemang Selatan',
      visualType: 'taxi-plate',
      isPuzzle: true,
      caption: 'Keisha’s habit of snapping the license plate before late-night rides: B 2841 KJL.',
    },
    {
      id: 'photo3-event',
      title: 'IMG_KEMANG_LAUNCH.jpg',
      timestamp: 'Yesterday • 22:10',
      location: 'Kemang Selatan',
      visualType: 'cafe-receipt',
      caption: 'Receipt & photo from the brand launch event before heading home.',
    },
  ],
  callLogs: [
    {
      id: 'call3-1',
      callerName: 'Mom',
      phoneNumber: '+62 811-4402-119',
      type: 'missed',
      time: '00:48 WIB',
      duration: '0:00',
      voicemailTranscript:
        '"Sweetheart, why aren’t you picking up when you’re texting me? Please call Mom back for a second..."',
    },
  ],
  files: [
    {
      id: 'file3-order',
      filename: 'TAXI_BOOKING_LOG.doc',
      fileType: 'doc',
      size: '76 KB',
      date: 'Yesterday • 23:31',
      content:
        'NIGHT TAXI ORDER\nPickup: South Kemang -> Sudirman Apartment\nStatus: Canceled at 23:33 (Keisha entered a different cab waiting curbside).',
    },
  ],
  notes: [
    {
      id: 'note3-kontrak',
      title: 'Monthly Endorsements',
      updatedAt: '2 days ago',
      isLocked: false,
      content:
        '• Luminé Skincare: Rp 45,000,000\n• Kopi Senja: Rp 15,000,000\nNote: Aldi claimed only Rp 36,000,000 came in. Demanding bank statements tomorrow.',
    },
    {
      id: 'note3-darurat',
      title: '🔒 Bad Feeling (Locked)',
      updatedAt: 'Today, 00:05',
      isLocked: true,
      pinCode: '1204',
      pinHint: '4 digits (DDMM) of Mom’s birthday. Check Mom’s chat.',
      content:
        'The driver of B 2841 KJL isn’t taking the road to my apartment in Kuningan—he entered the eastbound toll!\nWhen I confronted him he locked the doors and said: "Aldi ordered this so you stay quiet about the contract."\n\nPlease whoever finds this phone, Aldi is behind it!',
      clueId: 'clue3-secret-note',
      clueLabel: 'Keisha’s emergency note exposes Aldi as the mastermind behind the driver',
    },
  ],
  locations: [
    {
      id: 'c3-loc-1',
      time: '22:45 WIB',
      place: 'Kemang Selatan — Event Venue',
      address: 'South Jakarta',
      note: 'Brand launch event ended.',
    },
    {
      id: 'c3-loc-2',
      time: '23:32 WIB',
      place: 'Jl. TB Simatupang',
      address: 'South Jakarta',
      note: 'Keisha boarded taxi B 2841 KJL.',
    },
    {
      id: 'c3-loc-3',
      time: '00:15 WIB',
      place: 'JORR Toll — Toward Cikunir / Bekasi',
      address: 'Outer Ring Toll',
      note: 'Route deviated far from Keisha’s apartment in Kuningan.',
      clueId: 'clue3-maps-route',
      clueLabel: 'Maps shows the vehicle deviating toward Cikunir Toll at 00:15 WIB',
    },
    {
      id: 'c3-loc-4',
      time: '00:52 WIB',
      place: 'Rest Area KM 19 Cikampek Toll',
      address: 'Bekasi',
      note: 'Phone signal stopped after the culprit dumped it.',
    },
  ],
  deductions: [
    {
      id: 'c3-q1',
      question: 'Who is the mastermind behind Keisha’s kidnapping?',
      options: [
        { id: 'aldi', label: 'Aldi (Keisha’s Manager)' },
        { id: 'mama', label: 'Keisha’s Mom' },
        { id: 'brand', label: 'Skincare Brand Team' },
      ],
      correctOptionId: 'aldi',
    },
    {
      id: 'c3-q2',
      question: 'What proves the 00:48 text to Mom was not typed by Keisha?',
      options: [
        { id: 'battery', label: 'Phone battery was at 4%' },
        { id: 'typing', label: 'Typing style switched to formal ("Apologies", proper capitalization & periods)' },
        { id: 'photo', label: 'Keisha did not send a selfie' },
      ],
      correctOptionId: 'typing',
    },
    {
      id: 'c3-q3',
      question: 'Where was Keisha actually taken before her phone was dumped at KM 19?',
      options: [
        { id: 'kuningan', label: 'Kuningan Apartment' },
        { id: 'cikunir', label: 'Outer Ring Toll toward Cikunir / Bekasi' },
        { id: 'bandung', label: 'Gambir Station toward Bandung' },
      ],
      correctOptionId: 'cikunir',
    },
  ],
  epilogueSuccess:
    'Thanks to your typing-style analysis, Cikunir Toll tracking, and Keisha’s emergency note, cyber police immediately traced plate B 2841 KJL via toll cameras! The driver was intercepted in Bekasi, Keisha was rescued safely, and Aldi was arrested at his office that same night.',
  epiloguePartial:
    'Your report pointed police toward Cikunir Toll, though missed details delayed the license plate trace for B 2841 KJL before Keisha was finally found.',
};


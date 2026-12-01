import type { CaseData } from '../types/case';

export const S2_EP2_EN: CaseData = {
  id: 's2-ep2-kurir',
  number: 2,
  title: '18th Floor Parcel',
  subtitle: 'Episode 02 • Menara Langit — Anonymous Slip for Unit 18B',
  difficulty: 'Menengah',
  ownerName: 'Salsa Widya (Receptionist)',
  lastSeenTime: '00:24 WIB',
  briefing:
    'Night receptionist Salsa Widya (23) vanished shortly after Pak Joko’s arrest. Before disappearing, she photographed courier Dimas’s access card and flagged an unlogged black crate heading to Unit 18B.',
  recap: {
    title: 'Continued from Episode 01 • Menara Langit',
    points: [
      'Pak Joko is in custody, but courier Dimas slipped past the lobby toward the 18th floor with a black crate.',
      'Night receptionist Salsa managed to snap a photo of the VIP access card Dimas used at the front desk.',
      'At 00:24 WIB, Salsa’s phone was found in the parcel room. Track Dimas and whoever is waiting on Floor 18!',
    ],
  },
  wallpaperGradient: 'from-zinc-950 via-sky-950 to-slate-950',
  hints: [
    'Solve the damaged photo puzzle in Gallery to inspect the courier’s VIP card, and check Maps for the freight elevator.',
    'There is a deleted message in Dimas’s chat—the 3-character keyword is the destination unit on Floor 18.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e2-dimas',
    delayMs: 11000,
    senderName: 'Dimas (Courier)',
    text: 'Salsa, delete the photo of that slip right now. Direct orders from Bu Ratna.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e2-dimas',
      name: 'Dimas (Courier)',
      avatarInitials: 'DM',
      avatarColor: 'bg-sky-700',
      statusText: 'last seen 00:29',
      unreadCount: 1,
      messages: [
        {
          id: 's2e2-d1',
          senderName: 'Dimas (Courier)',
          senderType: 'contact',
          text: 'Sal, don’t log tonight’s parcel in the front-desk ledger. Management cleared it.',
          time: '00:08',
          clueId: 's2e2-clue-chat',
          clueLabel: 'Dimas told Salsa not to log the midnight parcel in the guestbook',
        },
        {
          id: 's2e2-d2',
          senderName: 'Salsa Widya',
          senderType: 'owner',
          text: 'I can’t do that, Reno already raised an alarm. Plus there’s no sender name on it.',
          time: '00:11',
        },
      ],
      deletedMessages: [
        {
          id: 's2e2-dd1',
          senderName: 'Dimas (Courier)',
          senderType: 'contact',
          text: 'Bu Ratna, the black crate is inside Unit 18B. The receptionist is snooping—want me to handle her before dawn?',
          time: '00:21',
          clueId: 's2e2-clue-deleted',
          clueLabel: 'Dimas’s deleted chat names Bu Ratna and confirms Unit 18B delivery',
        },
      ],
      recoveryKeyword: '18B',
      recoveryHint: '3-character apartment unit code on the 18th floor',
    },
    {
      id: 's2e2-ratna',
      name: 'Bu Ratna (Building Manager)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'online',
      messages: [
        {
          id: 's2e2-r1',
          senderName: 'Bu Ratna (Building Manager)',
          senderType: 'contact',
          text: 'Salsa, when courier Dimas arrives tonight, grant freight elevator access immediately. Do not ask about the contents.',
          time: '23:20',
          clueId: 's2e2-clue-ratna',
          clueLabel: 'Bu Ratna ordered Salsa to grant Dimas unlogged freight access at 23:20',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e2-p1',
      title: 'IMG_COURIER_CARD.jpg',
      timestamp: '00:14 WIB',
      location: 'Front Desk',
      visualType: 'access-card',
      isPuzzle: true,
      caption: 'VIP building access card captured on camera when Dimas scanned the freight lift.',
      clueId: 's2e2-clue-photo',
      clueLabel: 'Restored puzzle photo proves Dimas used a management-issued VIP card',
    },
  ],
  callLogs: [
    {
      id: 's2e2-c1',
      callerName: 'Dimas (Courier)',
      phoneNumber: '+62 813-5501-0218',
      type: 'missed',
      time: '00:23 WIB',
      duration: '0:00',
      voicemailTranscript:
        '"Salsa, step out of the parcel room now. Bu Ratna just wants the card back—don’t make this hard."',
    },
  ],
  files: [
    {
      id: 's2e2-f1',
      filename: 'UNIT_18B_MANIFEST.pdf',
      fileType: 'pdf',
      size: '190 KB',
      date: '00:18 WIB',
      isLocked: true,
      password: '0024',
      passwordHint: 'Salsa’s last active time (4-digit HHMM)',
      content:
        'SPECIAL DELIVERY LOG\nCourier: Dimas\nDestination: Unit 18B (Vacant — leased under a shell name by Building Manager Bu Ratna for Penthouse 30F transit).',
      clueId: 's2e2-clue-file',
      clueLabel: 'Manifest proves Unit 18B is a shell transit unit leased by Bu Ratna for Penthouse 30F',
    },
  ],
  notes: [
    {
      id: 's2e2-n1',
      title: 'Night Shift — Front Desk',
      updatedAt: '00:20 WIB',
      isLocked: false,
      content: 'Hand over parcel room keys to morning shift. Log every courier passing the lobby.',
    },
  ],
  locations: [
    {
      id: 's2e2-l1',
      time: '00:12 WIB',
      place: 'Lobby Front Desk',
      address: 'Menara Langit • 1st Floor',
      note: 'Salsa photographed Dimas’s access card.',
    },
    {
      id: 's2e2-l2',
      time: '00:24 WIB',
      place: 'Parcel Room & Freight Lift',
      address: 'Menara Langit • Service Corridor',
      note: 'Salsa’s last GPS location before signal loss.',
      clueId: 's2e2-clue-loc',
      clueLabel: '00:24 GPS shows Salsa was last at the Freight Elevator service corridor',
    },
  ],
  deductions: [
    {
      id: 's2e2-q1',
      question: 'Which internal courier smuggled the black crate using a VIP card?',
      options: [
        { id: 'a', label: 'Dimas (Internal Courier)' },
        { id: 'b', label: 'Reno Pratama' },
        { id: 'c', label: 'Morning Shift Guard' },
      ],
      correctOptionId: 'a',
    },
    {
      id: 's2e2-q2',
      question: 'Who authorized freight access and leased Unit 18B under a shell name?',
      options: [
        { id: 'a', label: 'Bu Ratna (Building Manager)' },
        { id: 'b', label: 'Tari (Unit 08C)' },
        { id: 'c', label: 'Salsa Widya' },
      ],
      correctOptionId: 'a',
    },
  ],
  epilogueSuccess:
    'ACCURATE! Courier Dimas was arrested in the service garage with Unit 18B’s remaining slips. It is now clear Building Manager Bu Ratna orchestrated the covert access. Meanwhile, building IT technician Bagus just uncovered something inside the 20th-floor server room!',
  epiloguePartial:
    'Partially correct, but make sure to unlock UNIT_18B_MANIFEST.pdf and recover Dimas’s deleted message.',
};

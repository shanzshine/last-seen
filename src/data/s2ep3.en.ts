import type { CaseData } from '../types/case';

export const S2_EP3_EN: CaseData = {
  id: 's2-ep3-manajer',
  number: 3,
  title: 'Tower Audit',
  subtitle: 'Episode 03 • Menara Langit — Hidden Server on the 20th Floor',
  difficulty: 'Sulit',
  ownerName: 'Bagus Wicaksono (Building IT)',
  lastSeenTime: '01:36 WIB',
  briefing:
    'Building IT technician Bagus Wicaksono (30) vanished after discovering a hidden server on the 20th floor. Building Manager Bu Ratna claims she has been out of town in Bandung since afternoon—yet the server door was just unlocked at 01:28 WIB.',
  recap: {
    title: 'Continued from Episode 02 • Menara Langit',
    points: [
      'Courier Dimas’s arrest revealed that Building Manager Bu Ratna leased Unit 18B under a shell name.',
      'Tonight, IT tech Bagus spotted building maintenance funds being siphoned straight to a top-floor penthouse.',
      'Bagus’s phone was found locked in the 20F server room at 01:36 WIB. Break Bu Ratna’s alibi and unmask the boss in Penthouse 30!',
    ],
  },
  wallpaperGradient: 'from-zinc-950 via-purple-950 to-slate-950',
  hints: [
    'Check the deleted message in Bu Ratna’s chat—the 1-word keyword is the name of the top luxury floor.',
    'Use Bagus’s last active time (4-digit HHMM) to unlock the emergency Note, then check Files & Calls.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e3-ratna',
    delayMs: 11000,
    senderName: 'Bu Ratna (Manager)',
    text: 'Bagus, do not touch the 20F backup server! I’ve been in Bandung since afternoon—that’s Penthouse business.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e3-ratna',
      name: 'Bu Ratna (Manager)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'last seen 01:40',
      unreadCount: 1,
      messages: [
        {
          id: 's2e3-r1',
          senderName: 'Bu Ratna (Manager)',
          senderType: 'contact',
          text: 'Bagus, I’m on leave in Bandung until tomorrow. Do not enter the 20F server room without my permission.',
          time: '01:10',
          clueId: 's2e3-clue-alibi',
          clueLabel: 'Bu Ratna claims to be in Bandung and forbids Bagus from entering 20F server room',
        },
        {
          id: 's2e3-r2',
          senderName: 'Bagus Wicaksono',
          senderType: 'owner',
          text: 'Ma’am, the building power bill spiked by Rp 400M a month—and it’s routing to Penthouse 30!',
          time: '01:15',
        },
      ],
      deletedMessages: [
        {
          id: 's2e3-rd1',
          senderName: 'Bu Ratna (Manager)',
          senderType: 'contact',
          text: 'Pak Victor, our IT guy sniffed out the Penthouse transfers. I’m heading up to 20F to wipe the drives.',
          time: '01:26',
          clueId: 's2e3-clue-deleted',
          clueLabel: 'Deleted message proves Bu Ratna is on 20F and reports to Pak Victor (Penthouse)',
        },
      ],
      recoveryKeyword: 'PENTHOUSE',
      recoveryHint: '1-word term for the luxury unit on the top floor',
    },
    {
      id: 's2e3-security',
      name: 'Building Security System',
      avatarInitials: 'SK',
      avatarColor: 'bg-zinc-700',
      statusText: 'automated',
      messages: [
        {
          id: 's2e3-s1',
          senderName: 'Building Security System',
          senderType: 'contact',
          text: '[ALERT] Keycard MGR-RATNA-01 unlocked 20F Server Room Door at 01:28 WIB.',
          time: '01:28',
          clueId: 's2e3-clue-access',
          clueLabel: '01:28 security log proves Bu Ratna’s keycard opened the 20F server room',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e3-p1',
      title: 'IMG_AUDIT_TRANSFER.jpg',
      timestamp: '01:22 WIB',
      location: '20F Server Room',
      visualType: 'audit-transfer',
      caption: 'Audit report showing building funds diverted to Victor Halim (Penthouse 30).',
      clueId: 's2e3-clue-photo',
      clueLabel: 'Audit photo shows building funds diverted to Victor Halim in Penthouse 30',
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
        '"Ratna, make sure that technician doesn’t leave the 20th floor. Report back to me in the Penthouse."',
      clueId: 's2e3-clue-call',
      clueLabel: '01:30 call proves Victor Halim ordered Bu Ratna to detain Bagus on 20F',
    },
  ],
  files: [
    {
      id: 's2e3-f1',
      filename: 'PENTHOUSE_30_CONTRACT.pdf',
      fileType: 'pdf',
      size: '510 KB',
      date: '01:18 WIB',
      content:
        'MENARA LANGIT MANAGEMENT\nMajority Owner & Penthouse 30: Victor Halim.\nOperations Lead: Bu Ratna (Building Manager).',
    },
  ],
  notes: [
    {
      id: 's2e3-n1',
      title: 'EMERGENCY — 20F SERVER',
      updatedAt: '01:36 WIB',
      isLocked: true,
      pinCode: '0136',
      pinHint: 'Bagus’s last active time (4-digit HHMM)',
      content:
        'Bu Ratna is NOT in Bandung! She just entered the server room with MGR-RATNA-01. The boss in Penthouse 30F is Victor Halim!',
      clueId: 's2e3-clue-note',
      clueLabel: 'Emergency note names Victor Halim in Penthouse 30F as the top boss',
    },
  ],
  locations: [
    {
      id: 's2e3-l1',
      time: '01:20 WIB',
      place: 'IT Control Room — 20th Floor',
      address: 'Menara Langit • North Wing',
      note: 'Bagus’s last location before the door was locked from outside.',
    },
  ],
  alibiChallenge: {
    suspectName: 'Bu Ratna (Building Manager)',
    suspectClaim:
      'I have been on leave in Bandung since afternoon and was nowhere near Menara Langit tonight.',
    prompt: 'Which evidence decisively shatters Bu Ratna’s alibi?',
    options: [
      { id: 'a', label: 'Penthouse 30 ownership contract' },
      { id: 'b', label: 'Keycard log MGR-RATNA-01 opening 20F server room at 01:28 & deleted message to Pak Victor' },
      { id: 'c', label: 'The spiked building electricity bill' },
    ],
    correctOptionId: 'b',
  },
  deductions: [
    {
      id: 's2e3-q1',
      question: 'Which building manager diverted funds and trapped Bagus on the 20th floor?',
      options: [
        { id: 'a', label: 'Bu Ratna (Building Manager)' },
        { id: 'b', label: 'Pak Joko (Guard)' },
        { id: 'c', label: 'Reno Pratama' },
      ],
      correctOptionId: 'a',
    },
    {
      id: 's2e3-q2',
      question: 'Who is the boss in Penthouse 30F giving orders to Bu Ratna?',
      options: [
        { id: 'a', label: 'Dimas (Courier)' },
        { id: 'b', label: 'Victor Halim' },
        { id: 'c', label: 'Bagus Wicaksono' },
      ],
      correctOptionId: 'b',
    },
  ],
  epilogueSuccess:
    'ACCURATE! Bu Ratna was caught trying to wipe the 20th-floor server, and all three missing witnesses (Reno, Salsa, Bagus) were rescued safely from a locked archive room! Now only one target remains at the top of the tower: Victor Halim in Penthouse 30!',
  epiloguePartial:
    'Almost there, but re-check the MGR-RATNA-01 access log and the recorded voicemail in Calls.',
};

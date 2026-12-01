import type { CaseData } from '../types/case';

export const S2_EP4_EN: CaseData = {
  id: 's2-ep4-penthouse',
  number: 4,
  title: 'Penthouse 30',
  subtitle: 'SEASON 2 FINALE • Menara Langit — Top of Victor Halim’s Network',
  difficulty: 'Sulit',
  ownerName: 'Victor Halim (Penthouse 30)',
  lastSeenTime: '02:55 WIB',
  briefing:
    'SEASON 2 FINALE: With Pak Joko, Dimas, and Bu Ratna in custody, police raided Penthouse 30F—only to find Victor Halim fleeing and leaving his personal phone behind. Crack the Boss’s encrypted files, shatter his alibi, and shut down Menara Langit for good!',
  recap: {
    title: 'SEASON 2 FINALE • Menara Langit',
    points: [
      'Three accomplices—Pak Joko (Guard), Dimas (Courier), and Bu Ratna (Manager)—have been arrested.',
      'Every trail leads straight to the top of the tower: Victor Halim, owner of Penthouse 30F.',
      'Victor’s phone was seized at 02:55 WIB. Unlock his files, break his alibi, and stop his escape!',
    ],
  },
  wallpaperGradient: 'from-black via-red-950 to-zinc-950',
  hints: [
    'Unlock the Penthouse Ledger Note using Victor’s last active time (4-digit HHMM) to get the archive password in Files.',
    'Recover the deleted message in Bu Ratna’s chat using the 1-word rooftop landing pad keyword, then check Calls & Browser.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e4-pilot',
    delayMs: 11000,
    senderName: 'Helicopter Pilot',
    text: 'Pak Victor, engines are spooling on the 31F Rooftop Helipad! Police just entered the lobby!',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e4-ratna',
      name: 'Bu Ratna (Manager)',
      avatarInitials: 'RN',
      avatarColor: 'bg-purple-700',
      statusText: 'last seen 01:32',
      messages: [
        {
          id: 's2e4-r1',
          senderName: 'Victor Halim',
          senderType: 'owner',
          text: 'Ratna, if any resident interferes again, have Joko and Dimas clean it up. Keep my name out of it.',
          time: '23:15',
          clueId: 's2e4-clue-orders',
          clueLabel: 'Victor ordered Ratna to deploy Joko & Dimas while keeping his name hidden',
        },
      ],
      deletedMessages: [
        {
          id: 's2e4-rd1',
          senderName: 'Victor Halim',
          senderType: 'owner',
          text: 'I have the physical ledgers at the 31F Helipad. If police come up, I’m taking off immediately.',
          time: '02:50',
          clueId: 's2e4-clue-deleted',
          clueLabel: 'Deleted message proves Victor staged his escape via the 31F Helipad',
        },
      ],
      recoveryKeyword: 'HELIPAD',
      recoveryHint: '1-word rooftop landing pad for helicopters',
    },
    {
      id: 's2e4-pilot',
      name: 'Helicopter Pilot',
      avatarInitials: 'PH',
      avatarColor: 'bg-red-800',
      statusText: 'online',
      unreadCount: 1,
      messages: [
        {
          id: 's2e4-p1',
          senderName: 'Helicopter Pilot',
          senderType: 'contact',
          text: 'Pak Victor, flight clearance to Singapore is filed for 03:15 WIB from Menara Langit’s roof.',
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
      location: 'Penthouse 30F',
      visualType: 'audit-transfer',
      isPuzzle: true,
      caption: 'Transaction ledger tracing black crates from Basement B1 to Unit 18B and Penthouse 30.',
      clueId: 's2e4-clue-photo',
      clueLabel: 'Restored puzzle photo traces smuggling from B1 to 18B to Penthouse 30',
    },
  ],
  callLogs: [
    {
      id: 's2e4-c1',
      callerName: 'Helicopter Pilot',
      phoneNumber: '+62 811-9988-031',
      type: 'outgoing',
      time: '02:51 WIB',
      duration: '0:45',
      note: 'Victor confirmed emergency takeoff from the 31F Helipad.',
      clueId: 's2e4-clue-call',
      clueLabel: '02:51 call confirms Victor’s emergency takeoff from the 31F Helipad',
    },
  ],
  files: [
    {
      id: 's2e4-f1',
      filename: 'MENARA_LANGIT_ARCHIVE.zip',
      fileType: 'zip',
      size: '3.2 MB',
      date: '02:48 WIB',
      isLocked: true,
      password: 'HALIM-30',
      passwordHint: 'Server key written inside the Penthouse 30 Ledger Note',
      content:
        'MENARA LANGIT NETWORK\nMastermind: Victor Halim (Penthouse 30)\nOperations: Bu Ratna\nLogistics & Access: Dimas & Pak Joko\nTotal Laundered: Rp 14 Billion.',
      clueId: 's2e4-clue-file',
      clueLabel: 'Encrypted archive locks Victor Halim as mastermind of the Menara Langit network',
    },
  ],
  notes: [
    {
      id: 's2e4-n1',
      title: 'PENTHOUSE 30 LEDGER',
      updatedAt: '02:55 WIB',
      isLocked: true,
      pinCode: '0255',
      pinHint: 'Victor’s last active time (4-digit HHMM)',
      content:
        'If management fails to contain witnesses, trigger escape protocol to Singapore via 31F Helipad. Backup archive key: HALIM-30.',
      clueId: 's2e4-clue-note',
      clueLabel: 'Locked note reveals archive key HALIM-30 and Singapore escape plan',
    },
  ],
  locations: [
    {
      id: 's2e4-l1',
      time: '02:40 WIB',
      place: 'Penthouse 30th Floor',
      address: 'Menara Langit • Summit',
      note: 'Victor’s study before Task Force arrived.',
    },
    {
      id: 's2e4-l2',
      time: '02:55 WIB',
      place: '31F Helipad Stairwell',
      address: 'Menara Langit • Rooftop',
      note: 'Last GPS ping before phone seizure.',
    },
  ],
  browserHistory: [
    {
      id: 's2e4-b1',
      time: '02:38 WIB',
      title: 'Night Flight Clearance — Menara Langit Helipad',
      url: 'flight-charter.id/rooftop-31',
      snippet: 'Private charter Jakarta – Singapore departing 03:15 WIB.',
    },
  ],
  alibiChallenge: {
    suspectName: 'Victor Halim (Penthouse 30)',
    suspectClaim:
      'I am just a unit owner who had no idea what Bu Ratna, Dimas, or Pak Joko were doing, and I was not trying to flee.',
    prompt: 'Which evidence decisively proves Victor Halim’s guilt and escape attempt?',
    options: [
      { id: 'a', label: '12th-floor resident directory' },
      { id: 'b', label: 'Chat ordering Ratna to use Joko & Dimas, HALIM-30 archive, & 31F Helipad call' },
      { id: 'c', label: 'Monthly water bill for Penthouse 30' },
    ],
    correctOptionId: 'b',
  },
  deductions: [
    {
      id: 's2e4-q1',
      question: 'What was Victor Halim’s role in the Menara Langit syndicate?',
      options: [
        { id: 'a', label: 'An innocent resident framed by staff' },
        { id: 'b', label: 'The mastermind behind the Rp 14 Billion laundering network' },
        { id: 'c', label: 'Building electrical technician' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 's2e4-q2',
      question: 'How did Victor Halim plan to escape Menara Langit?',
      options: [
        { id: 'a', label: '31F Rooftop Helipad bound for Singapore' },
        { id: 'b', label: 'Train from Gambir Station' },
        { id: 'c', label: 'Box truck through Basement B1' },
      ],
      correctOptionId: 'a',
    },
  ],
  epilogueSuccess:
    'SEASON 2 COMPLETE! Thanks to your deduction, Task Force units sealed the 31st-floor rooftop and arrested Victor Halim before his helicopter could lift off! The entire Menara Langit network—from Pak Joko, Dimas, and Bu Ratna to the Boss himself—is behind bars!',
  epiloguePartial:
    'Partially right, though you should unlock the Penthouse Ledger Note and HALIM-30 archive to seal every Season 2 clue.',
};

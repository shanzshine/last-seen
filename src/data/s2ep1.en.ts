import type { CaseData } from '../types/case';

export const S2_EP1_EN: CaseData = {
  id: 's2-ep1-satpam',
  number: 1,
  title: 'Blackout Lobby',
  subtitle: 'Episode 01 • Menara Langit — Power Outage at 23:40 WIB',
  difficulty: 'Mudah',
  ownerName: 'Reno Pratama (Unit 12A)',
  lastSeenTime: '23:48 WIB',
  briefing:
    'Reno Pratama (29), resident of Unit 12A at Menara Langit Apartments, vanished after heading down to check a sudden lobby blackout at 23:40 WIB. Head Guard Pak Joko insists the CCTV died from a short circuit—yet residents heard heavy cargo moving through the basement.',
  recap: {
    title: 'Season 2 • Menara Langit Apartments',
    points: [
      'Welcome to Menara Langit—a 30-story luxury tower hiding a covert internal network behind its sleek facade.',
      'Tonight at 23:40 WIB, power in the lobby and basement cut out simultaneously. One resident who went down to check never returned.',
      'Reno’s phone was found near the basement fire exit. Uncover who on the inside cleared the path tonight!',
    ],
  },
  wallpaperGradient: 'from-slate-950 via-zinc-900 to-amber-950',
  hints: [
    'Check the deleted message in Pak Joko (Guard)’s chat—the 4-letter keyword refers to the security camera system.',
    'Use Reno’s last seen time (4-digit HHMM format) as the PIN to unlock the emergency Note.',
  ],
  totalClues: 6,
  liveAlert: {
    threadId: 's2e1-joko',
    delayMs: 10000,
    senderName: 'Pak Joko (Guard)',
    text: 'Mas Reno, please don’t report this to management yet—it’s just routine maintenance.',
    time: 'LIVE',
  },
  chats: [
    {
      id: 's2e1-joko',
      name: 'Pak Joko (Guard)',
      avatarInitials: 'PJ',
      avatarColor: 'bg-amber-700',
      statusText: 'last seen 23:55',
      unreadCount: 1,
      messages: [
        {
          id: 's2e1-j1',
          senderName: 'Reno Pratama',
          senderType: 'owner',
          text: 'Pak Joko, why did only the lobby and basement lose power? Unit 12A still has electricity.',
          time: '23:41',
        },
        {
          id: 's2e1-j2',
          senderName: 'Pak Joko (Guard)',
          senderType: 'contact',
          text: 'Lower breaker shorted out, Mas Reno. I’m at the front desk—the CCTV went down automatically too.',
          time: '23:43',
          clueId: 's2e1-clue-alibi',
          clueLabel: 'Pak Joko claims a short circuit killed the lobby power and CCTV automatically',
        },
      ],
      deletedMessages: [
        {
          id: 's2e1-jd1',
          senderName: 'Pak Joko (Guard)',
          senderType: 'contact',
          text: 'All clear, Dimas. I flipped the lobby CCTV breaker off for 15 minutes. Basement B1 gate is open.',
          time: '23:36',
          clueId: 's2e1-clue-deleted',
          clueLabel: 'Deleted message proves Pak Joko manually disabled CCTV for a courier named Dimas',
        },
      ],
      recoveryKeyword: 'CCTV',
      recoveryHint: '4-letter abbreviation for security cameras',
    },
    {
      id: 's2e1-grup',
      name: 'Menara Langit Residents 🏢',
      avatarInitials: 'ML',
      avatarColor: 'bg-sky-700',
      isGroup: true,
      statusText: '42 residents',
      messages: [
        {
          id: 's2e1-g1',
          senderName: 'Tari (Unit 08C)',
          senderType: 'contact',
          text: 'Did anyone else hear a heavy metal cart rolling through the basement ramp just now?',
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
              '"Guys, it’s not a short circuit—the main switch was pulled! Pak Joko is escorting a courier with a black crate into the freight elevator—wait, he saw me!"',
            backgroundCue: 'Heavy steel door creaking and hurried footsteps down stairs.',
          },
          clueId: 's2e1-clue-vn',
          clueLabel: '0:11 Voice Note reveals Pak Joko staged the blackout for a courier with a black crate',
        },
      ],
    },
  ],
  photos: [
    {
      id: 's2e1-p1',
      title: 'IMG_BASEMENT_GATE.jpg',
      timestamp: '23:45 WIB',
      location: 'Basement B1 Service Gate',
      visualType: 'side-gate',
      caption: 'Basement B1 service gate left wide open with no security present.',
      clueId: 's2e1-clue-photo',
      clueLabel: '23:45 photo shows the B1 service gate deliberately left wide open',
    },
  ],
  callLogs: [
    {
      id: 's2e1-c1',
      callerName: 'Dimas (Internal Courier)',
      phoneNumber: '+62 813-5501-0218',
      type: 'incoming',
      time: '23:32 WIB',
      duration: '0:38',
      note: 'Call to the guard desk minutes before the lobby power went out.',
    },
  ],
  files: [
    {
      id: 's2e1-f1',
      filename: 'B1_POWER_PANEL_LOG.doc',
      fileType: 'doc',
      size: '48 KB',
      date: '23:37 WIB',
      content:
        'MENARA LANGIT ELECTRICAL SYSTEM\nStatus: Manual Override (Lobby & CCTV breakers switched off using Guard Key #JOKO-01).',
      clueId: 's2e1-clue-file',
      clueLabel: 'Panel log proves power & CCTV were manually shut off with Pak Joko’s guard key',
    },
  ],
  notes: [
    {
      id: 's2e1-n1',
      title: 'Quick Note — Lobby',
      updatedAt: '23:48 WIB',
      isLocked: true,
      pinCode: '2348',
      pinHint: 'Reno’s last active time (4-digit HHMM format)',
      content:
        'If anything happens to me: Pak Joko took an envelope from a courier named Dimas who keeps delivering to the 18th floor. Salsa (night receptionist) snapped the parcel slip.',
      clueId: 's2e1-clue-note',
      clueLabel: 'Locked note reveals courier Dimas regularly delivers to the 18th floor',
    },
  ],
  locations: [
    {
      id: 's2e1-l1',
      time: '23:40 WIB',
      place: 'Menara Langit Main Lobby',
      address: 'Ground Floor • Front Desk',
      note: 'Reno came down from Unit 12A to inspect the breaker panel.',
    },
    {
      id: 's2e1-l2',
      time: '23:48 WIB',
      place: 'Basement B1 Fire Exit',
      address: 'B1 • Near Freight Elevator',
      note: 'Reno’s last GPS ping before his phone was dropped.',
    },
  ],
  deductions: [
    {
      id: 's2e1-q1',
      question: 'Which security officer deliberately cut the lobby power and CCTV?',
      options: [
        { id: 'a', label: 'Tari (Unit 08C Resident)' },
        { id: 'b', label: 'Pak Joko (Head Lobby Guard)' },
        { id: 'c', label: 'City Power Technician' },
      ],
      correctOptionId: 'b',
    },
    {
      id: 's2e1-q2',
      question: 'Why was the power cut at 23:40 WIB?',
      options: [
        { id: 'a', label: 'Routine transformer maintenance' },
        { id: 'b', label: 'To sneak courier Dimas and a black crate up the freight elevator to Floor 18' },
        { id: 'c', label: 'To reduce building electricity bills' },
      ],
      correctOptionId: 'b',
    },
  ],
  epilogueSuccess:
    'ACCURATE! Pak Joko was detained at the front desk. Under questioning, he admitted taking cash to blind the CCTV so courier Dimas could reach the 18th floor unnoticed. Meanwhile, night receptionist Salsa—who photographed Dimas’s parcel slip—has suddenly gone missing!',
  epiloguePartial:
    'Partially right, though you should re-check the electrical panel log and Pak Joko’s deleted chat to confirm who slipped through.',
};

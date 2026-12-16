export interface LevogyreSection {
  id: string;
  href: string;
  title: string;
  kicker: string;
  description: string;
  image: string;
  alt: string;
}

export interface TraditionItem {
  id: string;
  name: string;
  sources: string;
  cli: string;
  vrRoom: string;
  vrRoute: string;
  summary: string;
  details: string[];
  note?: string;
  image?: string;
  alt?: string;
}

export interface VrRoomItem {
  name: string;
  route: string;
  category: 'Core Sanctuary' | 'Primary-Source Tradition';
  summary: string;
  image?: string;
  alt?: string;
}

export interface CliCommand {
  cmd: string;
  group: 'Sky & Cycles' | 'Divination' | 'Traditions' | 'Ritual & Grimoire' | 'System';
  summary: string;
}

export const levogyreSections: LevogyreSection[] = [
  {
    id: 'desktop',
    href: '/levogyre-os/desktop',
    title: 'The Desktop & Midnight',
    kicker: '01 / X11 Environment & Familiar',
    description:
      'A black-violet and gold Raspberry Pi desktop where planetary hours, Moon phases, space weather, and Midnight the desktop cat familiar live alongside your daily workflow.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/desktop.jpg',
    alt: 'Levogyre OS X11 desktop with gold heptagram wallpaper, 24 planetary hours panel, live top bar, and Midnight the familiar.',
  },
  {
    id: 'vr',
    href: '/levogyre-os/vr',
    title: 'The 12 VR Rooms & The Hall',
    kicker: '02 / Meta Quest WebXR & Piper Voice',
    description:
      'Served directly from the Pi at https://<pi>:7777/—linked by The Hall, a round VR hub whose central fire burns in the color of the planetary hour and whose doors glow when their rooms are active.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/hall-main.jpg',
    alt: 'The Hall VR hub captured on Meta Quest showing the live planetary hour almanac, glowing Mars fire, and doorways to Virtual Rites and The Chamber.',
  },
  {
    id: 'traditions',
    href: '/levogyre-os/traditions',
    title: 'The 9 Traditions',
    kicker: '03 / Public-Domain Primary Texts',
    description:
      'Alchemy, Goetia, Enochian, Geomancy, Planetary Magic, Tree of Life, Runes, I Ching, and Tarot—each faithful to cited historical sources from 1591–1912.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-07.jpg',
    alt: 'The Circle and the Triangle VR room displaying Bael seal and primary Goetia text.',
  },
  {
    id: 'commands',
    href: '/levogyre-os/commands',
    title: '26 CLI Commands & Grimoire',
    kicker: '04 / Terminal Toolkit & TOML Data',
    description:
      'Every tool runs natively in the terminal or over SSH, backed by plain, editable TOML grimoire files and personal configuration kept strictly out of the codebase.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/sigil.png',
    alt: 'A golden sigil traced across the planetary kamea of Venus in TEMPLE.',
  },
];

export const traditions: TraditionItem[] = [
  {
    id: 'alchemy',
    name: 'Alchemy',
    sources: 'Emerald Tablet · Ripley’s Gates · Maier’s Atalanta Fugiens · Splendor Solis (1582) · Rosarium philosophorum',
    cli: 'opus',
    vrRoom: 'The Laboratory',
    vrRoute: '/lab/',
    summary:
      'Principles, metals, operations, stages, substances, vessels, and the Emerald Tablet in the grimoire—paired with opus for walking the alchemists’ gates as an inner Great Work.',
    details: [
      'VR gesture for each of Ripley’s gates with interactive vessels, flasks, and athanor',
      'On-easel primary art: Atalanta Fugiens emblems with playable three-voice fugues, Splendor Solis plates, and Rosarium woodcuts',
      'Midnight the familiar accompanies you inside the room',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-06.jpg',
    alt: 'The Laboratory VR room showing Splendor Solis easel painting, alchemical shelf vessels, lectern book, and Midnight.',
  },
  {
    id: 'goetia',
    name: 'The Goetia',
    sources: 'The Goetia of Solomon the King (Mathers / Crowley, 1904)',
    cli: 'goetia',
    vrRoom: 'The Circle and the Triangle',
    vrRoute: '/goetia/',
    summary:
      'All 72 spirits, their seals, legions, planetary correspondences, and the complete working texts—cross-checked against the book’s own rules for permitted hours.',
    details: [
      'Terminal lookup (goetia) checking whether the current hour satisfies the text’s timing rules',
      'Guided VR working with golden seals glowing above the Triangle and lectern text',
      'Includes complete opening, invocation, and License to Depart structure',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-07.jpg',
    alt: 'The Circle and the Triangle VR room with Bael golden seal above the Triangle and open lectern book.',
  },
  {
    id: 'enochian',
    name: 'Enochian',
    sources: 'Dee & Kelley’s True & Faithful Relation (1659) · Golden Dawn (1912)',
    cli: 'enochian',
    vrRoom: 'The Table of Practice',
    vrRoute: '/enochian/',
    summary:
      'John Dee’s angelic letters rendered as a custom font, the 30 Aethyrs and 91 governors, the four Watchtowers with Ave’s names and the black cross, and the Calls transcribed word-by-word from 1659 page scans.',
    details: [
      'Calls 1–13 & 16–19 read directly from 1659 scans; remaining Calls from 1912 Golden Dawn text',
      'Spoken aloud by on-device Piper voice where Dee recorded pronunciation notes',
      'VR Holy Table with seals, shewstone, Nalvage’s rod, Aethyr sky lighting, and a guided sitting',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/enochian-call.png',
    alt: 'The Eleventh Call in John Dee’s 1659 text rendered in TEMPLE with scholarly marginal notes.',
  },
  {
    id: 'geomancy',
    name: 'Geomancy',
    sources: 'Agrippa (Turner, 1655) · Christophe de Cattan (1591)',
    cli: 'geomancy',
    vrRoom: 'The Sand Tray',
    vrRoute: '/geomancy/',
    summary:
      'The 16 geomantic figures and 12 astrological houses cast from random or tapped marks—presenting Agrippa’s and Cattan’s differing signs and elemental attributions transparently side by side.',
    details: [
      'Generates four Mothers, 16-figure shield chart, and 12-house court',
      'In VR, tap and draw marks directly in physical sand as Cattan describes',
      'Identical engine available via SSH terminal or headset',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-03.jpg',
    alt: 'The Sand Tray VR room showing geomancy marks in sand beside the open lectern book of twelve houses.',
  },
  {
    id: 'planetary',
    name: 'Planetary Magic',
    sources: 'Agrippa’s Three Books of Occult Philosophy (1651) · The Heptameron (1655)',
    cli: 'planetary',
    vrRoom: 'The Talisman Workshop',
    vrRoute: '/planetary/',
    summary:
      'Agrippa’s seven planetary kameas (magic squares) checked letter-by-letter against his numbers, his printed seals and characters from public-domain scans, and the Heptameron’s days, hours, and angels.',
    details: [
      'Plans talismans for the planet’s strongest upcoming planetary hours',
      'VR workshop lets you engrave the square on its planetary metal and trace the character',
      'Every divine name, intelligence, and spirit verified directly against Agrippa’s sums',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/sigil.png',
    alt: 'A sigil traced across the planetary kamea of Venus in TEMPLE.',
  },
  {
    id: 'tree-of-life',
    name: 'The Tree of Life',
    sources: 'Agrippa (1651) · Athanasius Kircher · Westcott’s Sepher Yetzirah & 32 Paths (1893)',
    cli: 'sephiroth',
    vrRoom: 'The Tree of Life',
    vrRoute: '/tree/',
    summary:
      'The ten Sephiroth from Agrippa’s scale of ten, the 22 Hebrew letters along Kircher’s paths, and Westcott’s Sepher Yetzirah—with Golden Dawn attributions clearly labelled beside the older texts.',
    details: [
      'Gematria and Ziruph calculators verified against Agrippa’s worked examples',
      'Climb the Tree path-by-path in VR alongside Kircher’s historical engraving',
      'Clear provenance labels distinguishing primary texts from later attributions',
    ],
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-tree-kether.jpg',
    alt: 'The Tree of Life VR room perched at Kether showing Agrippa and Westcott’s Path of Wisdom on the lectern beside the glowing Sephiroth.',
  },
  {
    id: 'runes',
    name: 'Runes',
    sources: 'Old English Rune Poem (Kemble, 1840) · Norwegian (1883) · Icelandic · Tacitus’s Germania',
    cli: 'runes',
    vrRoom: 'The Runes',
    vrRoute: '/runes/',
    summary:
      'Elder, Old English, and Younger Futhark rows read through the three historical rune poems and Tacitus’s account of lot-casting—plus name transliteration into runes.',
    details: [
      'VR casting throws staves onto a white cloth and draws three upward as Tacitus describes',
      'Elder Futhark names explicitly marked as scholarly reconstructions',
    ],
    note: 'Modern inventions (reversed runes, the blank rune, and modern spread positions) are deliberately left out.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-runes-cloth.jpg',
    alt: 'The Runes VR room showing Tacitus’s Germania on the lectern, 24 apple-wood staves thrown on the white cloth, and Elder Futhark casting controls.',
  },
  {
    id: 'iching',
    name: 'The I Ching',
    sources: 'James Legge’s Translation (1882) · The Great Appendix',
    cli: 'iching',
    vrRoom: 'The Counting Table',
    vrRoute: '/iching/',
    summary:
      'All 64 hexagrams in Legge’s translation—King Wăn’s judgements and the Duke of Kâu’s lines checked line-by-line against the scans—using true-odds fifty yarrow-stalk math across all eighteen changes.',
    details: [
      'Supports both authentic 50 yarrow-stalk division (true probabilities) and three-coin tosses',
      'Includes Fû-hsî’s Earlier Heaven and King Wăn’s Later Heaven trigram compasses',
      'In VR, physically divide and count off yarrow stalks by fours at the Counting Table',
    ],
    note: 'TEMPLE’s own brief glosses are explicitly labelled as TEMPLE’s own.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/i-ching.png',
    alt: 'An I Ching hexagram with changing lines rendered in TEMPLE using Legge’s translation.',
  },
  {
    id: 'tarot',
    name: 'The Tarot',
    sources: 'A. E. Waite’s Pictorial Key to the Tarot (1910) · Pamela Colman Smith Artwork',
    cli: 'tarot',
    vrRoom: 'The Reading Table',
    vrRoute: '/tarot/',
    summary:
      'All 78 public-domain Rider-Waite-Smith cards with Waite’s own symbolism, upright/reversed divinatory meanings, his table of cards that appear together, and his authentic Ancient Celtic Method.',
    details: [
      'Choose a Significator by Waite’s exact rules, cut the pack three times, and lay ten cards per his diagram',
      'Every reading is sealed against the planetary hour and Moon in your journal',
      'Interactive VR Reading Table lets you cut and turn up the cards in physical space',
    ],
    note: 'Short keywords and Golden Dawn attributions are kept, explicitly labelled as not Waite’s.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/repo/tarot.png',
    alt: 'A Celtic Cross tarot reading laid against the planetary hour in TEMPLE.',
  },
];

export const vrRooms: VrRoomItem[] = [
  {
    name: 'The Hall',
    route: '/hall/',
    category: 'Core Sanctuary',
    summary:
      'A round VR hub with a door to every room arranged around a central fire burning in the colour of the current planetary hour—overhead float the date, hour, Moon, Tzolk’in, day’s pillar, and Discordian date. Doors glow whenever their room has something active for this hour (such as allowed Goetic ranks, the hour’s Sephirah, or the month’s sovereign hexagram). Walk through or point-and-click to enter, and return anytime via the in-VR controller button (⌂ the hall) with seamless WebXR session handoff.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/hall-main.jpg',
    alt: 'The Hall VR hub captured on Meta Quest showing the live Mars-hour almanac, glowing central fire, and doorways to The Reading Table, Virtual Rites, and The Chamber.',
  },
  {
    name: 'The Chamber of Wheels',
    route: '/chamber/',
    category: 'Core Sanctuary',
    summary:
      'TEMPLE’s cycles turning together around you: real planetary positions, zodiac overhead, the hour’s air as atmospheric haze, NOAA Kp index as live aurora, Midnight beside you, and RiVViT’s slow wheels (Saturn, Novelty Wave, Sirius) behind you.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-08.jpg',
    alt: 'The Chamber of Wheels panoramic VR interface showing Maya Tzolkin wheel, biorhythms, Moon phases, and planetary hours.',
  },
  {
    name: 'Virtual Rites (Pi-Synced)',
    route: '/rites/',
    category: 'Core Sanctuary',
    summary:
      'Scriptable VR & AR/Passthrough ritual engine served from the Pi across multiple sanctuaries or your own physical room. Author custom rites in virtual-rites/1 JSON or TEMPLE TOML (rite new, rite planetary, rite check, rite publish—live on reload with no rebuild), perform tarot readings with your 3D familiar Midnight at the circle’s edge, and auto-seal workings into your Pi journal.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-rites.jpg',
    alt: 'Virtual Rites inside Temple of the Black Sun showing a glowing Chaos Star before the eclipsed Black Sun, live orbital arc, and Witness/First person/Conductor controls.',
  },
  {
    name: 'The Laboratory',
    route: '/lab/',
    category: 'Primary-Source Tradition',
    summary:
      'VR alchemy workshop with a physical gesture for each of Ripley’s gates, heated vessels, Midnight beside the lectern, and an easel cycling through Atalanta Fugiens (with playable fugues), Splendor Solis, and Rosarium woodcuts.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-05.jpg',
    alt: 'The Laboratory VR room showing Atalanta Fugiens Emblem III, fugue playback button, and Midnight the familiar.',
  },
  {
    name: 'The Circle and the Triangle',
    route: '/goetia/',
    category: 'Primary-Source Tradition',
    summary:
      'Candlelit ritual chamber for the 72 spirits of the 1904 Goetia, projecting golden seals above the Triangle with hour-compliance checks on the lectern book.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/temple-07.jpg',
    alt: 'The Circle and the Triangle VR room with Bael golden seal and candlelit lectern.',
  },
  {
    name: 'The Table of Practice',
    route: '/enochian/',
    category: 'Primary-Source Tradition',
    summary:
      'John Dee’s Holy Table with seals, shewstone, and Nalvage’s rod—shifting the surrounding sky and light by Aethyr with Piper voicing the Enochian Calls.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-enochian.jpg',
    alt: 'The Table of Practice VR room showing John Dee’s candlelit Holy Table and shewstone, North and East Watchtowers, hanging Tablet of Union, and glowing Enochian script overhead.',
  },
  {
    name: 'The Sand Tray',
    route: '/geomancy/',
    category: 'Primary-Source Tradition',
    summary:
      'Cast geomantic Mothers directly in sand as Christophe de Cattan described in 1591, generating the 16-figure shield and Agrippa’s twelve houses.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-geomancy.jpg',
    alt: 'The Sand Tray VR room showing the full geomantic shield pressed into lit sand beneath the four elemental symbols beside the twelve houses lectern.',
  },
  {
    name: 'The Talisman Workshop',
    route: '/planetary/',
    category: 'Primary-Source Tradition',
    summary:
      'Engrave Agrippa’s planetary magic squares onto their corresponding metals and trace each spirit’s character during favorable planetary hours.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-planetary.jpg',
    alt: 'The Talisman Workshop VR room showing the 8×8 Mercury kamea engraved in Hebrew onto a silver plate between candles, brazier, graver tool, and Agrippa lectern.',
  },
  {
    name: 'The Tree of Life',
    route: '/tree/',
    category: 'Primary-Source Tradition',
    summary:
      'Ascend the ten Sephiroth and twenty-two paths in spatial VR beside Athanasius Kircher’s historical engraving and the Sepher Yetzirah.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-tree.jpg',
    alt: 'The Tree of Life VR room showing all ten glowing Sephiroth, twenty-two Hebrew-letter paths in starlight, and Athanasius Kircher’s gold engraving.',
  },
  {
    name: 'The Runes',
    route: '/runes/',
    category: 'Primary-Source Tradition',
    summary:
      'Cast runic staves onto a white cloth and draw three upward as Tacitus describes in Germania, consulting the three historical rune poems.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-runes.jpg',
    alt: 'The Runes VR room with three red-carved staves (Tiwaz, Jera, Perþō) raised above the white cloth beside the open Old English Rune Poem lectern.',
  },
  {
    name: 'The Counting Table',
    route: '/iching/',
    category: 'Primary-Source Tradition',
    summary:
      'Divide and count off fifty yarrow stalks by fours across all eighteen changes to construct a hexagram with true Great Appendix probabilities.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-iching.jpg',
    alt: 'The Counting Table VR room showing the candlelit yarrow-stalk table, hexagram board (62. Hsiâo Kwo changing to 56. Lü), and open Legge lectern book with read and seal buttons.',
  },
  {
    name: 'The Reading Table',
    route: '/tarot/',
    category: 'Primary-Source Tradition',
    summary:
      'Select a Significator, cut Pamela Colman Smith’s 78-card pack three times, and lay Waite’s Ancient Celtic Method across the table.',
    image: 'https://pub-eecb1a92d0fc4240bd6e42897daf01f6.r2.dev/site-refresh-2026/temple/vr-tarot.jpg',
    alt: 'The Reading Table VR room showing a candlelit Ancient Celtic Cross Rider-Waite-Smith tarot spread beside the open lectern book with Waite’s text and the Piper read button.',
  },
];

export const cliCommands: CliCommand[] = [
  // Sky & Cycles
  { cmd: 'hour', group: 'Sky & Cycles', summary: 'Current planetary hour, day ruler, Moon phase/sign for your location, and full table of hours.' },
  { cmd: 'counsel', group: 'Sky & Cycles', summary: '"The moment": what workings the present hour, day, and Moon favor—and when is best for one.' },
  { cmd: 'timing', group: 'Sky & Cycles', summary: 'Weighs every cycle TEMPLE tracks (7 calendars, Moon, NOAA Kp, orgone, biorhythms) into one score.' },
  { cmd: 'space', group: 'Sky & Cycles', summary: 'Live space weather from NOAA (Kp index, solar wind speed, IMF, flares).' },
  { cmd: 'orgone', group: 'Sky & Cycles', summary: 'Local atmospheric conditions scored against Wilhelm Reich’s OR/DOR descriptions (weather proxies, not a detector).' },
  { cmd: 'bio', group: 'Sky & Cycles', summary: 'Physical, emotional, and intellectual biorhythms calculated from your birth date.' },
  { cmd: 'tzolkin', group: 'Sky & Cycles', summary: 'Maya calendar: Tzolk’in day, Haab’, Long Count, and your day sign.' },
  { cmd: 'ganzhi', group: 'Sky & Cycles', summary: 'Chinese calendar: the Four Pillars and traditional double hours.' },
  { cmd: 'discordian', group: 'Sky & Cycles', summary: 'Erisian calendar of the Principia Discordia: today’s date, holydays, and Discordian birthday.' },

  // Divination
  { cmd: 'tarot', group: 'Divination', summary: 'Waite (1910) one-card, three-card, or Ancient Celtic Method reading sealed against the current hour & Moon.' },
  { cmd: 'iching', group: 'Divination', summary: 'Fifty yarrow stalks (true odds) or coins, read in Legge’s 1882 translation with changing lines.' },
  { cmd: 'geomancy', group: 'Divination', summary: 'Four Mothers from random or tapped marks, 16-figure shield, and Agrippa’s twelve houses.' },
  { cmd: 'runes', group: 'Divination', summary: 'Cast three staves per Tacitus and read via the three historical rune poems; transliterate names into runes.' },

  // Traditions
  { cmd: 'opus', group: 'Traditions', summary: 'Walk the alchemists’ gates or stages as an inner Great Work practice.' },
  { cmd: 'goetia', group: 'Traditions', summary: 'Look up the 72 spirits of the 1904 Goetia and verify the book’s permitted working hours.' },
  { cmd: 'enochian', group: 'Traditions', summary: 'Dee’s letters, 30 Aethyrs, 4 Watchtowers, and the Calls spoken by the Pi’s Piper voice.' },
  { cmd: 'planetary', group: 'Traditions', summary: 'Agrippa’s seven planetary tables, optimal upcoming hours, and Heptameron angels & hour names.' },
  { cmd: 'sephiroth', group: 'Traditions', summary: 'Ten Sephiroth, 22 paths, Sepher Yetzirah, gematria, and Ziruph calculators.' },

  // Ritual & Grimoire
  { cmd: 'sigil', group: 'Ritual & Grimoire', summary: 'Trace an intention across a planetary kamea (magic square) and render the resulting sigil.' },
  { cmd: 'journal', group: 'Ritual & Grimoire', summary: 'Local ritual journal sealing every entry with the planetary hour and Moon; log in-person workings.' },
  { cmd: 'grim', group: 'Ritual & Grimoire', summary: 'Cross-linked TOML grimoire covering correspondences, cards, hexagrams, kameas, traditions, and custom pages.' },
  { cmd: 'rite', group: 'Ritual & Grimoire', summary: 'Serve Virtual Rites & VR rooms to the Quest headset, pair devices, and manage Piper narration.' },

  // System
  { cmd: 'temple', group: 'System', summary: 'System health: check running services, apply updates, restart, and inspect logs.' },
  { cmd: 'wifi', group: 'System', summary: 'Keep the Pi connected: inspect status, choose or join networks, and run a connection watchdog.' },
  { cmd: 'temple privacy', group: 'System', summary: 'Screenshot & recording privacy mode: hides your location, sunrise/sunset, and birth-date data.' },
  { cmd: 'temple vnc', group: 'System', summary: 'On-demand remote desktop over SSH (x11vnc, off until explicitly requested).' },
];

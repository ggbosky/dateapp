// =====================================================================
//  NAŠE RANDE – konfigurace
//  Všechno, co chceš upravit (texty, volby, fotky, odměny), je tady.
//  Stačí změnit text v uvozovkách a uložit. Nic jiného není potřeba.
// =====================================================================

export const randeConfig = {
  // ---------------------------------------------------------------
  // Jména
  // ---------------------------------------------------------------
  names: {
    him: 'Kája',
    her: 'Verča',
    herVocative: 'Verčo', // 5. pád – „Ahoj Verčo“
  },

  // ---------------------------------------------------------------
  // Úvodní obrazovka
  // ---------------------------------------------------------------
  intro: {
    badge: 'Přísně tajné · jen pro Verču',
    greeting: 'Ahoj Verčo 😂❤️',
    title: 'Kája pro tebe připravil rande. Ty jen vybereš, jak bude vypadat.',
    text:
      'Máš plnou moc. Atmosféra, jídlo, program, žolíky – všechno je na tobě. Kája jen kývne, zaplatí a bude se tvářit, že to byl jeho nápad.',
    startButton: 'Začít plánovat rande ✨',
    archiveButton: 'Verčin archiv trapasů 📸',
    // id fotky z `photos` níže, která bude na úvodní stránce
    heroPhotoId: 'verca-chleba',
  },

  // ---------------------------------------------------------------
  // Trapné fotky Verči
  // Fotky dej do složky /public/photos a sem napiš cestu (začíná /photos/...).
  // Když fotka chybí, ukáže se hezký náhradní rámeček – nic se nerozbije.
  // ---------------------------------------------------------------
  photos: [
    {
      id: 'verca-chleba',
      src: '/photos/verca-chleba.webp',
      caption: 'Přistižena při činu: Verča vs. krajíc chleba 🍞',
      note: 'Exkluzivní archivní snímek Verči',
    },
    {
      id: 'verca-rano',
      src: '/photos/verca-rano.webp',
      caption: 'Pondělí, 7:02. Nemluvit, jen podat kafe ☕',
      note: 'Kája si dovolil vybrat tuhle…',
    },
    {
      id: 'verca-meditace',
      src: '/photos/verca-meditace.webp',
      caption: 'Hluboká meditace. Nebo spánek. Neví ani ona 😴',
      note: 'Fotografie pořízená s nasazením života',
    },
    {
      id: 'verca-kamera',
      src: '/photos/verca-kamera.webp',
      caption: 'Verča poprvé objevuje přední kameru 🤳',
      note: 'Umělecké dílo, oceněno Kájou',
    },
    {
      // Ukázka záložního rámečku – fotka zatím neexistuje.
      // Až ji nahraješ do /public/photos, prostě to bude fungovat.
      id: 'verca-tajna',
      src: '/photos/verca-tajna.jpg',
      caption: 'Tahle fotka je tak trapná, že se zatím schovává 🙈',
      note: 'Připravuje se…',
    },
  ],

  // Popisky, které se náhodně přiřadí fotkám nahraným přímo v prohlížeči
  uploadCaptions: [
    'Čerstvý přírůstek do archivu trapasů 📸',
    'Tohle Verča nikdy neměla vidět 🙈',
    'Kája tvrdí, že je to jeho nejoblíbenější fotka',
    'Momentka, kterou nelze odvidět 😂',
    'Dokumentární snímek „Verča v divočině“',
    'Exkluzivně: Verča, jak ji znají jen vyvolení',
  ],

  archive: {
    title: 'Verčin archiv trapasů',
    subtitle: 'Pečlivě vybrané momentky, na které je Kája hrdý. Verča méně.',
    uploadButton: 'Přidat trapnou fotku',
    uploadHint: 'Fotky se uloží jen v tomhle prohlížeči (localStorage) – nikam se neposílají.',
    emptyFallbackText: 'Tady bude trapná fotka Verči. Zatím se úspěšně schovává.',
    chooseForTicket: 'Dát na vstupenku',
    chosenForTicket: 'Je na vstupence',
  },

  // ---------------------------------------------------------------
  // Krok 1 – Atmosféra večera (vybírá se jedna)
  // ---------------------------------------------------------------
  moods: {
    title: 'Jakou atmosféru si dneska objednáváš?',
    subtitle: 'Vyber jednu. Kája se přizpůsobí (a když ne, má smůlu).',
    options: [
      {
        id: 'pyzamo',
        emoji: '🛋️',
        label: 'Pohoda v pyžamu & film',
        desc: 'Deka, gauč, žádné kalhoty s knoflíkem. Luxus.',
      },
      {
        id: 'svicky',
        emoji: '🕯️',
        label: 'Večeře při svíčkách',
        desc: 'Kája se učeše. Možná dokonce i vyžehlí košili.',
      },
      {
        id: 'nocni-jizda',
        emoji: '🌃',
        label: 'Noční jízda městem & něco dobrého',
        desc: 'Světla města, hudba nahlas a zastávka u fast foodu.',
      },
      {
        id: 'vylet',
        emoji: '🗺️',
        label: 'Výlet a objevování',
        desc: 'Nová místa, fotky na Instagram a Kája jako nosič svačin.',
      },
    ],
  },

  // ---------------------------------------------------------------
  // Krok 2 – Jídlo a pití (lze vybrat víc)
  // ---------------------------------------------------------------
  food: {
    title: 'Co si dáme dobrého?',
    subtitle: 'Klikej, co tě láká. Hlad je špatný rádce, ale dobrý motivátor.',
    options: [
      { id: 'pizza', emoji: '🍕', label: 'Pizza' },
      { id: 'sushi', emoji: '🍣', label: 'Sushi' },
      { id: 'burger', emoji: '🍔', label: 'Burger & hranolky' },
      { id: 'testoviny', emoji: '🍝', label: 'Těstoviny' },
      { id: 'asie', emoji: '🥡', label: 'Něco asijského' },
      { id: 'chleba', emoji: '🍞', label: 'Krajíc chleba (klasika)' },
      { id: 'dezert', emoji: '🍰', label: 'Dezert' },
      { id: 'zmrzlina', emoji: '🍦', label: 'Zmrzlina' },
      { id: 'vino', emoji: '🍷', label: 'Víno' },
      { id: 'koktejl', emoji: '🍹', label: 'Koktejly' },
      { id: 'pivo', emoji: '🍺', label: 'Pivko' },
      { id: 'caj', emoji: '🍵', label: 'Čaj & kakao' },
    ],
    noteLabel: 'Tvoje vlastní chutě',
    notePlaceholder: 'Např. „hranolky s tatarkou, ale Kája mi nesmí žádnou ukrást“',
  },

  // ---------------------------------------------------------------
  // Krok 3 – Program večera (lze vybrat víc)
  // ---------------------------------------------------------------
  activities: {
    title: 'A co budeme dělat?',
    subtitle: 'Vyber program. Klidně všechno – Kája má výdrž (asi).',
    options: [
      {
        id: 'deskovky',
        emoji: '🎲',
        label: 'Deskovky / společná zábava',
        desc: 'Kája slibuje, že tentokrát nebude podvádět.',
      },
      {
        id: 'wellness',
        emoji: '💆‍♀️',
        label: 'Domácí wellness a masáž',
        desc: 'Svíčky, olejíčky a Kája v roli maséra.',
      },
      {
        id: 'kultura',
        emoji: '🎬',
        label: 'Procházka / kino / kultura',
        desc: 'Popcorn povinný, komentáře během filmu zakázané.',
      },
      {
        id: 'vareni',
        emoji: '👩‍🍳',
        label: 'Vaření podle tvého výběru',
        desc: 'Ty vybíráš recept, Kája krájí cibuli a pláče.',
      },
      {
        id: 'karaoke',
        emoji: '🎤',
        label: 'Karaoke v obýváku',
        desc: 'Sousedé budou nadšení. Nebo ne.',
      },
      {
        id: 'fotky',
        emoji: '📸',
        label: 'Focení nových trapných fotek',
        desc: 'Archiv trapasů potřebuje doplnit.',
      },
    ],
  },

  // ---------------------------------------------------------------
  // Krok 4 – Žolíky pro Verču
  // ---------------------------------------------------------------
  jokers: {
    title: 'Vyber si své žolíky',
    subtitle: 'Žolíky uplatníš u Káji kdykoli během rande. Bez diskuze.',
    max: 3,
    maxReachedText: 'Víc žolíků Kájův rozpočet nedovolí 😅',
    options: [
      { id: 'drbani', emoji: '🙌', label: '100% drbání zad', desc: 'Dokud neřekneš „dost“. A to neřekneš.' },
      { id: 'film', emoji: '🍿', label: 'Výběr filmu bez práva veta', desc: 'I kdyby to byla romantická komedie po třetí.' },
      { id: 'snidane', emoji: '🥐', label: 'Snídaně do postele', desc: 'Druhý den ráno, s kafem a úsměvem.' },
      { id: 'sladka', emoji: '🍫', label: 'Sladká odměna', desc: 'Čokoláda, dort nebo něco tajného.' },
      { id: 'nosic', emoji: '🎒', label: 'Kája nese všechno', desc: 'Kabelku, tašky i tebe, když budeš unavená.' },
      { id: 'posledni-slovo', emoji: '👑', label: 'Poslední slovo v jakékoli debatě', desc: 'Platí 24 hodin. Kája jen kývá.' },
      { id: 'mazleni', emoji: '🧸', label: 'Neomezené mazlení', desc: 'Bez časového limitu a bez telefonu v ruce.' },
    ],
  },

  // ---------------------------------------------------------------
  // Mini-hra: Kolo štěstí (hraje jen Verča)
  // `short` = krátký text na kole, `text` = celé znění výhry
  // ---------------------------------------------------------------
  game: {
    title: 'Kolo štěstí jen pro Verču',
    subtitle: 'Zatoč a vyhraj tajný bonus. Kája se modlí, aby to nebyla masáž nohou.',
    spinButton: 'Zatočit kolem 🎡',
    spinningText: 'Točí se… Kája zadržuje dech…',
    respinButton: 'Použít jedno přetočení',
    respinNote: 'Kája ti velkoryse dovolil jedno přetočení. Jen jedno!',
    winTitle: 'Vyhrála jsi!',
    winNote: 'Bonus se automaticky připsal na tvou vstupenku. Kája už o tom ví a trochu se potí.',
    rewards: [
      { id: 'sladke', emoji: '🍩', short: 'Sladké', text: 'Kája platí všechno sladké' },
      { id: 'pribeh', emoji: '📖', short: 'Příběh', text: 'Kája ti musí odvyprávět vtipný příběh' },
      { id: 'vip-masaz', emoji: '💅', short: 'VIP masáž', text: 'VIP masáž rukou a nohou' },
      { id: 'foto-kaji', emoji: '📷', short: 'Fotka Káji', text: 'Právo na jednu vtipnou fotku Káji zpátky' },
      { id: 'tanec', emoji: '💃', short: 'Tanec', text: 'Kája s tebou musí tančit (i bez hudby)' },
      { id: 'kompliment', emoji: '🥰', short: '10 komplimentů', text: '10 komplimentů v řadě, žádné opakování' },
      { id: 'serenada', emoji: '🎶', short: 'Serenáda', text: 'Kája ti zazpívá serenádu (falešně, ale s láskou)' },
      { id: 'joker', emoji: '🃏', short: 'Extra žolík', text: 'Jeden extra žolík navíc – vybereš si kdykoli' },
    ],
    // Barvy dílků kola (střídají se)
    colors: ['#FFC9D3', '#FFE8D9', '#FFA3B5', '#FFD3B6'],
  },

  // ---------------------------------------------------------------
  // Vzkaz a termín
  // ---------------------------------------------------------------
  message: {
    title: 'Kdy a s jakým vzkazem?',
    subtitle: 'Napiš Kájovi, kdy se ti to hodí a na co se nejvíc těšíš.',
    dateLabel: 'Který den?',
    timeLabel: 'Kdy přesně?',
    timeOptions: [
      { id: 'odpoledne', label: 'Odpoledne ☀️' },
      { id: 'vecer', label: 'Večer 🌆' },
      { id: 'noc', label: 'Pozdě v noci 🌙' },
      { id: 'cely-den', label: 'Celý den 💯' },
    ],
    messageLabel: 'Vzkaz pro Káju',
    messagePlaceholder:
      'Na co se nejvíc těšíš? Tajné přání? Nebo reakce na ty trapné fotky? (Kája je připraven na všechno.)',
    suggestions: [
      'Těším se na tebe! ❤️',
      'Ty fotky ti nikdy neodpustím 😤😂',
      'Tajné přání: …',
      'Hlavně ať je dost jídla 🍕',
    ],
  },

  // ---------------------------------------------------------------
  // Vstupenka
  // ---------------------------------------------------------------
  ticket: {
    title: 'Vstupenka na rande',
    couple: 'Kája & Verča',
    admitText: 'Platí pro 2 osoby · vstup jen v dobré náladě',
    copyButton: 'Zkopírovat shrnutí pro Káju 💌',
    copiedText: 'Zkopírováno! Teď to stačí poslat Kájovi 💌',
    copyFailedText: 'Kopírování se nepovedlo – označ a zkopíruj text níže ručně.',
    editButton: 'Upravit výběr',
    restartButton: 'Naplánovat úplně nové rande',
    sharedNote: 'Tohle rande naplánovala Verča. Kájo, máš úkol. 🫡',
    noDate: 'Termín: kdykoli, hlavně brzo',
    summaryHeader: '💌 NAŠE RANDE – Kája & Verča 💌',
    summaryFooter: 'Celá vstupenka:',
  },

  // Texty tlačítek a drobností
  ui: {
    next: 'Pokračovat',
    back: 'Zpět',
    toGame: 'Jdeme na kolo štěstí 🎡',
    toTicket: 'Vytisknout vstupenku 🎟️',
    stepOf: 'Krok',
    pickOne: 'Vyber aspoň jednu možnost 🙏',
    photoToTicket: 'Fotka na vstupenku',
  },
};

export default randeConfig;

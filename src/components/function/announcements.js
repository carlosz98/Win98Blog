// Progress posts Claude writes for Carlos. They publish themselves to DevFeed and
// the Scrapbook the next time Carlos is signed in as admin (only he can post),
// once per browser, and never again if he deletes them afterwards on that browser.
import { devfeedStore } from './devfeedStore';
import { PAST_PROJECT_POSTS } from './pastProjects';

const SITE = 'https://carlosz98.github.io/Win98Blog/';
const DONE_KEY = 'announced_v1';

const WARM_RAIN_NYC_BODY = "Warm Rain of Summer has a new beginning, and it is in New York. Before Bolivia, before the bike and the van, he walks home from work in the rain. The city is realistic: wet streets, neon, traffic lights the cars obey, people with umbrellas who stop, talk and smoke. But the graffiti moves, a robot waves between the towers, whales swim over the avenue and a purple monster called Mochi follows him home. Three more places are open late now: a laundry, a record shop and a secondhand bookshop. All C++ in Unreal Engine 5.8. No sound yet, that comes later. (Edited: this post used to talk about a taxi ride, hidden records and three ways home. They were cut to keep the walk simple.)";

const ANNOUNCEMENTS = [
  {
    key: 'magazine-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Magazine.exe: a 3D game mag on the desktop',
      body: 'New app! A retro desk scene with an early-2000s game magazine lying on the table. Click it and it flies to the center, riffles through every page, then you flip through soft, bendy paper pages. 24 posters of game heroes x 90s sodas so far. Poster art by @mamonoworld.',
      tags: ['#React', '#CSS3D', '#Animation', '#RetroUI'],
      media: `${SITE}progress/magazine-flip.gif`,
      project: 'Win98Blog',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'magazine-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/magazine-4.jpg`, tag: 'magazine', caption: 'Step 4: soft pages that curl like real paper when they turn.' },
  },
  {
    key: 'magazine-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/magazine-3.jpg`, tag: 'magazine', caption: 'Step 3: it riffles through all 24 posters, then back to page one.' },
  },
  {
    key: 'magazine-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/magazine-2.jpg`, tag: 'magazine', caption: 'Step 2: click it and it flies off the desk. Early-2000s cover, free demo disc included.' },
  },
  {
    key: 'magazine-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/magazine-1.jpg`, tag: 'magazine', caption: 'Step 1: the desk. Carlos Monthly is just lying there…' },
  },
  {
    key: 'magazine-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/magazine-flip.gif`, tag: 'magazine', caption: 'Working on a 3D magazine for the site. Pick it up off the desk and flip through!' },
  },
  // New projects, Oct 11 2026: The MP3 Wizard and PetHome Vet (newest first, so created last-to-first).
  {
    key: 'mp3-wizard-scrap-app',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/mp3-wizard-app.jpg`, tag: 'projects', caption: 'The MP3 Wizard: paste a Spotify playlist, get tagged MP3s with album art for my Zune 30GB.' },
  },
  {
    key: 'mp3-wizard-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/past/mp3-wizard.gif`, tag: 'projects', caption: 'Please hold, the wizard is installing. He also comments on every download.' },
  },
  {
    key: 'pethome-vet-scrap-book',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/pethome-book.jpg`, tag: 'projects', caption: 'PetHome Vet: booking a visit takes 4 short steps, with a live summary on the side.' },
  },
  {
    key: 'pethome-vet-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/past/pethome-vet.gif`, tag: 'projects', caption: 'New project: PetHome Vet, my pet adoption site rebuilt as a vet clinic. Plain HTML, CSS and JS.' },
  },
  // One DevFeed post per earlier project, newest landing on top.
  ...PAST_PROJECT_POSTS.map(({ key, media, video, ...rest }) => ({
    key,
    collection: 'devfeed_posts',
    data: {
      ...rest,
      media: media ? `${SITE}progress/past/${media}` : null,
      video,
      mediaFit: 'full',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  })),
  // RetroHub update, Oct 20 2026: new launch intro (album page post goes after it).
  {
    key: 'retrohub-intro-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'RetroHub: a new all-ASCII launch intro',
      body: 'RetroHub has a new intro, and every frame is made of text characters. First a little campfire in an isometric forest clearing, lit only by the fire, with my credit "by doncarlis" decoding underneath. Then a quick boot screen, and the RETRO HUB logo glitches in, hits with a shockwave and sparks, and lands on a white scrapbook card: WELCOME, PLAYER, PRESS START. It all runs on one Compose Canvas, drawing a grid of monospace characters every frame. Tap to skip.',
      tags: ['#Android', '#Kotlin', '#JetpackCompose', '#ASCII', '#Animation'],
      media: `${SITE}progress/retrohub/retrohub-intro-duo.gif`,
      mediaFit: 'full',
      project: 'RetroHub',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'retrohub-intro-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/intro-title.jpg`, tag: 'retrohub', caption: 'RetroHub intro, step 4: the logo lands on a scrapbook card. WELCOME, PLAYER. Press start!' },
  },
  {
    key: 'retrohub-intro-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/intro-impact.jpg`, tag: 'retrohub', caption: 'Step 3: RETRO HUB decodes out of random symbols and hits with a shockwave.' },
  },
  {
    key: 'retrohub-intro-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/intro-credit.jpg`, tag: 'retrohub', caption: 'Step 2: "by doncarlis" types itself out under the fire.' },
  },
  {
    key: 'retrohub-intro-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/intro-campfire.jpg`, tag: 'retrohub', caption: 'Step 1: a campfire in a tiny forest clearing. Only what the fire lights up is visible.' },
  },
  {
    key: 'retrohub-intro-scrap-title-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/retrohub-intro-title.gif`, tag: 'retrohub', caption: 'Part 2 of the RetroHub intro: boot screen, glitchy logo, impact, PRESS START.' },
  },
  {
    key: 'retrohub-intro-scrap-sting-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/retrohub-intro-sting.gif`, tag: 'retrohub', caption: 'New RetroHub launch intro, all made of ASCII characters. Part 1: the campfire.' },
  },
  // RetroHub update, Oct 20 2026: the Albums page redesign.
  {
    key: 'retrohub-albums-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'RetroHub: the Albums page, redesigned',
      body: 'The Albums page used to look like a different app, with neon glows and gradients. Now it matches the rest of RetroHub: white cards with ink borders, hard offset shadows and the green palette. Every album is a record sleeve with the vinyl peeking out the side, and the record spins while it plays. I also cleaned it up so the music comes first: Album of the Day, the weekly chart, the listening room, the jukebox and the rest of the extras now sit behind one MORE TO EXPLORE button, right before the Internet Archive section. Bonus: save soundtracks to a PS2-style memory card.',
      tags: ['#Android', '#Kotlin', '#JetpackCompose', '#UIDesign', '#Music'],
      media: `${SITE}progress/retrohub/retrohub-albums-duo.gif`,
      mediaFit: 'full',
      project: 'RetroHub',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'retrohub-albums-scrap-5',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/albums-memory-card.jpg`, tag: 'retrohub', caption: 'Albums, step 5: save a soundtrack to your Memory Card (PS2). 7.5 MB free, just like the real one.' },
  },
  {
    key: 'retrohub-albums-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/albums-archive.jpg`, tag: 'retrohub', caption: 'Step 4: the extras fold into MORE TO EXPLORE, then the Internet Archive section with even more OSTs.' },
  },
  {
    key: 'retrohub-albums-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/albums-covers.jpg`, tag: 'retrohub', caption: 'Step 3: every album is a sleeve with the record peeking out. Zelda, Undertale, FF7, LEGO Harry Potter…' },
  },
  {
    key: 'retrohub-albums-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/albums-crate.jpg`, tag: 'retrohub', caption: 'Step 2: the Now Playing bar stays on top while you dig through the crate. Filter by era or vibe.' },
  },
  {
    key: 'retrohub-albums-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub/albums-player.jpg`, tag: 'retrohub', caption: 'Step 1: open an album and the sleeve slides out with its tracklist and reviews.' },
  },
  {
    key: 'retrohub-albums-scrap-video',
    collection: 'scrapbook',
    data: { kind: 'video', src: `${SITE}progress/retrohub/retrohub-albums.mp4`, tag: 'retrohub', caption: 'RetroHub Albums page redesign: same green scrapbook style as the rest of the app, music first.' },
  },
  // Warm Rain of Summer update, Nov 12 2026: the Unreal Engine 5.8 C++ port and the new market town.
  {
    key: 'warm-rain-ue58-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Warm Rain of Summer is now in Unreal Engine 5.8',
      body: 'Big move for my game: I moved Warm Rain of Summer from Unity 6 to Unreal Engine 5.8, and it is all C++ now, about 19,500 lines across 48 systems (bike, van, the cat and the dog, the Polaroid album, camping, the journal, day/night and the summer rain). The first town is an Altiplano market street. It used to be grey boxes (first frame) and is now built from Quixel Megascans and Fab assets: plaster and brick facades, awnings, market stalls, power lines, parked cars and buses. Street lamps switch on at dusk, rain brings fog and wet roads, and raising the Polaroid now puts you in first person, like Seasons: A Letter to the Future. The characters stay pixel art. Still to fix: windows, building detail and a few NPCs who think the rooftops are a sidewalk.',
      tags: ['#UnrealEngine5', '#Cpp', '#GameDev', '#Megascans', '#PixelArt'],
      media: `${SITE}progress/warm-rain-ue58.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'warm-rain-ue58-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warm-rain-market.jpg`, tag: 'warmrain', caption: 'Market stalls, awnings, a bus and parked cars. The pixel-art me rides through on the bike.' },
  },
  {
    key: 'warm-rain-ue58-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warm-rain-street.jpg`, tag: 'warmrain', caption: 'After: the same street rebuilt with Megascans facades, a real road and street life. Midday in the Altiplano.' },
  },
  {
    key: 'warm-rain-ue58-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warm-rain-greybox.jpg`, tag: 'warmrain', caption: 'Before: Warm Rain of Summer\'s first town in Unreal 5.8, all grey boxes.' },
  },
  // Voice of the Desert, Nov 12 2026: the bilingual media site Carlos is building for Felipe Lerma.
  {
    key: 'vod-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Voice of the Desert: a website for Felipe Lerma',
      body: 'New client project! La Voz del Desierto / Voice of the Desert is a bilingual media site I\'m building for Felipe Lerma from Chihuahua, Mexico: his videos, the music he grew up with (rancheras, boleros, norteñas), news with his commentary and his own podcast. It opens in Spanish with an EN/ES switch. Since the first demo I added a page for every section and every news story, a daily Bible verse over a desert sunrise that you can save as an image, a Bible reader with real page flips, a next-episode countdown, Chihuahua time and weather in the top bar, WhatsApp sharing, a bigger-text button, a hidden panel where Felipe signs in to post, and a new sunset footer with the title tucked behind the mesas. Built with React, Vite, Tailwind and Framer Motion. It\'s still a demo with sample content until Felipe sends his real stories and songs. See it live at carlosz98.github.io/voice-of-the-desert',
      tags: ['#React', '#Tailwind', '#FramerMotion', '#WebDev', '#Bilingual'],
      media: `${SITE}progress/vod/voice-of-the-desert.gif`,
      mediaFit: 'full',
      project: 'VoiceOfDesert',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'vod-scrap-6',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-footer.jpg`, tag: 'voiceofdesert', caption: 'New footer: a desert sunset with the title hiding behind the mesas.' },
  },
  {
    key: 'vod-scrap-5',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-verse.jpg`, tag: 'voiceofdesert', caption: 'A Bible verse every day over a desert sunrise. Save it as an image or share it on WhatsApp.' },
  },
  {
    key: 'vod-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-podcast.jpg`, tag: 'voiceofdesert', caption: "Voces del mundo, Felipe's podcast, with a countdown to the next episode." },
  },
  {
    key: 'vod-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-music.jpg`, tag: 'voiceofdesert', caption: 'The music page: rancheras, boleros and norteñas with a little player.' },
  },
  {
    key: 'vod-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-news.jpg`, tag: 'voiceofdesert', caption: "Ecos del camino: news from Chihuahua and the world, with Felipe's take on each story." },
  },
  {
    key: 'vod-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/vod-home.jpg`, tag: 'voiceofdesert', caption: 'La Voz del Desierto, the home page. Videos, music, news and a podcast, all in one place.' },
  },
  {
    key: 'vod-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod/voice-of-the-desert.gif`, tag: 'voiceofdesert', caption: 'New project: a bilingual website for Felipe Lerma from Chihuahua, Mexico. A quick tour.' },
  },
  // December 2026 catch-up: everything new on the portfolio since the Voice of the Desert post.
  // Oldest first, so Aero Weather for iPhone ends up on top. Scrapbook entries go last-to-first.
  {
    key: 'plumbbob-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "PlumbBob Vita: The Sims 1 engine for the PS Vita",
      body: "New side project in C++: PlumbBob Vita, an open-source rebuild of The Sims 1 engine for the PlayStation Vita. It ships no EA game data; you copy the files from your own copy of The Sims and the engine runs them. Almost all of the game's logic lives in its data files as SimAntics bytecode (BHAV chunks inside .iff files packed into .far archives), so the heart of the project is a little virtual machine: every object is a lightweight thread with its own call stack, and each instruction branches to a true or false target like a flowchart. Stage 1 is done: FAR and IFF readers, a BHAV disassembler, the VM's core loop with subroutine calls, a PC tool for inspecting game files and self-tests. Next: real game files, then sprites. Code: github.com/carlosz98/sims1-vita",
      tags: ["#CPlusPlus", "#PSVita", "#Homebrew", "#VirtualMachine", "#ReverseEngineering"],
      media: `${SITE}progress/plumbbob/plumbbob-vita.jpg`,
      mediaFit: 'full',
      project: 'PlumbBob',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'plumbbob-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/plumbbob/plumbbob-vita.jpg`, tag: 'plumbbob', caption: "PlumbBob Vita: The Sims 1 engine for PS Vita, written in C++. Stage 1 done: file readers, a bytecode disassembler and the VM loop." },
  },
  {
    key: 'flixdex-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "Netflix Database v2 + FLIXDEX",
      body: "Rebuilt my Netflix Database on Google Cloud SQL from one flat table into 11 normalized tables: cast, directors, countries and genres each get a lookup table and a junction table, plus 5 views, stored procedures for search and \"More Like This\", and a trigger that keeps mature titles off Kids profiles. I also fixed two bugs I caught in my own v1 demo (every date had saved as 0000-00-00, and the genre chart was ten bars of 1). On top of it sits FLIXDEX, a Netflix-style Node.js + Express app where every row is a live MySQL query: profiles, genre rows, search across titles and cast, My List and an Insights page. One search went from 60 seconds to 25 ms after I restructured the query. Try it: carlosz98.github.io/MyPortFolio/flixdex · Code: github.com/carlosz98/Netflix-Database-GCP",
      tags: ["#MySQL", "#GoogleCloud", "#CloudSQL", "#NodeJS", "#Express", "#SQL"],
      media: `${SITE}progress/flixdex/flixdex.gif`,
      mediaFit: 'full',
      project: 'NetflixDB',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'flixdex-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/flixdex/netflix-insights.jpg`, tag: 'netflixdb', caption: "The Insights page: charts straight from SQL views. 42 real genres now instead of one big combined list." },
  },
  {
    key: 'flixdex-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/flixdex/netflix-flixdex.jpg`, tag: 'netflixdb', caption: "FLIXDEX: a Netflix-style app on my Cloud SQL database. Every row is a live MySQL query." },
  },
  {
    key: 'flixdex-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/flixdex/flixdex.gif`, tag: 'netflixdb', caption: "Netflix Database v2: 11 tables, views, stored procedures, a trigger and a new web app on top." },
  },
  {
    key: 'vod-fullstack-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "Voice of the Desert: the full-stack version on Google Cloud",
      body: "Felipe's site grew up: besides the React demo, Voice of the Desert is now a complete PHP + MySQL application running on Google Cloud Run, about 7,000 lines across 38 pages. Thirteen related tables in third normal form with foreign keys, a many-to-many table for song dedications, and prepared statements for every query that touches user input. There are accounts and roles (password hashing, session ID regeneration, a lockout after 5 wrong tries), a My Account page, and Felipe's own admin panel with full CRUD for articles and users, a review queue for listener uploads, messages, his verse of the day and the newsletter list, plus helpers that pre-fill news articles for him. Live: voz-site-503697818237.us-east1.run.app · Code: github.com/carlosz98/voice-of-the-desert",
      tags: ["#PHP", "#MySQL", "#GoogleCloud", "#CloudRun", "#FullStack"],
      media: `${SITE}progress/vod-full/vod-full-stack.gif`,
      mediaFit: 'full',
      project: 'VoiceOfDesert',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'vod-fullstack-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod-full/vod-helpers.jpg`, tag: 'voiceofdesert', caption: "Tools that do the typing for Felipe: news search that pre-fills a new article for him to comment on." },
  },
  {
    key: 'vod-fullstack-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod-full/vod-panel.jpg`, tag: 'voiceofdesert', caption: "Felipe's admin panel: articles, users, listener uploads, messages and his verse of the day." },
  },
  {
    key: 'vod-fullstack-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/vod-full/vod-full-stack.gif`, tag: 'voiceofdesert', caption: "Voice of the Desert is now full-stack: PHP + MySQL on Google Cloud Run, 38 pages and 13 tables." },
  },
  {
    key: 'retrohub-web-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "RetroHub Web: the whole app, now in the browser",
      body: "RetroHub now has a full website version, rebuilt from scratch and live on Firebase Hosting. It talks to the same Firebase project as the Android app, so one account works on both: feed, stories, checkpoints, chat, Discover, the game database, magazines, albums, streams, events and the marketplace, all in the comic scrapbook style. It's plain JavaScript modules with no framework, three.js for the 3D parts and Node 22 Cloud Functions behind it, with every API key kept in Google Secret Manager. Newest: 3D shelves on every profile. Tap a record and it slides out of its sleeve onto a turntable; tap a game and a see-through case opens like a book and spins its disc. Live: retro-game-hub-8e6e6.web.app · Android code: github.com/carlosz98/AndroidDevelopment_Retro_FinalProject",
      tags: ["#JavaScript", "#Firebase", "#ThreeJS", "#CloudFunctions", "#WebDev"],
      media: `${SITE}progress/retrohub-web/retrohub-web.gif`,
      mediaFit: 'full',
      project: 'RetroHubWeb',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'retrohub-web-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub-web/retrohub-web-gamecase.jpg`, tag: 'retrohub', caption: "Tap a game on the shelf and its case opens like a book and spins the disc, tinted with the cover's main colour." },
  },
  {
    key: 'retrohub-web-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub-web/retrohub-web-vinyl.jpg`, tag: 'retrohub', caption: "The 3D vinyl shelf: a record slides out of its sleeve onto the turntable." },
  },
  {
    key: 'retrohub-web-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub-web/retrohub-web-landing.jpg`, tag: 'retrohub', caption: "RetroHub Web: the landing page. Same account as the Android app." },
  },
  {
    key: 'retrohub-web-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/retrohub-web/retrohub-web.gif`, tag: 'retrohub', caption: "RetroHub is on the web now: the whole social app in the browser, with 3D shelves." },
  },
  {
    key: 'java86-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "JAVA-86: a retro terminal for Java interview practice",
      body: "Built JAVA-86 to get ready for Java coding interviews, styled like an 80s computer: a beige CRT with a glowing green screen, a boot sequence with machine sounds and a coffee cup that brews before the menu. Pick a problem from the level select, write the method, and a real Java compiler runs the tests right in the browser (CheerpJ runs javac inside the page; my code wraps your method in a test class, catches infinite loops and maps errors back to your own lines). Curly, a little {•‿•} curly-brace tutor, explains errors in plain English. Tracks from easy to hard, 1 to 3 stars per problem, an Interview mode with a 25-minute timer and a victory screen with code rain. There's also a Java Swing desktop version. Play: carlosz98.github.io/java86-interview-prep · Code: github.com/carlosz98/java86-interview-prep",
      tags: ["#Java", "#JavaScript", "#CheerpJ", "#InterviewPrep", "#RetroUI"],
      media: `${SITE}progress/java86/java86.gif`,
      mediaFit: 'full',
      project: 'JAVA86',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'java86-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/java86/java86-victory.jpg`, tag: 'java86', caption: "Solve it and you get the victory screen, with code rain." },
  },
  {
    key: 'java86-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/java86/java86-select.jpg`, tag: 'java86', caption: "The level select: tracks from easy to hard, up to 3 stars per problem." },
  },
  {
    key: 'java86-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/java86/java86-boot.jpg`, tag: 'java86', caption: "JAVA-86 boots up like an 80s computer, machine sounds and all." },
  },
  {
    key: 'java86-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/java86/java86.gif`, tag: 'java86', caption: "JAVA-86: practice Java interview problems on a green-screen computer. Real javac, in the browser." },
  },
  {
    key: 'aero-weather-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "Aero Weather: a Frutiger Aero weather app with a 90s TV mode",
      body: "New app, live now! Aero Weather is a working weather app with two looks. The Aero view is glossy Frutiger Aero: the city name in huge chrome lettering, a glass globe with a skyline, soap bubbles that drift with the real wind (tap to pop them), fireflies at night and glass snowflakes when it snows. Flip it to the Broadcast view and it becomes a late-night \"Local on the 8s\" TV loop on an old CRT picture, with real weather station reports and slow jazz. Everything is live data from Open-Meteo, the National Weather Service, RainViewer radar, the MTA and NY Open Data: what to wear, umbrella times, a commute check with subway status, rain in the next 2 hours, alerts, hourly charts, Holiday NYC spots with crowd charts, and Orbi, a little glass robot with tips. Both soundtracks are made in code with the Web Audio API. Open it: carlosz98.github.io/aero-weather · Code: github.com/carlosz98/aero-weather",
      tags: ["#JavaScript", "#FrutigerAero", "#WebAudio", "#RESTAPIs", "#RetroUI"],
      media: `${SITE}progress/aero/aero-weather.gif`,
      mediaFit: 'full',
      project: 'AeroWeather',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'aero-weather-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero/aero-weather-broadcast.jpg`, tag: 'aeroweather', caption: "Broadcast view: a full-screen 90s weather channel loop on a blurry old TV." },
  },
  {
    key: 'aero-weather-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero/aero-weather-snow.jpg`, tag: 'aeroweather', caption: "When it snows, glass snowflakes fall past the globe." },
  },
  {
    key: 'aero-weather-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero/aero-weather-night.jpg`, tag: 'aeroweather', caption: "Clear nights get a moon and fireflies over the hills." },
  },
  {
    key: 'aero-weather-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero/aero-weather.jpg`, tag: 'aeroweather', caption: "Aero Weather: queens in huge glossy letters, a glass globe and bubbles drifting with the real wind." },
  },
  {
    key: 'aero-weather-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero/aero-weather.gif`, tag: 'aeroweather', caption: "New app: Aero Weather. Frutiger Aero sky by day, a 90s TV weather loop by night." },
  },
  {
    key: 'aero-ios-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: "Aero Weather for iPhone, written in SwiftUI",
      body: "Aero Weather is coming to iPhone! I rebuilt it as a native app in SwiftUI, about 5,200 lines of Swift, with both looks: the glossy Frutiger Aero view and the 90s TV broadcast, which fills the phone screen upright or sideways. The old-TV picture is made by splitting the screen into red, green and blue copies that drift apart, then adding blur, a glow, scanlines, a phosphor mask, TV snow and a rolling hum bar. Radar runs on MapKit with a custom tile overlay that scales RainViewer's tiles past their top zoom level, the sky is drawn every frame in a SwiftUI Canvas, and unlike the website it sends real phone notifications (rain about to start, a morning summary, freezing nights, severe weather) and checks the sky in the background. Next stop: the App Store. Code: github.com/carlosz98/aero-weather-ios",
      tags: ["#Swift", "#SwiftUI", "#iOS", "#MapKit", "#RetroUI"],
      media: `${SITE}progress/aero-ios/aero-weather-ios.gif`,
      mediaFit: 'full',
      project: 'AeroiOS',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'aero-ios-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero-ios/aero-weather-ios-aero.jpg`, tag: 'aeroweather', caption: "And the Frutiger Aero side, sized for a phone." },
  },
  {
    key: 'aero-ios-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero-ios/aero-weather-ios-text.jpg`, tag: 'aeroweather', caption: "The 90s TV view, made to fill an iPhone screen." },
  },
  {
    key: 'aero-ios-scrap-gif',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/aero-ios/aero-weather-ios.gif`, tag: 'aeroweather', caption: "Aero Weather is coming to iPhone: a native SwiftUI app with the 90s TV mode front and center." },
  },
  // Warm Rain of Summer update, Dec 27 2026: the New York beginning and three shops open late.
  {
    key: 'warm-rain-nyc-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Warm Rain of Summer now starts in New York',
      body: WARM_RAIN_NYC_BODY,
      tags: ['#UnrealEngine5', '#Cpp', '#GameDev', '#IndieGame', '#NYC'],
      media: `${SITE}progress/warmrain-nyc/nyc-walk.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'warm-rain-nyc-scrap-9',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-monsters.jpg`, tag: 'warmrain', caption: "The city is realistic. The monsters are drawn. Everybody else just walks past them." },
  },
  {
    key: 'warm-rain-nyc-scrap-8',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-robot.jpg`, tag: 'warmrain', caption: "If you look down the avenue long enough, the robot waves back." },
  },
  {
    key: 'warm-rain-nyc-scrap-7',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-books.jpg`, tag: 'warmrain', caption: "The bookshop. She closes at two. She has never made it to two." },
  },
  {
    key: 'warm-rain-nyc-scrap-5',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-laundry.jpg`, tag: 'warmrain', caption: "Three new doors on the avenue. First, a laundry open all night." },
  },
  {
    key: 'warm-rain-nyc-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-alley.jpg`, tag: 'warmrain', caption: "The alley behind the bar is the quiet way home. A little whale swims ahead of you." },
  },
  {
    key: 'warm-rain-nyc-scrap-roof',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-roof.jpg`, tag: 'warmrain', caption: "Up on the roof: string lights, a water tank and the whole city." },
  },
  // Warm Rain of Summer update, Dec 28 2026: every shop rebuilt, the office, and what got cut.
  {
    key: 'warm-rain-shops-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Every shop on the avenue got rebuilt',
      body: "New Warm Rain of Summer progress. All seven shops on the New York avenue were rebuilt from real asset packs, with proper storefronts and doors that open: the cafe, the deli, the noodle bar with a full kitchen, El Farol with its wall of bottles, the laundry, the record shop and the bookshop. The hallway outside his apartment got the same treatment, with wood walls, lamps and a steel elevator. The night now starts where it should: at his desk in the office, last one there, before he takes the lift down into the rain. Some things also went away. The taxi ride, the hidden records and the three ways home from the last post are cut, because the walk plays better when it is simple. And the street runs faster now: people far away use lighter models, which matters for the next test, the Steam Deck. All C++ in Unreal Engine 5.8. Still no sound.",
      tags: ['#UnrealEngine5', '#Cpp', '#GameDev', '#IndieGame', '#NYC'],
      media: `${SITE}progress/warmrain-shops/shops.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  // Scrapbook shows newest first, so these are created last-to-first.
  {
    key: 'warm-rain-shops-scrap-8',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/office.jpg`, tag: 'warmrain', caption: "The night starts here. Last one in the office, again." },
  },
  {
    key: 'warm-rain-shops-scrap-7',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-laundry.jpg`, tag: 'warmrain', caption: "The laundry, open all night. Somebody is always waiting." },
  },
  {
    key: 'warm-rain-shops-scrap-6',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-books.jpg`, tag: 'warmrain', caption: "The bookshop, with a lot more books." },
  },
  {
    key: 'warm-rain-shops-scrap-5',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-records.jpg`, tag: 'warmrain', caption: "The record shop. Crates down the middle, covers on the walls." },
  },
  {
    key: 'warm-rain-shops-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-noodles.jpg`, tag: 'warmrain', caption: "The noodle bar. There is one soup. It is the good one." },
  },
  {
    key: 'warm-rain-shops-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-bar.jpg`, tag: 'warmrain', caption: "El Farol, now with a real wall of bottles." },
  },
  {
    key: 'warm-rain-shops-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-cafe.jpg`, tag: 'warmrain', caption: "Inside the cafe, somewhere past eleven." },
  },
  {
    key: 'warm-rain-shops-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-shops/shop-front.jpg`, tag: 'warmrain', caption: "New storefronts on the avenue. The doors open." },
  },
  // The Dec 27 post after the cuts: corrected text and pictures.
  {
    key: 'warm-rain-nyc-devfeed-edit-1',
    collection: 'devfeed_posts',
    update: 'warm-rain-nyc-devfeed',
    data: { body: WARM_RAIN_NYC_BODY, media: `${SITE}progress/warmrain-nyc/nyc-walk.gif` },
  },
  {
    key: 'warm-rain-nyc-scrap-cuts',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-nyc/nyc-walk.gif`, tag: 'warmrain', caption: "What changed: the taxi, the hidden records and the three ways home are cut. Now it is just him, the avenue and the rain." },
  },
  // The office and the first dream, Dec 28 2026.
  {
    key: 'warm-rain-office-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'The night starts at the office',
      body: "Warm Rain of Summer now opens where the night really starts: at his desk. Everybody else went home. He turns off the lamp, looks at the city through the window for a while, takes the lift eleven floors down, walks past the front desk and goes out into the rain. You play through all of it. The towers outside the window are the same city he walks through a minute later. Built in Unreal Engine 5.8 with C++. No sound yet.",
      tags: ['#UnrealEngine5', '#Cpp', '#GameDev', '#IndieGame', '#NYC'],
      media: `${SITE}progress/warmrain-office/office.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-office-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-office/lobby.jpg`, tag: 'warmrain', caption: "The front desk. She has seen him leave this late before." },
  },
  {
    key: 'warm-rain-office-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-office/lift.jpg`, tag: 'warmrain', caption: "Eleven floors down." },
  },
  {
    key: 'warm-rain-office-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-office/window.jpg`, tag: 'warmrain', caption: "One last look at the city before going out in it." },
  },
  {
    key: 'warm-rain-office-scrap-video',
    collection: 'scrapbook',
    data: { kind: 'video', src: `${SITE}progress/warmrain-office/office-to-rain.mp4`, tag: 'warmrain', caption: "From the desk to the rain: the first minutes of Warm Rain of Summer." },
  },
  {
    key: 'warm-rain-dream-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'He falls asleep, and the rain stops',
      body: "First night home, he goes to bed and dreams. New York is third person, green and wet. The dream is first person, bright and quiet. He finds a bike on a hill he knows, rides it down through the trees, and a bus stop is standing in the middle of nowhere. The hill disappears behind him. The bus comes, nobody on it talks, and the afternoon passes in one blink. Then a pink house at the end of a road that does not get any closer until he stops looking at it. I will not say what is behind the door. It is all playable, made in Unreal Engine 5.8 with C++ and nature assets from Fab. No sound yet.",
      tags: ['#UnrealEngine5', '#Cpp', '#GameDev', '#IndieGame', '#Dreamcore'],
      media: `${SITE}progress/warmrain-dream/first-dream.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-dream-scrap-6',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/clouds.jpg`, tag: 'warmrain', caption: "There is no house in this house." },
  },
  {
    key: 'warm-rain-dream-scrap-5',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/pink-house.jpg`, tag: 'warmrain', caption: "The house that only gets closer when you look away." },
  },
  {
    key: 'warm-rain-dream-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/sunset.jpg`, tag: 'warmrain', caption: "You were looking at the clock. Not at the window." },
  },
  {
    key: 'warm-rain-dream-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/bus.jpg`, tag: 'warmrain', caption: "Everybody on the bus is a shadow. One seat is yours." },
  },
  {
    key: 'warm-rain-dream-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/bus-stop.jpg`, tag: 'warmrain', caption: "A bus stop. Out here?" },
  },
  {
    key: 'warm-rain-dream-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream/bike.jpg`, tag: 'warmrain', caption: "The bike still pulls to the left. Like mine did." },
  },
  {
    key: 'warm-rain-dream-scrap-video',
    collection: 'scrapbook',
    data: { kind: 'video', src: `${SITE}progress/warmrain-dream/first-dream.mp4`, tag: 'warmrain', caption: "One minute of the first dream: the hill, the bus and the pink house." },
  },
  // The second dream and first looks at the desert, Dec 29 2026. These are previews, not game footage.
  {
    key: 'warm-rain-desert-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'After New York comes the desert',
      body: "First looks at the next chapter of Warm Rain of Summer: the Bolivian Altiplano. A small town on market day with a volcano at the end of the street, a plaza with a church, and a van parked by a campfire under a sky full of stars. The dog and the cat come along. These are preview renders with stand-in people and props, so I can decide how it should feel before I build it in Unreal Engine 5.8.",
      tags: ['#UnrealEngine5', '#GameDev', '#IndieGame', '#Bolivia', '#LevelDesign'],
      media: `${SITE}progress/warmrain-dream2/camp.jpg`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-desert-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/town.jpg`, tag: 'warmrain', caption: "Market day. The volcano is always at the end of the street. (Preview)" },
  },
  {
    key: 'warm-rain-desert-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/camp.jpg`, tag: 'warmrain', caption: "One fire, one van, one dog, one cat. (Preview)" },
  },
  {
    key: 'warm-rain-dream2-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'The second dream is about snow',
      body: "Second night, second dream. It starts in a small kitchen with a coffee and a window over a city that only exists in this dream, under a very big moon. Then the front door opens and there is no hallway behind it, just a forest in the snow and an elevator standing in the middle. After that: a road with green lamps, a storm, and somebody who tagged along. The only person he talks to is himself. This is the preview I made to plan it, scene by scene. Building it in Unreal Engine 5.8 is next.",
      tags: ['#UnrealEngine5', '#GameDev', '#IndieGame', '#Dreamcore', '#Liminal'],
      media: `${SITE}progress/warmrain-dream2/second-dream.gif`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-dream2-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/storm-door.jpg`, tag: 'warmrain', caption: "A door. Out here. (Preview)" },
  },
  {
    key: 'warm-rain-dream2-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/green-lamps.jpg`, tag: 'warmrain', caption: "I know this place. I have never been here. (Preview)" },
  },
  {
    key: 'warm-rain-dream2-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/elevator.jpg`, tag: 'warmrain', caption: "That is not the hallway. (Preview)" },
  },
  {
    key: 'warm-rain-dream2-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-dream2/moon.jpg`, tag: 'warmrain', caption: "Coffee, snow, and a moon that is too close. (Preview)" },
  },
  {
    key: 'warm-rain-dream2-scrap-video',
    collection: 'scrapbook',
    data: { kind: 'video', src: `${SITE}progress/warmrain-dream2/second-dream.mp4`, tag: 'warmrain', caption: "The plan for the second dream in under a minute. The ending is not in it." },
  },
  // El Alto, Bolivia, Dec 31 2026. Real shots from the game.
  {
    key: 'warm-rain-elalto-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Welcome to El Alto',
      body: "Warm Rain of Summer has a new city: El Alto, Bolivia, 4,000 metres up. The streets around the red cable car station are built from real map and height data, so the hills are where they really are, and yes, you ride a bike up them. There is a big street market, minibuses that stop wherever they like, football on the dirt pitches, brass bands, and parties in the street at night. And some old spirits of the place, if you look at the right roof. These are real shots from the game in Unreal Engine 5.8. Next: riding the cable car, rain, and a proper party building. Map data © OpenStreetMap contributors.",
      tags: ['#UnrealEngine5', '#GameDev', '#IndieGame', '#Bolivia', '#ElAlto'],
      media: `${SITE}progress/warmrain-elalto/market.jpg`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-elalto-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-elalto/kusillo.jpg`, tag: 'warmrain', caption: "He copies everything you do. Your turn." },
  },
  {
    key: 'warm-rain-elalto-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-elalto/party.jpg`, tag: 'warmrain', caption: "Night in El Alto. Somebody always has a speaker." },
  },
  {
    key: 'warm-rain-elalto-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-elalto/bike.jpg`, tag: 'warmrain', caption: "It goes up. It always goes up." },
  },
  {
    key: 'warm-rain-elalto-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-elalto/ekeko.jpg`, tag: 'warmrain', caption: "Market day. He sells everything, and he carries all of it." },
  },
  // New York polish, Jan 2 2027. Real shots from the game.
  {
    key: 'warm-rain-city-devfeed',
    collection: 'devfeed_posts',
    data: {
      title: 'Back to New York: the polish pass',
      body: "New year, back to the first night of Warm Rain of Summer. No new places this time, just making the city feel better to walk through. The phone, the map and the notebook are now things he holds in his hands, and his thoughts get written on the walls around him. People open their umbrellas properly instead of having them pop out of nowhere. The camera is softer, he sits down and gets up like a person, and his apartment is bigger with room to actually walk. You can jump in the puddles, and Mochi jumps in after you. The chairs are also solid now, which the chairs and I are both happy about. Next: his hands on the doors, and the first real sounds of the city.",
      tags: ['#UnrealEngine5', '#GameDev', '#IndieGame', '#NewYork', '#Polish'],
      media: `${SITE}progress/warmrain-city/rain.jpg`,
      mediaFit: 'full',
      project: 'WarmRain',
      likes: 0,
      likedBy: [],
      comments: [],
    },
  },
  {
    key: 'warm-rain-city-scrap-4',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-city/umbrella.jpg`, tag: 'warmrain', caption: "How to open an umbrella, in four steps. It took longer than you think." },
  },
  {
    key: 'warm-rain-city-scrap-3',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-city/map.jpg`, tag: 'warmrain', caption: "Home. Work. Home." },
  },
  {
    key: 'warm-rain-city-scrap-2',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-city/notebook.jpg`, tag: 'warmrain', caption: "There's something behind me. It's purple." },
  },
  {
    key: 'warm-rain-city-scrap-1',
    collection: 'scrapbook',
    data: { kind: 'image', src: `${SITE}progress/warmrain-city/apartment.jpg`, tag: 'warmrain', caption: "He finally has room to walk around in here." },
  },
];

let running = false;

export async function publishAnnouncements() {
  if (running) return;
  running = true;
  let done = [];
  try { done = JSON.parse(localStorage.getItem(DONE_KEY)) || []; } catch { /* no storage */ }
  try {
    for (const a of ANNOUNCEMENTS) {
      if (done.includes(a.key)) continue;
      if (a.update) await devfeedStore.updatePost(a.collection, a.update, a.data);
      else await devfeedStore.ensurePost(a.collection, a.key, a.data);
      done.push(a.key);
      try { localStorage.setItem(DONE_KEY, JSON.stringify(done)); } catch { /* no storage */ }
    }
  } catch (err) {
    console.error('Publishing progress posts failed', err);
  } finally {
    running = false;
  }
}

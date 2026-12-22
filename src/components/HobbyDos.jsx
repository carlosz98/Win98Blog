import { useEffect, useState } from 'react';
import { CONSOLES } from './function/consoleSprites';

// About > Hobby: one MS-DOS Prompt window with music, games and the physical media collection.

// Songs on the Zune.
// `spotify` is the track id from the song's Spotify link
// (open.spotify.com/track/<id>). Without one, SPOTIFY opens a Spotify search.
const SONGS = [
  { title: 'Cape Cod Kwassa Kwassa', artist: 'Vampire Weekend', length: 214, spotify: '1vTBBxcBB2Nb3ezQFRrGFO' },
  { title: 'Hannah Hunt', artist: 'Vampire Weekend', length: 238, spotify: '6RRCXZcBlOrQ4GsKElW0BH' },
  // Title and artist still to fill in; until then the name comes from Spotify's oEmbed.
  { title: '', artist: '', length: 210, spotify: '3Bz3lj6E9VFBk1Wj1hC8vw' },
  { title: '', artist: '', length: 210, spotify: '2B52wafRNWOxZTD2lmY6y2' },
];

// Games Carlos keeps coming back to.
const GAMES = [
  { name: 'THE SIMS', system: 'PC', year: 2000 },
  { name: 'FINAL FANTASY XIII', system: 'PS3', year: 2009 },
  { name: 'SKYRIM', system: 'PS3', year: 2011 },
  { name: 'CRASH BANDICOOT', system: 'PS1', year: 1996 },
];

const PROMPT = 'C:\\HOBBIES>';
const COMMANDS = ['zune /play', 'dir GAMES', 'tree COLLECT'];
const TYPE_MS = 45;
const PAUSE_MS = 350;

const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const pad = (s, n) => String(s).padEnd(n, ' ');
const bar = (pct, width = 16) => {
  const full = Math.round(pct * width);
  return '█'.repeat(full) + '░'.repeat(width - full);
};

function Zune({ live }) {
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(39);
  const [embed, setEmbed] = useState(false);
  const [names, setNames] = useState({});
  const base = SONGS[track];
  const song = { ...base, title: base.title || names[base.spotify] || 'Loading...' };

  // Songs without a typed-in title get it from Spotify.
  useEffect(() => {
    if (base.title || names[base.spotify]) return;
    fetch(`https://open.spotify.com/oembed?url=https://open.spotify.com/track/${base.spotify}`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => d?.title && setNames(n => ({ ...n, [base.spotify]: d.title })))
      .catch(() => setNames(n => ({ ...n, [base.spotify]: `Track ${track + 1}` })));
  }, [base.spotify, base.title, names, track]);

  useEffect(() => {
    if (!live || !playing || embed) return;
    const id = setInterval(() => setPos(p => p + 1), 1000);
    return () => clearInterval(id);
  }, [live, playing, embed]);
  useEffect(() => {
    if (pos >= song.length) { setTrack(t => (t + 1) % SONGS.length); setPos(0); }
  }, [pos, song.length]);

  const skip = d => { setTrack(t => (t + d + SONGS.length) % SONGS.length); setPos(0); };
  const openSpotify = () => {
    if (song.spotify) { setEmbed(e => !e); return; }
    const q = encodeURIComponent(`${song.title} ${song.artist}`.trim());
    window.open(`https://open.spotify.com/search/${q}`, '_blank', 'noopener');
  };

  return (
    <>
      <span className="hd_line hd_hi">  {embed ? '♪ PLAYING ON SPOTIFY' : playing ? '♪ NOW PLAYING' : '■ PAUSED'}  on my Zune 30GB</span>
      <span className="hd_line hd_song">  {song.title}{song.artist ? ` - ${song.artist}` : ''}</span>
      {embed ? (
        <span className="hd_spotify">
          <iframe
            key={song.spotify}
            title={`${song.title} on Spotify`}
            src={`https://open.spotify.com/embed/track/${song.spotify}?utm_source=generator&theme=0`}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </span>
      ) : (
        <span className="hd_line">  [{bar(pos / song.length)}] {fmt(pos)} / {fmt(song.length)}</span>
      )}
      <span className="hd_line hd_ctrls">
        {'  '}
        <button type="button" onClick={() => skip(-1)} aria-label="Previous song">[&lt;&lt;]</button>{' '}
        {!embed && <><button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause' : 'Play'}>{playing ? '[PAUSE]' : '[PLAY ]'}</button>{' '}</>}
        <button type="button" onClick={() => skip(1)} aria-label="Next song">[&gt;&gt;]</button>{' '}
        <button type="button" className="hd_spot_btn" onClick={openSpotify} aria-label={song.spotify ? (embed ? 'Close Spotify player' : 'Play on Spotify') : 'Find on Spotify'}>
          {embed ? '[CLOSE SPOTIFY]' : '[♫ PLAY ON SPOTIFY]'}
        </button>
      </span>
      <span className="hd_line hd_dim">  Loaded with The MP3 Wizard, an app I built</span>
    </>
  );
}

function Games() {
  return (
    <>
      <span className="hd_line hd_dim">  NAME                SYSTEM  YEAR</span>
      {GAMES.map(g => (
        <span key={g.name} className="hd_line">  {pad(g.name, 20)}{pad(g.system, 8)}{g.year}</span>
      ))}
    </>
  );
}

// Short DOS-style names for the consoles.
const SHORT = { ps1: 'PS1', ps2: 'PS2', ps3: 'PS3', gamecube: 'GC', wii: 'WII', '3ds': '3DS', psp: 'PSP', vita: 'VITA', zune: 'ZUNE' };
const SPIN = ['|', '/', '-', '\\'];

function Collection({ live }) {
  const [f, setF] = useState(0);
  useEffect(() => {
    if (!live || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setF(n => (n + 1) % SPIN.length), 220);
    return () => clearInterval(id);
  }, [live]);
  return (
    <>
      <span className="hd_line hd_hi">  COLLECT  physical media only, no downloads</span>
      <span className="hd_line">  ├─ VINYL      <span className="hd_vinyl">{SPIN[f]}</span> records for the turntable</span>
      <span className="hd_line">  ├─ MAGAZINES  retro gaming issues, cover to cover</span>
      <span className="hd_line">  ├─ BOXED      old games, box + manual + disc</span>
      <span className="hd_line hd_wrap">
        {'  └─ CONSOLES   '}
        {CONSOLES.map((c, i) => (
          <span key={c.id}>
            <button
              type="button"
              className="hd_link"
              title={`${c.name} (${c.year})${c.video ? ' · click to watch' : ''}`}
              onClick={() => c.video && window.open(c.video, '_blank', 'noopener')}
            >{SHORT[c.id] || c.name}</button>
            {i < CONSOLES.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </>
  );
}

const OUTPUTS = [Zune, Games, Collection];

export default function HobbyDos() {
  // step = which command is being typed; chars = how much of it is typed.
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [step, setStep] = useState(reduced ? COMMANDS.length : 0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (step >= COMMANDS.length) return;
    const cmd = COMMANDS[step];
    const id = chars < cmd.length
      ? setTimeout(() => setChars(c => c + 1), TYPE_MS)
      : setTimeout(() => { setStep(s => s + 1); setChars(0); }, PAUSE_MS);
    return () => clearTimeout(id);
  }, [step, chars]);

  const done = step >= COMMANDS.length;
  const skip = () => { setStep(COMMANDS.length); setChars(0); };

  return (
    <span className="hd">
      <span className="hd_bar">
        <span className="hd_bar_icon" aria-hidden="true">C:\</span>
        <span>MS-DOS Prompt - HOBBIES</span>
      </span>
      <span className="hd_screen" onClick={!done ? skip : undefined} title={!done ? 'Click to skip' : undefined}>
        <span className="hd_line hd_dim">Off the clock: music, retro games and physical media.</span>
        {COMMANDS.map((cmd, i) => {
          if (i > step) return null;
          const Out = OUTPUTS[i];
          const typing = i === step;
          return (
            <span key={cmd} className="hd_block">
              <span className="hd_line hd_cmd">
                {PROMPT}{typing ? cmd.slice(0, chars) : cmd}
                {typing && <span className="hd_cursor" />}
              </span>
              {!typing && <Out live={done} />}
              {!typing && <span className="hd_line">&nbsp;</span>}
            </span>
          );
        })}
        {done && <span className="hd_line hd_cmd">{PROMPT}<span className="hd_cursor" /></span>}
      </span>
    </span>
  );
}

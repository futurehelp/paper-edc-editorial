'use client';

import { useState } from 'react';

const stages = [
  ['kineticFIELD', 'The ceremonial center: widescreen spectacle, main-stage scale and the nightly ritual of the crowd arriving all at once.'],
  ['cosmicMEADOW', 'A natural meeting point where bleacher views turn the entire speedway into a living panorama.'],
  ['circuitGROUNDS', 'A high-output room without walls, built around long visual horizons and physical bass.'],
  ['neonGARDEN', 'The pressure valve: darker, tighter and driven by the patient logic of house and techno.'],
];

function PaperHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const sections = ['MUSIC','FASHION','BEAUTY','NIGHTLIFE','CELEBRITY','INTERNET','ENTERTAINMENT','ART','CARE','POLITICS'];
  const search = (event) => {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get('query')?.toString().trim();
    if (query) window.location.href = `https://www.papermag.com/search/?q=${encodeURIComponent(query)}`;
  };

  return <>
    <header className="site-header">
      <button className="hamburger" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/><span/></button>
      <nav className="masthead-nav masthead-nav--left" aria-label="Primary sections">
        {['MUSIC','FASHION','CELEBRITY'].map(item => <a key={item} href={`https://www.papermag.com/${item.toLowerCase()}/`}>{item}</a>)}
      </nav>
      <a className="logo" href="#top" aria-label="Back to top">PAPER<sup>®</sup></a>
      <nav className="masthead-nav masthead-nav--right" aria-label="More sections">
        {['INTERNET','ART','NIGHTLIFE','ESPAÑOL'].map(item => <a key={item} href={`https://www.papermag.com/${item.toLowerCase()}/`}>{item}</a>)}
      </nav>
      <button className="search-toggle" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(!searchOpen)}><span/></button>
    </header>
    {menuOpen && <div className="menu-panel"><button aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button><nav>{sections.map(item => <a key={item} href={`https://www.papermag.com/${item.toLowerCase()}/`}>{item}</a>)}</nav></div>}
    {searchOpen && <form className="search-panel" onSubmit={search}><input name="query" aria-label="Search PAPER" placeholder="SEARCH PAPER" autoFocus/><button type="submit">SEARCH</button><button type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>×</button></form>}
  </>;
}
export default function Page() {
  const shareUrl = 'https://papermag.us/edc-has-mastered-the-art-of-the-festival';
  return <main id="top">
    <PaperHeader />
    <aside className="share" aria-label="Share">
      <a aria-label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}>f</a>
      <a aria-label="Share on X" href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent('EDC Has Mastered the Art of the Festival')}`}>𝕏</a>
      <button aria-label="Copy article link" onClick={() => navigator.clipboard.writeText(shareUrl)}>↗</button>
    </aside>
    <section className="hero" aria-label="Electric Daisy Carnival at night">
      <img src="/edc/edc-detail.jpg" alt="Carnival rides glowing at EDC Las Vegas 2026"/>
      <p className="hero-credit">EDC LAS VEGAS 2026 · PHOTO COURTESY OF INSOMNIAC</p>
    </section>

    <article>
      <p className="kicker">MUSIC&nbsp;&nbsp; NIGHTLIFE&nbsp;&nbsp; CULTURE</p>
      <h1>EDC Has Mastered<br/>the Art of the Festival</h1>
      <p className="dek">EDC Las Vegas is enormous. Its pleasure is wonderfully simple: get everyone together, turn the music up and stay until the sky changes color.</p>
      <div className="byline"><span>BY DREW JACOB</span><span>NOVEMBER 27, 2026</span></div>

      <p className="lead">Here is the simplest review of Electric Daisy Carnival: EDC is fun. Deeply, completely, stay-up-until-breakfast fun. That may sound self-evident, but plenty of festivals this big turn pleasure into project management. EDC keeps finding ways to make an elaborate machine feel like a very good night out.</p>
      <p>The scale is extraordinary. For its 30th anniversary, EDC Las Vegas returned to the Las Vegas Motor Speedway from May 15 through 17 with more than 450 artists spread across 18 music areas and art cars. Hundreds of thousands of people came through over the weekend. There are maps, timetables, shuttles and enough production hardware to power a small city. None of that is the first thing you remember.</p>
      <p>You remember the reveal.</p>
      <p>After the long drive through the desert, the shuttle line, security and the inevitable group-chat crisis over who has whose wristband, the grandstands open onto the entire speedway. It glows below like somebody built a city for one weekend and forgot to include daylight. A Ferris wheel turns behind the stages. Fire jumps into the air in one corner while lasers sweep another. Several songs appear to be reaching their climax at once.</p>
      <p>Then you walk down the steps and the big picture disappears. The speedway becomes a maze of carnival rides, food stands, water stations, art cars and people dressed for the person they only get to be here. Someone is wearing six-foot wings. Someone else has built a glowing totem around a joke that stopped being funny three years ago and has somehow become funnier again. Kandi changes hands. A stranger shouts that they love your outfit and means every word.</p>
      <p>Time behaves differently inside. Midnight feels early. Three in the morning feels like the center of the night. At four, a friend announces that their feet are finished, sits down for exactly one song and then gets back up when the next bassline arrives. By five, makeup has softened, shoes have acquired desert dust and nobody is pretending to be composed. This is when the festival gets good.</p>

      <figure className="editorial-image" id="rebelltitem1"><img src="/edc/edc-crowd.jpg" alt="Owl installation and lights at EDC Las Vegas 2026"/><figcaption>The speedway works like a city after dark: every district has its own rhythm.</figcaption></figure>

      <h2>The Pleasure of Getting Lost</h2>
      <p>The smart way to experience EDC is to stop trying to win it. The grounds are too large, the lineup is too dense and your friends will always need water at the exact moment you planned to cross the speedway. Accept this early. The festival gets much more generous once the schedule becomes a suggestion.</p>
      <p>Its stages are not just different logos on the same room. Each one changes the temperature of the night:</p>
      <div className="stage-list">{stages.map(([name, copy]) => <section key={name}><h3>{name}</h3><p>{copy}</p></section>)}</div>
      <figure className="editorial-image editorial-image--portrait"><img src="/edc/edc-hero.jpg" alt="An EDC Las Vegas attendee in colorful festival fashion"/><figcaption>At EDC, the audience is part of the production.</figcaption></figure>
      <p>A night this long needs different speeds. kineticFIELD turns a drop into a civic event. neonGARDEN pulls the room closer and lets a groove take its time. cosmicMEADOW offers one of festival life’s rare luxuries: bleachers, where you can sit down without admitting defeat. circuitGROUNDS uses open sky and enormous screens to make the back of the crowd feel close enough.</p>
      <p>The 2026 lineup moved through several generations of dance music at once: Underworld and The Prodigy, Kaskade and Tiësto, Charlotte de Witte and Peggy Gou, John Summit and Subtronics. On paper, this creates impossible conflicts. In practice, it creates excellent accidents. You leave for one set, get caught by another and spend twenty unexpected minutes beside an art car trying to identify a track with strangers. The set you planned may be great. The detour is the story you keep.</p>
      <blockquote>“At EDC, ‘one more song’ can quietly become sunrise.”</blockquote>

      <h2>The Crowd Is the Headliner</h2>
      <p>Insomniac calls the audience “Headliners.” It is a piece of marketing, but it also names the festival’s best idea: the crowd is part of the show. Outfits become portable set design. Totems are coordinates, inside jokes and emergency lighthouses for friends who wandered off. Kandi turns a thirty-second interaction into a small ceremony. Even the walk between stages has a plot.</p>
      <p>From the outside, all the talk of peace, love, unity and respect can sound a little earnest. Inside, it is mostly practical. Somebody has a fan when the desert heat refuses to leave. Somebody offers gum, directions, a safety pin or the phone charger you should have brought. A stranger takes the group picture, gets everyone in frame and is immediately pulled into the next one. Community, it turns out, often looks like helping a tired person solve a very small problem.</p>
      <p>The anniversary edition let that feeling spill across Las Vegas. The first World Party Parade moved down the Strip, while EDC Week, Camp EDC and Hotel EDC stretched the event beyond the speedway. Flights arrived full of platform boots and hydration packs. Hotel elevators became costume previews. By Friday afternoon, the city was running on two clocks: regular Las Vegas, and a nocturnal population sleeping behind blackout curtains before doing it all again.</p>
      <p>By four in the morning, the crowd has lost whatever self-consciousness it arrived with. Separate groups blur into one loose dance floor. People sing the wrong words with confidence. A chant starts for no identifiable reason. The giant production is still exploding overhead, but the real pleasure is down at eye level: everybody looks exhausted, delighted and completely unwilling to go home.</p>

      <h2>When the Sun Finally Comes Up</h2>
      <p>The final hour changes the color of everything. Black becomes navy, then blue. Stage lights that looked infinite at midnight reveal themselves as equipment. Sunglasses reappear, no longer decorative, because the Las Vegas morning is climbing over a crowd that has not been to bed.</p>
      <p>Nobody looks especially glamorous now, and that is part of the charm. Friends lean on one another. Couples dance more slowly. The few people still going full speed earn affectionate smiles from everyone nearby. When the last song arrives, the applause carries exhaustion, relief and a strange little note of pride. They made it. All these people stayed up together until daylight.</p>
      <p>EDC has already announced a bigger experiment for 2027: two weekends, “Dusk” and “Dawn,” joined by a 12-day Las Vegas program. The names are dramatic because this is EDC, but they also describe the promise cleanly. You arrive at dusk with plans, schedules and clean shoes. You leave at dawn carrying stories you did not know you were going to have.</p>
      <p>That is the whole art of the festival. The stages matter. The lineup matters. The impossible scale certainly matters. But the thing people come back for is simpler: a night when everyone agrees to have a good time, and nobody is in a hurry for it to end.</p>
    </article>
  </main>;
}

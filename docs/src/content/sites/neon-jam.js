/* one arcade button of the control panel: a link, its cap stands on a deep base */
const cap =
  'btn btn-square btn-depth corner-round corner-round-5 font-display text-3xl [--pix-base-height:4rem] md:[--pix-base-height:5rem] [--pix-btn-depth:12px] [--pix-btn-press:12px]';

/* one line of a day: the hour, what happens, a few words */
const hour = (time, title, text, current = '') =>
  `<li${current && ' aria-current="true"'}>
              <time class="timeline-time font-cube-mono text-accent">${time}</time>
              <h3 class="timeline-title font-display uppercase tracking-wide text-lg">${title}</h3>
              <p class="text-sm text-muted">${text}</p>
            </li>`;

/* one theme of the vote: a radio, its share of the votes as a bar */
const theme = (name, share, checked = '') =>
  `<label class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 cursor-pointer has-checked:text-accent">
          <input type="radio" name="jam-theme" class="radio radio-primary corner-secondary [--pix-background-color:transparent]"${checked && ' checked'} />
          <span class="font-display text-xl uppercase tracking-wide">${name}</span><span class="font-cube-mono text-secondary">${share}%</span>
          <progress class="progress progress-flat progress-secondary bg-neutral col-span-3 h-3" value="${share}" max="100" aria-label="${name}: ${share}% of the votes"></progress>
        </label>`;

export default {
  slug: 'neon-jam',
  name: 'Neon Jam',
  kind: 'Game jam',
  audience: 'participants',
  about: 'Announcement of a 48-hour game jam, built as an arcade cabinet: an arcade score line (1UP, HI-SCORE, CREDITS) instead of a navigation bar, a synthwave sunset with a countdown, then a control panel in relief with a joystick, a coin slot that swaps to "Credit 01" and four deep round buttons that move around the page. Under it: the weekend as tabs of timelines, a theme vote, the high scores of the last edition under a finish flag, and a lobby where player 2 has just joined.',
  uses: ['recipe-stats', 'button', 'corners', 'swap', 'steps', 'tabs', 'timeline', 'radio', 'rating', 'progress', 'table', 'modal', 'fieldset', 'join', 'range', 'toggle', 'toast', 'loading', 'input', 'notif', 'alert', 'kbd', 'frames', 'theming'],
  theme: {
    '--font-display': '"Monomaniac One", sans-serif',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#12072a',
    '--color-page-content': '#f6e9ff',
    '--color-surface': '#1f0f42',
    '--color-surface-content': '#f6e9ff',
    '--color-primary': '#ff3d9a',
    '--color-primary-content': '#1a0520',
    '--color-secondary': '#22e0ff',
    '--color-secondary-content': '#03202a',
    '--color-accent': '#ffd23f',
    '--color-accent-content': '#2b1a00',
    '--color-neutral': '#0d0620',
    '--color-neutral-content': '#f6e9ff',
    '--color-muted': '#b7a3d9',
    '--color-success': '#3dff9c',
    '--color-error': '#ff5470',
    '--pix-color-top': '#22e0ff',
    '--pix-color-right': '#22e0ff',
    '--pix-color-bottom': '#22e0ff',
    '--pix-color-left': '#22e0ff',
  },
  html: `<div class="group/jam min-h-screen bg-page text-page-content font-sans">

  <header class="bg-neutral border-b-[3px] border-primary">
    <dl class="max-w-6xl mx-auto px-5 py-3 grid grid-cols-3 items-end font-cube-mono">
      <div>
        <dt class="text-xs tracking-widest text-primary">1UP<span class="sr-only">: players signed up</span></dt>
        <dd class="text-xl sm:text-2xl md:text-3xl"><span class="opacity-25" aria-hidden="true">0000</span>212</dd>
      </div>
      <div class="text-center">
        <dt class="text-xs tracking-widest text-primary">HI-SCORE<span class="sr-only"> of the last edition</span></dt>
        <dd class="text-xl sm:text-2xl md:text-3xl text-accent"><span class="opacity-25" aria-hidden="true">00</span>98420</dd>
      </div>
      <div class="text-right">
        <dt class="text-xs tracking-widest text-primary">CREDITS</dt>
        <dd class="text-xl sm:text-2xl md:text-3xl text-secondary"><span class="opacity-25" aria-hidden="true">0</span><span class="group-has-[#jam-coin:checked]/jam:hidden">0</span><span class="hidden group-has-[#jam-coin:checked]/jam:inline">1</span></dd>
      </div>
    </dl>
  </header>

  <section id="top" class="relative bg-neutral overflow-hidden">
    <img src="/sites/neonjam-hero.svg" alt="" class="absolute inset-x-0 -bottom-[13vw] w-full h-[85vw] md:top-0 md:h-[calc(100%+13vw)] object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_40%)]" />
    <div class="relative max-w-6xl mx-auto px-5 pt-6 pb-16 text-center">
      <p class="flex flex-wrap items-center justify-center gap-3 font-display uppercase tracking-widest text-2xl">
        <span class="size-10 grid place-items-center bg-secondary corner-full corner-white"><img src="/sites/gamepad.svg" alt="" class="size-8" /></span>
        Neon Jam
        <span class="notif notif-accent notif-shadow font-display text-base">6th edition, 12 to 14 March</span>
      </p>
      <p class="mt-4 max-w-xl lg:max-w-none mx-auto text-muted">Make a game in a weekend, alone or with strangers. Any engine, any skill, one rule: it has to be finished on Sunday.</p>
      <h1 class="font-display uppercase text-6xl md:text-8xl leading-[0.9] tracking-wide mt-5 [text-shadow:0_0_24px_var(--color-primary)]">
        48 hours.<br /><span class="text-secondary [text-shadow:0_0_24px_var(--color-secondary)]">One theme.</span>
      </h1>

      <dl class="mt-7 inline-grid grid-cols-4 gap-3 md:gap-5 font-display" aria-label="Time before the start">
        <div class="flex flex-col-reverse w-18 md:w-28 bg-neutral/90 py-3 corner-void drop-shadow-[0_0_10px_#22e0ff]">
          <dt class="text-xs md:text-sm uppercase tracking-widest text-muted">days</dt><dd class="text-4xl md:text-6xl text-secondary">12</dd>
        </div>
        <div class="flex flex-col-reverse w-18 md:w-28 bg-neutral/90 py-3 corner-void drop-shadow-[0_0_10px_#22e0ff]">
          <dt class="text-xs md:text-sm uppercase tracking-widest text-muted">hours</dt><dd class="text-4xl md:text-6xl text-secondary">06</dd>
        </div>
        <div class="flex flex-col-reverse w-18 md:w-28 bg-neutral/90 py-3 corner-void drop-shadow-[0_0_10px_#22e0ff]">
          <dt class="text-xs md:text-sm uppercase tracking-widest text-muted">min</dt><dd class="text-4xl md:text-6xl text-secondary">41</dd>
        </div>
        <div class="flex flex-col-reverse w-18 md:w-28 bg-neutral/90 py-3 corner-void corner-primary drop-shadow-[0_0_10px_#ff3d9a]">
          <dt class="text-xs md:text-sm uppercase tracking-widest text-muted">sec</dt><dd class="text-4xl md:text-6xl text-primary">09</dd>
        </div>
      </dl>
    </div>
  </section>

  <div class="bg-[#2b1763] corner-x corner-tl-[#7458d6] corner-br-[#07030f] [--pix-border-size:4px]">
    <div class="max-w-5xl mx-auto px-4 pt-4 pb-5 flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-6">

      <div class="max-md:order-2 size-32 grid place-items-center bg-neutral corner-round corner-round-5 corner-reverse" aria-hidden="true">
        <span class="block size-18 bg-primary corner-round corner-round-5 corner-tl-[#ffb0d6] corner-br-[#8a1150] -translate-x-1.5 -translate-y-2.5 drop-shadow-[8px_10px_0_#000]"></span>
      </div>

      <nav class="max-md:w-full" aria-label="Main">
        <p class="text-center font-display uppercase tracking-[0.4em] text-sm text-accent"><span class="animate-pulse">Press a button</span></p>
        <div class="mt-3 flex justify-center gap-3 sm:gap-6 px-3 sm:px-6 pt-4 pb-3 bg-neutral corner-void corner-reverse font-display uppercase tracking-widest text-xs md:text-sm">
          <a href="#theme" class="grid justify-items-center gap-2"><span class="${cap} btn-secondary">A</span> Theme</a>
          <a href="#schedule" class="grid justify-items-center gap-2"><span class="${cap} btn-accent">B</span> Schedule</a>
          <a href="#scores" class="grid justify-items-center gap-2"><span class="${cap} btn-[#f6e9ff]">C</span> Scores</a>
          <a href="#signup" class="grid justify-items-center gap-2"><span class="${cap} btn-primary">S</span> Start</a>
        </div>
      </nav>

      <label class="swap swap-flip max-md:order-3 font-display uppercase tracking-widest text-xs text-center [--pix-focus-color:#ffd23f]">
        <input type="checkbox" id="jam-coin" aria-label="Insert a coin" />
        <span class="swap-off grid justify-items-center gap-3 w-28 h-32 content-center bg-neutral corner-void corner-reverse">
          <span class="grid place-items-center w-9 h-12 bg-accent corner-full corner-tl-[#fff3bf] corner-br-[#8f6a00]"><span class="block w-1.5 h-8 bg-neutral"></span></span>
          <span class="text-error animate-pulse">Insert coin</span>
        </span>
        <span class="swap-on grid justify-items-center gap-3 w-28 h-32 content-center bg-neutral corner-void corner-reverse">
          <span class="grid place-items-center w-9 h-12 bg-success corner-full corner-tl-[#d6ffe9] corner-br-[#0c7a45]"><span class="block w-1.5 h-8 bg-neutral"></span></span>
          <span class="text-success">Credit 01</span>
        </span>
      </label>
    </div>
  </div>

  <section id="loop" class="px-7 pt-24">
    <div class="border-custom border-custom-circuit bg-[#0b2416] text-white max-w-5xl mx-auto px-4 py-10 md:px-10">
      <p class="font-cube-mono text-sm text-success text-center">// under the hood</p>
      <h2 class="font-display uppercase text-4xl md:text-5xl text-center mt-1">Five stages, one loop</h2>
      <ol class="steps steps-md md:steps-lg steps-success [--pix-steps-idle:#1f6b41] mt-10 font-display uppercase tracking-wide">
        <li class="step" aria-current="step">Reveal <span class="font-cube-mono text-xs text-success normal-case tracking-normal">Fri 18:00</span><p class="max-md:hidden font-sans normal-case tracking-normal text-sm text-white/75 px-2">The theme drops on stream. Nobody knows it before, not even the hosts.</p></li>
        <li class="step">Build <span class="font-cube-mono text-xs text-success normal-case tracking-normal">48 hours</span><p class="max-md:hidden font-sans normal-case tracking-normal text-sm text-white/75 px-2">Make the thing. Sleep at least once. Cut the third level.</p></li>
        <li class="step">Submit <span class="font-cube-mono text-xs text-success normal-case tracking-normal">Sun 19:00</span><p class="max-md:hidden font-sans normal-case tracking-normal text-sm text-white/75 px-2">Upload a build that starts. A title screen counts as polish.</p></li>
        <li class="step">Play <span class="font-cube-mono text-xs text-success normal-case tracking-normal">3 days</span><p class="max-md:hidden font-sans normal-case tracking-normal text-sm text-white/75 px-2">Three days to play the others. Leave a comment on each one.</p></li>
        <li class="step">Vote <span class="font-cube-mono text-xs text-success normal-case tracking-normal">Thu 20:00</span><p class="max-md:hidden font-sans normal-case tracking-normal text-sm text-white/75 px-2">Everyone who shipped gets a ballot. Results at 20:00.</p></li>
      </ol>
    </div>
  </section>

  <section id="theme" class="max-w-6xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-14 items-center">
    <div>
      <p class="font-display uppercase tracking-widest text-primary">The theme</p>
      <h2 class="font-display uppercase text-5xl mt-2">You choose it</h2>
      <p class="mt-4 text-lg text-muted">Four themes made it through the first round. The winner is announced on Friday at 18:00, and not one minute before.</p>
      <div class="border-custom border-custom-zigzag bg-neutral mt-10 mx-3 px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <p id="jam-hype-label" class="font-display uppercase tracking-widest text-xl">Hype meter <span class="block font-sans normal-case tracking-normal text-sm text-muted">How ready are you? Be honest.</span></p>
        <div class="rating rating-star rating-lg rating-accent" role="radiogroup" aria-labelledby="jam-hype-label">
          <input type="radio" name="jam-hype" aria-label="1 star: what is a jam" />
          <input type="radio" name="jam-hype" aria-label="2 stars: curious" />
          <input type="radio" name="jam-hype" aria-label="3 stars: engine installed" />
          <input type="radio" name="jam-hype" aria-label="4 stars: snacks bought" checked />
          <input type="radio" name="jam-hype" aria-label="5 stars: already awake" />
        </div>
      </div>
      <div class="alert alert-fill alert-surface corner-void mt-8" role="status">
        <span class="notif font-display">i</span>
        <p>One vote per person. You can change it until Thursday midnight.</p>
      </div>
    </div>
    <form class="bg-surface p-6 md:p-8 corner-void corner-tl-[#5a3fb0] corner-br-[#07030f] grid gap-6">
      <fieldset class="grid gap-6">
        <legend class="font-display uppercase tracking-widest text-secondary mb-5">Round 2 <span class="text-muted">/ 1 804 votes</span></legend>
        ${theme('Out of power', 38, 'checked')}
        ${theme('Two buttons', 27)}
        ${theme('The floor is music', 21)}
        ${theme('Last train home', 14)}
      </fieldset>
      <button type="button" class="btn btn-secondary btn-depth corner-void justify-self-start">Cast my vote</button>
    </form>
  </section>

  <section id="schedule" class="bg-surface border-y-[3px] border-primary">
    <div class="max-w-6xl mx-auto px-5 py-24">
      <p class="font-display uppercase tracking-widest text-primary">The weekend</p>
      <h2 class="font-display uppercase text-5xl mt-2">Three days, hour by hour</h2>
      <div class="mt-10 grid lg:grid-cols-[1fr_20rem] gap-12 items-start">
        <div class="tabs tabs-lg tabs-primary [--pix-background-color:#12072a] font-display uppercase tracking-widest">
          <input type="radio" name="jam-day" class="tab" aria-label="Friday" checked />
          <div class="tab-content font-sans normal-case tracking-normal p-6 md:p-8">
            <ol class="timeline timeline-secondary">
            ${hour('17:30', 'Doors and lobby open', 'At the Old Tram Depot for those who come, on the server for the others.')}
            ${hour('18:00', 'Opening stream and theme reveal', 'Twenty minutes, one envelope, no speeches.')}
            ${hour('18:30', 'Team matching', 'For those who came alone and would rather not stay that way.')}
            ${hour('19:00', 'The clock starts. Go.', 'From now on, everything you make counts.', 'now')}
            ${hour('23:00', 'First screenshot thread', 'A gray box on a gray floor is a fine first screenshot.')}
            </ol>
          </div>
          <input type="radio" name="jam-day" class="tab" aria-label="Saturday" />
          <div class="tab-content font-sans normal-case tracking-normal p-6 md:p-8">
            <ol class="timeline timeline-secondary">
            ${hour('10:00', 'Help desk opens', 'Three volunteers: one for art, one for audio, one for code.')}
            ${hour('14:00', 'Playtest hour', 'Swap builds with another team and watch them get lost.', 'now')}
            ${hour('18:00', 'Halfway', 'Pizza on site, a stretch break for everybody else.')}
            ${hour('23:00', 'Scope check', 'Cut the third level. You know the one.')}
            </ol>
          </div>
          <input type="radio" name="jam-day" class="tab" aria-label="Sunday" />
          <div class="tab-content font-sans normal-case tracking-normal p-6 md:p-8">
            <ol class="timeline timeline-secondary">
            ${hour('09:00', 'Feature freeze', 'A suggestion, not a rule. From here, only fix what is broken.')}
            ${hour('17:00', 'Last call', 'Upload a build, any build. You can replace it until 19:00.')}
            ${hour('19:00', 'Submissions close', 'Hands off the keyboard.', 'now')}
            ${hour('20:30', 'Showcase stream and awards', 'Every game gets ninety seconds on screen.')}
            </ol>
          </div>
        </div>

        <aside class="max-lg:max-w-sm max-lg:mx-auto">
          <figure class="border-custom border-custom-film bg-[#e8e4da] text-[#12072a] mx-3 p-5 -rotate-2">
            <img src="/sites/neonjam-hero.svg" alt="The title card of the stream: a striped sun over a pink grid" class="block w-full aspect-video object-cover object-bottom" />
            <figcaption class="mt-3 flex items-center justify-between gap-3 font-display uppercase tracking-wide">
              The stream <span class="notif notif-error notif-shadow text-sm">live in 12 d</span>
            </figcaption>
          </figure>
          <p class="mt-8 text-muted">Times are in CET. On the stream, press <kbd class="kbd kbd-xs kbd-secondary corner-full">F</kbd> for full screen and <kbd class="kbd kbd-xs kbd-secondary corner-full">M</kbd> to mute the host.</p>
        </aside>
      </div>
    </div>
  </section>

  <section id="scores" class="max-w-6xl mx-auto px-5 pt-24">
    <p class="font-display uppercase tracking-widest text-primary">Hall of fame</p>
    <h2 class="font-display uppercase text-5xl mt-2">High scores, 5th edition</h2>
    <p class="mt-4 text-lg text-muted max-w-2xl">The theme was &ldquo;Lights out&rdquo;. 61 games crossed the line; here are the six the players liked best.</p>
    <div class="border-custom border-custom-checker [--pix-frame-scale:3] bg-neutral mt-12 mx-3 p-4">
      <div class="overflow-x-auto">
        <table class="table table-sm sm:table-md table-zebra table-hover table-primary sm:whitespace-nowrap">
          <thead class="font-display uppercase tracking-widest">
            <tr><th>Rank</th><th>Team</th><th class="max-sm:hidden">Game</th><th class="text-right">Score</th></tr>
          </thead>
          <tbody>
            <tr class="table-active"><th class="font-cube-mono text-accent">1ST</th><td>Null Pointers</td><td class="max-sm:hidden">Fuse Box Blues</td><td class="text-right whitespace-nowrap font-cube-mono text-accent">98 420</td></tr>
            <tr><th class="font-cube-mono">2ND</th><td>Soft Reset</td><td class="max-sm:hidden">Candle Protocol</td><td class="text-right whitespace-nowrap font-cube-mono">91 075</td></tr>
            <tr><th class="font-cube-mono">3RD</th><td>Two Cats, One Keyboard <span class="notif notif-secondary text-xs sm:ml-2">first jam</span></td><td class="max-sm:hidden">Dim</td><td class="text-right whitespace-nowrap font-cube-mono">87 310</td></tr>
            <tr><th class="font-cube-mono">4TH</th><td>Late Commit</td><td class="max-sm:hidden">Generator Gary</td><td class="text-right whitespace-nowrap font-cube-mono">80 990</td></tr>
            <tr><th class="font-cube-mono">5TH</th><td>Moth Division</td><td class="max-sm:hidden">Blackout Bakery</td><td class="text-right whitespace-nowrap font-cube-mono">76 245</td></tr>
            <tr><th class="font-cube-mono">6TH</th><td>pixel_witch <span class="notif notif-surface text-xs sm:ml-2">solo</span></td><td class="max-sm:hidden">Wick</td><td class="text-right whitespace-nowrap font-cube-mono">71 600</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="prizes" class="max-w-6xl mx-auto px-5 py-24">
    <p class="font-display uppercase tracking-widest text-primary">The prizes</p>
    <h2 class="font-display uppercase text-5xl mt-2">Glory, mostly</h2>
    <ol class="mt-12 grid md:grid-cols-3 gap-x-6 gap-y-12 md:items-end text-center">
      <li class="md:order-2">
        <div class="border-custom border-custom-sparkle bg-surface mx-3 px-5 py-8">
          <img src="/sites/trophy.svg" alt="" class="size-28 mx-auto" />
          <h3 class="font-display uppercase text-3xl mt-4 text-accent">Grand prize</h3>
          <p class="mt-2 text-muted">Voted by everyone who shipped. A real trophy in the post, and your game on the front page for a year.</p>
        </div>
        <div class="mt-6 h-12 md:h-28 grid place-items-center bg-accent text-accent-content font-display text-5xl corner-full corner-tl-[#fff3bf] corner-br-[#8f6a00]" aria-hidden="true">1</div>
      </li>
      <li class="md:order-1">
        <div class="px-5">
          <img src="/sites/trophy-silver.svg" alt="" class="size-20 mx-auto" />
          <h3 class="font-display uppercase text-2xl mt-4">Best use of the theme</h3>
          <p class="mt-2 text-muted">Picked by the three judges. The one that made them say &ldquo;oh, of course&rdquo;.</p>
        </div>
        <div class="mt-6 h-12 md:h-20 grid place-items-center bg-[#c9c3da] text-neutral font-display text-4xl corner-full corner-tl-white corner-br-[#6b6485]" aria-hidden="true">2</div>
      </li>
      <li class="md:order-3">
        <div class="px-5">
          <img src="/sites/trophy-bronze.svg" alt="" class="size-20 mx-auto" />
          <h3 class="font-display uppercase text-2xl mt-4">First jam</h3>
          <p class="mt-2 text-muted">For a team that had never finished a game before this weekend.</p>
        </div>
        <div class="mt-6 h-12 md:h-14 grid place-items-center bg-[#c9783f] text-neutral font-display text-3xl corner-full corner-tl-[#f0b98c] corner-br-[#6e3a14]" aria-hidden="true">3</div>
      </li>
    </ol>
    <p class="mt-10 flex flex-wrap items-center justify-center gap-3">
      <span class="text-muted">And four side quests:</span>
      <span class="notif notif-primary font-display">Best audio</span>
      <span class="notif notif-secondary font-display">Best art</span>
      <span class="notif notif-accent font-display">Funniest bug</span>
      <span class="notif notif-surface font-display">Smallest build</span>
    </p>
  </section>

  <section id="rules" class="px-8">
    <div class="border-custom border-custom-hazard bg-[#2a2c33] max-w-4xl mx-auto px-5 py-8 md:px-10">
      <h2 class="font-display uppercase text-4xl text-accent text-center">Three rules, no more</h2>
      <ol class="mt-8 grid md:grid-cols-3 gap-8">
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-tl-[#8f6a00] corner-br-[#fff3bf]">1</span><p><strong class="font-display uppercase tracking-wide">Made this weekend.</strong><br />Code and levels start at 19:00 on Friday.</p></li>
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-tl-[#8f6a00] corner-br-[#fff3bf]">2</span><p><strong class="font-display uppercase tracking-wide">Credit what you borrow.</strong><br />Sounds, fonts, engines: say whose they are.</p></li>
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-tl-[#8f6a00] corner-br-[#fff3bf]">3</span><p><strong class="font-display uppercase tracking-wide">Be kind.</strong><br />To your team, to the judges, to your future self at 3 a.m.</p></li>
      </ol>
      <p class="mt-8 text-center"><label for="jam-rules" class="btn btn-accent btn-depth corner-void">Read the rules</label></p>
    </div>

    <input type="checkbox" id="jam-rules" class="modal-toggle" aria-label="The full rules" />
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="jam-rules-title">
      <div class="modal-box border-custom border-custom-dialog bg-[#24348f] text-white max-w-xl px-7 py-6 font-cube text-lg leading-snug">
        <h3 id="jam-rules-title" class="font-cube-bold text-2xl text-accent">The rules, in full</h3>
        <ol class="mt-4 grid gap-2 list-decimal pl-6">
          <li>Code, levels and writing are made between Friday 19:00 and Sunday 19:00.</li>
          <li>Engines, libraries and your own old tools are fine. Say which ones.</li>
          <li>Art and sound made by others are fine if their license allows it and you credit them.</li>
          <li>Teams of one to four. One game per team, one team per person.</li>
          <li>The game follows the theme. How closely is for the voters to judge.</li>
          <li>The build runs without an account, in a browser or on one common desktop system.</li>
          <li>Nothing hateful, nothing that needs a warning we did not agree on first.</li>
          <li>Be kind in the comments. You were a beginner once, possibly on Friday.</li>
        </ol>
        <div class="modal-action">
          <label for="jam-rules" class="btn btn-sm btn-accent corner-full font-sans">Got it</label>
        </div>
      </div>
      <label class="modal-backdrop" for="jam-rules">Close</label>
    </div>
  </section>

  <section id="signup" class="px-8 py-28">
    <div class="border-custom border-custom-neon bg-[#0e1b2c] max-w-5xl mx-auto px-5 py-10 md:px-12">
      <h2 class="font-display uppercase text-5xl text-center">Player select</h2>
      <p class="mt-3 text-center text-muted">Free, and it stays free. Pick a name, pick a stage, press start.</p>

      <div class="mt-12 grid lg:grid-cols-2 gap-x-12 gap-y-14 items-start">
        <form class="grid gap-7">
          <fieldset class="fieldset fieldset-secondary corner-void bg-neutral grid-cols-1 gap-2 font-sans">
            <legend class="font-display">Player 1</legend>
            <label class="fieldset-label" for="jam-handle">Your handle</label>
            <input id="jam-handle" type="text" required placeholder="pixel_witch" class="input corner-full corner-reverse bg-surface text-surface-content placeholder:text-muted" />
            <label class="fieldset-label mt-2" for="jam-team">Team name</label>
            <div class="join">
              <input id="jam-team" type="text" placeholder="Null Pointers" class="input corner-full corner-reverse bg-surface text-surface-content placeholder:text-muted flex-1 min-w-0" />
              <button type="button" class="btn btn-secondary corner-full">Claim</button>
            </div>
            <p class="fieldset-hint text-muted">Leave it empty to play solo, or to be matched on Friday.</p>
            <label class="fieldset-label mt-2" for="jam-size">Team size</label>
            <input id="jam-size" type="range" min="1" max="4" step="1" value="2" class="range range-primary corner-full" />
            <p class="flex justify-between px-1 font-cube-mono text-xs text-muted" aria-hidden="true"><span>1P</span><span>2P</span><span>3P</span><span>4P</span></p>
          </fieldset>

          <fieldset class="fieldset fieldset-primary corner-void bg-neutral grid-cols-1 gap-3 font-sans">
            <legend class="font-display">Stage select</legend>
            <label class="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="jam-place" class="radio radio-secondary [--pix-background-color:transparent]" checked />
              <span>Remote <span class="text-muted text-sm">/ from your own desk, on the server</span></span>
            </label>
            <label class="flex items-center gap-3 cursor-pointer">
              <input type="radio" name="jam-place" class="radio radio-secondary [--pix-background-color:transparent]" />
              <span>On site <span class="text-muted text-sm">/ the Old Tram Depot, 40 desks</span></span>
            </label>
            <label class="mt-2 flex items-center justify-between gap-4 cursor-pointer">
              <span>Find me teammates on Friday</span>
              <input type="checkbox" id="jam-match" class="toggle-classic toggle-primary corner-full" checked />
            </label>
          </fieldset>

          <button type="button" class="btn btn-lg btn-primary btn-depth corner-void [--pix-btn-depth:9px] [--pix-btn-press:9px]">Count me in</button>
        </form>

        <div>
          <div class="relative bg-neutral corner-void corner-tl-[#07030f] corner-br-[#2e5a78] px-4 pb-4 pt-20">
            <h3 class="absolute left-4 top-5 font-display uppercase tracking-widest text-xl">Lobby <span class="text-muted max-sm:hidden">06</span></h3>
            <div class="toast absolute toast-top toast-end" role="status" aria-live="polite">
              <div class="alert alert-fill alert-success corner-void text-sm py-2">Player 2 has joined</div>
            </div>
            <ul class="grid gap-3 font-display uppercase tracking-wide">
              <li class="flex items-center gap-3 bg-surface p-3 corner-full corner-tl-[#5a3fb0] corner-br-[#07030f]">
                <span class="size-10 grid place-items-center bg-primary text-primary-content text-lg">1P</span>
                <span class="mr-auto">You</span><span class="notif notif-success text-xs">ready</span>
              </li>
              <li class="flex items-center gap-3 bg-surface p-3 corner-full corner-tl-[#5a3fb0] corner-br-[#07030f]">
                <span class="size-10 grid place-items-center bg-secondary text-secondary-content text-lg">2P</span>
                <span class="mr-auto normal-case">pixel_witch</span><span class="notif notif-accent text-xs">new</span>
              </li>
              <li class="border-custom border-custom-selection [--pix-frame-scale:1] flex items-center gap-3 p-3 text-muted">
                <span class="size-10 grid place-items-center bg-surface text-lg">3P</span>
                <span class="hidden group-has-[#jam-match:checked]/jam:inline">Matchmaking</span>
                <span class="hidden group-has-[#jam-match:checked]/jam:inline-block loading-dots text-secondary" aria-hidden="true"></span>
                <span class="group-has-[#jam-match:checked]/jam:hidden">Empty slot</span>
              </li>
              <li class="border-custom border-custom-selection [--pix-frame-scale:1] flex items-center gap-3 p-3 text-muted">
                <span class="size-10 grid place-items-center bg-surface text-lg">4P</span>
                <span>Empty slot</span>
              </li>
            </ul>
          </div>
          <div class="mt-8 bg-neutral corner-void corner-tl-[#07030f] corner-br-[#2e5a78] p-4">
            <dl class="flex items-end justify-between font-cube-mono">
              <div><dt class="text-xs tracking-widest text-primary">SEATS TAKEN</dt><dd class="text-3xl"><span class="opacity-25" aria-hidden="true">0</span>212</dd></div>
              <div class="text-right"><dt class="text-xs tracking-widest text-primary">SEATS LEFT</dt><dd class="text-3xl text-accent"><span class="opacity-25" aria-hidden="true">00</span>88</dd></div>
            </dl>
            <progress class="progress progress-primary corner-void w-full mt-3" value="212" max="300" aria-label="212 seats taken out of 300"></progress>
          </div>
          <p class="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted">In the lobby: <kbd class="kbd kbd-xs kbd-secondary corner-full">Enter</kbd> ready <kbd class="kbd kbd-xs kbd-secondary corner-full">Tab</kbd> next slot <kbd class="kbd kbd-xs kbd-primary corner-full">Esc</kbd> leave</p>
        </div>
      </div>
    </div>
  </section>

  <footer class="bg-neutral border-t-[3px] border-primary px-5 py-12 text-center">
    <p class="font-display uppercase text-4xl tracking-widest text-primary [text-shadow:0_0_18px_var(--color-primary)]">Game over</p>
    <p class="mt-2 font-display uppercase tracking-[0.3em] text-accent">Continue? <a href="#signup" class="underline hover:text-secondary">Yes</a> / <a href="#top" class="underline hover:text-secondary">Back to the top</a><span class="loading-cursor" aria-hidden="true"></span></p>
    <nav class="mt-8 flex flex-wrap justify-center gap-6 text-muted" aria-label="Footer">
      <a href="#" class="hover:text-secondary">Code of conduct</a>
      <a href="#" class="hover:text-secondary">Past games</a>
      <a href="#" class="hover:text-secondary">Chat server</a>
    </nav>
    <p class="mt-4 text-sm text-muted">Neon Jam, 6th edition</p>
  </footer>

</div>`,
};

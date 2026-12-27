export default {
  slug: 'neon-jam',
  name: 'Neon Jam',
  kind: 'Game jam',
  audience: 'participants',
  about: 'Announcement of a 48-hour game jam, dressed as an arcade cabinet: a score line instead of a navigation bar, a synthwave sunset, a countdown, and four big round buttons to move around. Then a theme vote with radio buttons, the three days side by side, the rules in a hazard frame and a sign-up form in a neon frame.',
  uses: ['button', 'corners', 'radio', 'progress', 'toggle', 'input', 'notif', 'alert', 'frames', 'kbd', 'theming'],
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
    '--pix-color-top': '#22e0ff',
    '--pix-color-right': '#22e0ff',
    '--pix-color-bottom': '#22e0ff',
    '--pix-color-left': '#22e0ff',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans">

  <header class="bg-neutral border-b-[3px] border-primary font-display uppercase tracking-widest">
    <div class="max-w-6xl mx-auto px-5 py-3 grid grid-cols-3 items-center">
      <p class="leading-tight"><span class="block text-xs text-primary">Players</span><span class="text-2xl">000212</span></p>
      <a href="#top" class="justify-self-center flex items-center gap-3 text-2xl">
        <span class="size-10 grid place-items-center bg-secondary corner-full corner-white"><img src="/sites/gamepad.svg" alt="" class="size-8" /></span>
        <span class="hidden sm:inline">Neon Jam</span>
      </a>
      <p class="text-right leading-tight"><span class="block text-xs text-secondary">Seats</span><span class="text-2xl">000300</span></p>
    </div>
  </header>

  <section id="top" class="relative bg-neutral overflow-hidden">
    <img src="/sites/neonjam-hero.svg" alt="" class="absolute inset-x-0 bottom-0 w-full h-3/4 object-cover object-bottom [mask-image:linear-gradient(to_bottom,transparent,black_35%)]" />
    <div class="relative max-w-6xl mx-auto px-5 pt-14 pb-14 text-center">
      <span class="notif notif-accent notif-shadow font-display text-base">12 to 14 March, online</span>
      <h1 class="font-display uppercase text-6xl md:text-8xl leading-[0.9] tracking-wide mt-6 [text-shadow:0_0_24px_var(--color-primary)]">
        48 hours.<br /><span class="text-secondary [text-shadow:0_0_24px_var(--color-secondary)]">One theme.</span>
      </h1>
      <p class="mt-6 text-lg max-w-xl mx-auto">Make a game in a weekend, alone or with strangers. Any engine, any skill, one rule: it has to be finished on Sunday.</p>

      <dl class="mt-12 inline-grid grid-cols-4 gap-3 md:gap-5 font-display" aria-label="Time before the start">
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

      <p class="mt-12"><span class="inline-block bg-neutral px-5 py-1 font-display uppercase tracking-[0.4em] text-accent corner-x corner-accent"><span class="animate-pulse">Press a button</span></span></p>
      <nav class="mt-5 flex justify-center gap-5 md:gap-12 font-display uppercase tracking-widest text-xs md:text-sm" aria-label="Main">
        <a href="#theme" class="grid justify-items-center gap-3"><span class="btn btn-square btn-lg btn-secondary btn-depth corner-round corner-round-3 font-display text-2xl">A</span> Theme</a>
        <a href="#schedule" class="grid justify-items-center gap-3"><span class="btn btn-square btn-lg btn-accent btn-depth corner-round corner-round-3 font-display text-2xl">B</span> Schedule</a>
        <a href="#prizes" class="grid justify-items-center gap-3"><span class="btn btn-square btn-lg btn-[#f6e9ff] btn-depth corner-round corner-round-3 font-display text-2xl">C</span> Prizes</a>
        <a href="#signup" class="grid justify-items-center gap-3"><span class="btn btn-square btn-lg btn-primary btn-depth corner-round corner-round-3 font-display text-2xl">S</span> Start</a>
      </nav>
    </div>
  </section>

  <section id="theme" class="max-w-6xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-14 items-center">
    <div>
      <p class="font-display uppercase tracking-widest text-primary">The theme</p>
      <h2 class="font-display uppercase text-5xl mt-2">You choose it</h2>
      <p class="mt-4 text-lg text-muted">Four themes made it through the first round. The winner is announced on Friday at 18:00, and not one minute before.</p>
      <div class="alert alert-fill alert-surface corner-void mt-8" role="status">
        <span class="notif font-display">i</span>
        <p>One vote per person. You can change it until Thursday midnight.</p>
      </div>
    </div>
    <form class="bg-surface p-6 md:p-8 corner-void grid gap-6">
      <label class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 cursor-pointer">
        <input type="radio" name="jam-theme" class="radio radio-primary" checked />
        <span class="font-display text-xl uppercase tracking-wide">Out of power</span><span class="font-display text-secondary">38%</span>
        <progress class="progress progress-flat progress-primary col-span-3 h-3" value="38" max="100" aria-label="Out of power"></progress>
      </label>
      <label class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 cursor-pointer">
        <input type="radio" name="jam-theme" class="radio radio-primary" />
        <span class="font-display text-xl uppercase tracking-wide">Two buttons</span><span class="font-display text-secondary">27%</span>
        <progress class="progress progress-flat progress-secondary col-span-3 h-3" value="27" max="100" aria-label="Two buttons"></progress>
      </label>
      <label class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 cursor-pointer">
        <input type="radio" name="jam-theme" class="radio radio-primary" />
        <span class="font-display text-xl uppercase tracking-wide">The floor is music</span><span class="font-display text-secondary">21%</span>
        <progress class="progress progress-flat progress-secondary col-span-3 h-3" value="21" max="100" aria-label="The floor is music"></progress>
      </label>
      <label class="grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-2 cursor-pointer">
        <input type="radio" name="jam-theme" class="radio radio-primary" />
        <span class="font-display text-xl uppercase tracking-wide">Last train home</span><span class="font-display text-secondary">14%</span>
        <progress class="progress progress-flat progress-secondary col-span-3 h-3" value="14" max="100" aria-label="Last train home"></progress>
      </label>
      <button class="btn btn-secondary corner-void justify-self-start">Cast my vote</button>
    </form>
  </section>

  <section id="schedule" class="bg-surface border-y-[3px] border-primary">
    <div class="max-w-6xl mx-auto px-5 py-24">
      <p class="font-display uppercase tracking-widest text-primary">The weekend</p>
      <h2 class="font-display uppercase text-5xl mt-2">Three days, hour by hour</h2>
      <div class="mt-10 grid md:grid-cols-3 gap-6">
        <article class="bg-page p-6 corner-void">
          <h3 class="font-display uppercase text-3xl text-secondary">Friday</h3>
          <ol class="mt-5 grid gap-4">
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">18:00</span><span>Opening stream and theme reveal</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">18:30</span><span>Team matching for those who came alone</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">19:00</span><span>The clock starts. Go.</span></li>
          </ol>
        </article>
        <article class="bg-page p-6 corner-void">
          <h3 class="font-display uppercase text-3xl text-secondary">Saturday</h3>
          <ol class="mt-5 grid gap-4">
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">10:00</span><span>Help desk opens: art, audio, code</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">14:00</span><span>Playtest hour: swap builds with another team</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">23:00</span><span>Scope check. Cut the third level.</span></li>
          </ol>
        </article>
        <article class="bg-page p-6 corner-void corner-primary">
          <h3 class="font-display uppercase text-3xl text-primary">Sunday</h3>
          <ol class="mt-5 grid gap-4">
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">17:00</span><span>Last call: upload a build, any build</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">19:00</span><span>Submissions close. Hands off the keyboard.</span></li>
            <li class="grid grid-cols-[4rem_1fr] gap-3"><span class="font-display text-accent">20:30</span><span>Showcase stream and awards</span></li>
          </ol>
        </article>
      </div>
      <p class="mt-8 flex flex-wrap items-center gap-2 text-muted">
        Times are in CET. On the stream, press <kbd class="kbd kbd-sm kbd-secondary">F</kbd> for full screen and <kbd class="kbd kbd-sm kbd-secondary">M</kbd> to mute the host.
      </p>
    </div>
  </section>

  <section id="rules" class="px-8 pt-24">
    <div class="border-custom border-custom-hazard bg-[#2a2c33] max-w-4xl mx-auto px-5 py-8 md:px-10">
      <h2 class="font-display uppercase text-4xl text-accent text-center">Three rules, no more</h2>
      <ol class="mt-8 grid md:grid-cols-3 gap-8">
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-reverse">1</span><p><strong class="font-display uppercase tracking-wide">Made this weekend.</strong><br />Code and levels start at 19:00 on Friday.</p></li>
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-reverse">2</span><p><strong class="font-display uppercase tracking-wide">Credit what you borrow.</strong><br />Sounds, fonts, engines: say whose they are.</p></li>
        <li class="flex gap-4"><span class="size-12 shrink-0 grid place-items-center bg-accent text-accent-content font-display text-3xl corner-full corner-reverse">3</span><p><strong class="font-display uppercase tracking-wide">Be kind.</strong><br />To your team, to the judges, to your future self at 3 a.m.</p></li>
      </ol>
    </div>
  </section>

  <section id="prizes" class="max-w-6xl mx-auto px-5 py-24">

    <p class="font-display uppercase tracking-widest text-primary">The prizes</p>
    <h2 class="font-display uppercase text-5xl mt-2">Glory, mostly</h2>
    <div class="mt-10 grid md:grid-cols-3 gap-6 items-end">
      <article class="bg-surface p-6 text-center corner-void md:order-2 md:pb-12 corner-accent drop-shadow-[0_0_14px_#ffd23f80]">
        <img src="/sites/trophy.svg" alt="" class="size-28 mx-auto" />
        <h3 class="font-display uppercase text-3xl mt-4 text-accent">Grand prize</h3>
        <p class="mt-2 text-muted">Voted by everyone who shipped. A real trophy in the post, and your game on the front page for a year.</p>
      </article>
      <article class="bg-surface p-6 text-center corner-void md:order-1">
        <img src="/sites/trophy-silver.svg" alt="" class="size-20 mx-auto" />
        <h3 class="font-display uppercase text-2xl mt-4">Best use of the theme</h3>
        <p class="mt-2 text-muted">Picked by the three judges. The one that made them say &ldquo;oh, of course&rdquo;.</p>
      </article>
      <article class="bg-surface p-6 text-center corner-void md:order-3">
        <img src="/sites/trophy-bronze.svg" alt="" class="size-20 mx-auto" />
        <h3 class="font-display uppercase text-2xl mt-4">First jam</h3>
        <p class="mt-2 text-muted">For a team that had never finished a game before this weekend.</p>
      </article>
    </div>
    <p class="mt-8 flex flex-wrap justify-center gap-3">
      <span class="notif notif-primary font-display">Best audio</span>
      <span class="notif notif-secondary font-display">Best art</span>
      <span class="notif notif-accent font-display">Funniest bug</span>
      <span class="notif notif-surface font-display">Smallest build</span>
    </p>
  </section>

  <section id="signup" class="px-8 pb-28">
    <div class="border-custom border-custom-neon bg-[#0e1b2c] max-w-2xl mx-auto px-5 py-10 md:px-12">
      <h2 class="font-display uppercase text-5xl text-center">Sign up</h2>
      <p class="mt-3 text-center text-muted">Free, and it stays free. 212 of 300 seats are taken.</p>
      <progress class="progress progress-primary corner-void w-full mt-4" value="212" max="300" aria-label="Seats taken"></progress>
      <form class="mt-8 grid gap-6">
        <label class="grid gap-2">
          <span class="font-display uppercase tracking-wider">Your handle</span>
          <input type="text" required placeholder="pixel_witch" class="input corner-void bg-neutral text-neutral-content placeholder:text-muted w-full" />
        </label>
        <label class="grid gap-2">
          <span class="font-display uppercase tracking-wider">Email</span>
          <input type="email" required placeholder="you@jam.example" class="input corner-void bg-neutral text-neutral-content placeholder:text-muted w-full" />
        </label>
        <fieldset>
          <legend class="font-display uppercase tracking-wider">I come</legend>
          <div class="mt-3 flex flex-wrap">
            <label class="btn btn-sm btn-surface has-checked:btn-secondary corner-void"><input type="radio" name="jam-team" class="sr-only" checked /> Solo</label>
            <label class="btn btn-sm btn-surface has-checked:btn-secondary corner-void"><input type="radio" name="jam-team" class="sr-only" /> As a duo</label>
            <label class="btn btn-sm btn-surface has-checked:btn-secondary corner-void"><input type="radio" name="jam-team" class="sr-only" /> As a team</label>
          </div>
        </fieldset>
        <label class="flex items-center justify-between gap-4 cursor-pointer">
          <span>Find me teammates on Friday</span>
          <input type="checkbox" class="toggle-classic toggle-primary corner-full" checked />
        </label>
        <button class="btn btn-lg btn-primary btn-depth corner-void">Count me in</button>
      </form>
    </div>
  </section>

  <footer class="bg-neutral border-t-[3px] border-primary px-5 py-12 text-center">
    <p class="font-display uppercase text-4xl tracking-widest text-primary [text-shadow:0_0_18px_var(--color-primary)]">Game over</p>
    <p class="mt-2 font-display uppercase tracking-[0.3em] text-accent">Continue? <a href="#signup" class="underline hover:text-secondary">Yes</a> / <a href="#top" class="underline hover:text-secondary">Back to the top</a></p>
    <nav class="mt-8 flex flex-wrap justify-center gap-6 text-muted">
      <a href="#" class="hover:text-secondary">Code of conduct</a>
      <a href="#" class="hover:text-secondary">Past games</a>
      <a href="#" class="hover:text-secondary">Discord</a>
    </nav>
    <p class="mt-4 text-sm text-muted">Neon Jam, 6th edition</p>
  </footer>

</div>`,
};

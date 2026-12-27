export default {
  slug: 'emberfall',
  name: 'Emberfall',
  kind: 'Indie game',
  audience: 'players',
  about: 'Home of a dark fantasy RPG built as a title screen: no navigation bar but the start menu of the game, a life bar on top, the regions as expo cards, a hero picker with its inventory, a quest log on parchment and a wishlist form in a lava frame.',
  uses: ['corners', 'button', 'card', 'progress', 'checkbox', 'tooltip', 'kbd', 'notif', 'details', 'input', 'frames', 'recipe-game-ui'],
  theme: {
    '--font-display': 'var(--font-cube-bold)',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#17131f',
    '--color-page-content': '#efe6d5',
    '--color-surface': '#261d33',
    '--color-surface-content': '#efe6d5',
    '--color-primary': '#e2582c',
    '--color-primary-content': '#fff4e2',
    '--color-secondary': '#f2b84b',
    '--color-secondary-content': '#2a1708',
    '--color-accent': '#8a6bd6',
    '--color-accent-content': '#ffffff',
    '--color-neutral': '#0d0a12',
    '--color-neutral-content': '#efe6d5',
    '--color-muted': '#a99bb5',
    '--color-success': '#6fae3d',
    '--pix-color-top': '#5a4870',
    '--pix-color-right': '#5a4870',
    '--pix-color-bottom': '#5a4870',
    '--pix-color-left': '#5a4870',
    '--pix-border-size': '4px',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans">

  <section id="top" class="relative overflow-hidden md:min-h-screen flex flex-col">
    <img src="/sites/emberfall-hero.svg" alt="" class="absolute inset-x-0 bottom-0 w-full h-96 md:h-full object-cover object-[78%_100%] md:object-[58%_100%] lg:object-[78%_100%]" />
    <div class="hidden md:block absolute inset-0 bg-linear-to-r from-page from-20% via-page/60 to-transparent"></div>

    <div class="relative flex items-center gap-4 px-5 py-4 font-cube">
      <p class="flex gap-1" aria-label="3 lives"><img src="/sites/heart.svg" alt="" class="size-6" /><img src="/sites/heart.svg" alt="" class="size-6" /><img src="/sites/heart.svg" alt="" class="size-6" /></p>
      <progress class="hidden sm:block progress progress-[#d83a3a] corner-void w-40" value="72" max="100" aria-label="Health"></progress>
      <span class="hidden sm:inline text-muted">Lv. 1</span>
      <span class="ml-auto max-sm:hidden notif notif-secondary notif-shadow whitespace-nowrap">Demo out now</span>
      <a href="#wishlist" class="max-sm:ml-auto btn btn-xs btn-primary corner-full">Wishlist</a>
    </div>

    <div class="relative flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto px-5 pt-8 pb-96 md:py-12">
      <p class="flex items-center gap-3 font-cube text-secondary"><img src="/sites/flame.svg" alt="" class="size-8" /> Cold Hearth Games presents</p>
      <h1 class="font-display text-5xl sm:text-6xl md:text-8xl leading-none mt-3">Ember<span class="text-primary">fall</span></h1>
      <p class="mt-5 max-w-md text-lg">The last fire is going out. Carry it across a kingdom that has forgotten the sun, and decide who gets to stay warm.</p>

      <nav class="mt-10 grid gap-1 w-fit font-display text-2xl" aria-label="Main menu">
        <a href="#wishlist" class="flex items-center gap-3 px-3 py-1 text-secondary hover:bg-neutral/70"><span class="text-primary">&gt;</span> Play the demo</a>
        <a href="#world" class="group/item flex items-center gap-3 px-3 py-1 hover:text-secondary hover:bg-neutral/70"><span class="text-primary invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span> The world</a>
        <a href="#heroes" class="group/item flex items-center gap-3 px-3 py-1 hover:text-secondary hover:bg-neutral/70"><span class="text-primary invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span> Heroes</a>
        <a href="#press" class="group/item flex items-center gap-3 px-3 py-1 hover:text-secondary hover:bg-neutral/70"><span class="text-primary invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span> The press</a>
        <a href="#faq" class="group/item flex items-center gap-3 px-3 py-1 hover:text-secondary hover:bg-neutral/70"><span class="text-primary invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span> Quest log</a>
      </nav>
    </div>

    <div class="relative hidden md:flex items-center justify-between gap-3 px-5 py-4 font-cube text-muted">
      <p class="flex items-center gap-2 animate-pulse">Press <kbd class="kbd kbd-sm kbd-secondary">Enter</kbd> to light the fire</p>
      <p>demo 0.9.3</p>
    </div>
  </section>

  <section class="max-w-6xl mx-auto px-5 pt-16">
    <dl class="grid grid-cols-2 md:grid-cols-4 bg-surface corner-void corner-secondary text-center md:divide-x-4 divide-neutral">
      <div class="flex flex-col-reverse px-4 py-5">
        <dt class="font-cube text-muted">hours of story</dt>
        <dd class="font-display text-4xl text-secondary">40+</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-5">
        <dt class="font-cube text-muted">heroes to play</dt>
        <dd class="font-display text-4xl text-secondary">3</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-5">
        <dt class="font-cube text-muted">relics to find</dt>
        <dd class="font-display text-4xl text-secondary">120</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-5">
        <dt class="font-cube text-muted">flame to keep</dt>
        <dd class="font-display text-4xl text-secondary">1</dd>
      </div>
    </dl>
  </section>

  <section id="world" class="max-w-6xl mx-auto px-5 py-24">
    <p class="font-cube text-primary text-lg">The world</p>
    <h2 class="font-display text-4xl mt-2">A kingdom after the sun</h2>
    <p class="mt-4 text-muted max-w-2xl">
      Nine regions, one long night. Every village you reach is colder than the last,
      and every fire you light changes who is still there when you come back.
    </p>
    <div class="mt-10 grid sm:grid-cols-3 gap-6">
      <section class="card card-secondary card-expo aspect-3/4" style="background-image: url('/sites/emberfall-hero.svg'); background-size: 420%; background-position: 79% 66%">
        <span class="notif notif-primary font-cube">Act I</span>
        <article class="card-content" tabindex="0">
          <span class="card-tag font-cube">Region</span>
          <h3 class="card-title">Castle Varn</h3>
          <p>The gate is open and nobody is at it. Start here, leave before dawn.</p>
        </article>
      </section>
      <section class="card card-secondary card-expo aspect-3/4" style="background-image: url('/sites/emberfall-hero.svg'); background-size: 420%; background-position: 16% 6%">
        <span class="notif notif-accent font-cube">Act II</span>
        <article class="card-content" tabindex="0">
          <span class="card-tag font-cube">Region</span>
          <h3 class="card-title">The Pale Reach</h3>
          <p>A moon that never sets over a city that sank. Bring a boat, or a friend who floats.</p>
        </article>
      </section>
      <section class="card card-secondary card-expo aspect-3/4" style="background-image: url('/sites/emberfall-hero.svg'); background-size: 420%; background-position: 42% 88%">
        <span class="notif notif-secondary font-cube">Act III</span>
        <article class="card-content" tabindex="0">
          <span class="card-tag font-cube">Region</span>
          <h3 class="card-title">The Ashen Road</h3>
          <p>Nine days of hills between you and the hearth. The embers show the way.</p>
        </article>
      </section>
    </div>

    <div class="mt-20 grid md:grid-cols-2 gap-14 items-center">
    <div>
      <ul class="grid gap-5">
        <li class="flex items-center gap-4">
          <span class="size-14 shrink-0 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/sword.svg" alt="" class="size-9" /></span>
          <p><strong class="font-cube text-lg text-secondary">Combat with weight.</strong><br />Every swing costs breath. Read the enemy, then commit.</p>
        </li>
        <li class="flex items-center gap-4">
          <span class="size-14 shrink-0 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/potion.svg" alt="" class="size-9" /></span>
          <p><strong class="font-cube text-lg text-secondary">Brew what you find.</strong><br />Sixty ingredients, no recipe book. Your notes are the guide.</p>
        </li>
        <li class="flex items-center gap-4">
          <span class="size-14 shrink-0 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/scroll.svg" alt="" class="size-9" /></span>
          <p><strong class="font-cube text-lg text-secondary">Choices that burn.</strong><br />One ember, many hearths. Whoever you warm remembers it.</p>
        </li>
      </ul>
    </div>
    <figure class="border-custom border-custom-gothic bg-[#221a26] m-4">
      <div class="relative">
        <img src="/sites/emberfall-hero.svg" alt="The castle of Emberfall at dusk" class="w-full aspect-4/3 object-cover object-[72%_70%]" />
        <span class="absolute left-3 bottom-3 notif notif-primary font-cube">Act I: the long road</span>
      </div>
      <figcaption class="px-4 py-3 font-cube text-muted">Castle Varn, the first night. Captured in game.</figcaption>
    </figure>
    </div>
  </section>

  <section id="heroes" class="group bg-surface border-y-4 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-24">
      <p class="font-cube text-primary text-lg">The heroes</p>
      <h2 class="font-display text-4xl mt-2">Choose who carries it</h2>

      <div class="mt-8 flex flex-wrap" role="radiogroup" aria-label="Hero">
        <label class="btn btn-page has-checked:btn-primary corner-full font-cube">
          <input type="radio" name="hero" id="hero-knight" class="sr-only" checked /> Knight
        </label>
        <label class="btn btn-page has-checked:btn-primary corner-full font-cube">
          <input type="radio" name="hero" id="hero-mage" class="sr-only" /> Mage
        </label>
        <label class="btn btn-page has-checked:btn-primary corner-full font-cube">
          <input type="radio" name="hero" id="hero-rogue" class="sr-only" /> Rogue
        </label>
      </div>

      <article class="hidden group-has-[#hero-knight:checked]:grid md:grid-cols-[auto_1fr] gap-8 items-center mt-6 bg-page p-6 md:p-8 corner-void">
        <div class="size-44 grid place-items-center bg-neutral corner-full corner-secondary"><img src="/sites/knight.svg" alt="" class="size-32" /></div>
        <div>
          <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Ser Halden <span class="notif notif-accent text-xs font-cube">Knight</span></h3>
          <p class="mt-2 text-muted max-w-xl">Last of the gate wardens. Slow to start, impossible to stop, and still polishing a helmet nobody is left to inspect.</p>
          <dl class="mt-5 grid grid-cols-[5rem_1fr] items-center gap-x-4 gap-y-3 font-cube max-w-md">
            <dt>Might</dt><dd><progress class="progress progress-primary corner-void w-full" value="90" max="100" aria-label="Might"></progress></dd>
            <dt>Arcana</dt><dd><progress class="progress progress-accent corner-void w-full" value="25" max="100" aria-label="Arcana"></progress></dd>
            <dt>Guile</dt><dd><progress class="progress progress-secondary corner-void w-full" value="40" max="100" aria-label="Guile"></progress></dd>
          </dl>
          <p class="mt-6 font-cube text-muted">Starts with</p>
          <div class="mt-2 flex gap-1 w-fit bg-neutral p-1 corner-full">
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Warden's blade" tabindex="0"><img src="/sites/sword.svg" alt="Warden's blade" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Second wind" tabindex="0"><img src="/sites/heart.svg" alt="Second wind" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Gate ale" tabindex="0"><img src="/sites/potion.svg" alt="Gate ale" class="size-8" /></span>
          </div>
        </div>
      </article>

      <article class="hidden group-has-[#hero-mage:checked]:grid md:grid-cols-[auto_1fr] gap-8 items-center mt-6 bg-page p-6 md:p-8 corner-void">
        <div class="size-44 grid place-items-center bg-neutral corner-full corner-secondary"><img src="/sites/mage.svg" alt="" class="size-32" /></div>
        <div>
          <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Old Wren <span class="notif notif-accent text-xs font-cube">Mage</span></h3>
          <p class="mt-2 text-muted max-w-xl">Taught three kings to read and outlived all of them. Fragile, forgetful, and able to set the weather on fire.</p>
          <dl class="mt-5 grid grid-cols-[5rem_1fr] items-center gap-x-4 gap-y-3 font-cube max-w-md">
            <dt>Might</dt><dd><progress class="progress progress-primary corner-void w-full" value="20" max="100" aria-label="Might"></progress></dd>
            <dt>Arcana</dt><dd><progress class="progress progress-accent corner-void w-full" value="95" max="100" aria-label="Arcana"></progress></dd>
            <dt>Guile</dt><dd><progress class="progress progress-secondary corner-void w-full" value="55" max="100" aria-label="Guile"></progress></dd>
          </dl>
          <p class="mt-6 font-cube text-muted">Starts with</p>
          <div class="mt-2 flex gap-1 w-fit bg-neutral p-1 corner-full">
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Unfinished spell" tabindex="0"><img src="/sites/scroll.svg" alt="Unfinished spell" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Bottled storm" tabindex="0"><img src="/sites/potion.svg" alt="Bottled storm" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="A fallen star" tabindex="0"><img src="/sites/star.svg" alt="A fallen star" class="size-8" /></span>
          </div>
        </div>
      </article>

      <article class="hidden group-has-[#hero-rogue:checked]:grid md:grid-cols-[auto_1fr] gap-8 items-center mt-6 bg-page p-6 md:p-8 corner-void">
        <div class="size-44 grid place-items-center bg-neutral corner-full corner-secondary"><img src="/sites/rogue.svg" alt="" class="size-32" /></div>
        <div>
          <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Sable <span class="notif notif-accent text-xs font-cube">Rogue</span></h3>
          <p class="mt-2 text-muted max-w-xl">Nobody knows the face under the hood, including two former employers. Fast, quiet, and never where the blow lands.</p>
          <dl class="mt-5 grid grid-cols-[5rem_1fr] items-center gap-x-4 gap-y-3 font-cube max-w-md">
            <dt>Might</dt><dd><progress class="progress progress-primary corner-void w-full" value="45" max="100" aria-label="Might"></progress></dd>
            <dt>Arcana</dt><dd><progress class="progress progress-accent corner-void w-full" value="35" max="100" aria-label="Arcana"></progress></dd>
            <dt>Guile</dt><dd><progress class="progress progress-secondary corner-void w-full" value="95" max="100" aria-label="Guile"></progress></dd>
          </dl>
          <p class="mt-6 font-cube text-muted">Starts with</p>
          <div class="mt-2 flex gap-1 w-fit bg-neutral p-1 corner-full">
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Borrowed knife" tabindex="0"><img src="/sites/sword.svg" alt="Borrowed knife" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Lucky coin" tabindex="0"><img src="/sites/star.svg" alt="Lucky coin" class="size-8" /></span>
            <span class="tooltip tooltip-font-cube size-12 grid place-items-center bg-surface corner-full corner-reverse" data-tip="Map, mostly right" tabindex="0"><img src="/sites/scroll.svg" alt="Map, mostly right" class="size-8" /></span>
          </div>
        </div>
      </article>
    </div>
  </section>

  <section id="press" class="max-w-6xl mx-auto px-5 py-24">
    <p class="font-cube text-primary text-lg">The press</p>
    <h2 class="font-display text-4xl mt-2">What the travellers say</h2>
    <div class="mt-10 grid md:grid-cols-3 gap-6">
      <figure class="flex items-start gap-4 bg-neutral p-4 corner-void corner-white">
        <span class="size-14 shrink-0 grid place-items-center bg-primary text-primary-content corner-full corner-white font-display text-2xl">L</span>
        <div>
          <figcaption class="font-cube text-secondary">Pixel Lantern</figcaption>
          <blockquote class="font-cube text-lg leading-snug mt-1">The most beautiful night I have ever been lost in.</blockquote>
          <p class="mt-2 flex gap-1" aria-label="5 out of 5"><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /></p>
        </div>
      </figure>
      <figure class="flex items-start gap-4 bg-neutral p-4 corner-void corner-white">
        <span class="size-14 shrink-0 grid place-items-center bg-accent text-accent-content corner-full corner-white font-display text-2xl">S</span>
        <div>
          <figcaption class="font-cube text-secondary">The Save Point</figcaption>
          <blockquote class="font-cube text-lg leading-snug mt-1">I gave my ember to a baker. I regret nothing.</blockquote>
          <p class="mt-2 flex gap-1" aria-label="5 out of 5"><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /></p>
        </div>
      </figure>
      <figure class="flex items-start gap-4 bg-neutral p-4 corner-void corner-white">
        <span class="size-14 shrink-0 grid place-items-center bg-secondary text-secondary-content corner-full corner-white font-display text-2xl">C</span>
        <div>
          <figcaption class="font-cube text-secondary">Couch Quest Weekly</figcaption>
          <blockquote class="font-cube text-lg leading-snug mt-1">Hard, fair, and warmer than it looks.</blockquote>
          <p class="mt-2 flex gap-1" aria-label="4 out of 5"><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5" /><img src="/sites/star.svg" alt="" class="size-5 opacity-25" /></p>
        </div>
      </figure>
    </div>
  </section>

  <section id="faq" class="max-w-6xl mx-auto px-5 pb-24 grid md:grid-cols-2 gap-14 items-start">
    <div class="border-custom border-custom-parchment bg-[#f1dfb5] text-neutral m-5 px-6 py-8">
      <h2 class="font-display text-3xl">Quest log</h2>
      <p class="font-cube text-lg">How far along we are</p>
      <ul class="mt-6 grid gap-5 font-cube text-lg">
        <li><label class="flex items-center gap-3"><input type="checkbox" checked class="checkbox checkbox-success corner-full" /> Act I: the long road</label></li>
        <li><label class="flex items-center gap-3"><input type="checkbox" checked class="checkbox checkbox-success corner-full" /> A demo on three systems</label></li>
        <li>
          <label class="flex items-center gap-3"><input type="checkbox" class="checkbox checkbox-success corner-full" /> Act II: the drowned city <span class="ml-auto">80%</span></label>
          <progress class="progress progress-secondary corner-full w-full mt-2" value="80" max="100" aria-label="Act II"></progress>
        </li>
        <li>
          <label class="flex items-center gap-3"><input type="checkbox" class="checkbox checkbox-success corner-full" /> Act III: the hearth <span class="ml-auto">35%</span></label>
          <progress class="progress progress-primary corner-full w-full mt-2" value="35" max="100" aria-label="Act III"></progress>
        </li>
      </ul>
      <p class="mt-6">Saves from the demo carry over to the full game.</p>
    </div>
    <div>

      <p class="font-cube text-primary text-lg">Questions</p>
      <h2 class="font-display text-4xl mt-2">Before you set out</h2>
      <div class="mt-8 grid gap-3">
        <details name="ember-faq" open class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">When does it come out?</summary>
          <p class="text-muted mt-3">When Act III is as good as Act I. The bars on the left are honest: we update them every month.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Which platforms?</summary>
          <p class="text-muted mt-3">Windows, macOS and Linux on day one, and it runs well on handhelds. Consoles come after.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Is it hard?</summary>
          <p class="text-muted mt-3">It can be. Three settings change how much a mistake costs, and none of them locks an ending.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Is there a shop in the game?</summary>
          <p class="text-muted mt-3">No. You buy the game once and that is all of it.</p>
        </details>
      </div>
    </div>
  </section>

  <section id="wishlist" class="px-10 pb-28">
    <div class="border-custom border-custom-lava bg-[#2b1512] max-w-3xl mx-auto px-5 py-10 md:px-12 text-center">
      <img src="/sites/flame.svg" alt="" class="size-16 mx-auto" />
      <h2 class="font-display text-4xl mt-4">Keep a light on</h2>
      <p class="mt-3 text-muted max-w-md mx-auto">One letter when the demo changes, one when the gates open. Nothing else.</p>
      <form class="mt-8 flex flex-wrap justify-center gap-3">
        <input type="email" required placeholder="you@hearth.example" aria-label="Email" class="input corner-full corner-secondary bg-neutral text-neutral-content placeholder:text-muted w-full sm:w-72" />
        <button class="btn btn-primary corner-full">Send me a raven</button>
      </form>
    </div>
  </section>

  <footer class="bg-neutral border-t-4 border-surface px-5 py-14 text-center font-cube text-muted">
    <img src="/sites/flame.svg" alt="" class="size-10 mx-auto" />
    <p class="mt-3 font-display text-2xl text-page-content">Thank you for reading</p>
    <p class="mt-1">Emberfall is made by four people at Cold Hearth Games.</p>
    <nav class="mt-6 flex justify-center gap-6">
      <a href="#" class="hover:text-secondary">Press kit</a>
      <a href="#" class="hover:text-secondary">Devlog</a>
      <a href="#" class="hover:text-secondary">Contact</a>
    </nav>
  </footer>

</div>`,
};

export default {
  slug: 'marlow-finch',
  name: 'Marlow Finch',
  kind: 'Portfolio',
  audience: 'clients and studios',
  about: 'Portfolio of a pixel artist, hung like a small museum: a split first screen with the picture on one half and a numbered table of contents on the other, then a wall where every piece has its own frame and label, sorted by a row of radio buttons. A palette with tooltips and a commission form close the visit.',
  uses: ['frames', 'corners', 'button', 'card', 'tooltip', 'notif', 'input', 'checkbox', 'recipe-navigation'],
  theme: {
    '--font-display': 'var(--font-cube)',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#f4f1ea',
    '--color-page-content': '#1b1524',
    '--color-surface': '#ffffff',
    '--color-surface-content': '#1b1524',
    '--color-primary': '#2f4bd8',
    '--color-primary-content': '#ffffff',
    '--color-secondary': '#f25c54',
    '--color-secondary-content': '#2a0a08',
    '--color-accent': '#f2c14e',
    '--color-accent-content': '#2a1f05',
    '--color-neutral': '#1b1524',
    '--color-neutral-content': '#f4f1ea',
    '--color-muted': '#6b6475',
    '--pix-color-top': '#1b1524',
    '--pix-color-right': '#1b1524',
    '--pix-color-bottom': '#1b1524',
    '--pix-color-left': '#1b1524',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans">

  <section id="top" class="grid md:grid-cols-2 md:min-h-screen">
    <figure class="relative min-h-96 border-b-[3px] md:border-b-0 md:border-r-[3px] border-neutral">
      <img src="/sites/lighthouse.svg" alt="A red and white lighthouse on a rock at night, its beam crossing a full moon" class="absolute inset-0 size-full object-cover object-[70%_50%]" />
      <figcaption class="absolute left-4 bottom-4 bg-surface px-4 py-2 text-sm corner-full">
        <strong class="font-display text-lg font-normal">The keeper is in</strong><br />
        <span class="text-muted">2026 &middot; 96 by 96 pixels &middot; 14 colors</span>
      </figcaption>
    </figure>

    <div class="flex flex-col gap-10 px-6 py-8 md:px-12 md:py-10">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <a href="#top" class="flex items-center gap-3 font-display text-2xl whitespace-nowrap">
          <img src="/sites/artist.svg" alt="" class="size-10" /> Marlow Finch
        </a>
        <span class="notif notif-accent notif-shadow font-display">Booking for April</span>
      </div>

      <div class="my-auto">
        <h1 class="font-display text-5xl xl:text-6xl leading-none">Small pictures, drawn one <span class="bg-primary text-primary-content px-2">square</span> at a time.</h1>
        <p class="mt-6 text-lg text-muted max-w-lg">I am a pixel artist. I make scenes, characters and whole sets of items for games, books and the odd bakery. Twelve years in, I still count the pixels.</p>
      </div>

      <nav class="font-display text-2xl" aria-label="Contents">
        <a href="#work" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-[3px] border-neutral hover:bg-accent"><span class="text-base text-muted">01</span> The wall <span class="ml-auto invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span></a>
        <a href="#commissions" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-[3px] border-neutral hover:bg-accent"><span class="text-base text-muted">02</span> Commissions <span class="ml-auto invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span></a>
        <a href="#about" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-[3px] border-neutral hover:bg-accent"><span class="text-base text-muted">03</span> About <span class="ml-auto invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span></a>
        <a href="#contact" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-[3px] border-b-[3px] border-neutral hover:bg-accent"><span class="text-base text-muted">04</span> Write to me <span class="ml-auto invisible group-hover/item:visible group-focus-visible/item:visible">&gt;</span></a>
      </nav>
    </div>
  </section>

  <section id="work" class="group bg-surface border-y-[3px] border-neutral overflow-hidden">
    <div class="max-w-6xl mx-auto px-5 py-20">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <h2 class="font-display text-5xl">The wall</h2>
        <div class="flex flex-wrap" role="radiogroup" aria-label="Kind of work">
          <label class="btn btn-sm max-sm:px-3 btn-page has-checked:btn-primary corner-full font-display"><input type="radio" name="work" id="work-all" class="sr-only" checked /> All</label>
          <label class="btn btn-sm max-sm:px-3 btn-page has-checked:btn-primary corner-full font-display"><input type="radio" name="work" id="work-scenes" class="sr-only" /> Scenes</label>
          <label class="btn btn-sm max-sm:px-3 btn-page has-checked:btn-primary corner-full font-display"><input type="radio" name="work" id="work-characters" class="sr-only" /> Characters</label>
          <label class="btn btn-sm max-sm:px-3 btn-page has-checked:btn-primary corner-full font-display"><input type="radio" name="work" id="work-items" class="sr-only" /> Items</label>
        </div>
      </div>

      <div class="mt-14 px-4 grid md:grid-cols-6 gap-x-14 gap-y-16 items-end">
        <figure class="md:col-span-4 group-has-[#work-characters:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-lacquer"><img src="/sites/emberfall-hero.svg" alt="A castle at dusk under a crescent moon" class="block w-full" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Dusk at Castle Varn</strong> <span class="text-muted">&middot; title screen, 192 by 96</span></figcaption>
        </figure>
        <figure class="md:col-span-2 group-has-[#work-scenes:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-bevel"><img src="/sites/cat.svg" alt="An orange cat, sitting" class="block w-full bg-accent p-6" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Biscuit</strong> <span class="text-muted">&middot; my cat, 16 by 16</span></figcaption>
        </figure>
        <figure class="md:col-span-3 group-has-[#work-scenes:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-crystal"><img src="/sites/sheet-heroes.svg" alt="Three portraits: a knight, a mage and a hooded rogue" class="block w-full" /></div>
          <figcaption class="mt-10 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Three who carry it</strong> <span class="text-muted">&middot; portraits for a game</span></figcaption>
        </figure>
        <figure class="md:col-span-3 group-has-[#work-scenes:checked]:hidden group-has-[#work-characters:checked]:hidden">
          <div class="border-custom border-custom-plate [--pix-frame-scale:1]"><img src="/sites/sheet-items.svg" alt="Six inventory icons: sword, potion, map, pickaxe, heart, star" class="block w-full" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Starter kit</strong> <span class="text-muted">&middot; 6 of 120 icons, 16 colors</span></figcaption>
        </figure>
        <figure class="md:col-span-2 group-has-[#work-characters:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-crimson"><img src="/sites/crumb-shop.svg" alt="The front of a bakery with a striped awning and a green door" class="block w-full" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">The green door</strong> <span class="text-muted">&middot; a shop sign</span></figcaption>
        </figure>
        <figure class="md:col-span-4 group-has-[#work-characters:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-navy"><img src="/sites/neonjam-hero.svg" alt="A striped sun setting behind a pink grid" class="block w-full" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Sunset, 6th edition</strong> <span class="text-muted">&middot; poster of a game jam</span></figcaption>
        </figure>
        <figure class="md:col-span-4 group-has-[#work-characters:checked]:hidden group-has-[#work-items:checked]:hidden">
          <div class="border-custom border-custom-jade"><img src="/sites/blockhaven-hero.svg" alt="A blocky landscape with trees, a pond and a small house" class="block w-full" /></div>
          <figcaption class="mt-6 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">A quiet server</strong> <span class="text-muted">&middot; banner, every block is 8 pixels</span></figcaption>
        </figure>
        <figure class="md:col-span-2 group-has-[#work-scenes:checked]:hidden group-has-[#work-characters:checked]:hidden">
          <div class="border-custom border-custom-leaves"><img src="/sites/sheet-bakery.svg" alt="Six pastries and a cup of coffee" class="block w-full" /></div>
          <figcaption class="mt-9 w-fit bg-page px-3 py-1 text-sm corner-full"><strong class="font-display text-lg font-normal">Counter, 7 a.m.</strong> <span class="text-muted">&middot; for a menu board</span></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section id="commissions" class="max-w-6xl mx-auto px-5 py-20">
    <h2 class="font-display text-5xl">Commissions</h2>
    <p class="mt-3 text-lg text-muted max-w-2xl">Three sizes of work. Prices are a starting point: write to me with the idea and I answer with a number within two days.</p>
    <div class="mt-10 grid md:grid-cols-3 gap-6">
      <article class="card card-neutral bg-surface p-6 flex flex-col">
        <img src="/sites/potion.svg" alt="" class="size-14" />
        <h3 class="font-display text-3xl mt-4">A sprite</h3>
        <p class="mt-2 text-muted">One character or object, up to 32 by 32, with its palette.</p>
        <p class="mt-auto pt-6 font-display text-2xl">from 40 &euro;</p>
        <p class="text-sm text-muted">about three days</p>
      </article>
      <article class="card card-primary bg-surface p-6 flex flex-col">
        <img src="/sites/scroll.svg" alt="" class="size-14" />
        <h3 class="font-display text-3xl mt-4">A scene</h3>
        <p class="mt-2 text-muted">A full picture for a title screen, a cover or a wall. Two rounds of changes.</p>
        <p class="mt-auto pt-6 font-display text-2xl">from 350 &euro;</p>
        <p class="text-sm text-muted">two to three weeks</p>
      </article>
      <article class="card card-neutral bg-surface p-6 flex flex-col">
        <img src="/sites/sword.svg" alt="" class="size-14" />
        <h3 class="font-display text-3xl mt-4">A game kit</h3>
        <p class="mt-2 text-muted">Characters, tiles and icons that belong together, delivered as sheets.</p>
        <p class="mt-auto pt-6 font-display text-2xl">by the week</p>
        <p class="text-sm text-muted">let us talk</p>
      </article>
    </div>
    <ol class="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <li class="flex gap-4"><span class="size-10 shrink-0 grid place-items-center bg-neutral text-neutral-content font-display text-xl">1</span><p><strong>The brief.</strong> What it is for, how big, and three pictures you like.</p></li>
      <li class="flex gap-4"><span class="size-10 shrink-0 grid place-items-center bg-neutral text-neutral-content font-display text-xl">2</span><p><strong>The sketch.</strong> Shapes and palette, quick to change.</p></li>
      <li class="flex gap-4"><span class="size-10 shrink-0 grid place-items-center bg-neutral text-neutral-content font-display text-xl">3</span><p><strong>The pixels.</strong> The long part. You see it twice on the way.</p></li>
      <li class="flex gap-4"><span class="size-10 shrink-0 grid place-items-center bg-primary text-primary-content font-display text-xl">4</span><p><strong>The files.</strong> PNG at 1x and 8x, the source, the palette.</p></li>
    </ol>
  </section>

  <section id="about" class="bg-neutral text-neutral-content overflow-hidden">
    <div class="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-[auto_1fr] gap-14 items-center">
      <div class="size-48 grid place-items-center bg-accent corner-full corner-white justify-self-center"><img src="/sites/artist.svg" alt="Marlow, drawn as a 16 by 16 portrait with a red beret" class="size-36" /></div>
      <div>
        <h2 class="font-display text-5xl">About</h2>
        <p class="mt-4 text-lg max-w-2xl">I started with a hand-me-down console and graph paper. Today I work from a small room above a bakery, with one cat and a rule: never more than 32 colors.</p>
        <p class="mt-8 font-display text-lg text-accent">The palette of this year</p>
        <div class="mt-3 flex flex-wrap gap-2">
          <span class="tooltip tooltip-font-cube" data-tip="#1b1524 ink" tabindex="0"><span class="block size-10 bg-[#1b1524] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#2f4bd8 ultramarine" tabindex="0"><span class="block size-10 bg-[#2f4bd8] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#5c8dff sea" tabindex="0"><span class="block size-10 bg-[#5c8dff] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#f25c54 buoy red" tabindex="0"><span class="block size-10 bg-[#f25c54] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#f2c14e lamp" tabindex="0"><span class="block size-10 bg-[#f2c14e] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#f7e9a0 moon" tabindex="0"><span class="block size-10 bg-[#f7e9a0] corner-full corner-white"></span></span>
          <span class="tooltip tooltip-font-cube" data-tip="#f4f1ea paper" tabindex="0"><span class="block size-10 bg-[#f4f1ea] corner-full corner-white"></span></span>
        </div>
      </div>
    </div>
  </section>

  <section id="contact" class="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-14">
    <div>
      <h2 class="font-display text-5xl">Tell me about it</h2>
      <p class="mt-4 text-lg text-muted">A game, a cover, a sign for your shop. The more you say now, the fewer messages we need later.</p>
      <ul class="mt-8 grid gap-3">
        <li class="flex items-center gap-3"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full" checked disabled aria-label="Taken" /> January to March: full</li>
        <li class="flex items-center gap-3"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full" disabled aria-label="Free" /> April: two places left</li>
        <li class="flex items-center gap-3"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full" disabled aria-label="Free" /> May and after: open</li>
      </ul>
      <p class="mt-10 flex items-center gap-4 max-w-sm bg-accent text-accent-content p-4 corner-round corner-round-3 corner-neutral -rotate-1">
        <img src="/sites/cat.svg" alt="" class="size-14 shrink-0" />
        <span>Biscuit reads the mail first. I answer the rest within two days.</span>
      </p>
    </div>
    <form class="card card-neutral bg-surface p-6 md:p-8 grid gap-5">
      <label class="grid gap-2">
        <span class="font-display text-lg">Your name</span>
        <input type="text" required class="input corner-full corner-neutral w-full" />
      </label>
      <label class="grid gap-2">
        <span class="font-display text-lg">Email</span>
        <input type="email" required class="input corner-full corner-neutral w-full" />
      </label>
      <fieldset>
        <legend class="font-display text-lg">It is for</legend>
        <div class="mt-2 flex flex-wrap">
          <label class="btn btn-sm btn-page has-checked:btn-primary corner-full"><input type="radio" name="finch-kind" class="sr-only" checked /> A sprite</label>
          <label class="btn btn-sm btn-page has-checked:btn-primary corner-full"><input type="radio" name="finch-kind" class="sr-only" /> A scene</label>
          <label class="btn btn-sm btn-page has-checked:btn-primary corner-full"><input type="radio" name="finch-kind" class="sr-only" /> A game kit</label>
        </div>
      </fieldset>
      <label class="grid gap-2">
        <span class="font-display text-lg">The idea</span>
        <textarea class="input corner-full corner-neutral w-full h-32 py-2 leading-normal" placeholder="A fox who runs a post office, 64 by 64, for a book cover"></textarea>
      </label>
      <button class="btn btn-primary btn-depth corner-full justify-self-start">Send</button>
    </form>
  </section>

  <footer class="border-t-[3px] border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-8 flex flex-wrap items-center justify-between gap-4 text-muted">
      <p class="flex items-center gap-3 font-display text-lg text-page-content"><img src="/sites/cat.svg" alt="" class="size-8" /> Marlow Finch and Biscuit</p>
      <p class="text-sm">Every picture here is mine. Ask before you use one.</p>
    </div>
  </footer>
</div>`,
};

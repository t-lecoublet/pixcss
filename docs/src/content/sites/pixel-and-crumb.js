export default {
  slug: 'pixel-and-crumb',
  name: 'Pixel & Crumb',
  kind: 'Bakery café',
  audience: 'the neighbours',
  about: 'Shop window of a bakery, laid out like a menu card: a centered sign, the storefront with speech bubbles pinned on it, a counter that a "vegan only" toggle filters, a chalkboard of drinks, a loyalty card of checkboxes and an order form. Rounded corners everywhere.',
  uses: ['corners', 'tooltip', 'button', 'card', 'toggle', 'checkbox', 'radio', 'input', 'notif', 'alert', 'frames', 'variants'],
  theme: {
    '--font-display': '"Monomaniac One", sans-serif',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#fff6e9',
    '--color-page-content': '#4a2c1a',
    '--color-surface': '#ffffff',
    '--color-surface-content': '#4a2c1a',
    '--color-primary': '#c8553d',
    '--color-primary-content': '#fff6e9',
    '--color-secondary': '#f4c95d',
    '--color-secondary-content': '#4a2c1a',
    '--color-accent': '#7aa874',
    '--color-accent-content': '#1c2e1a',
    '--color-neutral': '#4a2c1a',
    '--color-neutral-content': '#fff6e9',
    '--color-muted': '#8a6a55',
    '--pix-color-top': '#4a2c1a',
    '--pix-color-right': '#4a2c1a',
    '--pix-color-bottom': '#4a2c1a',
    '--pix-color-left': '#4a2c1a',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans">

  <p class="bg-neutral text-neutral-content text-center text-sm px-4 py-2">
    Open today from 7:00 to 18:30 &middot; 12 Millers Lane &middot; closed on Mondays
  </p>

  <header class="px-5 pt-10 pb-8 text-center">
    <a href="#top" class="inline-grid justify-items-center">
      <img src="/sites/croissant.svg" alt="" class="size-16" />
      <span class="font-display text-5xl md:text-6xl leading-none mt-2">Pixel &amp; Crumb</span>
    </a>
    <p class="mt-3 text-xs uppercase tracking-[0.35em] text-muted">Bakery &middot; Millers Lane &middot; since 2014</p>
    <nav class="mt-7 flex flex-wrap justify-center gap-x-3 gap-y-2 font-display text-xl">
      <a href="#counter" class="px-5 py-1 corner-y hover:bg-secondary">The counter</a>
      <a href="#drinks" class="px-5 py-1 corner-y hover:bg-secondary">Drinks</a>
      <a href="#visit" class="px-5 py-1 corner-y hover:bg-secondary">Visit</a>
      <a href="#order" class="px-5 py-1 corner-y bg-primary text-primary-content hover:bg-neutral">Order ahead</a>
    </nav>
  </header>

  <div class="h-5 bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_32px,var(--color-surface)_32px_64px)] border-y-[3px] border-neutral"></div>

  <section id="top" class="px-5 pt-16 pb-20 text-center overflow-hidden">
    <span class="notif notif-secondary notif-shadow">Baked this morning</span>
    <h1 class="font-display text-6xl md:text-8xl leading-[0.95] mt-6">Bread at seven.<br /><span class="text-primary">Crumbs by noon.</span></h1>
    <p class="mt-6 text-lg max-w-xl mx-auto">A small bakery on Millers Lane. Sourdough, slow butter and a coffee machine older than the baker. Come early: the cinnamon rolls do not wait.</p>

    <figure class="relative max-w-2xl mx-auto mt-24 mb-16 px-6">
      <div class="border-custom border-custom-pastel bg-[#fff3f6]">
        <img src="/sites/crumb-shop.svg" alt="The front of the shop: a brick wall, a striped awning, a window full of pastries and a green door" class="block w-full" />
      </div>
      <span class="absolute left-[38%] top-[46%] tooltip tooltip-open tooltip-primary" data-tip="Out of the oven at 8:15"><span class="block size-4 bg-primary corner-full corner-white"></span></span>
      <span class="absolute left-[74%] top-[84%] max-sm:hidden tooltip tooltip-open tooltip-bottom tooltip-accent" data-tip="The green door"><span class="block size-4 bg-accent corner-full corner-white"></span></span>
      <span class="absolute z-10 -top-5 right-2 rotate-6 notif notif-accent notif-shadow text-base">Come in, it's warm</span>
    </figure>

    <div class="flex flex-wrap justify-center gap-4">
      <a href="#counter" class="btn btn-lg btn-primary btn-depth corner-round corner-round-2">See the counter</a>
      <a href="#visit" class="btn btn-lg btn-outline btn-neutral corner-round corner-round-2">Find us</a>
    </div>
  </section>

  <section id="counter" class="group bg-secondary/25 border-y-[3px] border-neutral">
    <div class="max-w-5xl mx-auto px-5 py-20">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 class="font-display text-5xl">On the counter today</h2>
          <p class="mt-2 text-muted">Six things, made here, until there are none left.</p>
        </div>
        <label class="flex items-center gap-3 font-display text-xl cursor-pointer">
          <input type="checkbox" id="crumb-vegan" class="toggle-classic toggle-accent corner-full" />
          Vegan only
        </label>
      </div>

      <div class="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2 group-has-[#crumb-vegan:checked]:hidden">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/croissant.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Butter croissant</h3>
          <p class="text-muted">Three days of folding, eaten in four bites.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">1.40 &euro;</strong><span class="notif notif-primary text-xs">Best seller</span></p>
        </article>
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/loaf.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Country loaf</h3>
          <p class="text-muted">Sourdough, wheat and rye. Keeps a week, never lasts one.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">4.80 &euro;</strong><span class="notif notif-accent text-xs">Vegan</span></p>
        </article>
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2 group-has-[#crumb-vegan:checked]:hidden">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/roll.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Cinnamon roll</h3>
          <p class="text-muted">Out of the oven at 8:15. Gone by 9:00, most days.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">2.60 &euro;</strong><span class="notif notif-secondary text-xs">8:15 sharp</span></p>
        </article>
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2 group-has-[#crumb-vegan:checked]:hidden">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/tart.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Garden tart</h3>
          <p class="text-muted">Whatever the market had: today tomato, courgette and goat cheese.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">3.90 &euro;</strong><span class="notif notif-secondary text-xs">By the slice</span></p>
        </article>
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/cookie.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Oat cookie</h3>
          <p class="text-muted">Oats, dark chocolate, sea salt. No egg, no butter, no complaints.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">1.90 &euro;</strong><span class="notif notif-accent text-xs">Vegan</span></p>
        </article>
        <article class="flex flex-col bg-surface p-5 corner-round corner-round-2">
          <div class="grid place-items-center h-32 bg-secondary/30"><img src="/sites/cup.svg" alt="" class="size-24" /></div>
          <h3 class="font-display text-2xl mt-4">Filter coffee</h3>
          <p class="text-muted">A mug, refilled once if you ask nicely. Oat milk on the side.</p>
          <p class="mt-auto pt-4 flex items-center justify-between"><strong class="font-display text-2xl">2.20 &euro;</strong><span class="notif notif-accent text-xs">Vegan</span></p>
        </article>
      </div>
    </div>
  </section>

  <section id="drinks" class="max-w-5xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-16 items-center">
    <div class="border-custom border-custom-timber bg-[#2f3b33] text-[#f3efe2] m-5 px-6 py-8 font-display">
      <p class="text-4xl text-center">To drink</p>
      <p class="text-center text-sm tracking-[0.3em] uppercase opacity-60 font-sans mt-1">chalked this morning</p>
      <ul class="mt-6 grid gap-3 text-2xl">
        <li class="flex items-baseline gap-3"><span>Filter coffee</span><span class="flex-1 border-b-[3px] border-dotted border-current opacity-40"></span><span>2.20</span></li>
        <li class="flex items-baseline gap-3"><span>Flat white</span><span class="flex-1 border-b-[3px] border-dotted border-current opacity-40"></span><span>3.40</span></li>
        <li class="flex items-baseline gap-3"><span>Hot chocolate</span><span class="flex-1 border-b-[3px] border-dotted border-current opacity-40"></span><span>3.60</span></li>
        <li class="flex items-baseline gap-3"><span>Mint from the yard</span><span class="flex-1 border-b-[3px] border-dotted border-current opacity-40"></span><span>2.80</span></li>
        <li class="flex items-baseline gap-3 text-secondary"><span>Apple juice, pressed here</span><span class="flex-1 border-b-[3px] border-dotted border-current opacity-40"></span><span>3.00</span></li>
      </ul>
      <p class="mt-6 text-center text-lg opacity-80">Oat milk on the side, no extra.</p>
    </div>

    <div id="card">
      <h2 class="font-display text-5xl">A stamp for every visit</h2>
      <p class="mt-4 text-lg">No app, no account, no points that expire. A paper card, a rubber stamp, and the tenth loaf is ours to give.</p>
      <div class="mt-8 bg-secondary p-6 corner-round corner-round-3 -rotate-2 max-w-md">
        <p class="flex items-center justify-between font-display text-2xl">Loyalty card <img src="/sites/croissant.svg" alt="" class="size-8" /></p>
        <div class="mt-5 grid grid-cols-5 gap-3 justify-items-center">
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 1" />
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 2" />
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 3" />
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 4" />
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 5" />
          <input type="checkbox" checked class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 6" />
          <input type="checkbox" class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 7" />
          <input type="checkbox" class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 8" />
          <input type="checkbox" class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 9" />
          <input type="checkbox" class="checkbox checkbox-lg checkbox-primary corner-full" aria-label="Stamp 10" />
        </div>
        <p class="mt-5 text-sm">Ten stamps, one loaf on the house. This card is yours: tick it.</p>
      </div>
    </div>
  </section>

  <section id="visit" class="bg-accent/25 border-y-[3px] border-neutral">
    <div class="max-w-5xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-14">
      <div>
        <h2 class="font-display text-5xl">Come by</h2>
        <p class="mt-4 text-lg">12 Millers Lane, between the bookshop and the bicycle repair. The green door.</p>
        <div class="mt-8 bg-surface py-2 corner-round corner-round-2">
        <table class="w-full">
          <tbody>
            <tr><th class="px-4 py-2 text-left font-normal">Monday</th><td class="px-4 py-2 text-right text-muted">closed</td></tr>
            <tr><th class="px-4 py-2 text-left font-normal">Tuesday to Friday</th><td class="px-4 py-2 text-right">7:00 &ndash; 18:30</td></tr>
            <tr class="bg-secondary"><th class="px-4 py-2 text-left">Saturday <span class="notif notif-primary text-xs ml-2">Today</span></th><td class="px-4 py-2 text-right font-bold">7:00 &ndash; 18:30</td></tr>
            <tr><th class="px-4 py-2 text-left font-normal">Sunday</th><td class="px-4 py-2 text-right">7:30 &ndash; 13:00</td></tr>
          </tbody>
        </table>
        </div>
        <div class="alert alert-primary corner-full mt-6" role="status">
          <span class="notif notif-shadow">!</span>
          <p>Closed from 3 to 17 August. Even the oven takes a holiday.</p>
        </div>
      </div>
      <div class="grid gap-5 content-start">
        <h2 class="font-display text-5xl">Said at the counter</h2>
        <blockquote class="bg-surface p-5 corner-round corner-round-4">
          <p class="text-lg">&ldquo;I moved two streets closer. I am not saying it is for the rolls.&rdquo;</p>
          <footer class="mt-2 text-muted">Odile, every morning since 2021</footer>
        </blockquote>
        <blockquote class="bg-secondary p-5 corner-round corner-round-4 md:ml-10">
          <p class="text-lg">&ldquo;The only place where my son asks for the vegetable thing.&rdquo;</p>
          <footer class="mt-2 text-muted">Karim, Saturdays</footer>
        </blockquote>
        <blockquote class="bg-surface p-5 corner-round corner-round-4">
          <p class="text-lg">&ldquo;They kept me a loaf during the storm. With my name on it.&rdquo;</p>
          <footer class="mt-2 text-muted">Mrs Abernathy, number 9</footer>
        </blockquote>
      </div>
    </div>
  </section>

  <section id="order" class="max-w-5xl mx-auto px-5 py-20">
    <div class="max-w-2xl mx-auto bg-surface p-6 md:p-10 corner-round corner-round-5">
      <h2 class="font-display text-5xl text-center">Order for tomorrow</h2>
      <p class="mt-3 text-center text-muted">Before 17:00, we put it aside with your name on the bag.</p>
      <form class="mt-8 grid gap-6">
        <label class="grid gap-2">
          <span class="font-display text-xl">Your name</span>
          <input type="text" required placeholder="Odile" class="input corner-full corner-neutral w-full" />
        </label>
        <label class="grid gap-2">
          <span class="font-display text-xl">What should we keep?</span>
          <textarea placeholder="Two country loaves, six croissants" class="input corner-full corner-neutral w-full h-28 py-2 leading-normal"></textarea>
        </label>
        <fieldset>
          <legend class="font-display text-xl">Pick up</legend>
          <div class="mt-3 flex flex-wrap gap-x-8 gap-y-3">
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" checked /> At opening</label>
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" /> Around noon</label>
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" /> After work</label>
          </div>
        </fieldset>
        <label class="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" class="checkbox checkbox-accent corner-full" /> I bring my own bag
        </label>
        <button class="btn btn-lg btn-primary btn-depth corner-round justify-self-center">Keep it for me</button>
      </form>
    </div>
  </section>

  <div class="h-5 bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_32px,var(--color-surface)_32px_64px)] border-y-[3px] border-neutral"></div>

  <footer class="bg-neutral text-neutral-content">
    <div class="max-w-5xl mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-6">
      <p class="flex items-center gap-3 font-display text-2xl"><img src="/sites/croissant.svg" alt="" class="size-8" /> Pixel &amp; Crumb</p>
      <p class="text-sm opacity-80">12 Millers Lane &middot; 01 23 45 67 89 &middot; hello@pixelandcrumb.example</p>
    </div>
  </footer>
</div>`,
};

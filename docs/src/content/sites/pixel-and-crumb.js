/* one line of the menu card: a picture, the name, dots, the price. A line
   that is not vegan hides when the "vegan only" switch is on. */
const line = (picture, name, price, about, vegan = false) =>
  `<li${vegan ? '' : ' class="group-has-[#crumb-vegan:checked]:hidden"'}>
          <p class="flex items-center gap-x-3 font-display text-xl sm:text-2xl"><img src="/sites/${picture}.svg" alt="" class="size-8 shrink-0" /><span>${name}</span>${vegan ? '<span class="notif notif-accent text-xs font-sans max-sm:hidden">Vegan</span>' : ''}<span class="divider divider-dotted flex-1 min-w-4 [--pix-divider-margin:0px] [--pix-divider-opacity:0.55]"></span><span class="whitespace-nowrap">${price} &euro;</span></p>
          <p class="mt-1 sm:pl-11 text-muted">${about}</p>
        </li>`;

/* a score that cannot be changed: hearts, full or empty */
const hearts = (n) =>
  `<div class="rating rating-sm rating-primary" role="img" aria-label="${n} hearts out of 5">${'<span class="rating-on"></span>'.repeat(n)}${'<span></span>'.repeat(5 - n)}</div>`;

/* one stamp of the loyalty card */
const stamp = (n, done) =>
  `<input type="checkbox"${done ? ' checked' : ''} class="checkbox checkbox-lg checkbox-primary corner-void [--pix-background-color:#fffdf8]" aria-label="Stamp ${n}" />`;

/* the rule between two parts of the card */
const rule = '<div class="divider my-0" aria-hidden="true"><img src="/sites/croissant.svg" alt="" class="size-7" /></div>';

export default {
  slug: 'pixel-and-crumb',
  name: 'Pixel & Crumb',
  kind: 'Bakery café',
  audience: 'the neighbors',
  about: 'Shop window of a bakery, printed like a menu card laid on a checked tablecloth: a centered sign, the storefront with speech bubbles pinned on it, a counter in three tabs with prices on dotted lines and a "vegan only" switch, a stamp card, the day of the oven as a timeline and an order slip. Soft, flat and rounded: paper, cloth and thread.',
  uses: ['corners', 'frames', 'tabs', 'divider', 'chat', 'toggle', 'modal', 'timeline', 'checkbox', 'rating', 'table', 'fieldset', 'range', 'swap', 'radio', 'join', 'input', 'steps', 'indicator', 'alert', 'notif', 'button'],
  theme: {
    '--font-display': '"Monomaniac One", sans-serif',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#fff6e9',
    '--color-page-content': '#4a2c1a',
    '--color-surface': '#fffdf8',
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
    '--color-success': '#7aa874',
    '--color-warning': '#f4c95d',
    '--color-error': '#c8553d',
    '--pix-color-top': '#4a2c1a',
    '--pix-color-right': '#4a2c1a',
    '--pix-color-bottom': '#4a2c1a',
    '--pix-color-left': '#4a2c1a',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans bg-[linear-gradient(90deg,#c8553d1f_50%,transparent_50%),linear-gradient(#c8553d1f_50%,transparent_50%)] bg-size-[48px_48px]">

  <p class="bg-neutral text-neutral-content text-center text-sm px-4 py-2">
    Open today from 7:00 to 18:30 &middot; 12 Millers Lane &middot; closed on Mondays
  </p>

  <div class="px-3 sm:px-6 py-8 sm:py-12">
  <div class="max-w-5xl mx-auto bg-surface corner-round corner-round-4 px-5 md:px-12 pb-12">

    <header class="pt-8 pb-7 text-center">
      <a href="#top" class="inline-grid justify-items-center">
        <img src="/sites/croissant.svg" alt="" class="size-14" />
        <span class="font-display text-5xl md:text-6xl leading-none mt-1">Pixel &amp; Crumb</span>
      </a>
      <div class="divider max-w-md mx-auto mt-3 mb-0 text-muted tracking-[0.3em]">Bakery &middot; since 2014</div>
      <nav class="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-3 font-display text-xl" aria-label="Main">
        <a href="#counter" class="px-4 py-1 corner-y hover:bg-secondary">The counter</a>
        <a href="#day" class="px-4 py-1 corner-y hover:bg-secondary">A day here</a>
        <a href="#neighbors" class="px-4 py-1 corner-y hover:bg-secondary">Neighbors</a>
        <a href="#visit" class="px-4 py-1 corner-y hover:bg-secondary">Visit</a>
        <span class="indicator ml-3">
          <span class="indicator-item notif notif-primary font-sans text-xs">2<span class="sr-only"> loaves kept</span></span>
          <a href="#order" class="btn btn-sm btn-secondary corner-round font-sans"><img src="/sites/pixel-and-crumb-basket.svg" alt="" class="size-5" /> Basket</a>
        </span>
      </nav>
    </header>

    <div class="-mx-5 md:-mx-12 h-5 bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_32px,var(--color-surface)_32px_64px)] border-y-[3px] border-neutral" aria-hidden="true"></div>

    <section id="top" class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_27rem] gap-x-8 gap-y-4 items-center pt-10 pb-12">
      <div class="text-center lg:text-left">
        <span class="notif notif-secondary">Fresh at 7:00</span>
        <h1 class="font-display text-5xl sm:text-7xl leading-[0.95] mt-5">Bread at seven.<br /><span class="text-primary">Crumbs by noon.</span></h1>
        <p class="mt-5 text-lg max-w-md max-lg:mx-auto">A small bakery on Millers Lane. Sourdough, slow butter and a coffee machine older than the baker. Come early: the cinnamon rolls do not wait.</p>
        <div class="mt-7 flex flex-wrap justify-center lg:justify-start gap-4">
          <a href="#counter" class="btn btn-lg btn-primary corner-round corner-round-2">See the counter</a>
          <a href="#visit" class="btn btn-lg btn-outline btn-neutral corner-round corner-round-2">Find us</a>
        </div>
      </div>
      <figure class="relative w-full max-w-sm mx-auto my-8 sm:my-12 px-5 sm:px-3 text-sm [--pix-chat-border:var(--color-neutral)] [--pix-frame-scale:1] sm:[--pix-frame-scale:2]">
        <div class="border-custom border-custom-pastel bg-[#fff3f6]">
          <img src="/sites/crumb-shop.svg" alt="The front of the shop: a brick wall, a striped awning, a window full of pastries and a green door" class="block w-full" />
        </div>
        <div class="chat chat-start chat-secondary absolute z-10 -left-4 sm:-left-12 top-[14%] w-52">
          <div class="chat-bubble">Out of the oven at 8:15</div>
        </div>
        <div class="chat chat-end chat-surface absolute z-10 -right-4 sm:-right-12 top-[60%] w-52">
          <img src="/sites/pixel-and-crumb-maud.svg" alt="" class="chat-avatar" />
          <div class="chat-header"><span class="bg-surface px-1">Maud, the baker</span></div>
          <div class="chat-bubble">Come in, it's warm</div>
        </div>
      </figure>
    </section>

    ${rule}

    <section id="counter" class="group py-12">
      <h2 class="font-display text-5xl text-center">On the counter today</h2>
      <p class="mt-2 text-center text-muted">Made here, until there are none left.</p>
      <div class="alert alert-warning corner-round mt-6 max-w-xl mx-auto" role="status">
        <span class="notif notif-shadow">!</span>
        <p><strong>Sold out today:</strong> cinnamon rolls. Back tomorrow at 8:15 sharp.</p>
      </div>
      <label class="mt-6 flex items-center justify-center gap-3 font-display text-xl cursor-pointer">
        <input type="checkbox" id="crumb-vegan" class="toggle-classic toggle-accent" />
        Vegan only
      </label>

      <div class="tabs tabs-lg tabs-neutral [--pix-background-color:#fbf5e6] mt-6 max-w-3xl mx-auto">
        <label class="tab max-sm:px-3"><input type="radio" name="crumb-shelf" checked /><img src="/sites/loaf.svg" alt="" class="size-6 max-sm:hidden" /> Bread</label>
        <ul class="tab-content grid gap-6 p-5 sm:p-8">
        ${line('loaf', 'Country loaf', '4.80', 'Sourdough, wheat and rye. Keeps a week, never lasts one.', true)}
        ${line('pixel-and-crumb-rye', 'Seeded rye', '5.20', 'Dark, dense, five seeds. Sliced thin, it feeds a whole street.', true)}
        ${line('pixel-and-crumb-brioche', 'Sunday brioche', '6.50', 'Butter and eggs, plaited by hand. Baked on Saturdays too, we are not strict.')}
        </ul>
        <label class="tab max-sm:px-3"><input type="radio" name="crumb-shelf" /><img src="/sites/croissant.svg" alt="" class="size-6 max-sm:hidden" /> Pastries</label>
        <ul class="tab-content grid gap-6 p-5 sm:p-8">
        ${line('croissant', 'Butter croissant', '1.40', 'Three days of folding, eaten in four bites. <label for="crumb-allergens" class="underline decoration-dotted underline-offset-4 text-page-content cursor-pointer">What is inside?</label>')}
        ${line('roll', 'Cinnamon roll', '2.60', '<span class="notif notif-primary text-xs">Sold out</span> Out of the oven at 8:15. Gone by 9:00, most days.')}
        ${line('tart', 'Garden tart', '3.90', 'Whatever the market had: today tomato, zucchini and goat cheese.')}
        ${line('cookie', 'Oat cookie', '1.90', 'Oats, dark chocolate, sea salt. No egg, no butter, no complaints.', true)}
        </ul>
        <label class="tab max-sm:px-3"><input type="radio" name="crumb-shelf" /><img src="/sites/cup.svg" alt="" class="size-6 max-sm:hidden" /> Drinks</label>
        <ul class="tab-content grid gap-6 p-5 sm:p-8">
        ${line('cup', 'Filter coffee', '2.20', 'A mug, refilled once if you ask nicely.', true)}
        ${line('pixel-and-crumb-flat-white', 'Flat white', '3.40', 'Whole milk from the farm up the road.')}
        ${line('pixel-and-crumb-cocoa', 'Hot chocolate', '3.60', 'Melted, not stirred from a powder. Cream on top.')}
        ${line('pixel-and-crumb-mint', 'Mint from the yard', '2.80', 'Picked behind the shop, when it has not rained too much.', true)}
        ${line('pixel-and-crumb-juice', 'Apple juice', '3.00', 'Pressed here in October. Cloudy on purpose.', true)}
        </ul>
      </div>
      <p class="mt-4 text-center text-sm text-muted">Oat milk on the side, no extra. Prices in euros, crumbs included.</p>
    </section>

    <input type="checkbox" id="crumb-allergens" class="modal-toggle" aria-label="What is inside the butter croissant" />
    <div class="modal [--pix-modal-backdrop:rgb(74_44_26/0.35)] [--pix-modal-dither:rgb(74_44_26/0.2)]" role="dialog" aria-modal="true" aria-labelledby="crumb-allergens-title">
      <div class="modal-box border-custom border-custom-cloud bg-white w-[calc(100%-2rem)] max-w-sm px-7 py-7">
        <h2 id="crumb-allergens-title" class="flex items-center gap-3 font-display text-3xl"><img src="/sites/croissant.svg" alt="" class="size-9" /> Butter croissant</h2>
        <ul class="mt-4 grid gap-2">
          <li class="flex items-center justify-between gap-3">Wheat (gluten) <span class="notif notif-primary text-xs">yes</span></li>
          <li class="flex items-center justify-between gap-3">Milk (butter) <span class="notif notif-primary text-xs">yes</span></li>
          <li class="flex items-center justify-between gap-3">Egg (the glaze) <span class="notif notif-primary text-xs">yes</span></li>
          <li class="flex items-center justify-between gap-3">Nuts <span class="notif notif-secondary text-xs">same kitchen</span></li>
          <li class="flex items-center justify-between gap-3">Sesame, soy <span class="notif notif-accent text-xs">no</span></li>
        </ul>
        <p class="mt-4 text-sm text-muted">In doubt, ask Maud: she made every one of them.</p>
        <div class="modal-action justify-center">
          <label for="crumb-allergens" class="btn btn-sm btn-neutral corner-round">Back to the counter</label>
        </div>
      </div>
      <label class="modal-backdrop" for="crumb-allergens">Close</label>
    </div>

    ${rule}

    <div class="py-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14 items-start">
      <section id="day">
        <h2 class="font-display text-5xl">A day at the bakery</h2>
        <p class="mt-2 text-muted">The oven decides. We follow.</p>
        <ol class="timeline timeline-primary mt-7">
          <li>
            <time class="timeline-time">4:00</time>
            <h3 class="timeline-title">The dough</h3>
            <p class="text-sm text-muted">Maud lights the oven. The sourdough has been awake all night.</p>
          </li>
          <li>
            <time class="timeline-time">5:30</time>
            <h3 class="timeline-title">First loaves in</h3>
          </li>
          <li aria-current="true">
            <time class="timeline-time">7:00 <span class="notif notif-secondary text-xs">the best hour</span></time>
            <h3 class="timeline-title">Doors open</h3>
            <p class="text-sm text-muted">Everything is warm. The street smells of it.</p>
          </li>
          <li>
            <time class="timeline-time">8:15</time>
            <h3 class="timeline-title">Cinnamon rolls</h3>
            <p class="text-sm text-muted">Gone by 9:00, most days.</p>
          </li>
          <li>
            <time class="timeline-time">12:00</time>
            <h3 class="timeline-title">Crumbs</h3>
            <p class="text-sm text-muted">What is left is on the counter. That is the whole stock.</p>
          </li>
          <li>
            <time class="timeline-time">17:00</time>
            <h3 class="timeline-title">Last orders for tomorrow</h3>
          </li>
          <li class="opacity-60">
            <time class="timeline-time">18:30</time>
            <h3 class="timeline-title">Lights off</h3>
          </li>
        </ol>
      </section>

      <section id="card">
        <h2 class="font-display text-5xl">A stamp for every visit</h2>
        <p class="mt-2 text-muted">No app, no account, no points that expire. A paper card, a rubber stamp, and the tenth loaf is ours to give.</p>
        <div class="border-custom border-custom-stamp bg-[#fbf5e6] mt-8 mx-2 p-6 sm:p-7 max-w-md">
          <p class="flex items-center justify-between font-display text-2xl">Loyalty card <img src="/sites/loaf.svg" alt="" class="size-8" /></p>
          <div class="divider divider-dotted my-3" aria-hidden="true"></div>
          <div class="grid grid-cols-5 gap-3 justify-items-center" role="group" aria-label="Ten stamps">
            ${stamp(1, true)}${stamp(2, true)}${stamp(3, true)}${stamp(4, true)}${stamp(5, true)}
            ${stamp(6, true)}${stamp(7, false)}${stamp(8, false)}${stamp(9, false)}${stamp(10, false)}
          </div>
          <div class="divider divider-dotted my-3" aria-hidden="true"></div>
          <p class="text-sm">Ten stamps, one loaf on the house. This card is yours: tick it.</p>
        </div>
        <dl class="mt-8 max-w-md grid gap-1 font-display text-lg sm:text-xl">
          <div class="flex items-center gap-3"><dt class="flex-1 flex items-center gap-3">Loaves given since 2014<span class="divider divider-dotted flex-1 min-w-4 [--pix-divider-margin:0px] [--pix-divider-opacity:0.55]"></span></dt><dd>1,318</dd></div>
          <div class="flex items-center gap-3"><dt class="flex-1 flex items-center gap-3">Cards lost in a coat pocket<span class="divider divider-dotted flex-1 min-w-4 [--pix-divider-margin:0px] [--pix-divider-opacity:0.55]"></span></dt><dd>plenty</dd></div>
          <div class="flex items-center gap-3"><dt class="flex-1 flex items-center gap-3">Apps to install<span class="divider divider-dotted flex-1 min-w-4 [--pix-divider-margin:0px] [--pix-divider-opacity:0.55]"></span></dt><dd>0</dd></div>
        </dl>
      </section>
    </div>

    ${rule}

    <section id="neighbors" class="py-12">
      <h2 class="font-display text-5xl text-center">Said at the counter</h2>
      <p class="mt-2 text-center text-muted">Three neighbors, unpaid, unprompted.</p>
      <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <figure class="[--pix-background-color:#fbe9bd] p-5 corner-round corner-round-4">
          ${hearts(5)}
          <blockquote class="mt-3 text-lg">&ldquo;I moved two streets closer. I am not saying it is for the rolls.&rdquo;</blockquote>
          <figcaption class="mt-4 flex items-center gap-3 text-sm text-muted"><img src="/sites/pixel-and-crumb-odile.svg" alt="" class="size-9" /> Odile, every morning since 2021</figcaption>
        </figure>
        <figure class="[--pix-background-color:#dbe8d6] p-5 corner-round corner-round-4">
          ${hearts(4)}
          <blockquote class="mt-3 text-lg">&ldquo;The only place where my son asks for the vegetable thing.&rdquo;</blockquote>
          <figcaption class="mt-4 flex items-center gap-3 text-sm text-muted"><img src="/sites/pixel-and-crumb-karim.svg" alt="" class="size-9" /> Karim, Saturdays</figcaption>
        </figure>
        <figure class="[--pix-background-color:#f7ddd4] p-5 corner-round corner-round-4">
          ${hearts(5)}
          <blockquote class="mt-3 text-lg">&ldquo;They kept me a loaf during the storm. With my name on it.&rdquo;</blockquote>
          <figcaption class="mt-4 flex items-center gap-3 text-sm text-muted"><img src="/sites/pixel-and-crumb-abernathy.svg" alt="" class="size-9" /> Mrs Abernathy, number 9</figcaption>
        </figure>
      </div>
      <div class="group/rate border-custom border-custom-hearts bg-[#ffe9ec] mt-10 max-w-md mx-auto px-6 py-7 text-center">
        <p class="font-display text-2xl">And your croissant, this morning?</p>
        <div class="rating rating-lg rating-primary mt-3 mx-auto w-fit" role="radiogroup" aria-label="Rate your croissant">
          <input type="radio" name="crumb-rate" class="rating-hidden" aria-label="No heart" checked />
          <input type="radio" name="crumb-rate" aria-label="1 heart" />
          <input type="radio" name="crumb-rate" aria-label="2 hearts" />
          <input type="radio" name="crumb-rate" aria-label="3 hearts" />
          <input type="radio" name="crumb-rate" aria-label="4 hearts" />
          <input type="radio" name="crumb-rate" aria-label="5 hearts" />
        </div>
        <p class="mt-3 text-sm text-muted group-has-[input:not(.rating-hidden):checked]/rate:hidden">Tap a heart. Nobody is watching.</p>
        <p class="mt-3 text-sm hidden group-has-[input:not(.rating-hidden):checked]/rate:block" role="status">Noted on the back of a paper bag. Thank you.</p>
      </div>
    </section>

    ${rule}

    <section id="visit" class="py-12 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 items-center">
      <div>
        <h2 class="font-display text-5xl">Come by</h2>
        <p class="mt-3 text-lg">12 Millers Lane, between the bookshop and the bicycle repair. The green door.</p>
        <div class="alert alert-primary corner-round mt-6" role="status">
          <span class="notif notif-shadow">!</span>
          <p>Closed from 3 to 17 August. Even the oven takes a holiday.</p>
        </div>
      </div>
      <div class="border-custom border-custom-stitch bg-[#f4e3c1] px-5 py-6 sm:px-7">
        <h3 class="font-display text-2xl">Opening hours</h3>
        <table class="table table-sm table-primary text-base mt-3">
          <caption class="sr-only">Opening hours by day</caption>
          <thead class="sr-only">
            <tr><th>Day</th><th>Hours</th></tr>
          </thead>
          <tbody>
            <tr><th class="text-left font-normal">Monday</th><td class="text-right text-muted">closed</td></tr>
            <tr><th class="text-left font-normal">Tuesday to Friday</th><td class="text-right">7:00 &ndash; 18:30</td></tr>
            <tr class="table-active"><th class="text-left">Saturday <span class="notif notif-primary text-xs ml-1">Today</span></th><td class="text-right font-bold">7:00 &ndash; 18:30</td></tr>
            <tr><th class="text-left font-normal">Sunday</th><td class="text-right">7:30 &ndash; 13:00</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    ${rule}

    <section id="order" class="pt-12">
      <h2 class="font-display text-5xl text-center">Order for tomorrow</h2>
      <p class="mt-2 text-center text-muted">Before 17:00, we put it aside with your name on the bag.</p>
      <form class="mt-8 max-w-2xl mx-auto grid gap-7">
        <fieldset class="fieldset fieldset-primary corner-round corner-round-3 bg-[#fbf5e6] [--pix-fieldset-padding:1.25rem]">
          <legend>What should we keep?</legend>
          <label class="fieldset-label" for="crumb-loaves">Country loaves</label>
          <input id="crumb-loaves" type="range" class="range range-primary corner-void [--pix-background-color:#ead9be] [--pix-range-thumb:var(--color-neutral)]" min="0" max="6" value="2" />
          <p class="flex justify-between px-1 text-xs text-muted" aria-hidden="true"><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></p>
          <p class="mt-2 flex items-center justify-between gap-4">
            <span class="fieldset-label">Sliced or whole?</span>
            <label class="swap swap-flip">
              <input type="checkbox" aria-label="Slice the loaves" />
              <span class="swap-on btn btn-sm btn-secondary corner-round">Sliced</span>
              <span class="swap-off btn btn-sm btn-outline btn-neutral corner-round">Whole</span>
            </label>
          </p>
          <label class="fieldset-label mt-2" for="crumb-more">And with that?</label>
          <textarea id="crumb-more" placeholder="Six croissants, one garden tart" class="input corner-void corner-neutral w-full h-20 py-2 leading-normal"></textarea>
        </fieldset>

        <fieldset class="fieldset fieldset-accent corner-round corner-round-3 bg-[#fbf5e6] [--pix-fieldset-padding:1.25rem]">
          <legend>Pick up</legend>
          <div class="flex flex-wrap gap-x-8 gap-y-3">
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" checked /> At opening</label>
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" /> Around noon</label>
            <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="crumb-pickup" class="radio radio-primary" /> After work</label>
          </div>
          <label class="mt-2 flex items-center gap-3 cursor-pointer">
            <input type="checkbox" class="checkbox checkbox-accent corner-void" /> I bring my own bag
          </label>
        </fieldset>

        <div>
          <label class="font-display text-xl" for="crumb-name">A name for the bag</label>
          <div class="join mt-2 w-full">
            <input id="crumb-name" type="text" placeholder="Odile" class="input corner-full corner-neutral flex-1 min-w-0" />
            <button type="button" class="btn btn-primary corner-full corner-neutral">Keep it for me</button>
          </div>
        </div>

        <div class="border-custom border-custom-zigzag bg-[#f4e3c1] mx-1 px-5 py-6">
          <p class="text-center font-display text-xl">Then, without you</p>
          <ol class="steps steps-primary mt-4">
            <li class="step" aria-current="step">Ordered</li>
            <li class="step" data-step="4h">In the oven</li>
            <li class="step" data-step="7h">In a bag</li>
          </ol>
        </div>
      </form>
    </section>
  </div>
  </div>

  <div class="h-5 bg-[repeating-linear-gradient(90deg,var(--color-primary)_0_32px,var(--color-surface)_32px_64px)] border-y-[3px] border-neutral" aria-hidden="true"></div>

  <footer class="bg-neutral text-neutral-content">
    <div class="max-w-5xl mx-auto px-5 py-10 flex flex-wrap items-center justify-between gap-6">
      <p class="flex items-center gap-3 font-display text-2xl"><img src="/sites/croissant.svg" alt="" class="size-8" /> Pixel &amp; Crumb</p>
      <p class="text-sm opacity-80">12 Millers Lane &middot; 01 23 45 67 89 &middot; hello@pixelandcrumb.example</p>
    </div>
  </footer>
</div>`,
};

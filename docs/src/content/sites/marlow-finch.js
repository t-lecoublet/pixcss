/* the wall is sorted by three radio buttons: a piece hides when another kind is chosen */
const hide = {
  scene: 'group-has-[#finch-characters:checked]/wall:hidden group-has-[#finch-items:checked]/wall:hidden',
  character: 'group-has-[#finch-scenes:checked]/wall:hidden group-has-[#finch-items:checked]/wall:hidden',
  item: 'group-has-[#finch-scenes:checked]/wall:hidden group-has-[#finch-characters:checked]/wall:hidden',
};

const state = {
  print: '<span class="notif notif-primary font-display">Print available</span>',
  sold: '<span class="notif notif-secondary font-display">Sold</span>',
  client: '<span class="notif notif-neutral font-display">Client work</span>',
  keep: '<span class="notif font-display">Not for sale</span>',
};

/* one piece of the wall: the picture in its frame, its label, and the label in large (a modal) */
const piece = (p) => `<figure class="${p.span} ${hide[p.kind]}">
          <label for="finch-${p.id}" class="${p.isNew ? 'indicator w-full' : 'block'} cursor-pointer">
            ${p.isNew ? '<span class="indicator-item notif notif-secondary notif-shadow font-display text-xs">new</span>' : ''}<span class="block w-full border-custom ${p.frame} bg-surface p-5"><img src="/sites/${p.src}.svg" alt="${p.alt}" class="block w-full ${p.img || ''}" /></span>
          </label>
          <figcaption class="mt-6 border-l-2 border-neutral pl-3 text-sm">
            <strong class="block font-display text-lg font-normal leading-tight">${p.title}${p.state === 'sold' ? ' <span class="inline-block size-2 bg-secondary align-middle" role="img" aria-label="Sold"></span>' : ''}</strong>
            <span class="text-muted">${p.year} &middot; ${p.size} &middot; ${p.colors} colors</span>
          </figcaption>
          <input type="checkbox" id="finch-${p.id}" class="modal-toggle" aria-label="Label of ${p.title}" />
          <div class="modal [--pix-modal-backdrop:rgb(27_21_36/0.3)] [--pix-modal-dither:rgb(27_21_36/0.18)]" role="dialog" aria-modal="true" aria-labelledby="finch-${p.id}-title">
            <div class="modal-box border-custom border-custom-notch max-w-md px-9 py-9">
              <p class="font-cube-mono text-xs text-muted">${p.no}</p>
              <h3 id="finch-${p.id}-title" class="font-display text-3xl leading-tight mt-1">${p.title}</h3>
              <p class="text-muted">Marlow Finch, ${p.year}</p>
              <dl class="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                <dt class="text-muted">Size</dt><dd>${p.size}</dd>
                <dt class="text-muted">Palette</dt><dd>${p.colors} colors</dd>
                <dt class="text-muted">Made for</dt><dd>${p.made}</dd>
              </dl>
              <p class="mt-5">${p.text}</p>
              <div class="modal-action items-center justify-between">
                ${state[p.state]}
                <label for="finch-${p.id}" class="btn btn-sm btn-outline btn-neutral">Close</label>
              </div>
            </div>
            <label class="modal-backdrop" for="finch-${p.id}">Close</label>
          </div>
        </figure>`;

/* a price in the two currencies of the list: the swap above the table chooses */
const price = (eur, usd) =>
  `<span class="group-has-[#finch-usd:checked]/price:hidden">${eur} &euro;</span><span class="hidden group-has-[#finch-usd:checked]/price:inline">$${usd}</span>`;

const stars = '<span class="rating rating-star rating-sm rating-accent align-middle" role="img" aria-label="5 stars out of 5"><span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span></span>';

/* a color of the palette; the last ones open their bubble to the left, away from the edge of a phone */
const swatch = (hex, name, fill, side = '') =>
  `<span class="tooltip tooltip-font-cube ${side}" data-tip="${hex} ${name}" tabindex="0"><span class="block size-10 ${fill} corner-full"></span></span>`;

export default {
  slug: 'marlow-finch',
  name: 'Marlow Finch',
  kind: 'Portfolio',
  audience: 'clients and studios',
  about: 'Portfolio of a pixel artist, hung like a small museum: a split first screen with the picture on one half and a numbered floor plan on the other, then a white wall of thirteen pieces, each in its own thin line ornament, with a label that opens in large. Quiet rooms follow: the commission process as steps, a price list that swaps currency, the years as a timeline, an order form and a guest book.',
  uses: ['frames', 'corners', 'tabs', 'modal', 'indicator', 'notif', 'divider', 'steps', 'table', 'swap', 'progress', 'chat', 'rating', 'timeline', 'tooltip', 'fieldset', 'radio', 'range', 'checkbox', 'input', 'join', 'button', 'recipe-stats', 'theming'],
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
    '--pix-border-size': '2px',
    '--pix-color-top': '#1b1524',
    '--pix-color-right': '#1b1524',
    '--pix-color-bottom': '#1b1524',
    '--pix-color-left': '#1b1524',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans">

  <section id="top" class="grid md:grid-cols-2 md:min-h-screen">
    <figure class="relative min-h-96 border-b-2 md:border-b-0 md:border-r-2 border-neutral">
      <img src="/sites/lighthouse.svg" alt="A red and white lighthouse on a rock at night, its beam crossing a full moon" class="absolute inset-0 size-full object-cover object-[70%_50%]" />
      <figcaption class="absolute left-4 bottom-4 bg-surface px-4 py-2 text-sm corner-full">
        <strong class="font-display text-lg font-normal">The keeper is in</strong><br />
        <span class="text-muted">2026 &middot; 96 by 96 pixels &middot; 12 colors</span>
      </figcaption>
    </figure>

    <div class="flex flex-col gap-10 px-6 py-8 md:px-12 md:py-10">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <a href="#top" class="flex items-center gap-3 font-display text-2xl whitespace-nowrap">
          <img src="/sites/artist.svg" alt="" class="size-10" /> Marlow Finch
        </a>
        <span class="notif notif-accent font-display">Booking for April</span>
      </div>

      <div class="my-auto">
        <h1 class="font-display text-5xl xl:text-6xl leading-none">Small pictures, drawn one <span class="bg-primary text-primary-content px-2">square</span> at a time.</h1>
        <p class="mt-6 text-lg text-muted max-w-lg">I am a pixel artist. I make scenes, characters and whole sets of items for games, books and the odd bakery. Twelve years in, I still count the pixels.</p>
      </div>

      <nav class="font-display text-2xl" aria-label="Floor plan">
        <p class="pb-2 font-sans text-xs uppercase tracking-widest text-muted">Floor plan</p>
        <a href="#work" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-2 border-neutral hover:bg-accent focus-visible:bg-accent"><span class="text-base text-muted">01</span> The wall <span class="ml-auto font-sans text-sm text-muted group-hover/item:text-accent-content">13 pieces</span></a>
        <a href="#commissions" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-2 border-neutral hover:bg-accent focus-visible:bg-accent"><span class="text-base text-muted">02</span> Commissions <span class="ml-auto font-sans text-sm text-muted group-hover/item:text-accent-content">from 40 &euro;</span></a>
        <a href="#about" class="group/item flex items-baseline gap-5 px-2 py-3 border-t-2 border-neutral hover:bg-accent focus-visible:bg-accent"><span class="text-base text-muted">03</span> About <span class="ml-auto font-sans text-sm text-muted group-hover/item:text-accent-content">since 2012</span></a>
        <a href="#contact" class="group/item flex items-baseline gap-5 px-2 py-3 border-y-2 border-neutral hover:bg-accent focus-visible:bg-accent"><span class="text-base text-muted">04</span> Write to me <span class="ml-auto font-sans text-sm text-muted group-hover/item:text-accent-content">2 slots left</span></a>
      </nav>
    </div>
  </section>

  <section id="work" class="group/wall bg-surface border-y-2 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-20">
      <div class="divider divider-start font-display text-muted">Room 1</div>
      <h2 class="font-display text-5xl mt-4">The wall</h2>
      <p class="mt-3 text-lg text-muted max-w-2xl">Thirteen pieces, hung in the order I like them, each in a frame of its own. Touch a picture to read its label.</p>

      <div class="tabs tabs-neutral mt-10 font-display" role="radiogroup" aria-label="Kind of work">
        <label class="tab"><input type="radio" name="finch-wall" id="finch-all" checked /> All <span class="font-sans text-xs opacity-60">13</span></label>
        <label class="tab"><input type="radio" name="finch-wall" id="finch-scenes" /> Scenes <span class="font-sans text-xs opacity-60">7</span></label>
        <label class="tab"><input type="radio" name="finch-wall" id="finch-characters" /> Characters <span class="font-sans text-xs opacity-60">3</span></label>
        <label class="tab"><input type="radio" name="finch-wall" id="finch-items" /> Items <span class="font-sans text-xs opacity-60">3</span></label>
      </div>

      <div class="mt-16 px-4 grid md:grid-cols-6 gap-x-14 gap-y-16 items-end">
        ${piece({ id: 'varn', kind: 'scene', span: 'md:col-span-4', frame: 'border-custom-greek', src: 'emberfall-hero', alt: 'A castle at dusk under a crescent moon', title: 'Dusk at Castle Varn', year: 2025, size: '192 by 96 pixels', colors: 21, no: 'MF 2025.04 / Room 1', made: 'the title screen of an adventure game', text: 'The first thing a player sees. The embers took longer than the castle.', state: 'print' })}
        ${piece({ id: 'biscuit', kind: 'character', span: 'md:col-span-2', frame: 'border-custom-ring', src: 'cat', img: 'bg-accent p-6', alt: 'An orange cat, sitting', title: 'Biscuit', year: 2023, size: '16 by 16 pixels', colors: 5, no: 'MF 2023.11 / Room 1', made: 'nobody. He sat still for once', text: 'My cat, in the fewest colors he would accept. Orange was not negotiable.', state: 'keep' })}
        ${piece({ id: 'koi', kind: 'scene', span: 'md:col-span-2', frame: 'border-custom-arc', src: 'marlow-finch-koi', alt: 'Two koi seen from above, between lily pads', title: 'Two koi', year: 2024, size: '64 by 64 pixels', colors: 13, no: 'MF 2024.02 / Room 1', made: 'the wall of a tea shop', text: 'Seen from the bridge of the park I cross every morning. The yellow one is always late.', state: 'sold' })}
        ${piece({ id: 'train', kind: 'scene', span: 'md:col-span-4', frame: 'border-custom-steps', src: 'marlow-finch-train', alt: 'A red night train on a stone viaduct, under a full moon', title: 'Last train', year: 2026, size: '128 by 60 pixels', colors: 20, no: 'MF 2026.01 / Room 1', made: 'a record sleeve', text: 'Four cars, sixteen lit windows, nobody at them. I like to think they are all asleep.', state: 'print' })}
        ${piece({ id: 'heroes', kind: 'character', span: 'md:col-span-3', frame: 'border-custom-knot', src: 'sheet-heroes', alt: 'Three portraits: a knight, a mage and a hooded rogue', title: 'Three who carry it', year: 2024, size: 'three times 16 by 16', colors: 14, no: 'MF 2024.07 / Room 1', made: 'a role-playing game', text: 'A knight, a mage and a rogue, sixteen pixels a side. The rogue lost an eye to make room for the hood.', state: 'client' })}
        ${piece({ id: 'kit', kind: 'item', span: 'md:col-span-3', frame: 'border-custom-lattice', src: 'sheet-items', alt: 'Six inventory icons: sword, potion, map, pickaxe, heart, star', title: 'Starter kit', year: 2025, size: 'six times 16 by 16', colors: 20, no: 'MF 2025.09 / Room 1', made: 'an inventory of 120 icons', text: 'Six of the hundred and twenty. Each one has to read at a glance, next to a number.', state: 'client' })}
        ${piece({ id: 'rain', kind: 'scene', span: 'md:col-span-2', frame: 'border-custom-loop', src: 'marlow-finch-rain', alt: 'An orange cat on a window sill, looking at the rain over the roofs', title: 'Tuesday, rain', year: 2026, size: '48 by 64 pixels', colors: 22, no: 'MF 2026.03 / Room 1', made: 'myself', text: 'The view from my desk, with the usual obstruction.', state: 'print', isNew: true })}
        ${piece({ id: 'sunset', kind: 'scene', span: 'md:col-span-4', frame: 'border-custom-sparkle', src: 'neonjam-hero', alt: 'A striped sun setting behind a pink grid', title: 'Sunset, 6th edition', year: 2026, size: '192 by 96 pixels', colors: 14, no: 'MF 2026.02 / Room 1', made: 'the poster of a game jam', text: 'A sun with six stripes for a sixth edition. They asked for more pink. They were right.', state: 'client' })}
        ${piece({ id: 'server', kind: 'scene', span: 'md:col-span-4', frame: 'border-custom-fret', src: 'blockhaven-hero', alt: 'A blocky landscape with trees, a pond and a small house', title: 'A quiet server', year: 2025, size: '192 by 96 pixels', colors: 24, no: 'MF 2025.06 / Room 1', made: 'the banner of a building community', text: 'Every block is eight pixels wide. The pond took an afternoon and one argument about water.', state: 'print' })}
        ${piece({ id: 'door', kind: 'scene', span: 'md:col-span-2', frame: 'border-custom-zigzag', src: 'crumb-shop', alt: 'The front of a bakery with a striped awning and a green door', title: 'The green door', year: 2024, size: '128 by 96 pixels', colors: 30, no: 'MF 2024.05 / Room 1', made: 'the sign of the bakery downstairs', text: 'Paid in bread, for a year. The best contract I ever signed.', state: 'sold' })}
        ${piece({ id: 'counter', kind: 'item', span: 'md:col-span-2', frame: 'border-custom-beads', src: 'sheet-bakery', alt: 'Six pastries and a cup of coffee', title: 'Counter, 7 a.m.', year: 2024, size: 'six times 16 by 16', colors: 17, no: 'MF 2024.06 / Room 1', made: 'a menu board', text: 'Drawn from life, then eaten.', state: 'client' })}
        ${piece({ id: 'knight', kind: 'character', span: 'md:col-span-2', frame: 'border-custom-cross', src: 'knight', img: 'bg-[#dfe8f7] p-6', alt: 'A knight in a plumed helmet, seen from the front', title: 'The knight, at rest', year: 2022, size: '16 by 16 pixels', colors: 5, no: 'MF 2022.08 / Room 1', made: 'a study for the trio', text: 'Five colors, and one of them is only there for the plume.', state: 'sold' })}
        ${piece({ id: 'potion', kind: 'item', span: 'md:col-span-2', frame: 'border-custom-rhomb', src: 'potion', img: 'bg-[#efe6fb] p-6', alt: 'A round bottle of green potion with a cork', title: 'Potion no. 7', year: 2022, size: '16 by 16 pixels', colors: 5, no: 'MF 2022.03 / Room 1', made: 'practice', text: 'The seventh try at a glass bottle on sixteen pixels. Numbers one to six stay in a drawer.', state: 'print' })}
      </div>
    </div>
  </section>

  <section id="commissions" class="group/price max-w-6xl mx-auto px-5 py-20">
    <div class="divider divider-start font-display text-muted">Room 2</div>
    <div class="mt-4 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
      <div>
        <h2 class="font-display text-5xl">Commissions</h2>
        <p class="mt-3 text-lg text-muted max-w-xl">Prices are a starting point: write to me with the idea and I answer with a number within two days.</p>
      </div>
      <dl class="grid grid-cols-3 bg-surface corner-full text-center">
        <div class="px-4 sm:px-6 py-4"><dt class="text-xs uppercase tracking-wider text-muted">Years</dt><dd class="font-display text-3xl">12</dd></div>
        <div class="px-4 sm:px-6 py-4 border-x-2 border-neutral/15"><dt class="text-xs uppercase tracking-wider text-muted">Pieces</dt><dd class="font-display text-3xl">340</dd></div>
        <div class="px-4 sm:px-6 py-4">
          <dt class="text-xs uppercase tracking-wider text-muted">April slots</dt><dd class="font-display text-3xl text-primary">2 <span class="text-base text-muted">of 5</span></dd>
          <progress class="progress progress-flat progress-primary bg-page corner-full h-2 mt-1" value="3" max="5" aria-label="3 of the 5 slots of April are taken"></progress>
        </div>
      </dl>
    </div>

    <div class="mt-14 grid lg:grid-cols-[5fr_7fr] gap-x-14 gap-y-12">
      <div>
        <h3 class="font-display text-2xl">How it goes</h3>
        <p class="mt-1 text-sm text-muted">On the easel now: &ldquo;The night post&rdquo;, a fox who sorts letters, 64 by 64, for a book cover.</p>
        <ol class="steps steps-vertical steps-primary mt-6 font-display text-lg">
          <li class="step"><div>The brief<p class="font-sans text-sm text-muted leading-5">What it is for, how big, and three pictures you like.</p></div></li>
          <li class="step"><div>The sketch<p class="font-sans text-sm text-muted leading-5">Shapes and palette, quick to change. Two rounds.</p></div></li>
          <li class="step" aria-current="step"><div>The pixels<p class="font-sans font-normal text-sm text-muted leading-5">The long part. You see it twice on the way.</p></div></li>
          <li class="step"><div>The files<p class="font-sans text-sm text-muted leading-5">PNG at 1x and 8x, the source, the palette.</p></div></li>
        </ol>
      </div>

      <div>
        <div class="flex items-end justify-between gap-4">
          <h3 class="font-display text-2xl">Price list</h3>
          <label class="swap swap-flip font-display text-sm">
            <input type="checkbox" id="finch-usd" aria-label="Show the prices in dollars" />
            <span class="swap-on btn btn-xs btn-outline btn-neutral font-display">Show in euros</span>
            <span class="swap-off btn btn-xs btn-outline btn-neutral font-display">Show in dollars</span>
          </label>
        </div>
        <div class="mt-4 overflow-x-auto bg-surface corner-full p-(--pix-border-size)">
          <table class="table table-page [--pix-table-line:#1b152422]">
            <thead>
              <tr><th>Piece</th><th class="max-sm:hidden">Takes</th><th class="text-right">From</th></tr>
            </thead>
            <tbody>
              <tr><th class="font-normal">A sprite <span class="block text-xs text-muted">one character or object, up to 32 by 32</span></th><td class="max-sm:hidden text-muted">3 days</td><td class="text-right font-cube-mono whitespace-nowrap">${price(40, 45)}</td></tr>
              <tr><th class="font-normal">A portrait <span class="block text-xs text-muted">you, your cat or your hero, 48 by 48</span></th><td class="max-sm:hidden text-muted">5 days</td><td class="text-right font-cube-mono whitespace-nowrap">${price(90, 100)}</td></tr>
              <tr><th class="font-normal">A set of icons <span class="block text-xs text-muted">by the dozen, 16 by 16 each</span></th><td class="max-sm:hidden text-muted">1 week</td><td class="text-right font-cube-mono whitespace-nowrap">${price(120, 135)}</td></tr>
              <tr><th class="font-normal">A scene <span class="block text-xs text-muted">a title screen, a cover or a wall</span></th><td class="max-sm:hidden text-muted">2 to 3 weeks</td><td class="text-right font-cube-mono whitespace-nowrap">${price(350, 390)}</td></tr>
              <tr><th class="font-normal">A game kit <span class="block text-xs text-muted">characters, tiles and icons that belong together</span></th><td class="max-sm:hidden text-muted">by the week</td><td class="text-right font-cube-mono whitespace-nowrap">${price(600, 670)}</td></tr>
            </tbody>
            <tfoot>
              <tr><td colspan="2" class="font-normal text-muted max-sm:hidden">Animation, per extra frame</td><td class="font-normal text-muted sm:hidden">Per extra frame</td><td class="text-right font-cube-mono whitespace-nowrap">+ ${price(15, 17)}</td></tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <h3 class="mt-16 font-display text-2xl">Words from clients</h3>
    <div class="mt-6 grid md:grid-cols-3 gap-x-8 gap-y-6">
      <div class="chat chat-start chat-white">
        <img class="chat-avatar bg-[#dfe8f7] p-1" src="/sites/sword.svg" alt="" />
        <div class="chat-header">Ines, a studio of three ${stars}</div>
        <div class="chat-bubble">120 icons and not one I had to explain to a player. The sword reads as a sword at 16 pixels.</div>
        <div class="chat-footer">Starter kit, 2025</div>
      </div>
      <div class="chat chat-start chat-white">
        <img class="chat-avatar bg-[#fff6e9] p-1" src="/sites/croissant.svg" alt="" />
        <div class="chat-header">Bram, the bakery downstairs ${stars}</div>
        <div class="chat-bubble">People stop to take a picture of the sign. Then they come in. I pay in bread and I am still winning.</div>
        <div class="chat-footer">The green door, 2024</div>
      </div>
      <div class="chat chat-start chat-white">
        <img class="chat-avatar bg-[#efe6fb] p-1" src="/sites/scroll.svg" alt="" />
        <div class="chat-header">Odile, a small press ${stars}</div>
        <div class="chat-bubble">Two rounds of sketches, one of pixels, delivered a day early. The cover sold the book.</div>
        <div class="chat-footer">The night post, in progress</div>
      </div>
    </div>
  </section>

  <section id="about" class="bg-surface border-y-2 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-20">
      <div class="divider divider-start font-display text-muted">Room 3</div>
      <div class="mt-4 grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
        <div>
          <h2 class="font-display text-5xl">About</h2>
          <div class="mt-8 flex flex-wrap sm:flex-nowrap gap-x-10 gap-y-8 items-start">
            <figure class="shrink-0 pl-2 pt-2">
              <div class="border-custom border-custom-brackets [--pix-frame-scale:1] bg-accent size-44 p-6"><img src="/sites/artist.svg" alt="Marlow, drawn as a 16 by 16 portrait with a red beret" class="size-full" /></div>
              <figcaption class="mt-6 border-l-2 border-neutral pl-3 text-sm"><strong class="block font-display text-lg font-normal leading-tight">Self-portrait</strong><span class="text-muted">2026 &middot; 16 by 16 &middot; 6 colors</span></figcaption>
            </figure>
            <div>
              <p class="text-lg">I started with a hand-me-down console and graph paper. Today I work from a small room above a bakery, with one cat and a rule: never more than 32 colors.</p>
              <p class="mt-4 text-muted">I draw with a mouse, because that is how I learned, and I still sketch on squared paper first. A picture is finished when removing one more pixel would hurt.</p>
            </div>
          </div>
          <p class="mt-10 font-display text-lg">The palette of this year</p>
          <p class="text-sm text-muted">Point at a color, or tap it, to read its name.</p>
          <div class="mt-4 flex flex-wrap gap-2">
            ${swatch('#1b1524', 'ink', 'bg-[#1b1524]')}
            ${swatch('#2f4bd8', 'ultramarine', 'bg-[#2f4bd8]')}
            ${swatch('#5c8dff', 'sea', 'bg-[#5c8dff]')}
            ${swatch('#f25c54', 'buoy red', 'bg-[#f25c54]')}
            ${swatch('#f2c14e', 'lamp', 'bg-[#f2c14e]')}
            ${swatch('#f7e9a0', 'moon', 'bg-[#f7e9a0]', 'tooltip-left')}
            ${swatch('#f4f1ea', 'paper', 'bg-[#f4f1ea]', 'tooltip-left')}
          </div>
        </div>
        <ol class="timeline timeline-neutral lg:mt-4" aria-label="The years">
          <li><time class="timeline-time font-cube-mono">2012</time><h3 class="timeline-title font-display text-lg">First sprite</h3><p class="text-sm text-muted">A frog, 16 by 16, on graph paper, with four felt pens.</p></li>
          <li><time class="timeline-time font-cube-mono">2014</time><h3 class="timeline-title font-display text-lg">First paid job</h3><p class="text-sm text-muted">Thirty icons for a puzzle game. I framed the invoice.</p></li>
          <li><time class="timeline-time font-cube-mono">2017</time><h3 class="timeline-title font-display text-lg">First game shipped</h3><p class="text-sm text-muted">Every tile and every face of a small adventure made by three friends.</p></li>
          <li><time class="timeline-time font-cube-mono">2020</time><h3 class="timeline-title font-display text-lg">The 32-color rule</h3><p class="text-sm text-muted">I threw away half my palette and the pictures got better.</p></li>
          <li><time class="timeline-time font-cube-mono">2023</time><h3 class="timeline-title font-display text-lg">First show</h3><p class="text-sm text-muted">Forty prints in the back room of a bookshop. Biscuit attended.</p></li>
          <li aria-current="true"><time class="timeline-time font-cube-mono">2026</time><h3 class="timeline-title font-display text-lg">The room above the bakery</h3><p class="text-sm text-muted">Where I am now, booking for April.</p></li>
        </ol>
      </div>
    </div>
  </section>

  <section id="contact" class="max-w-6xl mx-auto px-5 py-20">
    <div class="divider divider-start font-display text-muted">Room 4</div>
    <div class="mt-4 grid md:grid-cols-2 gap-14">
      <div>
        <h2 class="font-display text-5xl">Tell me about it</h2>
        <p class="mt-4 text-lg text-muted">A game, a cover, a sign for your shop. The more you say now, the fewer messages we need later.</p>
        <ul class="mt-8 grid gap-3" aria-label="Availability">
          <li class="flex items-center gap-3"><span class="notif notif-neutral font-display text-sm w-20 text-center whitespace-nowrap">full</span> January to March</li>
          <li class="flex items-center gap-3"><span class="notif notif-primary font-display text-sm w-20 text-center whitespace-nowrap">2 left</span> April</li>
          <li class="flex items-center gap-3"><span class="notif notif-accent font-display text-sm w-20 text-center whitespace-nowrap">open</span> May and after</li>
        </ul>
        <h3 class="mt-10 font-display text-2xl">Three things that help</h3>
        <ol class="mt-4 grid gap-3">
          <li class="flex gap-4"><span class="font-cube-mono text-muted">01</span><span>Where the picture will live: a screen, a page, a wall.</span></li>
          <li class="flex gap-4"><span class="font-cube-mono text-muted">02</span><span>The size you need, or the room you have.</span></li>
          <li class="flex gap-4"><span class="font-cube-mono text-muted">03</span><span>Three pictures you like. Mine or not, I will not mind.</span></li>
        </ol>
        <p class="mt-10 mx-2 flex items-center gap-4 max-w-sm border-custom border-custom-glass bg-surface p-5 -rotate-1">
          <img src="/sites/cat.svg" alt="" class="size-14 shrink-0" />
          <span>Biscuit reads the mail first. I answer the rest within two days.</span>
        </p>
      </div>

      <form>
        <fieldset class="fieldset fieldset-neutral corner-full bg-surface grid-cols-1 gap-2 [--pix-fieldset-padding:1.5rem]">
          <legend class="font-display">Order form</legend>
          <label class="fieldset-label" for="finch-name">Your name</label>
          <input id="finch-name" type="text" required class="input corner-full corner-neutral bg-surface" />

          <p class="fieldset-label mt-3" id="finch-kind-label">It is for</p>
          <div class="flex flex-wrap gap-x-6 gap-y-2" role="radiogroup" aria-labelledby="finch-kind-label">
            <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="finch-kind" class="radio radio-sm radio-primary corner-neutral" checked /> A sprite</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="finch-kind" class="radio radio-sm radio-primary corner-neutral" /> A scene</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="finch-kind" class="radio radio-sm radio-primary corner-neutral" /> A game kit</label>
          </div>

          <label class="fieldset-label mt-3" for="finch-size">Longest side, in pixels</label>
          <input id="finch-size" type="range" min="16" max="128" step="16" value="64" class="range range-sm range-primary corner-full corner-neutral [--pix-background-color:#f4f1ea] [--pix-range-thumb:#1b1524]" />
          <p class="flex justify-between font-cube-mono text-xs text-muted" aria-hidden="true"><span>16</span><span>32</span><span>48</span><span>64</span><span>80</span><span>96</span><span>112</span><span>128</span></p>

          <p class="fieldset-label mt-3" id="finch-extra-label">With</p>
          <div class="grid sm:grid-cols-2 gap-2" role="group" aria-labelledby="finch-extra-label">
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full corner-neutral" /> A few frames of animation</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full corner-neutral" checked /> The source file</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full corner-neutral" /> The right to print it</label>
            <label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full corner-neutral" /> A deadline that worries me</label>
          </div>

          <label class="fieldset-label mt-3" for="finch-idea">The idea</label>
          <textarea id="finch-idea" class="input corner-full corner-neutral bg-surface h-28 py-2 leading-normal" placeholder="A fox who runs a post office, 64 by 64, for a book cover"></textarea>

          <label class="fieldset-label mt-3" for="finch-mail">Where I answer</label>
          <div class="join">
            <input id="finch-mail" type="email" required placeholder="you@studio.example" class="input corner-full corner-neutral bg-surface flex-1 w-0" />
            <button type="button" class="btn btn-primary corner-full corner-neutral font-display">Send</button>
          </div>
          <p class="fieldset-hint text-muted">No newsletter. One answer, from me, within two days.</p>
        </fieldset>
      </form>
    </div>
  </section>

  <section id="guestbook" class="bg-surface border-t-2 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-16">
      <div class="divider font-display text-muted">Guest book</div>
      <div class="mt-8 grid md:grid-cols-[auto_1fr_1fr_1fr] gap-x-10 gap-y-8 items-start">
        <dl class="font-cube-mono">
          <dt class="text-xs uppercase tracking-widest text-muted">You are visitor</dt>
          <dd class="text-3xl"><span class="opacity-25" aria-hidden="true">00</span>4213</dd>
        </dl>
        <blockquote class="border-l-2 border-neutral pl-4"><p>Came for the cat, stayed for the lighthouse.</p><footer class="mt-2 font-cube-mono text-xs text-muted">Noor, 3 March</footer></blockquote>
        <blockquote class="border-l-2 border-neutral pl-4"><p>I counted the windows of the train. Sixteen. He was not lying.</p><footer class="mt-2 font-cube-mono text-xs text-muted">Tavish, 27 February</footer></blockquote>
        <blockquote class="border-l-2 border-neutral pl-4"><p>My daughter wants the koi on her wall. So do I.</p><footer class="mt-2 font-cube-mono text-xs text-muted">Wren, 14 February</footer></blockquote>
      </div>
    </div>
  </section>

  <footer class="border-t-2 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-8 flex flex-wrap items-center justify-between gap-4 text-muted">
      <p class="flex items-center gap-3 font-display text-lg text-page-content"><img src="/sites/cat.svg" alt="" class="size-8" /> Marlow Finch and Biscuit</p>
      <p class="text-sm">Every picture here is mine. Ask before you use one.</p>
    </div>
  </footer>
</div>`,
};

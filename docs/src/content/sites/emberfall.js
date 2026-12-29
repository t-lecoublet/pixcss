/* a gold coin, one path: it takes the color of the text */
const coin = `<svg class="size-5 text-secondary" viewBox="0 0 8 8" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M2 0h4v1H2zM1 1h6v1H1zM0 2h3v4H0zM5 2h3v4H5zM1 6h6v1H1zM2 7h4v1H2z"/></svg>`;

/* a score that cannot be changed: full hearts or stars, then empty ones */
const score = (full, classes, label, out = 5) =>
  `<span class="rating rating-sm ${classes}" role="img" aria-label="${label}">${'<span class="rating-on"></span>'.repeat(full)}${'<span></span>'.repeat(out - full)}</span>`;

/* the lines of an item card or of a map note */
const lines = (stats) => stats.map(([name, value]) => `<dt class="text-muted">${name}</dt><dd class="text-right text-secondary">${value}</dd>`).join('');

/* a slot of a starting inventory: its label opens the item card that follows it */
const slot = (id, icon, name, kind, lore, stats, isNew) =>
  `<div class="group/slot indicator">${isNew ? '\n              <span class="indicator-item notif notif-primary font-cube text-xs">new</span>' : ''}
              <label for="ember-item-${id}" class="tooltip tooltip-secondary tooltip-font-cube size-14 grid place-items-center bg-neutral corner-full corner-reverse cursor-pointer hover:bg-surface outline-secondary group-has-[:focus-visible]/slot:outline-2" data-tip="${name}"><img src="/sites/${icon}.svg" alt="${name}" class="size-9" /></label>
              <input type="checkbox" id="ember-item-${id}" class="modal-toggle" aria-label="Item card: ${name}" />
              <div class="modal [--pix-modal-backdrop:rgb(13_10_18/0.7)]" role="dialog" aria-modal="true" aria-labelledby="ember-item-${id}-title">
                <div class="modal-box border-custom border-custom-carved bg-[#1d1826] w-[calc(100%-3rem)] max-w-sm px-7 py-8 corner-tl-muted corner-br-neutral">
                  <div class="flex items-center gap-4">
                    <span class="size-20 shrink-0 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/${icon}.svg" alt="" class="size-14" /></span>
                    <div>
                      <p class="font-cube text-primary">${kind}</p>
                      <h4 id="ember-item-${id}-title" class="font-display text-2xl leading-tight">${name}</h4>
                    </div>
                  </div>
                  <p class="mt-4 text-muted">${lore}</p>
                  <dl class="mt-4 grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 font-cube text-lg">${lines(stats)}</dl>
                  <div class="modal-action"><label for="ember-item-${id}" class="btn btn-sm btn-secondary corner-full font-cube">Put it back</label></div>
                </div>
                <label class="modal-backdrop" for="ember-item-${id}">Close</label>
              </div>
            </div>`;

const emptySlot = '<span class="size-14 bg-neutral corner-full corner-reverse" aria-hidden="true"></span>';
const lastSlot = '<span class="max-sm:hidden size-14 bg-neutral corner-full corner-reverse" aria-hidden="true"></span>';

/* the three classes of an act, written whole so that Tailwind finds them */
const ember = { line: 'divider-primary text-primary', tag: 'notif-primary', text: 'text-primary' };
const moon = { line: 'divider-accent text-accent', tag: 'notif-accent', text: 'text-accent' };
const ash = { line: 'divider-secondary text-secondary', tag: 'notif-secondary', text: 'text-secondary' };

/* a region of the map: the whole card opens its map note */
const region = (id, act, tone, state, name, crop, teaser, lore, threat, stats) =>
  `<div>
        <div class="divider ${tone.line} font-cube text-lg">${act}</div>
        <div class="group/slot mt-4">
          <section class="relative card card-secondary card-expo aspect-4/3 sm:aspect-3/4 outline-secondary group-has-[:focus-visible]/slot:outline-2" style="background-image: url('/sites/emberfall-hero.svg'); background-size: 420%; background-position: ${crop}">
            <span class="notif ${tone.tag} font-cube">${state}</span>
            <article class="card-content">
              <span class="card-tag font-cube whitespace-nowrap">Map note</span>
              <h3 class="card-title">${name}</h3>
              <p>${teaser}</p>
            </article>
            <label for="ember-region-${id}" class="absolute inset-0 cursor-pointer"><span class="sr-only">Open the map note of ${name}</span></label>
          </section>
          <input type="checkbox" id="ember-region-${id}" class="modal-toggle" aria-label="Map note: ${name}" />
          <div class="modal [--pix-modal-backdrop:rgb(13_10_18/0.7)]" role="dialog" aria-modal="true" aria-labelledby="ember-region-${id}-title">
            <div class="modal-box border-custom border-custom-cobweb bg-[#2b2422] w-[calc(100%-3rem)] max-w-md p-8">
              <div class="aspect-video" style="background-image: url('/sites/emberfall-hero.svg'); background-size: 300%; background-position: ${crop}"></div>
              <p class="mt-5 font-cube ${tone.text}">${act}</p>
              <h4 id="ember-region-${id}-title" class="font-display text-3xl leading-tight">${name}</h4>
              <p class="mt-3 text-muted">${lore}</p>
              <dl class="mt-4 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 font-cube text-lg">
                <dt class="text-muted">Threat</dt><dd class="flex justify-end">${score(threat, 'rating-error', `Threat ${threat} out of 5`)}</dd>
                ${lines(stats)}
              </dl>
              <div class="modal-action"><label for="ember-region-${id}" class="btn btn-sm btn-secondary corner-full font-cube">Fold the map</label></div>
            </div>
            <label class="modal-backdrop" for="ember-region-${id}">Close</label>
          </div>
        </div>
      </div>`;

/* one line of a character sheet: ten pips, cut by the mask written on the list */
const stat = (name, value, color) =>
  `<dt>${name}</dt><dd><progress class="progress ${color} progress-flat h-4 w-[176px] bg-surface mask-(--pips)" value="${value}" max="10" aria-label="${name}"></progress></dd><dd class="text-right text-secondary">${value}</dd>`;

export default {
  slug: 'emberfall',
  name: 'Emberfall',
  kind: 'Indie game',
  audience: 'players',
  about: 'Home of a dark fantasy RPG built as its title screen: no navigation bar but the start menu of the game in an iron frame, with key hints, under a HUD of lives, level and gold. Below, the map by acts with a region still in the fog, a hero picker in tabs whose inventory slots open item cards, a bestiary framed in bones, a quest log as a timeline on parchment and the options of the wishlist in lava.',
  uses: ['menu', 'kbd', 'recipe-stats', 'rating', 'loading', 'frames', 'corners', 'divider', 'card', 'modal', 'skeleton', 'tabs', 'progress', 'indicator', 'tooltip', 'table', 'timeline', 'notif', 'details', 'range', 'input', 'button', 'recipe-game-ui'],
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
    '--color-error': '#d83a3a',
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

    <div class="relative flex items-start justify-between gap-3 p-3 sm:p-4">
      <ul class="flex items-center gap-x-4 sm:gap-x-5 bg-neutral corner-void corner-tl-muted corner-br-surface px-3 sm:px-4 py-2 font-cube-mono text-lg sm:text-xl" aria-label="Your save">
        <li class="flex items-center">${score(3, 'rating-error', '3 lives', 3)}</li>
        <li class="flex items-center gap-2">
          <span class="text-muted">LV</span><span class="sr-only">Level:</span>01
          <progress class="max-sm:hidden progress progress-success progress-flat corner-void h-3 w-20 bg-surface" value="35" max="100" aria-label="Experience"></progress>
        </li>
        <li class="flex items-center gap-2">${coin}<span class="sr-only">Gold:</span><span><span class="opacity-30" aria-hidden="true">0</span>340</span></li>
      </ul>
      <p class="flex items-center gap-4">
        <span class="max-md:hidden notif notif-secondary notif-shadow font-cube whitespace-nowrap">Demo out now</span>
        <a href="#wishlist" class="btn btn-sm btn-primary corner-full btn-depth font-cube">Wishlist</a>
      </p>
    </div>

    <div class="relative flex-1 flex flex-col justify-center w-full max-w-6xl mx-auto px-5 pt-6 pb-96 md:py-6">
      <p class="flex items-center gap-3 font-cube text-secondary"><img src="/sites/flame.svg" alt="" class="size-8" /> Cold Hearth Games presents</p>
      <h1 class="font-display text-5xl sm:text-6xl md:text-8xl leading-none mt-2">Ember<span class="text-primary">fall</span></h1>
      <p class="mt-4 max-w-lg text-lg">The last fire is going out. Carry it across a kingdom that has forgotten the sun, and decide who gets to stay warm.</p>

      <nav class="border-custom border-custom-gothic bg-[#221a26] w-full max-w-80 mx-auto md:mx-9 mt-14 mb-9 px-3 pt-4 pb-6" aria-label="Main menu">
        <ul class="menu menu-lg menu-primary font-display [--pix-menu-font-size:1.375rem]">
          <li><a href="#wishlist" class="menu-active">New game <kbd class="kbd kbd-xs kbd-secondary corner-full font-cube ml-auto">Enter</kbd></a></li>
          <li><a href="#world">The world <kbd class="kbd kbd-xs kbd-surface corner-full font-cube ml-auto">W</kbd></a></li>
          <li><a href="#heroes">Heroes <kbd class="kbd kbd-xs kbd-surface corner-full font-cube ml-auto">H</kbd></a></li>
          <li><a href="#bestiary">Bestiary <kbd class="kbd kbd-xs kbd-surface corner-full font-cube ml-auto">B</kbd></a></li>
          <li><a href="#quests">Quest log <kbd class="kbd kbd-xs kbd-surface corner-full font-cube ml-auto">Q</kbd></a></li>
          <li></li>
          <li><a href="#wishlist">Options <kbd class="kbd kbd-xs kbd-surface corner-full font-cube ml-auto">O</kbd></a></li>
        </ul>
      </nav>
    </div>

    <div class="relative hidden md:flex items-center justify-between gap-3 px-5 py-4 font-cube text-muted">
      <p class="flex items-center gap-2">Press <kbd class="kbd kbd-sm kbd-secondary corner-full">Enter</kbd> to light the fire<span class="loading-cursor text-secondary" aria-hidden="true"></span></p>
      <p>demo 0.9.3</p>
    </div>
  </section>

  <section class="max-w-6xl mx-auto px-5 pt-16">
    <dl class="border-custom border-custom-sparkle bg-surface mx-2 grid grid-cols-2 md:grid-cols-4 gap-y-2 py-4 text-center">
      <div class="flex flex-col-reverse px-4 py-3">
        <dt class="font-cube text-muted">hours of story</dt>
        <dd class="font-display text-4xl text-secondary">40+</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-3">
        <dt class="font-cube text-muted">heroes to play</dt>
        <dd class="font-display text-4xl text-secondary">3</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-3">
        <dt class="font-cube text-muted">relics to find</dt>
        <dd class="font-display text-4xl text-secondary">120</dd>
      </div>
      <div class="flex flex-col-reverse px-4 py-3">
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
      Open a region to read its map note.
    </p>
    <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
      ${region('varn', 'Act I', ember, 'In the demo', 'Castle Varn', '79% 66%', 'The gate is open and nobody is at it. Start here, leave before dawn.', 'The wardens left their suppers on the table. Whatever called them away did not need the gate closed behind it. The demo is all of this castle, cellar to bell tower.', 2, [['Hearths to light', '3'], ['Relics', '14'], ['Coldest hour', 'just before dawn']])}
      ${region('reach', 'Act II', moon, '80% drawn', 'The Pale Reach', '16% 6%', 'A moon that never sets over a city that sank. Bring a boat, or a friend who floats.', 'The bells of the drowned city still ring at low tide. Follow them down and the streets are dry for an hour, not a minute more. Somebody down there keeps a lamp.', 3, [['Hearths to light', '4'], ['Relics', '31'], ['Coldest hour', 'low tide']])}
      ${region('road', 'Act III', ash, '35% drawn', 'The Ashen Road', '42% 88%', 'Nine days of hills between you and the hearth. The embers show the way.', 'No inn, no wall, no map that agrees with the last one. The road is kept by those who walked it before you, and they have not all stopped walking.', 5, [['Hearths to light', '2'], ['Relics', '22'], ['Coldest hour', 'every one of them']])}
      <div>
        <div class="divider font-cube text-lg text-muted">???</div>
        <div class="relative mt-4">
          <div class="skeleton skeleton-accent corner-void aspect-4/3 sm:aspect-3/4" aria-hidden="true"></div>
          <div class="absolute inset-0 flex flex-col justify-between p-4">
            <span class="notif notif-neutral font-cube w-fit">Not discovered</span>
            <p class="font-cube leading-snug">Six more regions lie in the fog. Light the hearth of Act III to draw this one on the map.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="heroes" class="bg-surface border-y-4 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-24">
      <p class="font-cube text-primary text-lg">The heroes</p>
      <h2 class="font-display text-4xl mt-2">Choose who carries it</h2>
      <p class="mt-4 text-muted max-w-2xl">Three sheets, three ways through the night. Open a pocket to see what each of them leaves the castle with.</p>

      <div class="tabs tabs-md sm:tabs-lg tabs-secondary [--pix-background-color:var(--color-page)] mt-8">
        <label class="tab max-sm:px-2.5 font-cube"><input type="radio" name="ember-hero" checked /><img src="/sites/knight.svg" alt="" class="size-6" /> Knight</label>
        <div class="tab-content">
          <article class="grid md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_17rem] gap-8 items-start p-2 md:p-5 corner-tl-muted corner-br-neutral">
            <div class="size-44 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/knight.svg" alt="" class="size-32" /></div>
            <div>
              <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Ser Halden <span class="notif notif-accent text-xs font-cube">Knight</span></h3>
              <p class="mt-2 text-muted max-w-xl">Last of the gate wardens. Slow to start, impossible to stop, and still polishing a helmet nobody is left to inspect.</p>
              <dl class="mt-5 grid grid-cols-[auto_auto_auto] w-fit items-center gap-x-4 gap-y-2 font-cube text-lg [--pips:repeating-linear-gradient(90deg,#000_0_14px,#0000_14px_18px)]">
                ${stat('Might', 9, 'progress-primary')}
                ${stat('Arcana', 2, 'progress-accent')}
                ${stat('Guile', 4, 'progress-secondary')}
              </dl>
              <p class="mt-6 font-cube text-muted">Leaves with</p>
              <div class="mt-2 flex gap-1 w-fit bg-surface p-2 corner-void">
            ${slot('blade', 'sword', "Warden's blade", 'Weapon, two hands', 'Issued to every warden of the gate and returned by none. The edge is plain; the weight does the talking.', [['Attack', '+7'], ['Breath per swing', '2'], ['Lights hearths', 'no']])}
            ${slot('shield', 'emberfall-shield', 'Gate shield', 'Armor, off hand', 'Painted with the cross of Varn the year the sun went. Stops a blow, a draft, and once a door.', [['Guard', '+5'], ['Weight', 'heavy'], ['Blocks cold', '1 hour']], true)}
            ${slot('ale', 'potion', 'Gate ale', 'Drink, 3 sips', 'Brewed in the guardroom from whatever was left. Warms the hands, loosens the aim.', [['Warmth', '+2'], ['Guile', '-1 for a while'], ['Sips', '3']])}
            ${emptySlot}
            ${lastSlot}
              </div>
            </div>
            <figure class="max-lg:col-span-full border-custom border-custom-dialog bg-neutral px-5 py-4 font-cube">
              <blockquote class="text-lg leading-snug">I was told to hold the gate. Nobody told me when to stop.</blockquote>
              <figcaption class="mt-3 flex items-center gap-2 text-muted"><kbd class="kbd kbd-xs kbd-secondary corner-full">Space</kbd> to brace behind the shield</figcaption>
            </figure>
          </article>
        </div>

        <label class="tab max-sm:px-2.5 font-cube"><input type="radio" name="ember-hero" /><img src="/sites/mage.svg" alt="" class="size-6" /> Mage</label>
        <div class="tab-content">
          <article class="grid md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_17rem] gap-8 items-start p-2 md:p-5 corner-tl-muted corner-br-neutral">
            <div class="size-44 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/mage.svg" alt="" class="size-32" /></div>
            <div>
              <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Old Wren <span class="notif notif-accent text-xs font-cube">Mage</span></h3>
              <p class="mt-2 text-muted max-w-xl">Taught three kings to read and outlived all of them. Fragile, forgetful, and able to set the weather on fire.</p>
              <dl class="mt-5 grid grid-cols-[auto_auto_auto] w-fit items-center gap-x-4 gap-y-2 font-cube text-lg [--pips:repeating-linear-gradient(90deg,#000_0_14px,#0000_14px_18px)]">
                ${stat('Might', 2, 'progress-primary')}
                ${stat('Arcana', 10, 'progress-accent')}
                ${stat('Guile', 5, 'progress-secondary')}
              </dl>
              <p class="mt-6 font-cube text-muted">Leaves with</p>
              <div class="mt-2 flex gap-1 w-fit bg-surface p-2 corner-void">
            ${slot('spell', 'scroll', 'Unfinished spell', 'Scroll, one use', 'The last line is missing. Wren insists it was not important, and reads it louder each time.', [['Arcana', '+6'], ['Chance to work', '2 in 3'], ['Chance of rain', '1 in 3']])}
            ${slot('storm', 'potion', 'Bottled storm', 'Flask, throw it', 'Caught over the Pale Reach on a bad night. Do not shake. Do not, above all, uncork indoors.', [['Damage', '+9 to all'], ['All', 'includes you'], ['Flasks', '1']])}
            ${slot('lantern', 'emberfall-lantern', 'Ember lantern', 'Relic', 'Holds one coal of the last fire. It lights any hearth you can reach, and it is the only thing in your bag that the night wants.', [['Lights hearths', 'yes'], ['Burns for', '9 nights'], ['Can be given', 'once']], true)}
            ${emptySlot}
            ${lastSlot}
              </div>
            </div>
            <figure class="max-lg:col-span-full border-custom border-custom-dialog bg-neutral px-5 py-4 font-cube">
              <blockquote class="text-lg leading-snug">I have forgotten more fires than you will ever light. Remind me which one this is.</blockquote>
              <figcaption class="mt-3 flex items-center gap-2 text-muted"><kbd class="kbd kbd-xs kbd-secondary corner-full">Q</kbd> to read from the scroll</figcaption>
            </figure>
          </article>
        </div>

        <label class="tab max-sm:px-2.5 font-cube"><input type="radio" name="ember-hero" /><img src="/sites/rogue.svg" alt="" class="size-6" /> Rogue</label>
        <div class="tab-content">
          <article class="grid md:grid-cols-[auto_1fr] lg:grid-cols-[auto_1fr_17rem] gap-8 items-start p-2 md:p-5 corner-tl-muted corner-br-neutral">
            <div class="size-44 grid place-items-center bg-neutral corner-full corner-reverse"><img src="/sites/rogue.svg" alt="" class="size-32" /></div>
            <div>
              <h3 class="font-display text-3xl flex flex-wrap items-center gap-3">Sable <span class="notif notif-accent text-xs font-cube">Rogue</span></h3>
              <p class="mt-2 text-muted max-w-xl">Nobody knows the face under the hood, including two former employers. Fast, quiet, and never where the blow lands.</p>
              <dl class="mt-5 grid grid-cols-[auto_auto_auto] w-fit items-center gap-x-4 gap-y-2 font-cube text-lg [--pips:repeating-linear-gradient(90deg,#000_0_14px,#0000_14px_18px)]">
                ${stat('Might', 4, 'progress-primary')}
                ${stat('Arcana', 3, 'progress-accent')}
                ${stat('Guile', 10, 'progress-secondary')}
              </dl>
              <p class="mt-6 font-cube text-muted">Leaves with</p>
              <div class="mt-2 flex gap-1 w-fit bg-surface p-2 corner-void">
            ${slot('knife', 'sword', 'Borrowed knife', 'Weapon, one hand', 'Borrowed from a cook in Varn, who is welcome to come and ask for it back.', [['Attack', '+3'], ['From behind', '+8'], ['Breath per swing', '1']])}
            ${slot('key', 'emberfall-key', 'Skeleton key', 'Tool', 'Opens nine doors in ten. The tenth is always the one you needed, so Sable keeps a second plan.', [['Opens', 'most locks'], ['Noise', 'none'], ['Breaks after', '5 doors']], true)}
            ${slot('map', 'scroll', 'Map, mostly right', 'Scroll', 'Drawn from memory by somebody who left in a hurry. North is correct. The rest is an opinion.', [['Regions shown', '3 of 9'], ['Traps shown', 'a few'], ['Scale', 'hopeful']])}
            ${emptySlot}
            ${lastSlot}
              </div>
            </div>
            <figure class="max-lg:col-span-full border-custom border-custom-dialog bg-neutral px-5 py-4 font-cube">
              <blockquote class="text-lg leading-snug">Doors are a question. I have never liked being asked twice.</blockquote>
              <figcaption class="mt-3 flex items-center gap-2 text-muted"><kbd class="kbd kbd-xs kbd-secondary corner-full">Shift</kbd> to walk without a sound</figcaption>
            </figure>
          </article>
        </div>
      </div>
    </div>
  </section>

  <section id="bestiary" class="max-w-6xl mx-auto px-5 py-24 grid xl:grid-cols-[19rem_1fr] gap-10 items-center">
    <div class="min-w-0">
      <p class="font-cube text-primary text-lg">The bestiary</p>
      <h2 class="font-display text-4xl mt-2">What the dark keeps</h2>
      <p class="mt-4 text-muted">Nothing here hates you. It is cold, and you are carrying the only warm thing for nine days in any direction.</p>
      <ul class="mt-8 grid md:max-xl:grid-cols-3 gap-5 corner-tl-muted corner-br-neutral">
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
    <div class="min-w-0 border-custom border-custom-bones bg-[#2a2530] mx-1 sm:mx-5 my-6 px-6 pt-9 pb-7 sm:px-8">
      <div class="overflow-x-auto">
      <table class="table table-zebra table-hover table-primary font-cube text-sm sm:text-base w-full whitespace-nowrap [--pix-table-padding-x:0.25rem] sm:[--pix-table-padding-x:0.75rem]">
        <caption class="sr-only">Creatures met in the demo</caption>
        <thead>
          <tr><th scope="col">Creature</th><th scope="col" class="max-sm:hidden">Haunts</th><th scope="col">Weak to</th><th scope="col" class="text-right">Threat</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row"><img src="/sites/emberfall-wolf.svg" alt="" class="max-sm:hidden inline-block size-8 mr-2 align-middle" /> Ash wolf</th><td class="max-sm:hidden">Castle Varn</td><td>Noise</td><td><span class="flex justify-end">${score(2, 'rating-error', 'Threat 2 out of 5')}</span></td></tr>
          <tr><th scope="row"><img src="/sites/emberfall-moth.svg" alt="" class="max-sm:hidden inline-block size-8 mr-2 align-middle" /> Cinder moth</th><td class="max-sm:hidden">Any lit hearth</td><td>Rain</td><td><span class="flex justify-end">${score(1, 'rating-error', 'Threat 1 out of 5')}</span></td></tr>
          <tr><th scope="row"><img src="/sites/emberfall-wraith.svg" alt="" class="max-sm:hidden inline-block size-8 mr-2 align-middle" /> Bell wraith</th><td class="max-sm:hidden">The Pale Reach</td><td>Light</td><td><span class="flex justify-end">${score(3, 'rating-error', 'Threat 3 out of 5')}</span></td></tr>
          <tr><th scope="row"><img src="/sites/emberfall-golem.svg" alt="" class="max-sm:hidden inline-block size-8 mr-2 align-middle" /> Slag golem</th><td class="max-sm:hidden">The Ashen Road</td><td>Patience</td><td><span class="flex justify-end">${score(4, 'rating-error', 'Threat 4 out of 5')}</span></td></tr>
          <tr aria-busy="true"><th scope="row"><img src="/sites/emberfall-skull.svg" alt="" class="max-sm:hidden inline-block size-8 mr-2 align-middle" /> <span class="skeleton">Hollow king</span></th><td class="max-sm:hidden"><span class="skeleton">Somewhere</span></td><td><span class="skeleton">Unknown</span></td><td class="text-right text-muted">not met</td></tr>
        </tbody>
      </table>
      </div>
    </div>
  </section>

  <section id="press" class="max-w-6xl mx-auto px-5 pb-24">
    <p class="font-cube text-primary text-lg">The press</p>
    <h2 class="font-display text-4xl mt-2">What the travelers say</h2>
    <div class="mt-10 grid md:grid-cols-3 gap-8">
      <figure class="border-custom border-custom-knot bg-neutral mx-2 px-7 py-8">
        <blockquote class="font-cube text-xl leading-snug">The most beautiful night I have ever been lost in.</blockquote>
        <figcaption class="mt-5 grid gap-2 font-cube text-secondary">Pixel Lantern ${score(5, 'rating-star rating-secondary', '5 out of 5')}</figcaption>
      </figure>
      <figure class="border-custom border-custom-beads bg-neutral mx-2 px-7 py-8">
        <blockquote class="font-cube text-xl leading-snug">I gave my ember to a baker. I regret nothing.</blockquote>
        <figcaption class="mt-5 grid gap-2 font-cube text-secondary">The Save Point ${score(5, 'rating-star rating-secondary', '5 out of 5')}</figcaption>
      </figure>
      <figure class="border-custom border-custom-rhomb bg-neutral mx-2 px-7 py-8">
        <blockquote class="font-cube text-xl leading-snug">Hard, fair, and warmer than it looks.</blockquote>
        <figcaption class="mt-5 grid gap-2 font-cube text-secondary">Couch Quest Weekly ${score(4, 'rating-star rating-secondary', '4 out of 5')}</figcaption>
      </figure>
    </div>
  </section>

  <section id="quests" class="max-w-6xl mx-auto px-5 pb-24 grid md:grid-cols-2 gap-14 items-start">
    <div class="border-custom border-custom-parchment bg-[#f1dfb5] text-neutral m-5 px-6 py-8">
      <h2 class="font-display text-3xl">Quest log</h2>
      <p class="font-cube text-lg">How far along we are</p>
      <ol class="timeline timeline-primary mt-6 font-cube text-lg">
        <li>
          <span class="timeline-time">Done</span>
          <p class="timeline-title">Act I: the long road</p>
          <p class="font-sans text-sm">All of Castle Varn, cellar to bell tower.</p>
        </li>
        <li>
          <span class="timeline-time">Done</span>
          <p class="timeline-title">A demo on three systems</p>
        </li>
        <li aria-current="true">
          <span class="timeline-time">Now <span class="notif notif-primary text-xs">80%</span></span>
          <p class="timeline-title">Act II: the drowned city</p>
          <progress class="progress progress-primary corner-full corner-neutral w-full mt-2" value="80" max="100" aria-label="Act II"></progress>
        </li>
        <li>
          <span class="timeline-time">Next <span class="notif notif-neutral text-xs">35%</span></span>
          <p class="timeline-title">Act III: the hearth</p>
          <progress class="progress progress-secondary corner-full corner-neutral w-full mt-2" value="35" max="100" aria-label="Act III"></progress>
        </li>
        <li class="opacity-60">
          <span class="timeline-time">Later</span>
          <p class="timeline-title">The gates open</p>
        </li>
      </ol>
      <p class="mt-6">Saves from the demo carry over to the full game.</p>
    </div>
    <div>
      <p class="font-cube text-primary text-lg">Questions</p>
      <h2 class="font-display text-4xl mt-2">Before you set out</h2>
      <div class="mt-8 grid gap-3 corner-tl-muted corner-br-neutral">
        <details name="ember-faq" open class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">When does it come out?</summary>
          <p class="text-muted mt-3">When Act III is as good as Act I. The quest log is honest: we update it every month.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Which platforms?</summary>
          <p class="text-muted mt-3">Windows, macOS and Linux on day one, and it runs well on handhelds. Consoles come after.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Is it hard?</summary>
          <p class="text-muted mt-3">It can be. Five hearts of difficulty change how much a mistake costs, and none of them locks an ending.</p>
        </details>
        <details name="ember-faq" class="details bg-surface px-4 py-3 corner-full">
          <summary class="font-cube mb-0">Is there a shop in the game?</summary>
          <p class="text-muted mt-3">No. You buy the game once and that is all of it.</p>
        </details>
      </div>
    </div>
  </section>

  <section id="wishlist" class="px-11 pb-28">
    <div class="border-custom border-custom-lava bg-[#2b1512] max-w-3xl mx-auto px-5 py-10 md:px-12">
      <div class="text-center">
        <img src="/sites/flame.svg" alt="" class="size-16 mx-auto" />
        <h2 class="font-display text-4xl mt-4">Keep a light on</h2>
        <p class="mt-3 text-muted max-w-md mx-auto">Set the demo the way you like it, then leave an address: one letter when it changes, one when the gates open. Nothing else.</p>
      </div>
      <form class="mt-8 grid gap-6 max-w-md mx-auto font-cube">
        <div class="divider divider-primary text-primary">Options</div>
        <div class="flex flex-wrap items-center justify-between gap-3">
          <span id="ember-difficulty-label">What a mistake costs</span>
          <div class="rating rating-error rating-lg" role="radiogroup" aria-labelledby="ember-difficulty-label">
            <input type="radio" name="ember-difficulty" aria-label="1 heart: a story" />
            <input type="radio" name="ember-difficulty" aria-label="2 hearts: a walk" />
            <input type="radio" name="ember-difficulty" aria-label="3 hearts: a journey" checked />
            <input type="radio" name="ember-difficulty" aria-label="4 hearts: a trial" />
            <input type="radio" name="ember-difficulty" aria-label="5 hearts: the long night" />
          </div>
        </div>
        <label class="grid gap-2">
          <span>How dark the night is</span>
          <input type="range" name="ember-night" min="1" max="9" value="6" class="range range-accent corner-full corner-neutral w-full" />
          <span class="flex justify-between text-sm text-muted" aria-hidden="true"><span>dusk</span><span>pitch black</span></span>
        </label>
        <div class="divider divider-primary text-primary">Raven</div>
        <div class="flex max-sm:flex-col gap-4">
          <input type="email" required placeholder="you@hearth.example" aria-label="Email" class="input corner-full corner-secondary bg-neutral text-neutral-content placeholder:text-muted sm:flex-1 min-w-0 font-sans" />
          <button class="btn btn-primary corner-full btn-depth max-sm:w-full">Send me a raven</button>
        </div>
      </form>
    </div>
  </section>

  <footer class="bg-neutral border-t-4 border-surface px-5 py-14 text-center font-cube text-muted">
    <img src="/sites/flame.svg" alt="" class="size-10 mx-auto" />
    <p class="mt-3 font-display text-2xl text-page-content">Thank you for reading</p>
    <p class="mt-1">Emberfall is made by four people at Cold Hearth Games.</p>
    <nav class="mt-6 flex justify-center gap-6" aria-label="Footer">
      <a href="#" class="hover:text-secondary">Press kit</a>
      <a href="#" class="hover:text-secondary">Devlog</a>
      <a href="#top" class="hover:text-secondary">Title screen</a>
    </nav>
  </footer>

</div>`,
};

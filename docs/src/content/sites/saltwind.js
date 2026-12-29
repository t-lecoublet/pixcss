/* a pixel arrow, one path: it takes the color of the text */
const arrow = (classes) =>
  `<svg class="size-4 shrink-0 ${classes}" viewBox="0 0 7 7" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M3 0h1v1h1v1h1v1h1v1H6v1H5v1H4v1H3V5H0V2h3z"/></svg>`;

/* the two ropes a sign hangs on: they run up out of the first screen */
const rope = (side) =>
  `<span class="absolute ${side} bottom-full h-[40rem] w-2 translate-y-2 bg-[repeating-linear-gradient(180deg,#caa370_0_5px,#8c5c3b_5px_10px)]" aria-hidden="true"></span>`;

/* a plank of the signpost: a link, with how far down the pier it leads */
const plank = (href, name, far, classes, left) =>
  `<li class="${left ? 'mr-7' : 'ml-7'}"><a href="${href}" class="btn ${classes} corner-full btn-depth w-full justify-between font-display text-xl tracking-wide">${left ? arrow('-scale-x-100') : ''}<span class="mr-auto">${name}</span><span class="font-cube-mono text-sm normal-case">${far}</span>${left ? '' : arrow('')}</a></li>`;

/* stars of a logbook entry */
const stars = (full) =>
  `<span class="rating rating-star rating-sm rating-secondary" role="img" aria-label="${full} stars out of 5">${'<span class="rating-on"></span>'.repeat(full)}${'<span></span>'.repeat(5 - full)}</span>`;

/* a dial of the weather board: unlit zeros in front, like a counter */
const dial = (name, zeros, value, unit, note, level) =>
  `<div class="bg-[#24160c] corner-full corner-reverse p-4">
          <dt class="font-cube text-sm tracking-widest uppercase text-secondary">${name}</dt>
          <dd class="mt-1 font-cube-mono text-5xl leading-none whitespace-nowrap"><span class="opacity-25" aria-hidden="true">${zeros}</span>${value}<span class="ml-2 text-xl">${unit}</span></dd>
          <dd class="mt-3"><progress class="progress progress-secondary progress-flat h-3 w-[117px] bg-[#4a3220] mask-(--pips)" value="${level}" max="10" aria-hidden="true"></progress></dd>
          <dd class="mt-1 text-base">${note}</dd>
        </div>`;

/* a brass plate of a trip */
const plate = (name, value) =>
  `<div class="bg-secondary text-secondary-content corner-full corner-tl-[#ffe08a] corner-br-[#8f6410] px-3 py-2"><dt class="text-sm uppercase tracking-wide">${name}</dt><dd class="font-cube-mono text-3xl leading-tight">${value}</dd></div>`;

/* the data sheet of a boat: a label opens it, the checkbox holds the state */
const sheet = (id, name, kind, about, specs) =>
  `<div class="group/sheet mt-4">
              <label for="salt-boat-${id}" class="btn btn-sm btn-neutral corner-full btn-depth w-full outline-accent group-has-[:focus-visible]/sheet:outline-4">${name}: data sheet</label>
              <input type="checkbox" id="salt-boat-${id}" class="modal-toggle" aria-label="Data sheet of ${name}" />
              <div class="modal [--pix-modal-backdrop:rgb(31_111_168/0.55)]" role="dialog" aria-modal="true" aria-labelledby="salt-boat-${id}-title">
                <div class="modal-box border-custom border-custom-hull bg-[#e9dcc6] w-[calc(100%-3rem)] max-w-md p-7">
                  <div class="flex items-center gap-5">
                    <img src="/sites/saltwind-boat-${id}.svg" alt="" class="w-28 shrink-0 bg-[#c9e8fb] corner-void corner-reverse" />
                    <div>
                      <p class="text-primary">${kind}</p>
                      <h3 id="salt-boat-${id}-title" class="font-display text-4xl leading-none">${name}</h3>
                    </div>
                  </div>
                  <p class="mt-4 text-base">${about}</p>
                  <dl class="mt-4 grid grid-cols-[auto_1fr] text-base">${specs.map(([a, b]) => `<dt class="py-1 pr-6 border-t-2 border-neutral/20">${a}</dt><dd class="py-1 border-t-2 border-neutral/20 text-right font-cube-mono">${b}</dd>`).join('')}</dl>
                  <div class="modal-action"><label for="salt-boat-${id}" class="btn btn-sm btn-secondary corner-full btn-depth">Back on deck</label></div>
                </div>
                <label class="modal-backdrop" for="salt-boat-${id}">Close</label>
              </div>
            </div>`;

/* a bar of the wind chart: a pile of blocks of 12px, the pattern is written once on the list */
const bar = (day, letter, knots, classes) =>
  `<li class="flex flex-col items-center gap-1"><span class="w-6 ${classes} bg-(image:--blocks)"></span><span class="text-page-content" aria-hidden="true">${letter}</span><span class="sr-only">${day}: ${knots} knots</span></li>`;

/* a flag of the pier, with what it means */
const flag = (id, tip) =>
  `<span class="tooltip tooltip-neutral tooltip-font-cube [--pix-tlp-max-width:9rem]" data-tip="${tip}" tabindex="0"><img src="/sites/saltwind-flag-${id}.svg" alt="${tip}" class="w-14 sm:w-16" /></span>`;

export default {
  slug: 'saltwind',
  name: 'Saltwind',
  kind: 'Sailing school',
  audience: 'families and day sailors',
  about: 'A sailing school built from planks, rope and brass. No navigation bar: the name hangs on a ship-plank sign over a pixel harbor, and a signpost on the quay holds one plank per section. The page then walks down the pier, from the weather board and the trips in tabs to the tide table, the VHF radio with two channels, the logbook and a booking form in a rope frame; every panel stands in relief.',
  uses: ['frames', 'corners', 'button', 'toast', 'alert', 'recipe-stats', 'loading', 'progress', 'tabs', 'modal', 'divider', 'table', 'tooltip', 'steps', 'chat', 'join', 'rating', 'fieldset', 'radio', 'range', 'input', 'notif', 'indicator'],
  theme: {
    '--font-display': '"Monomaniac One", sans-serif',
    '--font-sans': 'var(--font-cube)',
    '--color-page': '#f6ecd4',
    '--color-page-content': '#2e1d12',
    '--color-surface': '#fffaf0',
    '--color-surface-content': '#2e1d12',
    '--color-primary': '#1f6fa8',
    '--color-primary-content': '#ffffff',
    '--color-secondary': '#e0a526',
    '--color-secondary-content': '#2e1d12',
    '--color-accent': '#d2452f',
    '--color-accent-content': '#ffffff',
    '--color-neutral': '#3b2616',
    '--color-neutral-content': '#f6ecd4',
    '--color-muted': '#6f5a45',
    '--color-info': '#1f6fa8',
    '--color-success': '#3f8f5a',
    '--color-warning': '#e0a526',
    '--color-error': '#d2452f',
    '--pix-color-top': '#d9a86a',
    '--pix-color-left': '#d9a86a',
    '--pix-color-bottom': '#6b4423',
    '--pix-color-right': '#6b4423',
    '--pix-border-size': '5px',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans text-lg">

  <header id="top" class="relative isolate overflow-hidden bg-[#7cc4f0] md:h-[45rem]">
    <img src="/sites/saltwind-harbor.svg" alt="" class="absolute inset-x-0 bottom-0 -z-10 w-full h-[42rem] object-cover object-[60%_100%] md:h-full md:object-bottom" />

    <div class="toast absolute toast-top toast-end z-20" role="status" aria-live="polite">
      <div class="alert alert-warning corner-full max-w-84 text-base">
        <span class="notif notif-shadow font-cube">!</span>
        <p><strong>Thursday:</strong> gusts to 28 knots after 2 pm. The sunset cruise moves to Friday.</p>
      </div>
    </div>

    <div class="h-full max-w-6xl mx-auto px-5 flex max-md:flex-col md:justify-between gap-8 pt-36 md:pt-0">
      <div class="relative md:mt-16 md:self-start w-full max-w-xl max-md:mx-auto">
        ${rope('left-20')}
        ${rope('right-20')}
        <div class="border-custom border-custom-hull [--pix-frame-scale:3] bg-[#e9dcc6] m-8 px-6 sm:px-10 py-8 text-center">
          <p class="text-primary">Port Averil &middot; school and boat trips</p>
          <h1 class="font-display text-6xl sm:text-8xl leading-none mt-1">Saltwind</h1>
          <p class="mt-3 max-w-sm mx-auto">Small boats, patient skippers and a bay with room to get it wrong. Come for an afternoon, stay for a week.</p>
          <div class="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-4">
            <div class="indicator">
              <span class="indicator-item notif notif-accent text-xs">Sat: 3 left</span>
              <a href="#book" class="btn btn-secondary corner-full btn-depth">Book a trip</a>
            </div>
            <a href="#weather" class="btn btn-primary corner-full btn-depth">Today's sea</a>
          </div>
        </div>
      </div>

      <nav class="relative w-full max-w-64 max-md:mx-auto md:self-end pt-12 pb-10 md:pb-24" aria-label="Signpost">
        <span class="absolute inset-y-0 left-1/2 -ml-3 w-6 bg-[#7a4e2a] corner-y corner-left-[#a9713f] corner-right-[#4a2c14]" aria-hidden="true"></span>
        <span class="absolute top-0 left-1/2 -ml-5 w-10 h-3 bg-[#4a2c14]" aria-hidden="true"></span>
        <img src="/sites/saltwind-gull.svg" alt="" class="absolute -top-9 left-1/2 -ml-8 size-16" />
        <ul class="relative grid gap-3">
          ${plank('#trips', 'Trips', '40 m', 'btn-[#c9955c] [--pix-btn-fg:var(--color-neutral)]', false)}
          ${plank('#tides', 'Tide board', '90 m', 'btn-[#b9824a] [--pix-btn-fg:var(--color-neutral)]', true)}
          ${plank('#first-day', 'First day', '130 m', 'btn-[#d1a46c] [--pix-btn-fg:var(--color-neutral)]', false)}
          ${plank('#radio', 'Radio hut', '170 m', 'btn-[#b9824a] [--pix-btn-fg:var(--color-neutral)]', true)}
          ${plank('#logbook', 'Logbook', '180 m', 'btn-[#c9955c] [--pix-btn-fg:var(--color-neutral)]', false)}
          ${plank('#book', 'Boathouse', 'end', 'btn-accent', true)}
        </ul>
      </nav>
    </div>
  </header>

  <section id="weather" class="bg-[url(/sites/saltwind-deck.svg)] bg-size-[128px] border-b-[10px] border-[#6b4423]">
    <div class="max-w-6xl mx-auto px-5 py-14">
      <div class="bg-neutral text-neutral-content corner-void corner-tl-[#8a6240] corner-br-[#1c110a] p-4 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 class="font-display text-4xl text-secondary flex items-center gap-3"><img src="/sites/saltwind-compass.svg" alt="" class="size-10" /> Today at the pier</h2>
          <p class="font-cube-mono text-base flex items-center gap-3">Tuesday, read at 07:30 <span class="loading-dots loading-secondary" role="status" aria-label="The board updates every hour"></span></p>
        </div>
        <dl class="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 [--pips:repeating-linear-gradient(90deg,#000_0_9px,#0000_9px_12px)]">
        ${dial('Wind', '0', '12', 'kn', 'South-west, steady', 4)}
        ${dial('Sea', '', '0.6', 'm', 'Slight, a long swell', 2)}
        ${dial('Water', '', '17', '&deg;C', 'Wetsuits on the rail', 6)}
        ${dial('High water', '', '14:32', '', 'Low at 08:15, 0.9 m', 8)}
        </dl>
      </div>
    </div>
  </section>

  <section id="trips" class="max-w-6xl mx-auto px-5 py-24">
    <p class="text-primary">Three ways out of the harbor</p>
    <h2 class="font-display text-5xl mt-1">Pick a trip</h2>
    <p class="mt-3 max-w-2xl text-muted">Every trip leaves from the same pier with a skipper aboard. No experience needed for the first two; the week course ends with you at the helm.</p>

    <div class="tabs tabs-md sm:tabs-lg corner-tl-[#d9a86a] corner-br-[#6b4423] [--pix-background-color:var(--color-surface)] mt-10">
      <label class="tab max-sm:px-2.5"><input type="radio" name="salt-trip" checked /> Half-day</label>
      <div class="tab-content">
        <article class="grid md:grid-cols-[17rem_1fr] gap-8 p-1 sm:p-4">
          <div>
            <div class="bg-[#c9e8fb] corner-full corner-reverse p-5"><img src="/sites/saltwind-boat-petrel.svg" alt="Petrel, a small red dinghy with one sail" class="w-full" /></div>
            ${sheet('petrel', 'Petrel', 'Training dinghy', 'Our smallest boat and the one everybody starts in. She forgives a late tack and floats like a cork when she goes over, which she will, in lesson three, on purpose.', [['Length', '4.2 m'], ['Sail area', '9 m&sup2;'], ['Crew', '2 to 3'], ['Built', '2014'], ['Top speed', '6 kn']])}
          </div>
          <div>
            <h3 class="font-display text-4xl">Half-day taster</h3>
            <p class="mt-2 text-muted">Three hours in the bay. You rig the boat, learn two knots, take the tiller before the first hour is over and come back knowing which way the wind blows.</p>
            <dl class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              ${plate('Hours', '3')}${plate('Crew', '2-3')}${plate('Ages', '7+')}${plate('Each', '$45')}
            </dl>
            <div class="divider">On board</div>
            <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              <li class="flex items-center gap-3"><img src="/sites/saltwind-lifebuoy.svg" alt="" class="size-7" /> Life jackets in every size</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-anchor.svg" alt="" class="size-7" /> A skipper on every boat</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-buoy.svg" alt="" class="size-7" /> Never past the red buoy</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-compass.svg" alt="" class="size-7" /> Morning or afternoon</li>
            </ul>
            <a href="#book" class="btn btn-accent corner-full btn-depth mt-7">Book the half-day</a>
          </div>
        </article>
      </div>

      <label class="tab max-sm:px-2.5"><input type="radio" name="salt-trip" /> Sunset</label>
      <div class="tab-content">
        <article class="grid md:grid-cols-[17rem_1fr] gap-8 p-1 sm:p-4">
          <div>
            <div class="bg-[#fdd9a0] corner-full corner-reverse p-5"><img src="/sites/saltwind-boat-marigold.svg" alt="Marigold, a dark cutter with two red sails" class="w-full" /></div>
            ${sheet('marigold', 'Marigold', 'Gaff cutter', 'Built for carrying fish, kept for carrying people. Twelve aboard, red sails, a kettle that never goes cold, and a skipper who has rounded the lighthouse more times than he admits.', [['Length', '9.8 m'], ['Sail area', '52 m&sup2;'], ['Guests', 'up to 12'], ['Built', '1968, refit 2019'], ['Top speed', '7 kn']])}
          </div>
          <div>
            <h3 class="font-display text-4xl">Sunset cruise</h3>
            <p class="mt-2 text-muted">Two slow hours around the lighthouse as the light goes gold. Nothing to learn and nothing to do, unless you ask for the helm. Blankets and hot chocolate are aboard.</p>
            <dl class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              ${plate('Hours', '2')}${plate('Guests', '12')}${plate('Ages', 'all')}${plate('Each', '$28')}
            </dl>
            <div class="divider">On board</div>
            <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              <li class="flex items-center gap-3"><img src="/sites/saltwind-lighthouse.svg" alt="" class="size-7" /> Round the Averil light</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-lifebuoy.svg" alt="" class="size-7" /> Life jackets in every size</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-gull.svg" alt="" class="size-7" /> Dogs welcome on a lead</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-compass.svg" alt="" class="size-7" /> Leaves 90 minutes before dusk</li>
            </ul>
            <a href="#book" class="btn btn-accent corner-full btn-depth mt-7">Book the sunset</a>
          </div>
        </article>
      </div>

      <label class="tab max-sm:px-2.5"><input type="radio" name="salt-trip" /> Week<span class="max-sm:sr-only">course</span></label>
      <div class="tab-content">
        <article class="grid md:grid-cols-[17rem_1fr] gap-8 p-1 sm:p-4">
          <div>
            <div class="bg-[#c9e8fb] corner-full corner-reverse p-5"><img src="/sites/saltwind-boat-tern.svg" alt="Tern, a blue keelboat with two white sails" class="w-full" /></div>
            ${sheet('tern', 'Tern', 'Training keelboat', 'Steady enough for a first day, quick enough for a last one. Four of you share her for the week and take turns at everything, from the helm to the sandwiches.', [['Length', '6.5 m'], ['Sail area', '21 m&sup2;'], ['Crew', '4 and a skipper'], ['Built', '2021'], ['Top speed', '8 kn']])}
          </div>
          <div>
            <h3 class="font-display text-4xl">Week course</h3>
            <p class="mt-2 text-muted">Five mornings, Monday to Friday. Knots and points of sail on day one, man overboard drill on day three, and on Friday you take Tern round the red buoy and home without a word from us.</p>
            <dl class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              ${plate('Days', '5')}${plate('Crew', '4')}${plate('Ages', '12+')}${plate('Each', '$310')}
            </dl>
            <div class="divider">On board</div>
            <ul class="grid sm:grid-cols-2 gap-x-6 gap-y-2">
              <li class="flex items-center gap-3"><img src="/sites/saltwind-anchor.svg" alt="" class="size-7" /> Your own logbook</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-sailboat.svg" alt="" class="size-7" /> Four to a boat, no more</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-buoy.svg" alt="" class="size-7" /> Friday: the solo lap</li>
              <li class="flex items-center gap-3"><img src="/sites/saltwind-compass.svg" alt="" class="size-7" /> 9 am to 1 pm</li>
            </ul>
            <a href="#book" class="btn btn-accent corner-full btn-depth mt-7">Book the week</a>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="tides" class="bg-[url(/sites/saltwind-sea.svg)] bg-size-[128px] text-primary-content border-y-[10px] border-[#bfe6fb]">
    <div class="max-w-6xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-x-12 gap-y-14 items-start">
      <div class="min-w-0">
        <h2 class="font-display text-5xl [text-shadow:0_4px_0_#174f7a]">Tide and wind, this week</h2>
        <p class="mt-3 max-w-xl [text-shadow:0_2px_0_#174f7a]">We sail two hours either side of high water. Above 20 knots the dinghies stay on the slip and we do knots, charts and cocoa instead.</p>
        <div class="border-custom border-custom-chest bg-[#f4e3c1] text-page-content sm:mx-5 mt-10 mb-5 p-5 sm:p-7">
          <div class="overflow-x-auto">
            <table class="table table-zebra table-hover table-primary w-full whitespace-nowrap text-base [--pix-table-padding-x:0.5rem] sm:[--pix-table-padding-x:1rem]">
              <caption class="sr-only">High water, low water, wind and flag for each day of the week</caption>
              <thead>
                <tr><th scope="col">Day</th><th scope="col">High</th><th scope="col" class="max-sm:hidden">Low</th><th scope="col">Wind</th><th scope="col" class="text-right">Flag</th></tr>
              </thead>
              <tbody class="font-cube-mono">
                <tr><th scope="row">Mon</th><td>13:48</td><td class="max-sm:hidden">07:31</td><td>9 kn W</td><td><img src="/sites/saltwind-flag-out.svg" alt="All boats out" class="w-8 ml-auto" /></td></tr>
                <tr class="table-active"><th scope="row">Tue <span class="max-sm:hidden notif notif-accent text-xs font-cube">today</span></th><td>14:32</td><td class="max-sm:hidden">08:15</td><td>12 kn SW</td><td><img src="/sites/saltwind-flag-out.svg" alt="All boats out" class="w-8 ml-auto" /></td></tr>
                <tr><th scope="row">Wed</th><td>15:17</td><td class="max-sm:hidden">09:02</td><td>16 kn SW</td><td><img src="/sites/saltwind-flag-reef.svg" alt="Reefed sails" class="w-8 ml-auto" /></td></tr>
                <tr><th scope="row">Thu</th><td>16:05</td><td class="max-sm:hidden">09:51</td><td>28 kn S</td><td><img src="/sites/saltwind-flag-closed.svg" alt="Boats stay ashore" class="w-8 ml-auto" /></td></tr>
                <tr><th scope="row">Fri</th><td>16:58</td><td class="max-sm:hidden">10:44</td><td>14 kn W</td><td><img src="/sites/saltwind-flag-bay.svg" alt="Lessons in the bay only" class="w-8 ml-auto" /></td></tr>
                <tr><th scope="row">Sat</th><td>17:54</td><td class="max-sm:hidden">11:40</td><td>8 kn NW</td><td><img src="/sites/saltwind-flag-out.svg" alt="All boats out" class="w-8 ml-auto" /></td></tr>
                <tr><th scope="row">Sun</th><td>18:49</td><td class="max-sm:hidden">12:37</td><td>6 kn N</td><td><img src="/sites/saltwind-flag-out.svg" alt="All boats out" class="w-8 ml-auto" /></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="min-w-0 lg:mt-24">
        <div class="border-custom border-custom-ring bg-surface text-page-content mx-2 px-6 py-7">
          <h3 class="font-display text-3xl">Flags on the pier</h3>
          <p class="mt-1 text-base text-muted">One look from the beach tells you the day. Point at a flag to read it.</p>
          <div class="relative mt-8 mb-2 flex flex-wrap justify-between gap-y-4" role="group" aria-label="Flags and what they mean">
            <span class="absolute inset-x-0 -top-2 h-1 bg-neutral" aria-hidden="true"></span>
            ${flag('out', 'Green: all boats out')}
            ${flag('reef', 'Yellow and blue: reefed sails')}
            ${flag('bay', 'Blue and white: lessons in the bay only')}
            ${flag('closed', 'Red cross: boats stay ashore')}
            ${flag('kettle', 'Checkers: the kettle is on')}
          </div>
        </div>
        <figure class="bg-surface text-page-content corner-full mt-8 px-6 py-5">
          <figcaption class="text-base">Wind at noon, one square for 2 knots</figcaption>
          <div class="relative mt-4">
            <p class="absolute inset-x-0 bottom-[142px] h-0 border-t-4 border-dotted border-accent text-sm text-accent leading-none"><span class="absolute right-0 bottom-1.5">20 kn: ashore</span></p>
            <ol class="relative flex items-end justify-between font-cube-mono text-sm text-primary [--blocks:repeating-linear-gradient(0deg,currentColor_0_9px,transparent_9px_12px)]">
              ${bar('Monday', 'M', 9, 'h-[60px]')}
              ${bar('Tuesday', 'T', 12, 'h-[72px]')}
              ${bar('Wednesday', 'W', 16, 'h-[96px]')}
              ${bar('Thursday', 'T', 28, 'h-[168px] text-accent')}
              ${bar('Friday', 'F', 14, 'h-[84px]')}
              ${bar('Saturday', 'S', 8, 'h-[48px]')}
              ${bar('Sunday', 'S', 6, 'h-[36px]')}
            </ol>
          </div>
        </figure>
        <p class="mt-8 flex items-start gap-4 [text-shadow:0_2px_0_#174f7a]"><img src="/sites/saltwind-lighthouse.svg" alt="" class="size-12 shrink-0" /> <span>A changed forecast means a changed plan, never a lost booking: we move you to the next good tide.</span></p>
      </div>
    </div>
  </section>

  <section id="first-day" class="max-w-6xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-x-16 gap-y-14 items-center">
    <div>
      <p class="text-primary">Never been on a boat?</p>
      <h2 class="font-display text-5xl mt-1">Your first day on the water</h2>
      <div class="border-custom border-custom-rope bg-[#f6ead2] mx-1 sm:mx-6 mt-12 mb-6 px-7 sm:px-8 pt-10 pb-7">
        <ol class="steps steps-vertical steps-primary">
          <li class="step"><div><strong>9:00, the boathouse.</strong><p class="text-base font-normal">A life jacket that fits, a locker for your shoes, a mug of something hot.</p></div></li>
          <li class="step"><div><strong>9:30, two knots.</strong><p class="text-base font-normal">The bowline and the cleat hitch, on dry land, until your hands know them.</p></div></li>
          <li class="step"><div><strong>10:00, rig the boat.</strong><p class="text-base font-normal">Mast, sail, rudder. You do it, we check it.</p></div></li>
          <li class="step"><div><strong>10:30, cast off.</strong><p class="text-base font-normal">Out past the pier with the skipper at your shoulder and your hand on the tiller.</p></div></li>
          <li class="step" aria-current="step"><div><strong>12:00, back on the slip.</strong><p class="text-base font-normal">Salt on your face, a first line in your logbook, lunch on the quay.</p></div></li>
        </ol>
      </div>
    </div>
    <div class="max-lg:max-w-md">
      <div class="border-custom border-custom-map bg-[#f4e3c1] ml-6 mr-16 mt-8 mb-6 pl-5 pr-24 pt-14 pb-8">
        <h3 class="font-display text-3xl leading-tight">Saturday treasure run</h3>
        <p class="mt-2 text-base">Crews of two, a paper chart and five buoys to find. For ages 7 to 12, free with any trip.</p>
      </div>
      <ul class="mt-10 grid gap-3">
        <li class="flex items-center gap-4 bg-surface corner-full px-4 py-3"><img src="/sites/saltwind-lifebuoy.svg" alt="" class="size-9 shrink-0" /> <span><strong>We lend:</strong> life jacket, wetsuit, spray top.</span></li>
        <li class="flex items-center gap-4 bg-surface corner-full px-4 py-3"><img src="/sites/saltwind-anchor.svg" alt="" class="size-9 shrink-0" /> <span><strong>You bring:</strong> old shoes, a towel, a dry sweater.</span></li>
      </ul>
    </div>
  </section>

  <section class="bg-[url(/sites/saltwind-deck.svg)] bg-size-[128px] border-t-[10px] border-[#6b4423]">
    <div class="max-w-6xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-[25rem_1fr] gap-x-12 gap-y-16 items-start">

      <div id="radio" class="group bg-neutral text-neutral-content corner-void corner-tl-[#8a6240] corner-br-[#1c110a] p-4">
        <div class="flex items-center justify-between gap-3">
          <h2 class="font-display text-3xl text-secondary">Radio hut</h2>
          <span class="h-6 w-20 bg-[repeating-linear-gradient(90deg,#1c110a_0_5px,#5a3d28_5px_10px)]" aria-hidden="true"></span>
        </div>
        <div class="mt-3 flex items-center justify-between gap-3 bg-[#24160c] corner-full corner-reverse px-4 py-3 font-cube-mono">
          <p class="text-secondary text-2xl"><span class="text-base">VHF</span> <span class="group-has-[#salt-ch-harbor:checked]:hidden">72</span><span class="hidden group-has-[#salt-ch-harbor:checked]:inline">12</span></p>
          <p class="flex items-center gap-2 text-base">listening <span class="loading-dots loading-success" aria-hidden="true"></span></p>
        </div>
        <div class="join mt-4 w-full" role="radiogroup" aria-label="Channel">
          <label class="btn btn-sm btn-[#6b4a33] corner-full has-checked:btn-secondary flex-1"><input type="radio" name="salt-channel" id="salt-ch-school" class="sr-only" checked /> School</label>
          <label class="btn btn-sm btn-[#6b4a33] corner-full has-checked:btn-secondary flex-1"><input type="radio" name="salt-channel" id="salt-ch-harbor" class="sr-only" /> Harbor</label>
        </div>
        <div class="mt-4 bg-surface text-surface-content corner-full corner-reverse p-4 text-base" role="log" aria-label="Radio exchange">
          <div class="group-has-[#salt-ch-harbor:checked]:hidden">
            <div class="chat chat-start chat-primary">
              <div class="chat-header">Petrel <time class="opacity-60">10:42</time></div>
              <div class="chat-bubble">Saltwind base, Petrel. Wind is filling in off the point. Over.</div>
            </div>
            <div class="chat chat-end chat-secondary">
              <div class="chat-header">Base <time class="opacity-60">10:42</time></div>
              <div class="chat-bubble">Petrel, base. Seen it. Ease the sheet and come back inside the red buoy. Over.</div>
            </div>
            <div class="chat chat-start chat-primary">
              <div class="chat-header">Petrel <time class="opacity-60">10:43</time></div>
              <div class="chat-bubble">Coming in. The crew says can we go round once more. Over.</div>
            </div>
            <div class="chat chat-end chat-secondary">
              <div class="chat-header">Base <time class="opacity-60">10:43</time></div>
              <div class="chat-bubble">Once more, then lunch. Base out.</div>
            </div>
          </div>
          <div class="hidden group-has-[#salt-ch-harbor:checked]:block">
            <div class="chat chat-start chat-neutral">
              <div class="chat-header">Averil harbor <time class="opacity-60">07:30</time></div>
              <div class="chat-bubble">All stations. South-west 12, sea slight. Ferry leaves the east quay on the hour.</div>
            </div>
            <div class="chat chat-end chat-secondary">
              <div class="chat-header">Base <time class="opacity-60">07:31</time></div>
              <div class="chat-bubble">Harbor, Saltwind. Six dinghies in the bay from ten. We keep clear of the channel.</div>
            </div>
            <div class="chat chat-start chat-neutral">
              <div class="chat-header">Averil harbor <time class="opacity-60">07:31</time></div>
              <div class="chat-bubble">Saltwind, noted. Fair wind to the beginners. Out.</div>
            </div>
          </div>
        </div>
      </div>

      <div id="logbook">
        <div class="bg-neutral text-neutral-content corner-void corner-tl-[#8a6240] corner-br-[#1c110a] px-5 py-4">
          <h2 class="font-display text-4xl text-secondary">From the logbook</h2>
          <p class="mt-1 text-base">Every crew writes a line before they leave. Copied as they were written, spelling included.</p>
        </div>
        <div class="mt-8 grid sm:grid-cols-2 gap-6">
          <figure class="border-custom border-custom-stitch bg-[#f4e3c1] p-6">
            ${stars(5)}
            <blockquote class="mt-3">My daughter steered the whole way back and has not stopped telling people. Neither have I.</blockquote>
            <figcaption class="mt-4 text-base text-muted">Imre, half-day taster</figcaption>
          </figure>
          <figure class="border-custom border-custom-stitch bg-[#f4e3c1] p-6">
            ${stars(5)}
            <blockquote class="mt-3">We capsized on purpose and it was the best part. Bring a towel.</blockquote>
            <figcaption class="mt-4 text-base text-muted">Oda, age 11, week course</figcaption>
          </figure>
          <figure class="border-custom border-custom-stitch bg-[#f4e3c1] p-6 sm:col-span-2">
            ${stars(4)}
            <blockquote class="mt-3">Thursday was blown out and they moved us to Friday without being asked. One star off for the gull that took my sandwich, which I am told is not the school's gull.</blockquote>
            <figcaption class="mt-4 text-base text-muted">Halvard, sunset cruise</figcaption>
          </figure>
        </div>
      </div>
    </div>
  </section>

  <section id="book" class="bg-[url(/sites/saltwind-sea.svg)] bg-size-[128px] border-t-[10px] border-[#bfe6fb]">
    <div class="max-w-6xl mx-auto px-5 py-24 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-x-14 gap-y-12 items-center">
      <div class="text-primary-content [text-shadow:0_2px_0_#174f7a]">
        <img src="/sites/saltwind-lifebuoy.svg" alt="" class="size-24" />
        <h2 class="font-display text-5xl mt-5 [text-shadow:0_4px_0_#174f7a]">Hold a place at the boathouse</h2>
        <p class="mt-3 max-w-md">Nothing to pay today. We ring you the evening before with the forecast, and if the flag is red we find you another tide.</p>
        <div class="divider divider-secondary max-w-md">or</div>
        <p class="max-w-md">Walk to the end of the pier, any day from 8 am. The door with the anchor on it.</p>
      </div>
      <form class="border-custom border-custom-rope bg-[#f6ead2] mx-1 sm:mx-6 my-6 px-7 pt-9 pb-6">
        <fieldset class="fieldset fieldset-primary corner-full bg-surface grid-cols-[minmax(0,1fr)]">
          <legend>Your crew</legend>
          <span class="fieldset-label" id="salt-trip-label">Trip</span>
          <div class="grid gap-2" role="radiogroup" aria-labelledby="salt-trip-label">
            <label class="flex items-center gap-3"><input type="radio" name="salt-book-trip" class="radio radio-primary" checked /> Half-day taster</label>
            <label class="flex items-center gap-3"><input type="radio" name="salt-book-trip" class="radio radio-primary" /> Sunset cruise</label>
            <label class="flex items-center gap-3"><input type="radio" name="salt-book-trip" class="radio radio-primary" /> Week course</label>
          </div>
          <label class="fieldset-label" for="salt-crew">Crew size</label>
          <input type="range" id="salt-crew" name="salt-crew" min="1" max="6" value="3" class="range range-primary corner-full" />
          <p class="flex justify-between px-1 font-cube-mono text-sm" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></p>
          <label class="fieldset-label" for="salt-day">Day</label>
          <div class="join w-full">
            <input type="date" id="salt-day" name="salt-day" class="input corner-full flex-1 min-w-0 max-sm:px-2 max-sm:text-sm" />
            <button class="btn btn-accent corner-full btn-depth max-sm:px-2">Hold it</button>
          </div>
          <p class="fieldset-hint">Children under 12 sail with an adult aboard.</p>
        </fieldset>
      </form>
    </div>
  </section>

  <footer class="bg-neutral text-neutral-content">
    <div class="max-w-6xl mx-auto px-5 py-12 flex flex-wrap items-center justify-between gap-8">
      <p class="flex items-center gap-4 font-display text-3xl"><img src="/sites/saltwind-anchor.svg" alt="" class="size-12 bg-page corner-full p-1.5" /> Saltwind</p>
      <p class="text-base">End of the east pier, Port Averil<br />Open 8 am to dusk, April to October &middot; VHF 72</p>
      <nav class="flex flex-wrap gap-x-6 gap-y-2 text-base" aria-label="Footer">
        <a href="#top" class="underline decoration-2 underline-offset-4 hover:text-secondary">Back to the signpost</a>
        <a href="#" class="underline decoration-2 underline-offset-4 hover:text-secondary">Safety</a>
        <a href="#" class="underline decoration-2 underline-offset-4 hover:text-secondary">Gift cards</a>
      </nav>
    </div>
  </footer>

</div>`,
};

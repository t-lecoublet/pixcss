/* The relief of the page, written once. Wood is lit from the top left: a
   raised plank has a light top and left line, a sunk slot the reverse. */
const raised = 'corner-full corner-tl-[#c08a55] corner-br-[#4f3116]';
const sunk = 'corner-full corner-reverse corner-tl-[#c08a55] corner-br-[#4f3116]';
/* the same on the cream of a sign */
const plate = 'bg-surface corner-full corner-tl-white corner-br-[#b79a68]';
const hole = 'bg-[#e6d2a8] corner-full corner-reverse corner-tl-white corner-br-[#a98a58]';
/* a title written straight on the ground */
const carved = 'font-display text-4xl text-[#fff3df] [text-shadow:4px_4px_0_#2b2118]';
const depth = 'notif notif-neutral font-cube-mono text-xs align-middle';
/* the three layers the page digs through */
const dirt = 'bg-[#8b5a2b] bg-[url(/sites/blockhaven-dirt.svg)] bg-size-[96px]';
const stone = 'bg-[#6e6e76] bg-[url(/sites/blockhaven-stone.svg)] bg-size-[96px]';
const deep = 'bg-[#2e2a36] bg-[url(/sites/blockhaven-deep.svg)] bg-size-[96px]';

/* one bar of the block chart of the bill: a pile of blocks of 12px */
const month = (name, letter, euros, classes) =>
  `<li class="flex flex-col items-center gap-1"><span class="w-6 ${classes} bg-(image:--blocks)"></span><span class="text-neutral" aria-hidden="true">${letter}</span><span class="sr-only">${name}: ${euros} euros</span></li>`;

/* one slot of the welcome chest */
const loot = (src, name, count) =>
  `<li class="indicator [--pix-indicator-offset:-4px]"><span class="indicator-item indicator-bottom font-cube text-sm text-white [text-shadow:2px_2px_0_#000]">${count}</span><span class="size-14 grid place-items-center bg-[#6f4520] ${sunk}"><img src="/sites/${src}.svg" alt="${name}" class="size-9" /></span></li>`;

export default {
  slug: 'blockhaven',
  name: 'Blockhaven',
  kind: 'Game server',
  audience: 'a community of players',
  about: 'Home of a survival server that refuses pay-to-win, built as a cut through the ground: the title hangs on a wooden sign in the sky, then the page digs through dirt, stone and deep rock down to the bill, kept in a chest. The navigation is a wooden hotbar fixed at the bottom of the screen; every panel is a plank, a slot or a framed sign in relief.',
  uses: ['frames', 'corners', 'dock', 'indicator', 'sidebar', 'menu', 'chat', 'toast', 'alert', 'tabs', 'steps', 'table', 'timeline', 'modal', 'join', 'skeleton', 'loading', 'progress', 'button', 'checkbox', 'toggle', 'code', 'kbd', 'notif', 'tooltip', 'recipe-stats', 'recipe-game-ui'],
  theme: {
    '--font-display': 'var(--font-cube-bold)',
    '--font-sans': 'var(--font-cube)',
    '--color-page': '#e3f2ff',
    '--color-page-content': '#22301c',
    '--color-surface': '#fffbe8',
    '--color-surface-content': '#22301c',
    '--color-primary': '#4c9a2a',
    '--color-primary-content': '#ffffff',
    '--color-secondary': '#8b5a2b',
    '--color-secondary-content': '#fff3df',
    '--color-accent': '#f2b632',
    '--color-accent-content': '#3a2606',
    '--color-neutral': '#2b2118',
    '--color-neutral-content': '#f3ead9',
    '--color-muted': '#5a6b52',
    '--color-success': '#3f8f2f',
    '--color-warning': '#f2b632',
    '--color-error': '#c8432b',
    '--pix-color-top': '#2b2118',
    '--pix-color-right': '#2b2118',
    '--pix-color-bottom': '#2b2118',
    '--pix-color-left': '#2b2118',
    '--pix-border-size': '4px',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans text-lg">

  <div class="fixed bottom-3 inset-x-0 z-40 flex justify-center pointer-events-none">
    <nav class="dock dock-sm sm:dock-md dock-secondary [--pix-dock-select:var(--color-accent)] ${raised} pointer-events-auto drop-shadow-[0_6px_0_#2b2118]" aria-label="Main">
      <a href="#top" aria-current="page"><img src="/sites/pickaxe.svg" alt="" class="size-6 sm:size-7" /><span class="dock-label max-sm:sr-only">Spawn</span></a>
      <a href="#worlds"><span class="indicator [--pix-indicator-offset:-2px]"><span class="indicator-item indicator-bottom font-cube text-xs text-white [text-shadow:1px_1px_0_#000]" aria-hidden="true">3</span><img src="/sites/star.svg" alt="" class="size-6 sm:size-7" /></span><span class="dock-label max-sm:sr-only">Worlds</span></a>
      <a href="#join"><img src="/sites/sword.svg" alt="" class="size-6 sm:size-7" /><span class="dock-label max-sm:sr-only">Join</span></a>
      <a href="#rules"><span class="indicator [--pix-indicator-offset:6px]"><span class="indicator-item notif notif-error text-[10px]">5<span class="sr-only"> to read</span></span><img src="/sites/scroll.svg" alt="" class="size-6 sm:size-7" /></span><span class="dock-label max-sm:sr-only">Rules</span></a>
      <a href="#builders"><img src="/sites/trophy.svg" alt="" class="size-6 sm:size-7" /><span class="dock-label max-sm:sr-only">Fame</span></a>
      <a href="#costs"><img src="/sites/heart.svg" alt="" class="size-6 sm:size-7" /><span class="dock-label max-sm:sr-only">Bill</span></a>
      <label for="haven-menu"><span class="font-display text-2xl leading-none" aria-hidden="true">+</span><span class="dock-label max-sm:sr-only">More</span></label>
    </nav>
  </div>

  <div class="sidebar">
    <input id="haven-menu" type="checkbox" class="sidebar-toggle" aria-label="More pages" />
    <label for="haven-menu" class="sidebar-overlay"></label>
    <div class="sidebar-side sidebar-right ${dirt} border-l-8 border-[#4f3116] p-5 flex flex-col gap-5">
      <p class="w-fit bg-secondary text-secondary-content font-display text-2xl px-4 py-2 ${raised}">More</p>
      <ul class="menu menu-primary bg-[#f4e3c1] text-neutral ${sunk} w-full">
        <li class="menu-title">Out of the game</li>
        <li><a href="#">Live map</a></li>
        <li><a href="#">Wiki <span class="notif notif-accent text-xs ml-auto">212 pages</span></a></li>
        <li><a href="#">Forum</a></li>
        <li></li>
        <li>
          <details>
            <summary>The three worlds</summary>
            <ul>
              <li><a href="#worlds">Survival</a></li>
              <li><a href="#worlds">Plots</a></li>
              <li><a href="#worlds">Quarry</a></li>
            </ul>
          </details>
        </li>
        <li><a href="#">Vote for the server</a></li>
      </ul>
      <label for="haven-menu" class="btn btn-neutral btn-depth corner-full mt-auto">Close</label>
    </div>
  </div>

  <section id="top" class="relative bg-[#6ab7ff] overflow-hidden">
    <img src="/sites/blockhaven-hero.svg" alt="" class="absolute inset-x-0 bottom-0 w-full h-full object-cover object-bottom" />
    <div class="relative max-w-[86rem] mx-auto px-5 pt-5 pb-60 md:pb-72 grid grid-cols-1 gap-x-6 gap-y-6 xl:grid-cols-[19rem_minmax(0,1fr)] xl:grid-rows-[auto_1fr]">
      <p class="xl:col-start-1 xl:row-start-1 w-fit h-fit flex items-center gap-2 bg-secondary text-secondary-content font-display text-xl px-3 py-2 ${raised}">
        <img src="/sites/pickaxe.svg" alt="" class="size-7" /> Blockhaven
      </p>

      <div class="toast absolute toast-top toast-end max-xl:static xl:w-56 text-base leading-snug" role="status" aria-live="polite" aria-label="Server messages">
        <div class="alert alert-fill alert-success corner-full py-2"><span class="notif">on</span><p>87 players online</p></div>
        <div class="alert alert-warning corner-full py-2"><span class="notif notif-shadow">!</span><p>The Quarry resets in 3 days</p></div>
        <div class="alert alert-fill alert-neutral corner-full py-2"><p>Mossback joined the game</p></div>
      </div>

      <div class="xl:col-start-2 xl:row-start-1 xl:row-span-2 flex justify-center xl:justify-start px-6 pt-8 md:px-12 md:pt-14">
        <div class="border-custom border-custom-wood md:[--pix-frame-scale:3] bg-[#f4e3c1] text-neutral w-full max-w-xl px-5 py-8 md:px-6 md:py-12 text-center">
          <span class="absolute bottom-full left-10 md:left-16 w-2 h-14 md:h-20 xl:h-160 bg-[repeating-linear-gradient(#4f3116_0_8px,#8b5a2b_8px_16px)]" aria-hidden="true"></span>
          <span class="absolute bottom-full right-10 md:right-16 w-2 h-14 md:h-20 xl:h-160 bg-[repeating-linear-gradient(#4f3116_0_8px,#8b5a2b_8px_16px)]" aria-hidden="true"></span>
          <p class="text-muted">A survival server, since 2019</p>
          <h1 class="font-display text-2xl sm:text-4xl leading-none text-balance mt-3">Build together.<br />Nobody pays to win.</h1>
          <p class="mt-4 md:px-6">One world, one economy, and nothing in the shop that makes you stronger. The players run it and the bill is public.</p>
          <div class="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <span class="tooltip tooltip-bottom tooltip-font-cube" data-tip="Multiplayer, then Add a server" tabindex="0">
              <kbd class="kbd kbd-sm sm:kbd-lg kbd-neutral">play.blockhaven.example</kbd>
            </span>
            <a href="#join" class="btn btn-primary btn-depth corner-full">How to join</a>
          </div>
        </div>
      </div>

      <section class="xl:col-start-1 xl:row-start-2 xl:self-end w-full max-w-md max-xl:mx-auto max-xl:mt-14 px-7 xl:px-0 xl:pl-7 xl:pt-10" aria-labelledby="haven-chat-title">
        <div class="border-custom border-custom-timber bg-[#f4e3c1] text-neutral px-4 pt-4 pb-5 text-base">
          <h2 id="haven-chat-title" class="flex items-center justify-between font-display text-xl">Chat <span class="notif notif-success text-xs">live</span></h2>
          <div class="mt-3 grid gap-3" role="log" aria-label="Last messages">
            <div class="chat chat-start">
              <img src="/sites/blockhaven-head-moss.svg" alt="" class="chat-avatar" />
              <div class="chat-header">Mossback <time class="opacity-60">18:02</time></div>
              <div class="chat-bubble">has anyone seen my llama</div>
            </div>
            <div class="chat chat-start chat-surface">
              <img src="/sites/blockhaven-head-tamsin.svg" alt="" class="chat-avatar" />
              <div class="chat-header">Tamsin <time class="opacity-60">18:02</time></div>
              <div class="chat-bubble">it is in my wheat. again.</div>
            </div>
            <div class="chat chat-start">
              <img src="/sites/blockhaven-head-ferry.svg" alt="" class="chat-avatar" />
              <div class="chat-header">old_ferryman <time class="opacity-60">18:04</time></div>
              <div class="chat-bubble">trading 12 iron for a saddle</div>
            </div>
            <div class="chat chat-end chat-primary">
              <img src="/sites/blockhaven-head-navire.svg" alt="" class="chat-avatar" />
              <div class="chat-header">You <time class="opacity-60">18:05</time></div>
              <div class="chat-bubble">hello, first day here</div>
              <div class="chat-footer">Three players waved</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </section>

  <div class="${dirt} text-[#fff3df] border-t-4 border-[#4f3116]">
    <ul class="max-w-6xl mx-auto px-8 pt-12 grid grid-cols-1 lg:grid-cols-3 gap-x-9 gap-y-7 [--pix-frame-scale:1] md:[--pix-frame-scale:2]" aria-label="Three promises">
      <li class="border-custom border-custom-studs bg-[#f4e3c1] text-neutral flex items-center gap-4 px-5 py-4">
        <span class="size-14 shrink-0 grid place-items-center ${hole}"><img src="/sites/heart.svg" alt="" class="size-9" /></span>
        <p><strong class="font-display font-normal">No pay-to-win.</strong><br />Ranks come from playing.</p>
      </li>
      <li class="border-custom border-custom-studs bg-[#f4e3c1] text-neutral flex items-center gap-4 px-5 py-4">
        <span class="size-14 shrink-0 grid place-items-center ${hole}"><img src="/sites/pickaxe.svg" alt="" class="size-9" /></span>
        <p><strong class="font-display font-normal">No world reset.</strong><br />Your base from 2019 still stands.</p>
      </li>
      <li class="border-custom border-custom-studs bg-[#f4e3c1] text-neutral flex items-center gap-4 px-5 py-4">
        <span class="size-14 shrink-0 grid place-items-center ${hole}"><img src="/sites/star.svg" alt="" class="size-9" /></span>
        <p><strong class="font-display font-normal">No secrets.</strong><br />The bill is public, at the bottom.</p>
      </li>
    </ul>

    <section id="worlds" class="max-w-6xl mx-auto px-5 pt-20 pb-10">
      <h2 class="${carved}">Three worlds, one inventory <span class="${depth}">Y 62</span></h2>
      <p class="mt-4 max-w-2xl">Walk through a portal at spawn to change world. What you carry comes with you, except into the plots.</p>
      <div class="mt-10 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_19rem] gap-x-4 gap-y-12 items-start">
        <div class="tabs tabs-md sm:tabs-lg tabs-neutral [--pix-background-color:#f4e3c1] min-w-0 drop-shadow-[6px_6px_0_#4f3116]">
          <label class="tab max-sm:px-3"><input type="radio" name="haven-world" checked /><img src="/sites/sword.svg" alt="" class="size-5 max-sm:hidden" /> Survival</label>
          <div class="tab-content grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6">
            <div class="p-1 h-fit bg-[#6f4520] ${sunk}"><img src="/sites/blockhaven-world-survival.svg" alt="Green hills, a pond and a small house with a lit window" class="block w-full" /></div>
            <div>
              <h3 class="font-display text-2xl">Survival <span class="notif notif-primary text-xs align-middle">never reset</span></h3>
              <p class="mt-2">The main world. Claim land with a golden shovel, trade at the market, mind the nights.</p>
              <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Age</dt><dd class="font-display text-2xl">7 y</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Claims</dt><dd class="font-display text-2xl">1,312</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Now</dt><dd class="font-display text-2xl text-primary">61</dd></div>
              </dl>
              <p class="mt-4 flex justify-between gap-4 text-base"><span>Map explored</span><span>62%</span></p>
              <progress class="progress progress-primary corner-full w-full h-5" value="62" max="100" aria-label="Map explored"></progress>
            </div>
          </div>
          <label class="tab max-sm:px-3"><input type="radio" name="haven-world" /><img src="/sites/star.svg" alt="" class="size-5 max-sm:hidden" /> Plots</label>
          <div class="tab-content grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6">
            <div class="p-1 h-fit bg-[#6f4520] ${sunk}"><img src="/sites/blockhaven-world-plots.svg" alt="Flat fenced plots: a stone tower, a striped house and a giant pickaxe" class="block w-full" /></div>
            <div>
              <h3 class="font-display text-2xl">Plots <span class="notif notif-accent text-xs align-middle">contest on</span></h3>
              <p class="mt-2">A flat creative world, one plot each. Build contests start on the first Saturday of the month.</p>
              <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Side</dt><dd class="font-display text-2xl">64</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Entries</dt><dd class="font-display text-2xl">38</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Now</dt><dd class="font-display text-2xl text-primary">19</dd></div>
              </dl>
              <p class="mt-4 flex justify-between gap-4 text-base"><span>Plots taken</span><span>148 of 256</span></p>
              <progress class="progress progress-accent corner-full w-full h-5" value="148" max="256" aria-label="Plots taken"></progress>
            </div>
          </div>
          <label class="tab max-sm:px-3"><input type="radio" name="haven-world" /><img src="/sites/pickaxe.svg" alt="" class="size-5 max-sm:hidden" /> Quarry</label>
          <div class="tab-content grid grid-cols-1 md:grid-cols-2 gap-6 p-4 md:p-6">
            <div class="p-1 h-fit bg-[#6f4520] ${sunk}"><img src="/sites/blockhaven-world-quarry.svg" alt="A pit dug in terraces, ore in the walls, a ladder and a crane" class="block w-full" /></div>
            <div>
              <h3 class="font-display text-2xl">Quarry <span class="notif notif-error text-xs align-middle">wiped monthly</span></h3>
              <p class="mt-2">Dig everything, leave holes, nobody minds: this world is wiped and redrawn on the 1st.</p>
              <dl class="mt-4 grid grid-cols-3 gap-2 text-center">
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Depth</dt><dd class="font-display text-2xl">128</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Wipe in</dt><dd class="font-display text-2xl">3 d</dd></div>
                <div class="${plate} px-1 py-2"><dt class="text-xs uppercase text-muted">Now</dt><dd class="font-display text-2xl text-primary">7</dd></div>
              </dl>
              <p class="mt-4 flex justify-between gap-4 text-base"><span>Dug out this month</span><span>81%</span></p>
              <progress class="progress progress-error corner-full w-full h-5" value="81" max="100" aria-label="Dug out this month"></progress>
            </div>
          </div>
        </div>

        <aside class="border-custom border-custom-map bg-[#f4e3c1] text-neutral max-lg:max-w-64 ml-6 mr-16 mt-8 lg:mt-12 pt-13 pr-10 pb-7 pl-4" aria-busy="true" aria-labelledby="haven-map-title">
          <h3 id="haven-map-title" class="font-display text-xl">Live map</h3>
          <div class="mt-3 grid grid-cols-4 gap-1" aria-hidden="true">
            <div class="skeleton skeleton-primary aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div><div class="skeleton aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div>
            <div class="skeleton skeleton-primary aspect-square"></div><div class="skeleton aspect-square"></div><div class="skeleton aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div>
            <div class="skeleton aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div><div class="skeleton skeleton-primary aspect-square"></div>
          </div>
          <p class="mt-3 flex items-center gap-3 text-base"><span class="loading loading-sm shrink-0" aria-hidden="true"></span> Drawing 1,204 chunks</p>
        </aside>
      </div>
    </section>

    <section id="join" class="max-w-6xl mx-auto px-5 pt-14 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-12 items-start">
      <div>
        <h2 class="${carved}">In the game in three steps <span class="${depth}">Y 48</span></h2>
        <ol class="steps steps-vertical steps-lg steps-accent mt-8 bg-[#f4e3c1] text-neutral p-5 ${raised}">
          <li class="step" aria-current="step">
            <div class="font-normal leading-normal pt-1">Open <strong class="font-display font-normal">Multiplayer</strong> and add a server with the address <kbd class="kbd kbd-sm">play.blockhaven.example</kbd>.</div>
          </li>
          <li class="step">
            <div class="leading-normal pt-1">Read the signs at spawn, then press <kbd class="kbd kbd-sm">T</kbd> and type your first command.</div>
          </li>
          <li class="step">
            <div class="leading-normal pt-1">Walk until the grass is free, plant your shovel, and say hello in the chat.</div>
          </li>
        </ol>
      </div>
      <div class="border-custom border-custom-hull bg-[#e9dcc6] text-neutral mx-5 mt-5 lg:mt-16 p-5 min-w-0">
        <h3 class="font-display text-2xl">Five commands to know</h3>
        <article class="code code-secondary corner-full w-full min-w-0 mt-4">
          <pre class="overflow-x-auto text-sm sm:text-base"><code class="font-cube-mono">/rules    the five rules
/wild     land to settle
/claim    protect a plot
/sethome  the way home
/market   players' shops</code></pre>
        </article>
        <p class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-base">
          <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full">T</kbd> Chat</span>
          <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full">E</kbd> Inventory</span>
          <span class="flex items-center gap-2"><kbd class="kbd kbd-xs corner-full">Tab</kbd> Who is online</span>
        </p>
      </div>
    </section>
  </div>

  <div class="h-12 bg-[#6e6e76] bg-[url(/sites/blockhaven-seam-stone.svg)] bg-size-[auto_100%] bg-repeat-x" aria-hidden="true"></div>

  <div class="${stone} text-white">
    <div class="max-w-6xl mx-auto px-5 pt-14 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-20 items-start">
      <section id="rules" class="group">
        <h2 class="${carved}">Five rules <span class="${depth}">Y 12</span></h2>
        <p class="mt-4">Cut in stone. Tick them as you read: the fifth tick frees the lever.</p>
        <div class="border-custom border-custom-stone [--pix-frame-scale:1] md:[--pix-frame-scale:2] bg-[#d9d4c7] text-neutral mx-6 md:mx-11 mt-10 md:mt-16 mb-6 px-4 py-6 md:px-5">
          <ul class="grid gap-4">
            <li><label class="flex items-start gap-4 cursor-pointer"><input type="checkbox" data-rule class="checkbox checkbox-primary corner-full shrink-0" checked /> Build on your land, ask before you touch another.</label></li>
            <li><label class="flex items-start gap-4 cursor-pointer"><input type="checkbox" data-rule class="checkbox checkbox-primary corner-full shrink-0" checked /> No cheats, no mods that see through stone.</label></li>
            <li><label class="flex items-start gap-4 cursor-pointer"><input type="checkbox" data-rule class="checkbox checkbox-primary corner-full shrink-0" /> Be kind in the chat. Children play here.</label></li>
            <li><label class="flex items-start gap-4 cursor-pointer"><input type="checkbox" data-rule class="checkbox checkbox-primary corner-full shrink-0" /> Farms are welcome, lag machines are not.</label></li>
            <li><label class="flex items-start gap-4 cursor-pointer"><input type="checkbox" data-rule class="checkbox checkbox-primary corner-full shrink-0" /> A moderator's word ends the argument.</label></li>
          </ul>
          <p class="mt-6 hidden group-has-[[data-rule]:not(:checked)]:flex items-center gap-4 text-muted">
            <input type="checkbox" class="toggle-switch corner-full shrink-0" disabled aria-label="The lever, locked" /> Locked. Tick the five rules first.
          </p>
          <label class="mt-6 flex group-has-[[data-rule]:not(:checked)]:hidden items-center gap-4 w-fit cursor-pointer">
            <input type="checkbox" id="haven-lever" class="toggle-switch toggle-primary corner-full shrink-0" />
            <span class="group-has-[#haven-lever:checked]:hidden">All read. Pull the lever.</span>
            <strong class="hidden group-has-[#haven-lever:checked]:inline font-display font-normal">The door is open.</strong>
          </label>
        </div>
        <div class="hidden group-has-[#haven-lever:checked]:block group-has-[[data-rule]:not(:checked)]:hidden! mx-2 mt-14">
          <div class="bg-secondary text-secondary-content ${raised} p-2">
            <div class="bg-[#6f4520] ${sunk} px-4 py-5 text-center" role="status">
              <p class="font-display text-2xl text-accent">Welcome in.</p>
              <p class="mt-2">The address is <kbd class="kbd kbd-sm kbd-neutral">play.blockhaven.example</kbd></p>
              <label for="haven-welcome" class="btn btn-accent btn-depth corner-full mt-4">Open the welcome chest</label>
            </div>
          </div>
        </div>
      </section>

      <section id="builders">
        <h2 class="${carved}">Builders of the month <span class="${depth}">Y 8</span></h2>
        <p class="mt-4">Voted by the players, from the plots of the contest. The wall keeps the names.</p>
        <div class="border-custom border-custom-brick bg-[#f4e3c1] text-neutral mt-10 p-7 drop-shadow-[8px_8px_0_#3d3d44]">
          <table class="table table-sm sm:table-md table-zebra table-secondary sm:text-base w-full">
            <caption class="sr-only">Top five of the December contest</caption>
            <thead>
              <tr><th>Rank</th><th>Player</th><th class="text-right">Votes</th></tr>
            </thead>
            <tbody>
              <tr class="table-active font-display"><td><img src="/sites/trophy.svg" alt="1st" class="size-8" /></td><td><span class="flex items-center gap-3"><img src="/sites/blockhaven-head-moss.svg" alt="" class="size-7" /> Mossback</span></td><td class="text-right">212</td></tr>
              <tr><td><img src="/sites/trophy-silver.svg" alt="2nd" class="size-8" /></td><td><span class="flex items-center gap-3"><img src="/sites/blockhaven-head-navire.svg" alt="" class="size-7" /> Petit_Navire</span></td><td class="text-right">187</td></tr>
              <tr><td><img src="/sites/trophy-bronze.svg" alt="3rd" class="size-8" /></td><td><span class="flex items-center gap-3"><span class="size-7 bg-[#7ee0e0] corner-full"></span> Quartzy</span></td><td class="text-right">143</td></tr>
              <tr><td class="pl-7">4</td><td><span class="flex items-center gap-3"><img src="/sites/blockhaven-head-ferry.svg" alt="" class="size-7" /> old_ferryman</span></td><td class="text-right">98</td></tr>
              <tr><td class="pl-7">5</td><td><span class="flex items-center gap-3"><img src="/sites/blockhaven-head-tamsin.svg" alt="" class="size-7" /> Tamsin</span></td><td class="text-right">91</td></tr>
            </tbody>
            <tfoot>
              <tr><td colspan="2">Votes close on the 28th</td><td class="text-right">731</td></tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  </div>

  <input type="checkbox" id="haven-welcome" class="modal-toggle" aria-label="The welcome chest" />
  <div class="modal" role="dialog" aria-modal="true" aria-labelledby="haven-welcome-title">
    <div class="modal-box border-custom border-custom-wood bg-[#f4e3c1] text-neutral w-[calc(100%-4rem)] max-w-md px-6 py-8 text-center">
      <h2 id="haven-welcome-title" class="font-display text-3xl">The welcome chest</h2>
      <p class="mt-3">Every newcomer finds the same chest at spawn. It is the only kit on the server, and nobody can buy a bigger one.</p>
      <ul class="mt-5 flex flex-wrap justify-center gap-2 w-fit mx-auto p-2 bg-secondary ${raised}" aria-label="In the chest">
        ${loot('pickaxe', 'Stone pickaxe', 1)}
        ${loot('sword', 'Wooden sword', 1)}
        ${loot('loaf', 'Loaves of bread', 16)}
        ${loot('scroll', 'Map of spawn', 1)}
        ${loot('heart', 'Spare hearts for the first night', 3)}
      </ul>
      <p class="mt-5 text-base text-muted">See you at spawn: <kbd class="kbd kbd-sm kbd-neutral">play.blockhaven.example</kbd></p>
      <div class="modal-action justify-center">
        <label for="haven-welcome" class="btn btn-primary btn-depth corner-full">Close the chest</label>
      </div>
    </div>
    <label class="modal-backdrop" for="haven-welcome">Close</label>
  </div>

  <div class="h-12 bg-[#2e2a36] bg-[url(/sites/blockhaven-seam-deep.svg)] bg-size-[auto_100%] bg-repeat-x" aria-hidden="true"></div>

  <div class="${deep} text-[#f3ead9]">
    <div class="h-24 bg-[url(/sites/blockhaven-vein.svg)] bg-size-[auto_100%] bg-repeat-x" aria-hidden="true"></div>
    <div class="max-w-6xl mx-auto px-5 pt-10 pb-24 grid grid-cols-1 lg:grid-cols-[21rem_minmax(0,1fr)] gap-x-12 gap-y-20 items-start">
      <section id="history">
        <h2 class="${carved}">Seven years down <span class="${depth}">Y -24</span></h2>
        <p class="mt-4">One map since day one. The deeper you dig, the older it gets.</p>
        <div class="border-custom border-custom-stitch bg-[#f4e3c1] text-neutral mt-8 px-7 py-8">
          <ol class="timeline timeline-secondary">
            <li aria-current="true">
              <time class="timeline-time">2026 <span class="notif notif-primary text-xs">now</span></time>
              <h3 class="timeline-title font-display font-normal">87 players on a Tuesday</h3>
              <p class="text-base">And the spawn is still the first one.</p>
            </li>
            <li>
              <time class="timeline-time">2024</time>
              <h3 class="timeline-title font-display font-normal">The market burns</h3>
              <p class="text-base">Rebuilt in stone in nine days, by sixty hands.</p>
            </li>
            <li>
              <time class="timeline-time">2022</time>
              <h3 class="timeline-title font-display font-normal">The plots open</h3>
              <p class="text-base">First contest: a lighthouse wins.</p>
            </li>
            <li>
              <time class="timeline-time">2021</time>
              <h3 class="timeline-title font-display font-normal">First public bill</h3>
              <p class="text-base">The shop of ranks is closed for good.</p>
            </li>
            <li>
              <time class="timeline-time">2019</time>
              <h3 class="timeline-title font-display font-normal">Day one</h3>
              <p class="text-base">Four friends, one chest, no plan.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="costs">
        <h2 class="${carved}">The bill, in the open <span class="${depth}">Y -52</span></h2>
        <p class="mt-4 max-w-xl">The only treasure down here. The machine costs 90 euros a month; players who can chip in do.</p>
        <div class="border-custom border-custom-chest md:[--pix-frame-scale:3] bg-[#f4e3c1] text-neutral mx-4 md:mx-7 mt-10 md:mt-12 px-5 py-7 md:px-9 md:py-10">
          <div class="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto] gap-x-8 gap-y-6 items-end">
            <div>
              <dl class="grid grid-cols-3 gap-2 text-center">
                <div class="${hole} px-1 py-3"><dt class="text-xs uppercase text-muted">Bill</dt><dd class="font-display text-3xl">90</dd></div>
                <div class="${hole} px-1 py-3"><dt class="text-xs uppercase text-muted">Paid</dt><dd class="font-display text-3xl text-primary">64</dd></div>
                <div class="${hole} px-1 py-3"><dt class="text-xs uppercase text-muted">Missing</dt><dd class="font-display text-3xl text-error">26</dd></div>
              </dl>
              <p class="mt-5 flex justify-between gap-4 whitespace-nowrap text-base"><span>December</span><strong class="font-display font-normal">64 of 90 euros</strong></p>
              <progress class="progress progress-primary corner-full w-full h-6 mt-1" value="64" max="90" aria-label="Paid this month"></progress>
            </div>
            <figure class="${plate} p-3">
              <figcaption class="text-xs uppercase text-muted">Six months, one block = 10</figcaption>
              <ol class="mt-2 flex items-end justify-between gap-2 font-cube-mono text-xs text-primary [--blocks:repeating-linear-gradient(0deg,currentColor_0_9px,transparent_9px_12px)]">
                ${month('July', 'J', 90, 'h-[108px]')}
                ${month('August', 'A', 90, 'h-[108px]')}
                ${month('September', 'S', 80, 'h-[96px]')}
                ${month('October', 'O', 90, 'h-[108px]')}
                ${month('November', 'N', 70, 'h-[84px]')}
                ${month('December, so far', 'D', 64, 'h-[72px] text-accent')}
              </ol>
            </figure>
          </div>
          <fieldset class="mt-7">
            <legend class="font-display text-xl">Chip in, if you can</legend>
            <div class="join mt-3" role="radiogroup" aria-label="Amount in euros">
              <label class="btn corner-full btn-secondary btn-depth has-checked:btn-accent"><input type="radio" name="haven-gift" class="sr-only" /> 2</label>
              <label class="btn corner-full btn-secondary btn-depth has-checked:btn-accent"><input type="radio" name="haven-gift" class="sr-only" checked /> 5</label>
              <label class="btn corner-full btn-secondary btn-depth has-checked:btn-accent"><input type="radio" name="haven-gift" class="sr-only" /> 10</label>
              <label class="btn corner-full btn-secondary btn-depth has-checked:btn-accent"><input type="radio" name="haven-gift" class="sr-only" /> 26</label>
            </div>
            <p class="mt-3 text-base text-muted">Every amount buys the same thing: a thank-you in the chat. No rank, no kit, no key to a crate.</p>
          </fieldset>
          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#" class="btn btn-primary btn-depth corner-full">Chip in</a>
            <a href="#" class="underline">See every bill since 2021</a>
          </div>
        </div>
      </section>
    </div>
  </div>

  <div class="h-12 bg-[#1a171f] bg-[url(/sites/blockhaven-seam-bedrock.svg)] bg-size-[auto_100%] bg-repeat-x" aria-hidden="true"></div>

  <footer class="bg-[#1a171f] bg-[url(/sites/blockhaven-bedrock.svg)] bg-size-[96px] text-neutral-content">
    <div class="max-w-6xl mx-auto px-5 pt-8 pb-28 flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="flex items-center gap-2"><img src="/sites/pickaxe.svg" alt="" class="size-6 shrink-0" /> Blockhaven, a server kept by its players</p>
        <p class="mt-2 text-base opacity-80">A fan community. Not tied to the publisher of any game.</p>
      </div>
      <p><span class="${depth}">Y -64</span> Bedrock. Nothing below.</p>
    </div>
  </footer>
</div>`,
};

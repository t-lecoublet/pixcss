export default {
  slug: 'blockhaven',
  name: 'Blockhaven',
  kind: 'Game server',
  audience: 'a community of players',
  about: 'Home of a survival server that refuses pay-to-win. The navigation is an inventory bar fixed at the bottom of the screen, with tooltips; the address hangs on a wooden sign in the sky, the chat scrolls in a corner, and a lever opens the door once the rules are read.',
  uses: ['frames', 'corners', 'tooltip', 'button', 'card', 'checkbox', 'toggle', 'progress', 'code', 'kbd', 'alert', 'notif', 'sidebar', 'recipe-game-ui'],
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
    '--pix-color-top': '#2b2118',
    '--pix-color-right': '#2b2118',
    '--pix-color-bottom': '#2b2118',
    '--pix-color-left': '#2b2118',
    '--pix-border-size': '4px',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans text-lg">

  <nav class="fixed bottom-3 inset-x-0 z-40 flex justify-center pointer-events-none" aria-label="Main">
    <div class="pointer-events-auto flex gap-1 bg-neutral p-1 corner-full corner-tl-[#6b5a4a] corner-br-black">
      <a href="#top" class="tooltip tooltip-font-cube" data-tip="Spawn"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-white"><img src="/sites/pickaxe.svg" alt="Spawn" class="size-8" /></span></a>
      <a href="#worlds" class="tooltip tooltip-font-cube" data-tip="Worlds"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555]"><img src="/sites/star.svg" alt="Worlds" class="size-8" /></span></a>
      <a href="#join" class="tooltip tooltip-font-cube" data-tip="Join"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555]"><img src="/sites/sword.svg" alt="Join" class="size-8" /></span></a>
      <a href="#rules" class="tooltip tooltip-font-cube" data-tip="Rules"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555]"><img src="/sites/scroll.svg" alt="Rules" class="size-8" /></span></a>
      <a href="#builders" class="tooltip tooltip-font-cube" data-tip="Builders"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555]"><img src="/sites/trophy.svg" alt="Builders" class="size-8" /></span></a>
      <a href="#costs" class="tooltip tooltip-font-cube" data-tip="Costs"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555]"><img src="/sites/heart.svg" alt="Costs" class="size-8" /></span></a>
      <label for="haven-menu" class="tooltip tooltip-font-cube cursor-pointer" data-tip="More"><span class="size-11 sm:size-12 grid place-items-center bg-[#8b8b8b] corner-full corner-reverse corner-tl-white corner-br-[#555] font-display text-2xl text-neutral">+</span></label>
    </div>
  </nav>

  <div class="sidebar">
    <input id="haven-menu" type="checkbox" class="sidebar-toggle" />
    <label for="haven-menu" class="sidebar-overlay"></label>
    <div class="sidebar-side sidebar-right [--pix-sidebar-bg:var(--color-surface)] border-l-4 border-neutral p-6 flex flex-col gap-5 text-xl">
      <p class="font-display text-2xl">More</p>
      <a href="#" class="underline">Live map</a>
      <a href="#" class="underline">Wiki</a>
      <a href="#" class="underline">Forum</a>
      <a href="#" class="underline">Vote for the server</a>
      <label for="haven-menu" class="btn btn-sm btn-neutral corner-full mt-auto">Close</label>
    </div>
  </div>

  <section id="top" class="relative bg-[#6ab7ff] overflow-hidden">
    <img src="/sites/blockhaven-hero.svg" alt="" class="absolute inset-x-0 bottom-0 w-full h-full object-cover object-bottom" />
    <div class="relative flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
      <p class="flex items-center gap-2 bg-secondary text-secondary-content font-display text-xl px-3 py-2 corner-full corner-tl-[#c08a55] corner-br-[#4f3116]">
        <img src="/sites/pickaxe.svg" alt="" class="size-7" /> Blockhaven
      </p>
      <span class="notif notif-success notif-shadow">Online: 87 players</span>
    </div>
    <div class="relative max-w-6xl mx-auto px-10 pt-10 pb-64 md:pb-80 flex justify-center">
      <div class="border-custom border-custom-wood bg-[#f4e3c1] text-neutral w-full max-w-xl px-4 py-8 md:px-6 text-center">
        <p class="text-muted">A survival server, since 2019</p>
        <h1 class="font-display text-4xl md:text-5xl leading-none mt-3">Build together.<br />Nobody pays to win.</h1>
        <p class="mt-4">One world, one economy, and nothing in the shop that makes you stronger. The players run it and the bill is public.</p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          <span class="tooltip tooltip-bottom tooltip-font-cube" data-tip="Multiplayer, then Add a server" tabindex="0">
            <kbd class="kbd kbd-lg kbd-neutral">play.blockhaven.example</kbd>
          </span>
          <a href="#join" class="btn btn-primary btn-depth corner-full">How to join</a>
        </div>
      </div>
    </div>
    <div class="hidden lg:block absolute left-5 bottom-24 w-80 bg-black/55 text-white font-cube-mono text-sm leading-relaxed px-3 py-2" aria-hidden="true">
      <p><span class="text-[#7ed67e]">[Server]</span> The Quarry resets in 3 days</p>
      <p>&lt;Mossback&gt; has anyone seen my llama</p>
      <p>&lt;Tamsin&gt; it is in my wheat. again.</p>
      <p>&lt;old_ferryman&gt; trading 12 iron for a saddle</p>
      <p class="text-[#ffe680]">You joined the game</p>
    </div>
  </section>

  <section class="bg-neutral text-neutral-content border-y-4 border-neutral">
    <ul class="max-w-6xl mx-auto px-5 py-6 grid sm:grid-cols-3 gap-6">
      <li class="flex items-center gap-4">
        <span class="size-12 shrink-0 grid place-items-center bg-[#8b8b8b] corner-full corner-tl-white corner-br-[#555]"><img src="/sites/heart.svg" alt="" class="size-8" /></span>
        <p><strong class="text-accent">No pay-to-win.</strong><br />Ranks come from playing.</p>
      </li>
      <li class="flex items-center gap-4">
        <span class="size-12 shrink-0 grid place-items-center bg-[#8b8b8b] corner-full corner-tl-white corner-br-[#555]"><img src="/sites/pickaxe.svg" alt="" class="size-8" /></span>
        <p><strong class="text-accent">No world reset.</strong><br />Your base from 2019 still stands.</p>
      </li>
      <li class="flex items-center gap-4">
        <span class="size-12 shrink-0 grid place-items-center bg-[#8b8b8b] corner-full corner-tl-white corner-br-[#555]"><img src="/sites/star.svg" alt="" class="size-8" /></span>
        <p><strong class="text-accent">No secrets.</strong><br />The bill is public, down the page.</p>
      </li>
    </ul>
  </section>

  <section id="worlds" class="max-w-6xl mx-auto px-5 py-20">
    <h2 class="font-display text-4xl">Three worlds, one inventory</h2>
    <p class="mt-3 text-muted max-w-2xl">Walk through a portal at spawn to change world. What you carry comes with you, except into the plots.</p>
    <div class="mt-10 grid md:grid-cols-3 gap-8">
      <article class="card card-image card-neutral bg-surface">
        <div class="h-44 bg-[url(/sites/blockhaven-hero.svg)] bg-size-[260%] bg-position-[0%_78%]"></div>
        <div class="card-content">
          <span class="card-tag">Survival</span>
          <p>The main world. Claim land with a golden shovel, trade at the market, mind the nights.</p>
          <p class="text-muted">Never reset</p>
        </div>
      </article>
      <article class="card card-image card-neutral bg-surface">
        <div class="h-44 bg-[url(/sites/blockhaven-hero.svg)] bg-size-[260%] bg-position-[45%_82%]"></div>
        <div class="card-content">
          <span class="card-tag">Plots</span>
          <p>A flat creative world, one plot each. Build contests start on the first Saturday of the month.</p>
          <p class="text-muted">64 by 64 blocks</p>
        </div>
      </article>
      <article class="card card-image card-neutral bg-surface">
        <div class="h-44 bg-[url(/sites/blockhaven-hero.svg)] bg-size-[260%] bg-position-[100%_88%]"></div>
        <div class="card-content">
          <span class="card-tag">Quarry</span>
          <p>Dig everything, leave holes, nobody minds: this world is wiped and redrawn every month.</p>
          <p class="text-muted">Reset on the 1st</p>
        </div>
      </article>
    </div>
  </section>

  <section id="join" class="bg-surface border-y-4 border-neutral">
    <div class="max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-14 items-center">
      <div>
        <h2 class="font-display text-4xl">In the game in three steps</h2>
        <ol class="mt-8 grid gap-6">
          <li class="flex gap-4">
            <span class="size-12 shrink-0 grid place-items-center bg-primary text-primary-content font-display text-2xl corner-full">1</span>
            <p>Open <strong>Multiplayer</strong> and add a server with the address <kbd class="kbd kbd-sm">play.blockhaven.example</kbd>.</p>
          </li>
          <li class="flex gap-4">
            <span class="size-12 shrink-0 grid place-items-center bg-primary text-primary-content font-display text-2xl corner-full">2</span>
            <p>Read the signs at spawn, then press <kbd class="kbd kbd-sm">T</kbd> and type your first command.</p>
          </li>
          <li class="flex gap-4">
            <span class="size-12 shrink-0 grid place-items-center bg-primary text-primary-content font-display text-2xl corner-full">3</span>
            <p>Walk until the grass is free, plant your shovel, and say hello in the chat.</p>
          </li>
        </ol>
      </div>
      <article class="code code-secondary corner-full w-full min-w-0">
        <pre class="overflow-x-auto text-sm sm:text-base"><code class="font-cube-mono">/rules     the five rules
/wild      a free place to start
/claim     protect your land
/sethome   mark the way home
/market    the players' shops</code></pre>
      </article>
    </div>
  </section>

  <section id="rules" class="group max-w-6xl mx-auto px-5 py-20 grid md:grid-cols-2 gap-14">
    <div>
      <h2 class="font-display text-4xl">Five rules</h2>
      <p class="mt-3 text-muted">Tick them as you read, then pull the lever. That is the whole contract.</p>
      <ul class="mt-8 grid gap-4">
        <li><label class="flex items-center gap-4 cursor-pointer"><input type="checkbox" class="checkbox checkbox-primary corner-full" checked /> Build on your land, ask before you touch another.</label></li>
        <li><label class="flex items-center gap-4 cursor-pointer"><input type="checkbox" class="checkbox checkbox-primary corner-full" checked /> No cheats, no mods that see through stone.</label></li>
        <li><label class="flex items-center gap-4 cursor-pointer"><input type="checkbox" class="checkbox checkbox-primary corner-full" /> Be kind in the chat. Children play here.</label></li>
        <li><label class="flex items-center gap-4 cursor-pointer"><input type="checkbox" class="checkbox checkbox-primary corner-full" /> Farms are welcome, lag machines are not.</label></li>
        <li><label class="flex items-center gap-4 cursor-pointer"><input type="checkbox" class="checkbox checkbox-primary corner-full" /> A moderator's word ends the argument.</label></li>
      </ul>
      <label class="mt-8 flex items-center gap-4 w-fit cursor-pointer">
        <input type="checkbox" id="haven-lever" class="toggle-switch toggle-primary corner-full" />
        <span class="group-has-[#haven-lever:checked]:hidden">Read them all? Pull the lever.</span>
        <span class="hidden group-has-[#haven-lever:checked]:inline">The door is open.</span>
      </label>
      <div class="hidden group-has-[#haven-lever:checked]:block mt-6">
        <div class="alert alert-success corner-full" role="status">
          <span class="notif notif-shadow">ok</span>
          <p>Welcome in. The address is <strong>play.blockhaven.example</strong>.</p>
        </div>
      </div>
      <div class="group-has-[#haven-lever:checked]:hidden mt-6">
        <div class="alert alert-warning corner-full" role="status">
          <span class="notif notif-shadow">!</span>
          <p>The Quarry is wiped on the 1st. Empty your chests there before.</p>
        </div>
      </div>
    </div>
    <div id="builders">

      <h2 class="font-display text-4xl">Builders of the month</h2>
      <p class="mt-3 text-muted">Voted by the players, from the plots of the contest.</p>
      <div class="mt-8 bg-surface corner-void p-2">
        <table class="w-full">
          <thead>
            <tr class="text-left text-muted">
              <th class="p-2 font-normal">Rank</th>
              <th class="p-2 font-normal">Player</th>
              <th class="p-2 font-normal text-right">Votes</th>
            </tr>
          </thead>
          <tbody>
            <tr class="bg-accent text-accent-content">
              <td class="p-2"><img src="/sites/trophy.svg" alt="1st" class="size-8" /></td>
              <td class="p-2">Mossback</td>
              <td class="p-2 text-right">212</td>
            </tr>
            <tr>
              <td class="p-2"><img src="/sites/trophy-silver.svg" alt="2nd" class="size-8" /></td>
              <td class="p-2">Petit_Navire</td>
              <td class="p-2 text-right">187</td>
            </tr>
            <tr>
              <td class="p-2"><img src="/sites/trophy-bronze.svg" alt="3rd" class="size-8" /></td>
              <td class="p-2">Quartzy</td>
              <td class="p-2 text-right">143</td>
            </tr>
            <tr>
              <td class="p-2 pl-4">4</td>
              <td class="p-2">old_ferryman</td>
              <td class="p-2 text-right">98</td>
            </tr>
            <tr>
              <td class="p-2 pl-4">5</td>
              <td class="p-2">Tamsin</td>
              <td class="p-2 text-right">91</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section id="costs" class="px-9 pb-24">
    <div class="border-custom border-custom-chest bg-[#f4e3c1] text-neutral max-w-3xl mx-auto px-6 py-10 md:px-12">
      <h2 class="font-display text-4xl">The bill, in the open</h2>
      <p class="mt-3">The machine costs 90 euros a month. Players who can chip in do, and get a thank-you in the chat. No rank, no kit, no key to a crate.</p>
      <p class="mt-8 flex justify-between gap-4 whitespace-nowrap"><span>This month</span><strong>64 of 90 euros</strong></p>
      <progress class="progress progress-primary corner-full w-full h-6 mt-2" value="64" max="90" aria-label="Paid this month"></progress>
      <div class="mt-8 flex flex-wrap items-center gap-4">
        <a href="#" class="btn btn-accent btn-depth corner-full">Chip in</a>
        <a href="#" class="underline">See every bill since 2019</a>
      </div>
    </div>
  </section>

  <footer class="bg-neutral text-neutral-content border-t-4 border-secondary">
    <div class="max-w-6xl mx-auto px-5 pt-8 pb-24 flex flex-wrap items-center justify-between gap-4">
      <p class="flex items-center gap-2"><img src="/sites/pickaxe.svg" alt="" class="size-6" /> Blockhaven, a server kept by its players</p>
      <p class="text-base opacity-70">A fan community. Not tied to the publisher of any game.</p>
    </div>
  </footer>
</div>`,
};

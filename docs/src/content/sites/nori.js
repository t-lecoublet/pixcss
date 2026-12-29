/* a rule between two sections, written like a comment */
const rule = (text) => `<div class="divider divider-start divider-primary font-display text-sm normal-case text-primary [--pix-divider-margin:0px]">// ${text}</div>`;
const yes = '<span class="text-primary" aria-label="yes">+</span>';
const no = '<span class="text-muted" aria-label="no">-</span>';

export default {
  slug: 'nori',
  name: 'Nori',
  kind: 'Developer tool',
  audience: 'developers',
  about: 'Product page of a command line tool, laid out like a manual page: a rail on the left holds the sections as a file tree (a menu with folders that fold) and a version picker, and the first screen is two terminal windows, one of them in the middle of a run. Flat on purpose: thin 2px lines, no relief, tabs for the install commands, a benchmark table, a changelog down a timeline and a price table that a swap rewrites without JavaScript.',
  uses: ['menu', 'dropdown', 'window', 'loading', 'skeleton', 'tabs', 'steps', 'table', 'progress', 'timeline', 'swap', 'modal', 'indicator', 'join', 'divider', 'kbd', 'details', 'tooltip', 'notif', 'button', 'input', 'frames', 'corners'],
  theme: {
    '--font-display': 'var(--font-cube-mono)',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#0f1419',
    '--color-page-content': '#d7e0ea',
    '--color-surface': '#18202a',
    '--color-surface-content': '#d7e0ea',
    '--color-primary': '#5ee6a8',
    '--color-primary-content': '#06231a',
    '--color-secondary': '#7aa2f7',
    '--color-secondary-content': '#0b1530',
    '--color-accent': '#ffb454',
    '--color-accent-content': '#2b1a00',
    '--color-neutral': '#060a0e',
    '--color-neutral-content': '#d7e0ea',
    '--color-muted': '#8493a4',
    '--pix-color-top': '#33445a',
    '--pix-color-right': '#33445a',
    '--pix-color-bottom': '#33445a',
    '--pix-color-left': '#33445a',
    '--pix-border-size': '2px',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans lg:grid lg:grid-cols-[16rem_minmax(0,1fr)]">

  <aside class="sticky top-0 z-40 lg:h-screen lg:overflow-y-auto flex lg:flex-col items-center lg:items-stretch gap-3 lg:gap-4 bg-neutral border-b-2 lg:border-b-0 lg:border-r-2 border-surface px-4 py-3 lg:px-3 lg:py-5">
    <div class="flex items-center gap-3 lg:justify-between lg:px-2">
      <a href="#top" class="flex items-center font-display text-2xl">nori<span class="loading-cursor text-primary" aria-hidden="true"></span></a>

      <details class="dropdown group/ver">
        <summary class="btn btn-xs btn-surface corner-void font-display normal-case" aria-label="Version of the manual">
          <span class="hidden group-has-[#nori-v-next:checked]/ver:inline">next</span>
          <span class="hidden group-has-[#nori-v-20:checked]/ver:inline">v2.0.3</span>
          <span class="hidden group-has-[#nori-v-19:checked]/ver:inline">v1.9.4</span>
          <span class="hidden group-has-[#nori-v-14:checked]/ver:inline">v1.4.0</span>
          <span class="text-primary" aria-hidden="true">v</span>
        </summary>
        <ul class="dropdown-content lg:start-auto lg:end-0 menu menu-xs menu-primary corner-void bg-surface w-48 font-display" role="radiogroup" aria-label="Version">
          <li><label><input type="radio" name="nori-version" id="nori-v-next" class="sr-only" /> next <span class="ml-auto text-xs opacity-70">canary</span></label></li>
          <li><label><input type="radio" name="nori-version" id="nori-v-20" class="sr-only" checked /> v2.0.3 <span class="ml-auto text-xs opacity-70">latest</span></label></li>
          <li><label><input type="radio" name="nori-version" id="nori-v-19" class="sr-only" /> v1.9.4 <span class="ml-auto text-xs opacity-70">lts</span></label></li>
          <li><label><input type="radio" name="nori-version" id="nori-v-14" class="sr-only" /> v1.4.0</label></li>
        </ul>
      </details>
    </div>

    <nav class="hidden lg:block" aria-label="Sections">
      <ul class="menu menu-sm menu-primary font-display [--pix-base-height:1.75rem] [--pix-menu-padding:0px]">
        <li class="menu-title">~/nori</li>
        <li><a href="#top" aria-current="page">README.md</a></li>
        <li>
          <details open>
            <summary>install/</summary>
            <ul>
              <li><a href="#install">npm-brew-sh</a></li>
              <li><a href="#start">first-run.md</a></li>
            </ul>
          </details>
        </li>
        <li>
          <details open>
            <summary>docs/</summary>
            <ul>
              <li><a href="#features">features.md</a></li>
              <li><a href="#watch">watch.md</a></li>
              <li><label for="nori-why">why.txt <span class="ml-auto notif notif-accent text-xs">new</span></label></li>
            </ul>
          </details>
        </li>
        <li>
          <details>
            <summary>bench/</summary>
            <ul>
              <li><a href="#speed">results.csv</a></li>
              <li><a href="#speed">rig.txt</a></li>
            </ul>
          </details>
        </li>
        <li><a href="#changelog">CHANGELOG.md</a></li>
        <li><a href="#pricing">pricing.toml</a></li>
        <li><a href="#faq">FAQ.md</a></li>
        <li></li>
        <li><a href="#news">.mailmap</a></li>
      </ul>
    </nav>

    <details class="dropdown dropdown-end lg:hidden ml-auto">
      <summary class="btn btn-xs btn-surface corner-void font-display normal-case">ls <span class="text-primary" aria-hidden="true">v</span></summary>
      <ul class="dropdown-content menu menu-sm menu-primary corner-void bg-surface w-52 font-display">
        <li class="menu-title">~/nori</li>
        <li><a href="#install">install/</a></li>
        <li><a href="#features">docs/features.md</a></li>
        <li><a href="#watch">docs/watch.md</a></li>
        <li><a href="#speed">bench/</a></li>
        <li><a href="#changelog">CHANGELOG.md</a></li>
        <li><a href="#pricing">pricing.toml</a></li>
        <li><a href="#faq">FAQ.md</a></li>
      </ul>
    </details>

    <div class="hidden lg:grid gap-3 mt-auto px-2">
      <p class="flex flex-wrap gap-2 font-display text-xs">
        <span class="notif notif-surface normal-case">4.2k stars</span>
        <span class="notif notif-surface normal-case">MIT</span>
        <span class="notif notif-surface normal-case">9 MB</span>
      </p>
      <a href="#install" class="btn btn-sm btn-primary corner-void">Install</a>
    </div>
  </aside>

  <main class="min-w-0">

  <section id="top" class="max-w-6xl mx-auto px-5 pt-6 pb-16 scroll-mt-16">
    <p class="flex justify-between gap-4 font-display text-xs text-muted" aria-hidden="true"><span>NORI(1)</span><span class="hidden sm:inline">User Manual</span><span>NORI(1)</span></p>
    <hr class="divider [--pix-divider-margin:0.5rem]" />

    <a href="#changelog" class="mt-8 inline-flex items-center gap-3 text-sm text-muted hover:text-page-content">
      <span class="notif notif-accent font-display text-xs">v2.0</span> The cache now explains itself
    </a>
    <h1 class="font-display text-4xl md:text-5xl xl:text-6xl leading-tight mt-5">
      Every script of your repo, <span class="text-primary">one command.</span>
    </h1>
    <p class="mt-5 text-lg text-muted max-w-2xl">
      Nori reads the scripts you already have, works out what depends on what,
      and runs only what changed. No config file to write, no daemon to babysit.
    </p>
    <div class="mt-7 flex flex-wrap items-center gap-4">
      <a href="#install" class="btn btn-primary corner-void">Get started</a>
      <a href="#speed" class="btn btn-outline btn-secondary corner-void">See the numbers</a>
    </div>

    <div class="mt-10 grid xl:grid-cols-2 gap-5 items-start font-display text-xs sm:text-sm">
      <div class="window window-surface corner-void corner-[#33445a] [--pix-background-color:var(--color-neutral)] text-neutral-content">
        <div class="window-bar">
          <span class="window-title normal-case">~/acme : nori --help</span>
          <button type="button" class="window-min" aria-label="Minimize"></button>
          <button type="button" class="window-max" aria-label="Maximize"></button>
          <button type="button" class="window-close" aria-label="Close"></button>
        </div>
        <div class="window-body">
          <pre class="overflow-x-auto leading-relaxed"><code class="font-display"><span class="text-muted">$</span> nori --help

  <span class="text-secondary">USAGE</span>
    nori &lt;command&gt; [task] [--watch]

  <span class="text-secondary">COMMANDS</span>
    <span class="text-primary">run</span>     a task, and what it depends on
    <span class="text-primary">why</span>     say why a task ran, or did not
    <span class="text-primary">plan</span>    print what would run, in order
    <span class="text-primary">watch</span>   run again when a file changes

  <span class="text-secondary">FLAGS</span>
    --only &lt;glob&gt;   --no-cache   --json</code></pre>
        </div>
      </div>

      <div class="window window-primary corner-void corner-primary [--pix-background-color:var(--color-neutral)] text-neutral-content">
        <div class="window-bar">
          <span class="loading loading-sm" aria-hidden="true"></span>
          <span class="window-title normal-case">~/acme : nori run test</span>
          <button type="button" class="window-min" aria-label="Minimize"></button>
          <button type="button" class="window-max" aria-label="Maximize"></button>
          <button type="button" class="window-close" aria-label="Close"></button>
        </div>
        <div class="window-body leading-relaxed" role="status" aria-busy="true">
          <p><span class="text-muted">$</span> nori run test</p>
          <ul class="mt-4 grid gap-1 *:flex *:items-center *:gap-3">
            <li><span class="w-10 text-primary">ok</span><span class="w-20 sm:w-24">lint</span><span class="w-10 text-right">0.4s</span><span class="text-muted">cached</span></li>
            <li><span class="w-10 text-primary">ok</span><span class="w-20 sm:w-24">typecheck</span><span class="w-10 text-right">1.2s</span></li>
            <li><span class="w-10 flex"><span class="loading loading-sm loading-accent" aria-hidden="true"></span></span><span class="w-20 sm:w-24">unit</span><span class="w-10 text-right">3.1s</span><span class="text-accent">212 / 340</span><span class="loading-dots loading-sm loading-accent" aria-hidden="true"></span></li>
            <li><span class="w-10 text-secondary">get</span><span class="w-20 sm:w-24">e2e</span><span class="skeleton skeleton-secondary [--pix-skeleton-opacity:0.6] h-3 w-10" aria-hidden="true"></span><span class="skeleton skeleton-secondary [--pix-skeleton-opacity:0.6] h-3 flex-1 max-w-44" aria-hidden="true"></span></li>
            <li class="text-muted"><span class="w-10">wait</span><span class="w-20 sm:w-24">build</span><span class="w-10 text-right">-</span><span>needs unit</span></li>
          </ul>
          <progress class="progress progress-flat progress-primary corner-void h-3 w-full mt-5" value="2.6" max="5" aria-label="Tasks done"></progress>
          <p class="mt-2 text-muted">2 of 5 done, e2e is coming back from the cache</p>
          <p class="mt-4"><span class="text-muted">$</span> <span class="loading-cursor text-primary" aria-hidden="true"></span></p>
        </div>
      </div>
    </div>

    <dl class="mt-8 mx-1 border-custom border-custom-notch bg-neutral grid grid-cols-2 md:grid-cols-4 gap-y-5 px-6 py-5 font-display">
      <div><dt class="text-xs text-muted">config files</dt><dd class="text-2xl text-primary">0</dd></div>
      <div><dt class="text-xs text-muted">binary</dt><dd class="text-2xl">9 MB</dd></div>
      <div><dt class="text-xs text-muted">second run</dt><dd class="text-2xl">14x faster</dd></div>
      <div><dt class="text-xs text-muted">phones home</dt><dd class="text-2xl">never</dd></div>
    </dl>
  </section>

  <section id="install" class="border-y-2 border-surface bg-neutral scroll-mt-14 lg:scroll-mt-0">
    <div class="max-w-6xl mx-auto px-5 py-16 grid lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] gap-x-14 gap-y-12">
      <div class="min-w-0">
        ${rule('install')}
        <h2 class="font-display text-3xl mt-4">Pick a door</h2>
        <div class="tabs tabs-sm tabs-[#33445a] [--pix-background-color:var(--color-surface)] font-display mt-8">
          <input type="radio" name="nori-install" class="tab" aria-label="npm" checked />
          <div class="tab-content">
            <pre class="overflow-x-auto text-sm"><code class="font-display"><span class="text-muted">$</span> npm i -g <span class="text-primary">nori-cli</span></code></pre>
            <p class="mt-3 font-sans text-sm text-muted">For a machine that already has Node 18 or later. Updates with the same line.</p>
          </div>
          <input type="radio" name="nori-install" class="tab" aria-label="brew" />
          <div class="tab-content">
            <pre class="overflow-x-auto text-sm"><code class="font-display"><span class="text-muted">$</span> brew install <span class="text-primary">nori</span></code></pre>
            <p class="mt-3 font-sans text-sm text-muted">The plain binary, no runtime. Shell completions come with it.</p>
          </div>
          <input type="radio" name="nori-install" class="tab" aria-label="shell" />
          <div class="tab-content">
            <pre class="overflow-x-auto text-sm"><code class="font-display"><span class="text-muted">$</span> curl -fsS <span class="text-primary">nori.example/i</span> | sh</code></pre>
            <p class="mt-3 font-sans text-sm text-muted">For the CI box. Read the script first: it is 40 lines and checks a signature.</p>
          </div>
        </div>
        <p class="mt-4 text-sm text-muted">Then check it: <code class="font-display text-page-content">nori --version</code> prints <code class="font-display text-primary">2.0.3</code>.</p>
      </div>

      <div id="start" class="scroll-mt-20">
        ${rule('first run')}
        <ol class="steps steps-vertical steps-sm steps-primary font-display mt-6">
          <li class="step step-done">Install the binary</li>
          <li class="step step-done">
            <div>cd into your repo
              <p class="font-sans text-xs font-normal leading-4 text-muted">Nothing to init. Nori reads the scripts that are there.</p>
            </div>
          </li>
          <li class="step">
            <div>nori plan
              <p class="font-sans text-xs font-normal leading-4 text-muted">Prints what would run, and in which order.</p>
            </div>
          </li>
          <li class="step">nori run test</li>
          <li class="step" data-step="*">nori watch, and forget it</li>
        </ol>
      </div>
    </div>
  </section>

  <section id="features" class="max-w-6xl mx-auto px-5 py-20 scroll-mt-14 lg:scroll-mt-0">
    ${rule('features')}
    <h2 class="font-display text-3xl mt-4">Small, and proud of it</h2>
    <div class="mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg"><span class="text-primary">01</span> Zero config</h3>
        <p class="mt-3 text-muted">Reads package.json, a Makefile, a folder of shell scripts. The first run works; the file you write later is optional.</p>
      </article>
      <div class="indicator w-full">
        <span class="indicator-item z-10 notif notif-accent font-display text-xs">new</span>
        <article class="w-full border-custom border-custom-selection [--pix-frame-scale:2] bg-surface p-6">
          <h3 class="font-display text-lg"><span class="text-primary">02</span> A cache you can question</h3>
          <p class="mt-3 text-muted"><code class="font-display text-sm text-accent">nori why</code> tells you which file woke a task up, or why it slept.</p>
          <label for="nori-why" class="btn btn-xs btn-outline btn-accent corner-void normal-case font-display mt-4">what does it print?</label>
        </article>
      </div>
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg"><span class="text-primary">03</span> Watch mode</h3>
        <p class="mt-3 text-muted">Save a file, see only the tasks it touches. Quiet until something is red.</p>
      </article>
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg"><span class="text-primary">04</span> One binary</h3>
        <p class="mt-3 text-muted">9 MB, no runtime to install. Linux, macOS, Windows, and the CI box you forgot about.</p>
      </article>
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg"><span class="text-primary">05</span> Plans in plain text</h3>
        <p class="mt-3 text-muted"><code class="font-display text-sm text-accent">nori plan</code> prints what would run, in an order you can read in a review.</p>
      </article>
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg"><span class="text-primary">06</span> Nothing phones home</h3>
        <p class="mt-3 text-muted">No telemetry, no account for the free tier. The remote cache is yours to host.</p>
      </article>
    </div>

    <div id="watch" class="mt-16 mx-2 border-custom border-custom-brackets [--pix-frame-scale:1] bg-neutral px-6 py-6 grid md:grid-cols-[14rem_1fr] gap-6 items-center font-display text-sm scroll-mt-20">
      <div>
        <h3 class="text-lg text-primary">nori watch</h3>
        <p class="font-sans text-muted mt-1">Five keys, and that is the whole interface.</p>
      </div>
      <ul class="grid grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-3" aria-label="Keys of the watch mode">
        <li class="flex items-center gap-3"><span class="flex gap-1"><kbd class="kbd kbd-xs kbd-surface corner-void">r</kbd></span> run everything</li>
        <li class="flex items-center gap-3"><span class="flex gap-1"><kbd class="kbd kbd-xs kbd-surface corner-void">f</kbd></span> only what failed</li>
        <li class="flex items-center gap-3"><span class="flex gap-1"><kbd class="kbd kbd-xs kbd-surface corner-void">p</kbd></span> pause</li>
        <li class="flex items-center gap-3"><span class="flex gap-1"><kbd class="kbd kbd-xs kbd-surface corner-void">?</kbd></span> help</li>
        <li class="flex items-center gap-3"><span class="flex gap-1"><kbd class="kbd kbd-xs kbd-surface corner-void">Ctrl</kbd><kbd class="kbd kbd-xs kbd-surface corner-void">C</kbd></span> leave</li>
      </ul>
    </div>
  </section>

  <section id="speed" class="bg-surface border-y-2 border-neutral scroll-mt-14 lg:scroll-mt-0">
    <div class="max-w-6xl mx-auto px-5 py-20">
      ${rule('speed')}
      <div class="mt-4 grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-12 gap-y-10 items-start">
        <div class="min-w-0">
          <h2 class="font-display text-3xl">Second run, 14 times faster</h2>
          <p class="mt-4 text-muted max-w-xl">A monorepo of 42 packages: lint, types, unit tests. Seconds, lower is better, and the script is in the repo if you doubt it.</p>
          <div class="mt-8 overflow-x-auto corner-full bg-neutral p-(--pix-border-size)">
            <table class="table table-xs sm:table-sm table-zebra table-hover table-primary font-display sm:whitespace-nowrap">
              <thead>
                <tr><th>Runner</th><th class="max-sm:hidden text-right">Cold</th><th class="text-right">No change</th><th class="text-right">1 file</th><th class="max-sm:hidden text-right">Tasks</th></tr>
              </thead>
              <tbody>
                <tr><td>npm scripts, in a row</td><td class="max-sm:hidden text-right">74.0</td><td class="text-right">74.0</td><td class="text-right">74.0</td><td class="max-sm:hidden text-right">126</td></tr>
                <tr><td>shell loop, 8 jobs</td><td class="max-sm:hidden text-right">31.6</td><td class="text-right">31.2</td><td class="text-right">31.4</td><td class="max-sm:hidden text-right">126</td></tr>
                <tr><td>nori, no cache</td><td class="max-sm:hidden text-right">21.3</td><td class="text-right">21.1</td><td class="text-right">21.2</td><td class="max-sm:hidden text-right">126</td></tr>
                <tr class="table-active"><td class="text-primary">nori</td><td class="max-sm:hidden text-right">21.3</td><td class="text-right">0.3</td><td class="text-right text-primary">5.4</td><td class="max-sm:hidden text-right">9</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="grid gap-8 font-display text-sm">
          <dl class="grid gap-5">
            <div>
              <dt class="flex justify-between"><span>npm scripts</span><span class="text-muted">74.0s</span></dt>
              <dd class="mt-2"><progress class="progress progress-flat progress-[#8493a4] corner-void h-4 w-full" value="74" max="74" aria-label="npm scripts"></progress></dd>
            </div>
            <div>
              <dt class="flex justify-between"><span>shell loop, 8 jobs</span><span class="text-muted">31.4s</span></dt>
              <dd class="mt-2"><progress class="progress progress-flat progress-secondary corner-void h-4 w-full" value="31.4" max="74" aria-label="shell loop, 8 jobs"></progress></dd>
            </div>
            <div>
              <dt class="flex justify-between"><span>nori, 1 file changed</span><span class="text-primary">5.4s</span></dt>
              <dd class="mt-2"><progress class="progress progress-flat progress-primary corner-void h-4 w-full" value="5.4" max="74" aria-label="nori, one file changed"></progress></dd>
            </div>
          </dl>
          <div class="mx-1 border-custom border-custom-circuit [--pix-frame-scale:1] bg-[#0b2416] text-white px-5 py-4">
            <p class="text-primary">bench/rig.txt</p>
            <p class="mt-2 leading-relaxed">8 cores, 16 GB, warm disk<br />42 packages, 126 tasks<br />median of 20 runs</p>
            <p class="mt-2"><span class="tooltip tooltip-top tooltip-primary [--pix-tlp-max-width:11rem]" data-tip="git clone, then nori bench" tabindex="0"><span class="underline decoration-dotted cursor-help text-primary">run it yourself</span></span></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="pricing" class="group max-w-6xl mx-auto px-5 pt-20 scroll-mt-14 lg:scroll-mt-0">
      ${rule('pricing')}
      <div class="mt-4 flex flex-wrap items-end justify-between gap-4">
        <h2 class="font-display text-3xl">Free on your machine</h2>
        <label class="swap swap-flip font-display">
          <input type="checkbox" id="nori-yearly" aria-label="Bill yearly" />
          <span class="swap-on btn btn-sm btn-primary corner-void normal-case">yearly, 2 months off</span>
          <span class="swap-off btn btn-sm btn-outline btn-primary corner-void normal-case">monthly, switch to yearly</span>
        </label>
      </div>
      <div class="mt-8 overflow-x-auto corner-full bg-surface p-(--pix-border-size)">
        <table class="table table-xs sm:table-sm table-[#33445a] font-display sm:whitespace-nowrap">
          <thead>
            <tr><th class="normal-case">pricing.toml</th><th class="text-right">Solo</th><th class="text-right">Team</th><th class="text-right">Org</th></tr>
          </thead>
          <tbody>
            <tr class="text-lg sm:text-xl">
              <th class="text-xs sm:text-sm text-muted">per seat, per month</th>
              <td class="text-right">$0</td>
              <td class="text-right text-primary"><span class="group-has-[#nori-yearly:checked]:hidden">$12</span><span class="hidden group-has-[#nori-yearly:checked]:inline">$10</span></td>
              <td class="text-right"><span class="group-has-[#nori-yearly:checked]:hidden">$29</span><span class="hidden group-has-[#nori-yearly:checked]:inline">$24</span></td>
            </tr>
            <tr><th>The whole binary</th><td class="text-right">${yes}</td><td class="text-right">${yes}</td><td class="text-right">${yes}</td></tr>
            <tr><th>Remote cache</th><td class="text-right">you host</td><td class="text-right">50 GB</td><td class="text-right">your region</td></tr>
            <tr><th>Run history</th><td class="text-right">${no}</td><td class="text-right">90 days</td><td class="text-right">2 years</td></tr>
            <tr><th>Flaky task report</th><td class="text-right">${no}</td><td class="text-right">${yes}</td><td class="text-right">${yes}</td></tr>
            <tr><th>SSO, audit log</th><td class="text-right">${no}</td><td class="text-right">${no}</td><td class="text-right">${yes}</td></tr>
          </tbody>
          <tfoot class="max-sm:hidden">
            <tr>
              <td class="text-muted text-xs"><span class="group-has-[#nori-yearly:checked]:hidden">billed every month</span><span class="hidden group-has-[#nori-yearly:checked]:inline">billed once a year</span></td>
              <td class="text-right"><a href="#install" class="btn btn-xs btn-outline btn-secondary corner-void">Install</a></td>
              <td class="text-right"><a href="#" class="btn btn-xs btn-primary corner-void">30-day trial</a></td>
              <td class="text-right"><a href="#" class="btn btn-xs btn-outline btn-secondary corner-void">Talk to us</a></td>
            </tr>
          </tfoot>
        </table>
      </div>
      <p class="sm:hidden mt-4 grid gap-3">
        <a href="#" class="btn btn-sm btn-primary corner-void">Team: 30-day trial</a>
        <a href="#" class="btn btn-sm btn-outline btn-secondary corner-void">Org: talk to us</a>
      </p>
  </section>

  <section class="max-w-6xl mx-auto px-5 py-20 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-14 gap-y-16">
    <div id="changelog" class="scroll-mt-20">
      ${rule('changelog')}
      <h2 class="font-display text-3xl mt-4">What moved</h2>
      <ol class="timeline timeline-primary mt-8 font-display">
        <li class="opacity-60">
          <span class="timeline-time">next</span>
          <p class="timeline-title">Remote cache on plain object storage</p>
        </li>
        <li aria-current="true">
          <span class="timeline-time opacity-100">v2.0.3 <span class="notif notif-primary text-xs">you are here</span></span>
          <p class="timeline-title">Paths with spaces, on every system</p>
          <p class="font-sans text-sm text-muted">And a watch mode that no longer wakes up for editor swap files.</p>
        </li>
        <li>
          <span class="timeline-time">v2.0.0</span>
          <p class="timeline-title">nori why</p>
          <p class="font-sans text-sm text-muted">The cache explains itself. Hashes moved, so the first run is cold.</p>
        </li>
        <li>
          <span class="timeline-time">v1.9.0</span>
          <p class="timeline-title">Watch mode starts in a third of the time</p>
        </li>
        <li>
          <span class="timeline-time">v1.0.0</span>
          <p class="timeline-title">run, plan, and a cache</p>
        </li>
      </ol>
    </div>

    <div id="faq" class="min-w-0 scroll-mt-20">
    ${rule('faq')}
    <h2 class="font-display text-3xl mt-4">Asked in the issues</h2>
    <div class="mt-8 grid gap-3">
      <details name="nori-faq" open class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">Do I have to rewrite my scripts?</summary>
        <p class="mt-3 text-muted">No. Nori calls them as they are. You only tell it what a script reads when its guess is wrong.</p>
      </details>
      <details name="nori-faq" class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">What changed in 2.0?</summary>
        <p class="mt-3 text-muted">The cache explains itself (<code class="font-display text-sm text-accent">nori why</code>), watch mode starts in a third of the time, and paths with spaces stopped being an adventure.</p>
      </details>
      <details name="nori-faq" class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">Is the free tier a trial?</summary>
        <p class="mt-3 text-muted">No. The binary is open source and complete. The paid plans host a cache and keep a history, nothing else.</p>
      </details>
      <details name="nori-faq" class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">Why the name?</summary>
        <p class="mt-3 text-muted">It wraps things. And the domain was free.</p>
      </details>
    </div>
    </div>
  </section>

  <section id="news" class="max-w-3xl mx-auto px-5 pb-20 scroll-mt-20">
    <div class="mx-2 border-custom border-custom-fret bg-neutral px-7 py-8 sm:flex items-center justify-between gap-8">
      <div>
        <h2 class="font-display text-lg">One mail per release</h2>
        <p class="text-sm text-muted mt-1">The changelog, and nothing between two of them.</p>
      </div>
      <form class="join mt-5 sm:mt-0 max-w-full" action="#">
        <input type="email" class="input input-sm corner-void corner-[#33445a] [--pix-background-color:var(--color-surface)] text-page-content placeholder:text-muted w-44 sm:w-52 font-display" placeholder="you@example.com" aria-label="E-mail address" />
        <button type="button" class="btn btn-sm btn-primary corner-void">Subscribe</button>
      </form>
    </div>
  </section>

  <footer class="border-t-2 border-surface bg-neutral">
    <div class="max-w-6xl mx-auto px-5 py-8 flex flex-wrap items-center justify-between gap-4 font-display text-sm text-muted">
      <p class="flex items-center gap-2"><span class="w-2 h-4 bg-primary"></span> nori 2.0.3, MIT license</p>
      <nav class="flex gap-6" aria-label="Footer">
        <a href="#" class="hover:text-primary">docs</a>
        <a href="#changelog" class="hover:text-primary">changelog</a>
        <a href="#" class="hover:text-primary">source</a>
        <a href="#" class="hover:text-primary">status</a>
      </nav>
    </div>
  </footer>

  </main>

  <input type="checkbox" id="nori-why" class="modal-toggle" aria-label="What nori why prints" />
  <div class="modal [--pix-modal-backdrop:rgb(6_10_14/0.7)]" role="dialog" aria-modal="true" aria-labelledby="nori-why-title">
    <div class="modal-box min-w-0 max-w-xl border-custom border-custom-terminal bg-[#06170c] text-[#3dff7e] font-display text-xs sm:text-sm px-6 py-6">
      <h2 id="nori-why-title"><span class="opacity-60">$</span> nori why e2e</h2>
      <pre class="mt-4 overflow-x-auto leading-relaxed"><code class="font-display">e2e did not run. Restored from the cache.

  reads    apps/web/**      unchanged, 3 days
           packages/ui/**   unchanged, 9 days
  env      CI, BASE_URL     same values
  needs    build            restored too
  key      7f3a..c21e       hit, remote

To run it anyway:  nori run e2e --no-cache</code></pre>
      <div class="modal-action">
        <label for="nori-why" class="btn btn-sm btn-[#3dff7e] corner-void normal-case">q, close</label>
      </div>
    </div>
    <label class="modal-backdrop" for="nori-why">Close</label>
  </div>
</div>`,
};

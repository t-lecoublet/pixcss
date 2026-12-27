export default {
  slug: 'nori',
  name: 'Nori',
  kind: 'Developer tool',
  audience: 'developers',
  about: 'Product page of a command line tool, built like a manual: a rail on the left with the sections as a file tree, a title, then two terminal panes. Thin 2px lines, a benchmark drawn with progress bars, keys of the watch mode and a price list that a monthly / yearly switch rewrites without JavaScript.',
  uses: ['code', 'kbd', 'button', 'toggle', 'progress', 'notif', 'details', 'tooltip', 'corners', 'variants'],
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
  html: `<div class="min-h-screen bg-page text-page-content font-sans lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">

  <aside class="lg:sticky lg:top-0 lg:h-screen flex lg:flex-col items-center lg:items-stretch gap-6 bg-neutral border-b-2 lg:border-b-0 lg:border-r-2 border-surface px-5 py-3 lg:py-6">
    <a href="#top" class="flex items-center gap-2 font-display text-2xl">
      <span class="w-3 h-6 bg-primary animate-pulse"></span> nori
    </a>
    <nav class="hidden lg:block font-display text-sm leading-loose" aria-label="Sections">
      <p class="text-muted">~/nori</p>
      <a href="#install" class="block text-muted hover:text-primary">|-- <span class="text-page-content">install</span></a>
      <a href="#features" class="block text-muted hover:text-primary">|-- <span class="text-page-content">features</span></a>
      <a href="#speed" class="block text-muted hover:text-primary">|-- <span class="text-page-content">speed</span></a>
      <a href="#pricing" class="block text-muted hover:text-primary">|-- <span class="text-page-content">pricing</span></a>
      <a href="#faq" class="block text-muted hover:text-primary">'-- <span class="text-page-content">faq</span></a>
    </nav>
    <div class="ml-auto lg:ml-0 lg:mt-auto flex lg:grid items-center gap-3">
      <p class="hidden sm:flex flex-wrap gap-2 font-display text-xs">
        <span class="notif notif-surface normal-case">v2.0.3</span>
        <span class="notif notif-surface normal-case">4.2k stars</span>
        <span class="notif notif-surface normal-case">MIT</span>
      </p>
      <a href="#install" class="btn btn-sm btn-primary corner-void">Install</a>
    </div>
  </aside>

  <main class="min-w-0">

  <section id="top" class="max-w-6xl mx-auto px-5 py-14 lg:py-20">
    <a href="#faq" class="inline-flex items-center gap-3 text-sm text-muted hover:text-page-content">
      <span class="notif notif-accent font-display text-xs">v2.0</span> The cache now explains itself
    </a>
    <h1 class="font-display text-4xl md:text-5xl xl:text-6xl leading-tight mt-6">
      Every script of your repo, <span class="text-primary">one command.</span>
    </h1>
    <p class="mt-6 text-lg text-muted max-w-2xl">
      Nori reads the scripts you already have, works out what depends on what,
      and runs only what changed. No config file to write, no daemon to babysit.
    </p>
    <div class="mt-8 flex flex-wrap items-center gap-4">
      <a href="#install" class="btn btn-primary corner-void">Get started</a>
      <a href="#speed" class="btn btn-outline btn-secondary corner-void">See the numbers</a>
    </div>

    <div class="mt-12 grid xl:grid-cols-2 gap-5">
      <article class="code corner-void [--pix-code-header:var(--color-surface)] [--pix-code-accent:var(--color-neutral)] text-neutral-content min-w-0">
        <pre class="overflow-x-auto text-xs sm:text-sm leading-relaxed"><code class="font-display"><span class="text-muted">$</span> nori --help

  <span class="text-secondary">USAGE</span>
    nori &lt;command&gt; [task] [--watch]

  <span class="text-secondary">COMMANDS</span>
    <span class="text-primary">run</span>     a task, and what it depends on
    <span class="text-primary">why</span>     say why a task ran, or did not
    <span class="text-primary">plan</span>    print what would run, in order
    <span class="text-primary">watch</span>   run again when a file changes

<span class="text-muted">$</span> <span class="inline-block w-2 h-4 align-middle bg-primary animate-pulse"></span></code></pre>
      </article>
      <article class="code corner-void corner-primary [--pix-code-header:var(--color-surface)] [--pix-code-accent:var(--color-neutral)] text-neutral-content min-w-0">
        <pre class="overflow-x-auto text-xs sm:text-sm leading-relaxed"><code class="font-display"><span class="text-muted">$</span> nori run test

  <span class="text-primary">ok</span>    lint        0.4s  <span class="text-muted">cached</span>
  <span class="text-primary">ok</span>    typecheck   1.2s
  <span class="text-primary">ok</span>    unit        3.8s
  <span class="text-accent">skip</span>  e2e               <span class="text-muted">nothing changed</span>

  <span class="text-secondary">done in 5.4s</span>, 2 restored from the cache

<span class="text-muted">$</span> nori why e2e
  reads <span class="text-accent">apps/web/**</span>, last change 3 days ago</code></pre>
      </article>
    </div>
  </section>

  <section id="install" class="border-y-2 border-surface bg-neutral">
    <div class="max-w-6xl mx-auto px-5 py-8 grid xl:grid-cols-3 gap-4 xl:gap-6 font-display text-sm">
      <p class="flex items-center gap-3 bg-surface px-4 py-3 corner-void"><span class="text-primary">npm</span> npm i -g nori-cli</p>
      <p class="flex items-center gap-3 bg-surface px-4 py-3 corner-void"><span class="text-secondary">brew</span> brew install nori</p>
      <p class="flex items-center gap-3 bg-surface px-4 py-3 corner-void"><span class="text-accent">sh</span> curl nori.example/i | sh</p>
    </div>
  </section>

  <section id="features" class="max-w-6xl mx-auto px-5 py-24">
    <p class="font-display text-sm text-primary">// features</p>
    <h2 class="font-display text-3xl mt-2">Small, and proud of it</h2>
    <div class="mt-10 grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">01</span> Zero config</h3>
        <p class="mt-3 text-muted">Reads package.json, Makefile and justfile. The first run works; the file you write later is optional.</p>
      </article>
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">02</span> A cache you can question</h3>
        <p class="mt-3 text-muted"><code class="font-display text-sm text-accent">nori why</code> tells you which file woke a task up, or why it slept.</p>
      </article>
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">03</span> Watch mode</h3>
        <p class="mt-3 text-muted">Save a file, see only the tasks it touches. Quiet until something is red.</p>
      </article>
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">04</span> One binary</h3>
        <p class="mt-3 text-muted">9 MB, no runtime to install. Linux, macOS, Windows, and the CI box you forgot about.</p>
      </article>
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">05</span> Plans in plain text</h3>
        <p class="mt-3 text-muted"><code class="font-display text-sm text-accent">nori plan</code> prints what would run, in an order you can read in a review.</p>
      </article>
      <article class="bg-surface p-6 corner-void hover:corner-primary">
        <h3 class="font-display text-lg"><span class="text-primary">06</span> Nothing phones home</h3>
        <p class="mt-3 text-muted">No telemetry, no account for the free tier. The remote cache is yours to host.</p>
      </article>
    </div>
  </section>

  <section class="max-w-6xl mx-auto px-5 pb-24">
    <div class="bg-neutral px-5 py-4 corner-x corner-primary flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-sm">
      <span class="text-primary">nori watch</span>
      <span class="flex items-center gap-2"><kbd class="kbd kbd-xs kbd-surface">r</kbd> run everything</span>
      <span class="flex items-center gap-2"><kbd class="kbd kbd-xs kbd-surface">f</kbd> only what failed</span>
      <span class="flex items-center gap-2"><kbd class="kbd kbd-xs kbd-surface">p</kbd> pause</span>
      <span class="flex items-center gap-2"><kbd class="kbd kbd-xs kbd-surface">?</kbd> help</span>
      <span class="flex items-center gap-2"><kbd class="kbd kbd-xs kbd-surface">Ctrl</kbd><kbd class="kbd kbd-xs kbd-surface">C</kbd> leave</span>
    </div>
  </section>

  <section id="speed" class="bg-surface border-y-2 border-neutral">

    <div class="max-w-6xl mx-auto px-5 py-24 grid md:grid-cols-2 gap-14 items-center">
      <div>
        <p class="font-display text-sm text-primary">// speed</p>
        <h2 class="font-display text-3xl mt-2">Second run, 14 times faster</h2>
        <p class="mt-4 text-muted">A monorepo of 42 packages, on a laptop. Lint, types, unit tests. Lower is better, and the script is in the repo if you doubt it.</p>
        <p class="mt-6">
          <span class="tooltip tooltip-right" data-tip="M2, 16 GB, warm disk" tabindex="0"><span class="underline decoration-dotted cursor-help text-sm text-muted">On which machine?</span></span>
        </p>
      </div>
      <dl class="grid gap-6 font-display text-sm">
        <div>
          <dt class="flex justify-between"><span>npm scripts, one after the other</span><span class="text-muted">74.0s</span></dt>
          <dd class="mt-2"><progress class="progress progress-flat progress-[#8493a4] corner-void w-full" value="74" max="74" aria-label="npm scripts"></progress></dd>
        </div>
        <div>
          <dt class="flex justify-between"><span>nori, cold cache</span><span class="text-muted">21.3s</span></dt>
          <dd class="mt-2"><progress class="progress progress-flat progress-secondary corner-void w-full" value="21.3" max="74" aria-label="nori, cold cache"></progress></dd>
        </div>
        <div>
          <dt class="flex justify-between"><span>nori, one file changed</span><span class="text-primary">5.4s</span></dt>
          <dd class="mt-2"><progress class="progress progress-flat progress-primary corner-void w-full" value="5.4" max="74" aria-label="nori, one file changed"></progress></dd>
        </div>
      </dl>
    </div>
  </section>

  <section id="pricing" class="group max-w-6xl mx-auto px-5 py-24">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p class="font-display text-sm text-primary">// pricing</p>
        <h2 class="font-display text-3xl mt-2">Free on your machine, forever</h2>
      </div>
      <label class="flex items-center gap-3 font-display text-sm cursor-pointer">
        monthly
        <input type="checkbox" id="nori-yearly" class="toggle-classic toggle-primary corner-full" />
        yearly <span class="notif notif-primary text-xs">2 months off</span>
      </label>
    </div>

    <div class="mt-10 grid md:grid-cols-3 gap-6 items-start">
      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg">Solo</h3>
        <p class="mt-4 font-display text-4xl">$0</p>
        <p class="text-sm text-muted">for ever, no account</p>
        <ul class="mt-6 grid gap-2 text-sm">
          <li><span class="text-primary font-display">+</span> Everything the binary does</li>
          <li><span class="text-primary font-display">+</span> Local cache</li>
          <li><span class="text-primary font-display">+</span> Remote cache you host</li>
        </ul>
        <a href="#install" class="btn btn-outline btn-secondary corner-void w-full mt-8">Install</a>
      </article>

      <article class="relative bg-surface p-6 corner-void corner-primary">
        <span class="absolute -top-3 right-4 notif notif-primary font-display text-xs">Most teams</span>
        <h3 class="font-display text-lg">Team</h3>
        <p class="mt-4 font-display text-4xl">
          <span class="group-has-[#nori-yearly:checked]:hidden">$12</span>
          <span class="hidden group-has-[#nori-yearly:checked]:inline">$10</span>
        </p>
        <p class="text-sm text-muted">
          <span class="group-has-[#nori-yearly:checked]:hidden">per seat, per month</span>
          <span class="hidden group-has-[#nori-yearly:checked]:inline">per seat, per month, billed yearly</span>
        </p>
        <ul class="mt-6 grid gap-2 text-sm">
          <li><span class="text-primary font-display">+</span> Hosted remote cache, 50 GB</li>
          <li><span class="text-primary font-display">+</span> Run history, 90 days</li>
          <li><span class="text-primary font-display">+</span> Flaky task report</li>
        </ul>
        <a href="#" class="btn btn-primary corner-void w-full mt-8">Start a 30-day trial</a>
      </article>

      <article class="bg-surface p-6 corner-void">
        <h3 class="font-display text-lg">Org</h3>
        <p class="mt-4 font-display text-4xl">
          <span class="group-has-[#nori-yearly:checked]:hidden">$29</span>
          <span class="hidden group-has-[#nori-yearly:checked]:inline">$24</span>
        </p>
        <p class="text-sm text-muted">
          <span class="group-has-[#nori-yearly:checked]:hidden">per seat, per month</span>
          <span class="hidden group-has-[#nori-yearly:checked]:inline">per seat, per month, billed yearly</span>
        </p>
        <ul class="mt-6 grid gap-2 text-sm">
          <li><span class="text-primary font-display">+</span> Single sign-on, audit log</li>
          <li><span class="text-primary font-display">+</span> Cache in your region</li>
          <li><span class="text-primary font-display">+</span> A human who answers</li>
        </ul>
        <a href="#" class="btn btn-outline btn-secondary corner-void w-full mt-8">Talk to us</a>
      </article>
    </div>
  </section>

  <section id="faq" class="max-w-3xl mx-auto px-5 pb-24">
    <p class="font-display text-sm text-primary">// faq</p>
    <h2 class="font-display text-3xl mt-2">Asked in the issues</h2>
    <div class="mt-8 grid gap-3">
      <details name="nori-faq" open class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">Do I have to rewrite my scripts?</summary>
        <p class="mt-3 text-muted">No. Nori calls them as they are. You only tell it what a script reads when its guess is wrong.</p>
      </details>
      <details name="nori-faq" class="details bg-surface px-5 py-4 corner-void">
        <summary class="font-display text-sm normal-case mb-0 pr-8">What changed in 2.0?</summary>
        <p class="mt-3 text-muted">The cache explains itself (<code class="font-display text-sm text-accent">nori why</code>), watch mode starts in a third of the time, and Windows paths stopped being an adventure.</p>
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
  </section>

  <footer class="border-t-2 border-surface bg-neutral">
    <div class="max-w-6xl mx-auto px-5 py-8 flex flex-wrap items-center justify-between gap-4 font-display text-sm text-muted">
      <p class="flex items-center gap-2"><span class="w-2 h-4 bg-primary"></span> nori 2.0.3, MIT licence</p>
      <nav class="flex gap-6">
        <a href="#" class="hover:text-primary">docs</a>
        <a href="#" class="hover:text-primary">changelog</a>
        <a href="#" class="hover:text-primary">source</a>
        <a href="#" class="hover:text-primary">status</a>
      </nav>
    </div>
  </footer>

  </main>
</div>`,
};

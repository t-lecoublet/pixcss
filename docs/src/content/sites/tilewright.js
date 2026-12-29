/* The bevel of the interface, written once: a raised panel is lit from the top
   left, a well is the same panel with corner-reverse. */
const RAISED = 'corner-void corner-tl-[#fffaf0] corner-br-[#b89b6a]';
const SUNK = 'corner-void corner-tl-[#fffaf0] corner-br-[#b89b6a] corner-reverse';
const CHECKER = '[background-image:repeating-conic-gradient(#e9dfc8_0_25%,#fffaf0_0_50%)]';

const art = (name, cls, alt = '') => `<img src="/sites/tilewright-${name}.svg" alt="${alt}" class="${cls}" />`;
const px = (box, d, cls = 'size-5') => `<svg class="${cls}" viewBox="${box}" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>`;
const logo = '<svg class="size-6" viewBox="0 0 8 8" aria-hidden="true"><path fill="#6a2c70" d="M0 0h8v8H0z"/><path fill="#f5b83d" d="M1 1h3v3H1z"/><path fill="#e9573f" d="M4 4h3v3H4z"/><path fill="#fff3d6" d="M4 1h3v3H4zM1 4h3v3H1z"/></svg>';
const eyeOn = px('0 0 9 7', 'M2 1h5v1H2zM1 2h1v1H1zM7 2h1v1H7zM0 3h1v1H0zM8 3h1v1H8zM1 4h1v1H1zM7 4h1v1H7zM2 5h5v1H2zM4 2h2v3H4z', 'swap-on w-[27px] h-[21px]');
const eyeOff = px('0 0 9 7', 'M0 3h9v1H0zM1 5h1v1H1zM4 5h1v1H4zM7 5h1v1H7z', 'swap-off w-[27px] h-[21px] opacity-50');
const star = px('0 0 7 7', 'M3 0h1v2h3v1H6v1H5v1h1v2H5V6H4V5H3v1H2v1H1V5h1V4H1V3H0V2h3z');
const heart = px('0 0 7 6', 'M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z');
const keycap = px('0 0 7 7', 'M0 0h7v7H0zM1 1v4h5V1zM2 2h1v2H2zM4 2h1v2H4z');
const stars = (n, label, cls = 'rating-sm') => `<div class="rating rating-star ${cls} rating-secondary" role="img" aria-label="${label}">${'<span class="rating-on"></span>'.repeat(n)}${'<span></span>'.repeat(5 - n)}</div>`;

/* A window: plum bar, a title plate, a dithered grip, and one button that
   rolls the window up (a checkbox, no script). */
const win = ({ id, title, body, cls = '', bodyCls = '', head = 'h2' }) => `<section id="${id}" class="group/win window window-primary corner-void corner-tl-[#a065a6] corner-br-[#3d1642] [--pix-background-color:var(--color-surface)] shadow-[6px_6px_0_#1b5f5a] scroll-mt-16 ${cls}" aria-labelledby="${id}-title">
  <div class="window-bar">
    <${head} id="${id}-title" class="window-title flex-none max-w-[75%] font-display normal-case text-base">${title}</${head}>
    <span class="flex-1 h-3 opacity-40 [background-image:repeating-conic-gradient(currentColor_0_25%,transparent_0_50%)] [background-size:6px_6px]" aria-hidden="true"></span>
    <label class="window-min bg-secondary text-neutral has-focus-visible:outline-2 has-focus-visible:outline-white"><input type="checkbox" class="sr-only" aria-label="Roll up the window ${title}" /></label>
  </div>
  <div class="window-body group-has-[.window-min>input:checked]/win:hidden ${bodyCls}">
${body}
  </div>
</section>`;

const tools = [['pencil', 'Pencil', 'B'], ['bucket', 'Bucket', 'G'], ['eraser', 'Eraser', 'E'], ['picker', 'Picker', 'Alt'], ['select', 'Select', 'M']];
const toolButtons = tools.map(([slug, name, key], i) => `<span class="tooltip tooltip-top tooltip-neutral tooltip-font-cube" data-tip="${name} (${key})"><label class="btn btn-square btn-sm btn-surface corner-full has-checked:btn-secondary has-checked:corner-reverse has-focus-visible:outline-2 has-focus-visible:outline-neutral"><input type="radio" name="tw-tool" id="tw-tool-${slug}" class="sr-only" ${i ? '' : 'checked '}/>${art(`tool-${slug}`, 'size-6', name)}</label></span>`).join('\n          ');

const swatches = [
  ['Ink', '#2a1a33', 'bg-[#2a1a33]'], ['Plum', '#6a2c70', 'bg-[#6a2c70]'], ['Orchid', '#a065a6', 'bg-[#a065a6]'], ['Brick', '#b03a2e', 'bg-[#b03a2e]'], ['Coral', '#e9573f', 'bg-[#e9573f]'], ['Marigold', '#f5b83d', 'bg-[#f5b83d]'],
  ['Wood', '#8a5a34', 'bg-[#8a5a34]'], ['Skin', '#f2c79a', 'bg-[#f2c79a]'], ['Sand', '#f0d79a', 'bg-[#f0d79a]'], ['Glow', '#fff3a8', 'bg-[#fff3a8]'], ['Cream', '#fff3d6', 'bg-[#fff3d6]'], ['Sky', '#8fd0f5', 'bg-[#8fd0f5]'],
  ['Moss', '#3f7f3f', 'bg-[#3f7f3f]'], ['Grass', '#4f9a4a', 'bg-[#4f9a4a]'], ['Leaf', '#6fb85a', 'bg-[#6fb85a]'], ['Deep teal', '#1f6f6a', 'bg-[#1f6f6a]'], ['Teal', '#2f9c8f', 'bg-[#2f9c8f]'], ['Water', '#3b8fd8', 'bg-[#3b8fd8]'],
];
const sides = ['tooltip-right', 'tooltip-right', 'tooltip-top', 'tooltip-top', 'tooltip-left', 'tooltip-left'];
const swatchButtons = swatches.map(([name, hex, bg], i) => `<label class="tooltip ${sides[i % 6]} tooltip-neutral tooltip-font-cube cursor-pointer" data-tip="${name} ${hex}"><input type="radio" name="tw-color" class="peer sr-only" aria-label="${name}" ${i === 4 ? 'checked ' : ''}/><span class="block aspect-square ${bg} outline-neutral peer-checked:outline-[3px] peer-checked:shadow-[inset_0_0_0_3px_#fffaf0] peer-focus-visible:outline-[3px] peer-focus-visible:outline-accent"></span></label>`).join('\n        ');

const layer = (id, name, pic, note, on = true, current = false) => `<li class="flex items-center gap-2 p-1.5 ${current ? 'bg-secondary' : 'bg-[#fffaf0]'}">
          <label class="swap text-primary"><input type="checkbox" id="tw-eye-${id}" aria-label="Show the layer ${name}" ${on ? 'checked ' : ''}/>${eyeOn}${eyeOff}</label>
          ${art(pic, `w-10 ${CHECKER} [background-size:8px_8px]`)}
          <span class="flex-1 leading-tight">${name}</span>
          <span class="text-xs opacity-70">${note}</span>
        </li>`;

const key = (...caps) => caps.map((c) => `<kbd class="kbd kbd-xs kbd-[#fffaf0] corner-full">${c}</kbd>`).join(' ');
const shortcut = (caps, text) => `<tr><td class="whitespace-nowrap">${key(...caps)}</td><td>${text}</td></tr>`;

const review = (side, color, initial, name, role, text, n) => `<div class="chat ${side} ${color}">
        <div class="chat-avatar ${RAISED} bg-primary text-primary-content grid place-items-center font-cube-bold" role="img" aria-label="${name}">${initial}</div>
        <div class="chat-header font-cube">${name} <span class="opacity-60">${role}</span></div>
        <div class="chat-bubble text-sm">${text}</div>
        <div class="chat-footer">${stars(n, `${n} out of 5`)}</div>
      </div>`;

const icon = (pic, label, href) => `<a href="${href}" class="group/ico grid justify-items-center gap-1 w-20 text-center font-cube text-xs leading-tight text-white">${art(`icon-${pic}`, 'size-10')}<span class="px-1 bg-neutral/70 group-hover/ico:bg-accent group-focus-visible/ico:bg-accent">${label}</span></a>`;

const menuList = 'dropdown-content max-sm:inset-x-2 max-sm:w-auto max-sm:min-w-0 menu menu-sm menu-primary bg-surface corner-void corner-tl-[#fffaf0] corner-br-[#b89b6a] w-64 shadow-[4px_4px_0_#1b5f5a]';
const menuButton = 'px-3 py-1 cursor-pointer hover:bg-primary hover:text-primary-content focus:bg-primary focus:text-primary-content focus:outline-none';

export default {
  slug: 'tilewright',
  name: 'Tilewright',
  kind: 'Desktop app',
  audience: 'pixel artists',
  about: 'The landing page of a pixel-art editor is a desktop: a menu bar whose entries lead to the sections, icons on a teal desk, and the content in bevelled windows that overlap and roll up. The first screen is the editor at work: tools that press in, a palette, and layers whose eyes really hide parts of the sprite on the canvas, all without JavaScript. A hotbar is the taskbar.',
  uses: ['window', 'dropdown', 'menu', 'dock', 'modal', 'tabs', 'table', 'kbd', 'fieldset', 'radio', 'range', 'checkbox', 'join', 'input', 'swap', 'tooltip', 'timeline', 'rating', 'chat', 'steps', 'progress', 'loading', 'toast', 'alert', 'indicator', 'divider', 'notif', 'button', 'corners', 'frames'],
  theme: {
    '--font-display': 'var(--font-cube-bold)',
    '--font-sans': '"Noto Sans", sans-serif',
    '--color-page': '#2b8a83',
    '--color-page-content': '#2a1a33',
    '--color-surface': '#f7ecd3',
    '--color-surface-content': '#2a1a33',
    '--color-primary': '#6a2c70',
    '--color-primary-content': '#fff3d6',
    '--color-secondary': '#f5b83d',
    '--color-secondary-content': '#2a1a33',
    '--color-accent': '#d0432b',
    '--color-accent-content': '#ffffff',
    '--color-neutral': '#2a1a33',
    '--color-neutral-content': '#f7ecd3',
    '--color-muted': '#6b5868',
    '--color-success': '#3f8f4f',
    '--color-info': '#3b7dd8',
    '--color-warning': '#f5b83d',
    '--color-error': '#b03a2e',
  },
  html: `<div class="min-h-screen bg-page text-page-content font-sans pb-28 [background-image:conic-gradient(at_3px_3px,transparent_75%,#257b75_0)] [background-size:15px_15px]">

  <header class="sticky top-0 z-50 flex items-center gap-1 bg-surface ${RAISED} px-2 py-1 font-cube">
    <a href="#desk" class="flex items-center gap-2 px-2 font-cube-bold text-lg">${logo}<span class="max-sm:sr-only">Tilewright</span></a>
    <nav class="flex" aria-label="Menu bar">
      <div class="dropdown max-sm:static">
        <div tabindex="0" role="button" class="${menuButton}">File</div>
        <ul tabindex="-1" class="${menuList}">
          <li><a href="#canvas">New sprite <kbd class="kbd kbd-xs corner-full ml-auto">Ctrl N</kbd></a></li>
          <li><a href="#features">Open a tileset</a></li>
          <li><a href="#export">Export <kbd class="kbd kbd-xs corner-full ml-auto">Ctrl E</kbd></a></li>
          <li></li>
          <li><a href="#download">Download Tilewright</a></li>
        </ul>
      </div>
      <div class="dropdown max-sm:static">
        <div tabindex="0" role="button" class="${menuButton}">View</div>
        <ul tabindex="-1" class="${menuList}">
          <li class="menu-title">Windows</li>
          <li><a href="#canvas">Canvas</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#shortcuts">Shortcuts</a></li>
          <li><a href="#news">What's new</a></li>
          <li><a href="#reviews">Reviews</a></li>
        </ul>
      </div>
      <div class="dropdown max-sm:static">
        <div tabindex="0" role="button" class="${menuButton}">Help</div>
        <ul tabindex="-1" class="${menuList}">
          <li><a href="#shortcuts">Keyboard shortcuts <kbd class="kbd kbd-xs corner-full ml-auto">?</kbd></a></li>
          <li><a href="#news">Release notes</a></li>
          <li></li>
          <li><label for="tw-about">About Tilewright</label></li>
        </ul>
      </div>
    </nav>
    <p class="ml-auto hidden md:block px-3 text-sm text-muted">hero.tw, saved</p>
    <a href="#download" class="btn btn-xs btn-accent corner-full max-md:ml-auto mr-1">Get it</a>
  </header>

  <main id="desk" class="mx-auto max-w-[1280px] px-3 sm:px-6 pt-5 scroll-mt-16">

    <div class="group/desk relative grid gap-8 lg:block lg:h-[720px]">
      <nav class="flex justify-around lg:flex-col lg:justify-start gap-4 lg:absolute lg:left-0 lg:top-1" aria-label="Desktop">
        ${icon('folder', 'Features', '#features')}
        ${icon('picture', 'Export', '#export')}
        <div class="indicator"><span class="indicator-item notif notif-secondary font-cube text-[10px]">3.2</span>${icon('crate', 'Download', '#download')}</div>
        <label for="tw-about" class="group/ico grid justify-items-center gap-1 w-20 text-center font-cube text-xs leading-tight text-white cursor-pointer">${art('icon-book', 'size-10')}<span class="px-1 bg-neutral/70 group-hover/ico:bg-accent">Read me</span></label>
      </nav>

      ${win({
        id: 'welcome',
        title: 'Welcome',
        head: 'p',
        cls: 'lg:absolute lg:right-0 lg:top-0 lg:w-[43%] z-20',
        bodyCls: 'sm:p-6',
        body: `    <p class="font-cube text-sm text-error uppercase tracking-widest">Version 3.2 "Lantern" is out</p>
    <h1 class="font-display text-3xl sm:text-5xl lg:text-3xl xl:text-4xl leading-[0.95] mt-2">Draw one tile.<br />Watch a world repeat.</h1>
    <p class="mt-4 text-muted">A pixel-art editor that thinks in tiles: your sprite repeats, animates and lands in a test map while the pencil is still down.</p>
    <div class="mt-5 flex flex-wrap items-start gap-4">
      <a href="#download" class="btn lg:btn-sm xl:btn-md btn-accent corner-full btn-depth">Download 3.2</a>
      <a href="#features" class="btn lg:btn-sm xl:btn-md btn-surface corner-full btn-depth">Take the tour</a>
    </div>
    <p class="mt-3 font-cube text-xs text-muted">14 days free, then $24 once. Linux, macOS, Windows.</p>`,
      })}

      ${win({
        id: 'canvas',
        title: 'hero.tw : Canvas',
        cls: 'lg:absolute lg:left-[104px] lg:top-[44px] lg:w-[45%] z-10',
        bodyCls: 'p-3 flex flex-col lg:flex-row gap-3',
        body: `    <div class="flex lg:flex-col gap-1.5" role="radiogroup" aria-label="Tool">
          ${toolButtons}
    </div>
    <div class="flex-1 min-w-0">
      <div class="${SUNK} bg-[#fffaf0]">
        <div class="relative aspect-22/18 ${CHECKER} [background-size:calc(100%/11)_calc(100%/9)]">
          ${art('layer-back', 'absolute inset-0 size-full invisible group-has-[#tw-eye-back:checked]/desk:visible')}
          ${art('layer-shadow', 'absolute inset-0 size-full group-has-[#tw-eye-shadow:not(:checked)]/desk:invisible')}
          ${art('layer-glow', 'absolute inset-0 size-full group-has-[#tw-eye-glow:not(:checked)]/desk:invisible')}
          ${art('layer-char', 'absolute inset-0 size-full group-has-[#tw-eye-char:not(:checked)]/desk:invisible', 'A pixel-art lantern bearer with a teal hood and a coral cloak')}
          <div class="absolute inset-0 group-has-[#tw-grid:not(:checked)]/desk:hidden [background-image:linear-gradient(to_right,rgb(42_26_51/0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgb(42_26_51/0.16)_1px,transparent_1px)] [background-size:calc(100%/22)_calc(100%/18)]" aria-hidden="true"></div>
          <div class="absolute left-[68.18%] top-[55.56%] w-[22.73%] h-[33.33%] border-custom border-custom-selection" aria-hidden="true">
            <span class="absolute -top-5 left-0 px-1 bg-neutral text-neutral-content font-cube text-[10px] leading-4">5 x 6</span>
          </div>
          ${art('tool-pencil', 'absolute left-[27%] top-[4%] w-[9%] hidden group-has-[#tw-tool-pencil:checked]/desk:block')}
          ${art('tool-bucket', 'absolute left-[27%] top-[4%] w-[9%] hidden group-has-[#tw-tool-bucket:checked]/desk:block')}
          ${art('tool-eraser', 'absolute left-[27%] top-[4%] w-[9%] hidden group-has-[#tw-tool-eraser:checked]/desk:block')}
          ${art('tool-picker', 'absolute left-[27%] top-[4%] w-[9%] hidden group-has-[#tw-tool-picker:checked]/desk:block')}
          ${art('tool-select', 'absolute left-[27%] top-[4%] w-[9%] hidden group-has-[#tw-tool-select:checked]/desk:block')}
        </div>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-cube text-xs">
        <span class="hidden group-has-[#tw-tool-pencil:checked]/desk:inline">Pencil, 1 px</span>
        <span class="hidden group-has-[#tw-tool-bucket:checked]/desk:inline">Bucket, same color</span>
        <span class="hidden group-has-[#tw-tool-eraser:checked]/desk:inline">Eraser, 1 px</span>
        <span class="hidden group-has-[#tw-tool-picker:checked]/desk:inline">Picker, all layers</span>
        <span class="hidden group-has-[#tw-tool-select:checked]/desk:inline">Select, 5 x 6</span>
        <span class="text-muted">22 x 18</span>
        <span class="text-muted">2000%</span>
        <label class="ml-auto flex items-center gap-2 cursor-pointer"><input type="checkbox" id="tw-grid" class="checkbox checkbox-sm checkbox-primary corner-full" checked /> Grid</label>
      </div>
      <div class="mt-3 mx-1 border-custom border-custom-film bg-[#e8e4da] px-3 py-4 flex items-center gap-2">
        <ol class="flex-1 grid grid-cols-4 gap-2" aria-label="Frames of the walk">
          <li class="${CHECKER} [background-size:8px_8px] outline-[3px] outline-accent">${art('frame-1', 'w-full', 'Frame 1')}</li>
          <li class="${CHECKER} [background-size:8px_8px]">${art('frame-2', 'w-full', 'Frame 2')}</li>
          <li class="${CHECKER} [background-size:8px_8px]">${art('frame-3', 'w-full', 'Frame 3')}</li>
          <li class="${CHECKER} [background-size:8px_8px]">${art('frame-4', 'w-full', 'Frame 4')}</li>
        </ol>
        <p class="font-cube text-xs leading-tight text-center w-12">walk<br />8 fps</p>
      </div>
    </div>`,
      })}

      ${win({
        id: 'palette',
        title: 'Palette',
        cls: 'lg:absolute lg:left-[calc(45%+94px)] lg:top-[382px] lg:w-[21%] z-30',
        bodyCls: 'p-3',
        body: `    <div class="grid grid-cols-6 gap-1 p-1.5 bg-[#e9dcbd] ${SUNK}" role="radiogroup" aria-label="Color">
        ${swatchButtons}
    </div>
    <p class="mt-3 flex items-center gap-2 font-cube text-xs">
      <span class="relative size-8 shrink-0"><span class="absolute right-0 bottom-0 size-5 bg-[#fff3d6] outline-2 outline-neutral"></span><span class="absolute left-0 top-0 size-5 bg-[#e9573f] outline-2 outline-neutral"></span></span>
      Lantern-18, locked
    </p>`,
      })}

      ${win({
        id: 'layers',
        title: 'Layers',
        cls: 'lg:absolute lg:right-0 lg:top-[404px] lg:w-[25%] xl:w-[27%] z-20',
        bodyCls: 'p-3',
        body: `    <ul class="grid gap-1 p-1 bg-[#e9dcbd] ${SUNK} font-cube text-sm">
        ${layer('glow', 'Lantern glow', 'layer-glow', '60%')}
        ${layer('char', 'Character', 'layer-char', '100%', true, true)}
        ${layer('shadow', 'Ground shadow', 'layer-shadow', '35%')}
        ${layer('back', 'Backdrop: grass', 'layer-back', 'tile', false)}
    </ul>
    <label class="mt-3 flex items-center gap-3 font-cube text-xs" for="tw-opacity">Opacity
      <input id="tw-opacity" type="range" class="range range-sm range-primary corner-full flex-1 min-w-0" min="0" max="100" value="100" />
    </label>`,
      })}

      <div class="toast max-lg:bottom-20 lg:absolute lg:bottom-0 lg:left-0 lg:right-auto has-[#tw-toast:checked]:hidden" role="status">
        <div class="alert alert-success corner-full font-cube text-sm py-2">
          <span class="notif text-xs">ok</span>
          <p>Saved hero.tw</p>
          <label class="cursor-pointer px-1 font-cube-bold has-focus-visible:outline-2"><input type="checkbox" id="tw-toast" class="sr-only" aria-label="Dismiss" />x</label>
        </div>
      </div>
    </div>

    <div class="mt-14 lg:mt-12 grid lg:grid-cols-12 gap-x-8 gap-y-12 items-start">

      ${win({
        id: 'features',
        title: 'Features',
        cls: 'lg:col-span-7',
        bodyCls: 'p-3 lg:pr-14',
        body: `    <div class="tabs tabs-sm sm:tabs-md tabs-primary [--pix-background-color:#fffaf0] font-cube">
      <input type="radio" name="tw-feature" class="tab" aria-label="Tiles" checked />
      <div class="tab-content font-sans">
        <div class="grid sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 class="font-display text-2xl leading-none">Draw one, see nine</h3>
            <p class="mt-3 text-sm">In tile view the canvas repeats around itself, so a seam shows the moment you draw it. The autotile brush then builds the 47 corner pieces from the three you made.</p>
            <p class="mt-3 flex flex-wrap gap-2 font-cube text-xs"><span class="notif notif-primary">8, 16, 24, 32 px</span><span class="notif notif-secondary">autotile</span><span class="notif notif-accent">seam check</span></p>
          </div>
          <figure class="m-2 border-custom border-custom-brackets [--pix-frame-scale:1] bg-[#efe6fb] p-3">${art('tileset', 'w-full', 'A tileset of sixteen tiles: grass, flowers, water, bricks, a door, a roof')}</figure>
        </div>
      </div>
      <input type="radio" name="tw-feature" class="tab" aria-label="Frames" />
      <div class="tab-content font-sans">
        <div class="grid sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 class="font-display text-2xl leading-none">Onion skin you can read</h3>
            <p class="mt-3 text-sm">The frame before and the frame after show through, each in its own tint. Timing is per frame, and the loop plays in a corner while you draw.</p>
            <p class="mt-3 flex flex-wrap gap-2 font-cube text-xs"><span class="notif notif-primary">per-frame timing</span><span class="notif notif-secondary">loop preview</span></p>
          </div>
          <figure class="relative aspect-2/1 ${SUNK} ${CHECKER} [background-size:16px_16px] overflow-hidden">
            ${art('frame-2', 'absolute left-[2%] bottom-0 h-full opacity-25')}
            ${art('frame-3', 'absolute left-[20%] bottom-0 h-full opacity-50')}
            ${art('frame-1', 'absolute left-[38%] bottom-0 h-full', 'Three frames of the walk, the older ones fainter')}
          </figure>
        </div>
      </div>
      <input type="radio" name="tw-feature" class="tab" aria-label="Colors" />
      <div class="tab-content font-sans">
        <div class="grid sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 class="font-display text-2xl leading-none">Lock it, then swap it</h3>
            <p class="mt-3 text-sm">A locked palette keeps every pixel on its 18 colors. Swap a ramp and the whole tileset follows: day becomes night without redrawing a tile.</p>
            <p class="mt-3 font-cube text-xs text-muted">Click the ramp to try.</p>
          </div>
          <label class="swap swap-flip justify-self-center">
            <input type="checkbox" aria-label="Night ramp" />
            <span class="swap-on grid gap-1 font-cube text-xs text-center"><span class="flex ${SUNK} *:size-10 sm:*:size-12"><span class="bg-[#1b1430]"></span><span class="bg-[#2b2a5a]"></span><span class="bg-[#3b4f8f]"></span><span class="bg-[#5f86c7]"></span><span class="bg-[#b9d6f2]"></span></span>night ramp</span>
            <span class="swap-off grid gap-1 font-cube text-xs text-center"><span class="flex ${SUNK} *:size-10 sm:*:size-12"><span class="bg-[#3f7f3f]"></span><span class="bg-[#4f9a4a]"></span><span class="bg-[#6fb85a]"></span><span class="bg-[#f5b83d]"></span><span class="bg-[#fff3a8]"></span></span>day ramp</span>
          </label>
        </div>
      </div>
      <input type="radio" name="tw-feature" class="tab" aria-label="Maps" />
      <div class="tab-content font-sans">
        <div class="grid sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 class="font-display text-2xl leading-none">Test it where it lives</h3>
            <p class="mt-3 text-sm">Paint a scratch map with the tiles you are drawing. Change a tile and every copy on the map changes with it.</p>
            <p class="mt-3 flex flex-wrap gap-2 font-cube text-xs"><span class="notif notif-primary">3 layers</span><span class="notif notif-secondary">live update</span></p>
          </div>
          <figure class="${SUNK}">${art('map', 'w-full', 'A small map painted with the tileset: a house with a plum roof, a pond, a stone path')}</figure>
        </div>
      </div>
    </div>`,
      })}

      ${win({
        id: 'shortcuts',
        title: 'Shortcuts',
        cls: 'lg:col-span-5 lg:mt-16 lg:-ml-14 z-10',
        bodyCls: 'p-3',
        body: `    <div class="overflow-x-auto bg-[#fffaf0] ${SUNK}">
      <table class="table table-sm table-zebra table-primary font-cube">
        <thead><tr><th>Key</th><th>What it does</th></tr></thead>
        <tbody>
          ${shortcut(['B'], 'Pencil')}
          ${shortcut(['G'], 'Bucket')}
          ${shortcut(['E'], 'Eraser')}
          ${shortcut(['Alt'], 'Picker, while held')}
          ${shortcut(['X'], 'Swap the two colors')}
          ${shortcut(['Tab'], 'Tile view, on and off')}
          ${shortcut([',', '.'], 'Previous and next frame')}
          ${shortcut(['Space'], 'Play the loop')}
          ${shortcut(['Ctrl', 'Z'], 'Undo, 500 steps deep')}
        </tbody>
      </table>
    </div>`,
      })}

      ${win({
        id: 'news',
        title: "What's new",
        cls: 'lg:col-span-4 lg:mt-10',
        body: `    <ol class="timeline timeline-accent font-cube">
      <li class="opacity-60">
        <span class="timeline-time">Next</span>
        <p class="timeline-title">Pen tilt for dither brushes</p>
      </li>
      <li aria-current="true">
        <span class="timeline-time opacity-100">3.2 "Lantern" <span class="notif notif-accent text-xs">now</span></span>
        <p class="timeline-title">Autotile brush</p>
        <p class="font-sans text-sm">Paint a wall, get its 47 corners.</p>
      </li>
      <li>
        <span class="timeline-time">3.1</span>
        <p class="timeline-title">Onion skin in two tints</p>
      </li>
      <li>
        <span class="timeline-time">3.0</span>
        <p class="timeline-title">Tile view</p>
        <p class="font-sans text-sm">The canvas repeats while you draw.</p>
      </li>
      <li>
        <span class="timeline-time">2.6</span>
        <p class="timeline-title">Palette lock and ramp swap</p>
      </li>
    </ol>`,
      })}

      ${win({
        id: 'export',
        title: 'Export',
        cls: 'lg:col-span-8',
        body: `    <form class="grid md:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] gap-6 items-start" action="#">
      <fieldset class="fieldset fieldset-primary bg-[#fffaf0] ${SUNK}">
        <legend>Sheet</legend>
        <div class="grid gap-2" role="radiogroup" aria-label="Format">
          <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="tw-format" id="tw-fmt-png" class="radio radio-sm radio-primary" checked /> PNG sheet, frames in a row</label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="tw-format" id="tw-fmt-gif" class="radio radio-sm radio-primary" /> GIF, looping</label>
          <label class="flex items-center gap-3 cursor-pointer"><input type="radio" name="tw-format" id="tw-fmt-atlas" class="radio radio-sm radio-primary" /> Tile atlas with a JSON map</label>
        </div>
        <label class="fieldset-label" for="tw-scale">Scale</label>
        <input id="tw-scale" type="range" class="range range-sm range-accent corner-full" min="1" max="8" step="1" value="4" />
        <p class="flex justify-between font-cube text-xs text-muted" aria-hidden="true"><span>1x</span><span>2x</span><span>3x</span><span>4x</span><span>5x</span><span>6x</span><span>7x</span><span>8x</span></p>
        <label class="flex items-center gap-3 cursor-pointer"><input type="checkbox" class="checkbox checkbox-sm checkbox-primary corner-full" checked /> Trim the empty pixels around each frame</label>
        <label class="fieldset-label" for="tw-file">File name</label>
        <div class="join">
          <input id="tw-file" class="input input-sm corner-full flex-1 min-w-0" value="hero" />
          <button type="button" class="btn btn-sm btn-accent corner-full">Export</button>
        </div>
      </fieldset>
      <div class="grid gap-5">
        <figure class="mx-1 mt-1 border-custom border-custom-checker bg-white p-4">
          ${art('frame-1', `w-full ${CHECKER} [background-size:16px_16px]`, 'The sprite on a transparent background')}
          <figcaption class="mt-2 font-cube text-xs text-center">88 x 72, transparent</figcaption>
        </figure>
        <p class="mx-1 border-custom border-custom-terminal bg-[#06170c] text-[#3dff7e] font-cube-mono text-xs leading-relaxed px-4 py-3">
          &gt; export hero.tw<br />
          <span class="group-has-[#tw-fmt-gif:checked]/win:hidden group-has-[#tw-fmt-atlas:checked]/win:hidden">hero.png, 4 frames, 2 KB</span>
          <span class="hidden group-has-[#tw-fmt-gif:checked]/win:inline">hero.gif, 8 fps, 3 KB</span>
          <span class="hidden group-has-[#tw-fmt-atlas:checked]/win:inline">hero.png + hero.json</span><br />
          done in 12 ms
        </p>
      </div>
    </form>`,
      })}

      ${win({
        id: 'download',
        title: 'Download',
        cls: 'lg:col-span-7',
        body: `    <div class="grid sm:grid-cols-3 gap-4">
      <a href="#" class="btn btn-lg btn-accent corner-full btn-depth h-auto py-3 flex-col gap-0 leading-tight">Linux<span class="font-cube text-xs normal-case">.tar.gz, 31 MB</span></a>
      <a href="#" class="btn btn-lg btn-secondary corner-full btn-depth h-auto py-3 flex-col gap-0 leading-tight">macOS<span class="font-cube text-xs normal-case">.dmg, 38 MB</span></a>
      <a href="#" class="btn btn-lg btn-primary corner-full btn-depth h-auto py-3 flex-col gap-0 leading-tight">Windows<span class="font-cube text-xs normal-case">.zip, 34 MB</span></a>
    </div>
    <div class="mt-7 p-4 bg-[#fffaf0] ${SUNK}" role="status">
      <p class="flex items-center gap-3 font-cube text-sm"><span class="loading loading-sm text-primary" aria-hidden="true"></span> Installing Tilewright 3.2 <span class="ml-auto">68%</span></p>
      <progress class="progress progress-success corner-full w-full mt-2" value="68" max="100" aria-label="Installing"></progress>
      <p class="mt-2 font-cube text-xs text-muted">Unpacking 212 brushes <span class="loading-dots loading-sm" aria-hidden="true"></span></p>
    </div>
    <ol class="steps steps-primary steps-sm font-cube mt-6">
      <li class="step">Download</li>
      <li class="step" aria-current="step">Install</li>
      <li class="step">Pick a palette</li>
      <li class="step">First tile</li>
    </ol>
    <div class="mt-6 grid sm:grid-cols-2 gap-6">
      <div class="mx-1 border-custom border-custom-circuit [--pix-frame-scale:1] bg-[#0b2416] text-white font-cube text-sm px-4 py-3">
        <h3 class="text-[#7ee08a]">It runs on a toaster</h3>
        <p class="mt-1 leading-relaxed">2 cores, 1 GB of memory<br />90 MB on the disk<br />any screen from 1024 x 600</p>
      </div>
      <div class="mx-1 border-custom border-custom-sparkle bg-primary text-primary-content px-5 py-3">
        <h3 class="font-display text-xl">$24, once</h3>
        <p class="mt-1 text-sm">Every 3.x update included. The trial saves and exports like the full version.</p>
      </div>
    </div>`,
      })}

      ${win({
        id: 'reviews',
        title: 'Reviews',
        cls: 'lg:col-span-5 lg:mt-14',
        body: `    <div class="flex items-center gap-4">
      <p class="font-display text-5xl leading-none">4.8</p>
      <div>
        ${stars(5, '4.8 out of 5', 'rating-md')}
        <p class="mt-1 font-cube text-xs text-muted">2 113 ratings on the forum</p>
      </div>
    </div>
    <div class="mt-4 grid gap-3">
      ${review('chat-start', 'chat-[#fffaf0]', 'M', 'Mirela Voss', 'tile artist', 'The tile view sold me in a minute. I draw a wall, and the wall is already a room.', 5)}
      ${review('chat-end', 'chat-secondary', 'O', 'Oskar Brandl', 'solo developer', 'One click and my forest set was an atlas. The JSON loaded in my engine without a word.', 5)}
      ${review('chat-start', 'chat-[#fffaf0]', 'T', 'Tavi Okoro', 'hobbyist', 'I miss a symmetry tool. Everything else I stopped noticing, which is the point.', 4)}
    </div>
    <div class="divider font-cube text-xs">your turn</div>
    <div class="flex items-center justify-center gap-3 font-cube text-sm">Rate it
      <div class="rating rating-star rating-accent" role="radiogroup" aria-label="Your rating">
        <input type="radio" name="tw-rating" aria-label="1 star" />
        <input type="radio" name="tw-rating" aria-label="2 stars" />
        <input type="radio" name="tw-rating" aria-label="3 stars" />
        <input type="radio" name="tw-rating" aria-label="4 stars" checked />
        <input type="radio" name="tw-rating" aria-label="5 stars" />
      </div>
    </div>`,
      })}
    </div>

    <p class="mt-14 text-center font-cube text-xs text-white">Tilewright 3.2 "Lantern", made by four people and a cat. No pixels were smoothed.</p>
  </main>

  <nav class="dock dock-sm md:dock-md dock-[#e9dcbd] ${RAISED} [--pix-dock-slot:#4a3350] [--pix-dock-select:var(--color-secondary)] fixed bottom-3 left-1/2 -translate-x-1/2 z-40 shadow-[4px_4px_0_#1b5f5a] font-cube" aria-label="Taskbar">
    <a href="#canvas" aria-current="true">${art('tool-pencil', 'size-5')}<span class="dock-label">Draw</span></a>
    <a href="#features">${art('icon-folder', 'size-5')}<span class="dock-label">Tour</span></a>
    <a href="#shortcuts">${keycap}<span class="dock-label">Keys</span></a>
    <a href="#news">${star}<span class="dock-label">News</span></a>
    <a href="#export">${art('icon-picture', 'size-5')}<span class="dock-label">Sheet</span></a>
    <a href="#download">${art('icon-crate', 'size-5')}<span class="dock-label">Get</span></a>
    <a href="#reviews">${heart}<span class="dock-label">Stars</span></a>
  </nav>

  <input type="checkbox" id="tw-about" class="modal-toggle" aria-label="About Tilewright" />
  <div class="modal [--pix-modal-backdrop:rgb(27_95_90/0.55)]" role="dialog" aria-modal="true" aria-labelledby="tw-about-title">
    <div class="modal-box max-w-md p-0 bg-transparent">
      <div class="window window-primary corner-void corner-tl-[#a065a6] corner-br-[#3d1642] [--pix-background-color:var(--color-surface)] shadow-[8px_8px_0_#2a1a33]">
        <div class="window-bar">
          <h2 id="tw-about-title" class="window-title font-display normal-case text-base">About Tilewright</h2>
          <label for="tw-about" class="window-close bg-accent text-white" aria-label="Close"></label>
        </div>
        <div class="window-body text-center">
          ${art('frame-1', `mx-auto w-36 ${CHECKER} [background-size:16px_16px] ${SUNK}`, 'The lantern bearer, mascot of Tilewright')}
          <p class="mt-3 font-display text-2xl leading-none">Tilewright 3.2</p>
          <p class="font-cube text-sm text-muted">"Lantern", build 418</p>
          <blockquote class="mt-4 mx-1 border-custom border-custom-dialog bg-primary text-primary-content font-cube text-left px-5 py-4">A tile is a small promise that the world goes on past the edge.</blockquote>
          <p class="mt-4 text-sm">Made by four people and a cat, in a shared attic. Thank you to everyone who filed a bug with a drawing.</p>
          <div class="modal-action justify-center">
            <label for="tw-about" class="btn btn-sm btn-accent corner-full btn-depth">OK</label>
          </div>
        </div>
      </div>
    </div>
    <label class="modal-backdrop" for="tw-about">Close</label>
  </div>
</div>`,
};

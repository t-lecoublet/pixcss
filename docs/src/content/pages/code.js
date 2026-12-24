import { p, ex, note, table } from '../helpers';

export default {
  slug: 'code',
  title: 'Code',
  lead: `<p>A retro window for code samples, with a title bar and three dots.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`Put a <code>pre</code> inside an element with the <code>code</code> class. The title bar is drawn for you.`),
        ex(
          `<article class="code corner-full w-full max-w-lg">
  <pre><code>npm install pixcss</code></pre>
</article>`,
        ),
        p(`Remember that code shown in a page is text: write <code>&amp;lt;</code> for every <code>&lt;</code>.`),
        ex(
          `<article class="code corner-full w-full max-w-lg">
  <pre class="overflow-x-auto"><code>&lt;button class="btn btn-red-500 corner-full"&gt;
  Play
&lt;/button&gt;</code></pre>
</article>`,
        ),
      ],
    },
    {
      id: 'borders',
      title: 'Borders',
      items: [
        p(`<code>corner-full</code> draws the frame inside the window, <code>corner-void</code> outside. The frame is dark brown by default and follows <code>corner-{color}</code>.`),
        ex(
          `<article class="code corner-full w-64"><pre><code>corner-full</code></pre></article>
<article class="code corner-void w-64"><pre><code>corner-void</code></pre></article>
<article class="code corner-full corner-[#1e3a8a] w-64"><pre><code>corner-[#1e3a8a]</code></pre></article>`,
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`Two variables color the window: <code>--header-color</code> for the title bar and <code>--accent-color</code> for the background and the dots.`),
        ex(
          `<article class="code corner-full w-64 [--header-color:#2563eb] [--accent-color:#eff6ff] corner-[#1e3a8a]">
  <pre><code>blue</code></pre>
</article>
<article class="code corner-full w-64 [--header-color:#3c8527] [--accent-color:#f0fdf4] corner-[#14532d]">
  <pre><code>green</code></pre>
</article>
<article class="code corner-full w-64 [--header-color:#fbe68f] [--accent-color:#34101f] corner-[#fbe68f] text-[#fbeace]">
  <pre><code>dark</code></pre>
</article>`,
        ),
      ],
    },
    {
      id: 'header',
      title: 'Custom header',
      items: [
        p(`Add a <code>header</code> before the <code>pre</code> to replace the default title bar with your own content: a file name, a button.`),
        ex(
          `<article class="code corner-full w-full max-w-lg">
  <header>
    <span class="mr-auto pl-3 cube-font">style.css</span>
    <button class="btn btn-xs btn-[#f8ebd6] corner-full">Copy</button>
  </header>
  <pre><code>@import "tailwindcss";
@import "pixcss";</code></pre>
</article>`,
        ),
        note(`This component only draws the window. Syntax colors come from the highlighter of your choice, applied to the <code>code</code> element.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['code', 'base class, around a <code>pre</code>'],
            ['corner-full / corner-void', 'frame inside or outside'],
            ['corner-{color}', 'frame color, also the line under the title bar'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--header-color', '#e15f40', 'title bar'],
            ['--accent-color', '#f8ebd6', 'background, dots and header text'],
          ],
        ),
      ],
    },
  ],
};

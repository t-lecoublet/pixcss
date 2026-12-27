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
        p(`<code>corner-full</code> draws a closed frame, <code>corner-void</code> leaves its four corner pixels empty. The frame is a dark shade of the window color by default and follows <code>corner-{color}</code>.`),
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
        p(`<code>code-{color}</code> colors the whole window from one color: the title bar takes it, the background and the dots a pale shade of it, the frame a dark one. Without it the window is gray.`),
        ex(
          `<article class="code corner-full w-64"><pre><code>default</code></pre></article>
<article class="code code-[#e15f40] corner-full w-64"><pre><code>code-[#e15f40]</code></pre></article>
<article class="code code-sky-600 corner-full w-64"><pre><code>code-sky-600</code></pre></article>
<article class="code code-primary corner-full w-64"><pre><code>code-primary</code></pre></article>`,
        ),
        p(`Three variables set each part on its own: <code>--pix-code-header</code> for the title bar, <code>--pix-code-accent</code> for the background and the dots, <code>--pix-code-frame</code> for the border (or <code>corner-{color}</code>).`),
        ex(
          `<article class="code corner-full w-64 [--pix-code-header:#2563eb] [--pix-code-accent:#eff6ff] corner-[#1e3a8a]">
  <pre><code>blue</code></pre>
</article>
<article class="code corner-full w-64 [--pix-code-header:#3c8527] [--pix-code-accent:#f0fdf4] corner-[#14532d]">
  <pre><code>green</code></pre>
</article>
<article class="code corner-full w-64 [--pix-code-header:#fbe68f] [--pix-code-accent:#34101f] corner-[#fbe68f] text-[#fbeace]">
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
    <span class="mr-auto pl-3 font-cube">style.css</span>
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
            ['code-{color}', 'color of the window: title bar, pale background, dark frame'],
            ['corner-full / corner-void', 'frame with or without its corner pixels'],
            ['corner-{color}', 'frame color, also the line under the title bar'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-code-value', 'gray-600', 'color of the window, set by <code>code-{color}</code>'],
            ['--pix-code-header', 'the window color', 'title bar'],
            ['--pix-code-accent', '88% lighter', 'background, dots and header text'],
            ['--pix-code-frame', '55% darker', 'frame, and the line under the title bar'],
          ],
        ),
      ],
    },
  ],
};

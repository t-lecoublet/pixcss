import { p, ex, table } from '../helpers';

export default {
  slug: 'divider',
  title: 'Divider',
  lead: `<p>A line one pixel thick between two things, with or without a word
    in the middle.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>divider</code> draws a line on each side of its text. Empty, or on an <code>&lt;hr&gt;</code>, it is one plain line.`),
        ex(
          `<div class="w-full max-w-sm">
  <button class="btn btn-[#421220] corner-full w-full">Log in</button>
  <div class="divider">or</div>
  <button class="btn btn-outline btn-[#421220] corner-full w-full">Create an account</button>
  <hr class="divider" />
  <p class="text-sm text-center">Forgot your password?</p>
</div>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Position, dots and colors',
      items: [
        p(`<code>divider-start</code> and <code>divider-end</code> put the word at one end. <code>divider-dotted</code> draws one pixel out of two. The line takes the color of the text, fainter; <code>divider-{color}</code> gives it a plain color.`),
        ex(
          `<div class="w-full max-w-sm">
  <div class="divider divider-start">Chapter 1</div>
  <div class="divider divider-end divider-[#E15F40]">The end</div>
  <div class="divider divider-dotted">Dotted</div>
  <div class="divider divider-dotted divider-[#421220]"></div>
</div>`,
        ),
      ],
    },
    {
      id: 'vertical',
      title: 'Vertical',
      items: [
        p(`<code>divider-vertical</code> stands between two things that are side by side. It is as tall as the row.`),
        ex(
          `<div class="flex items-center h-20">
  <span>Level 12</span>
  <div class="divider divider-vertical"></div>
  <span>340 xp</span>
  <div class="divider divider-vertical divider-dotted divider-[#421220]">or</div>
  <span>3 lives</span>
</div>`,
        ),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['divider', 'the line'],
            ['divider-start / divider-end', 'the word at one end'],
            ['divider-dotted', 'one pixel out of two'],
            ['divider-vertical', 'between two things side by side'],
            ['divider-{color}', 'a plain color'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-divider-value', 'the text color', 'the color, set by <code>divider-{color}</code>'],
            ['--pix-divider-opacity', '0.35', 'how faint the line is (1 with <code>divider-{color}</code>)'],
            ['--pix-divider-pixel', '--pix-border-size', 'thickness of the line'],
            ['--pix-divider-margin', '1rem', 'room around it'],
          ],
        ),
      ],
    },
  ],
};

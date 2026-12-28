import { p, ex, note, table } from '../helpers';

export default {
  slug: 'rating',
  title: 'Rating',
  lead: `<p>A row of pixel hearts, or stars, to give or to show a score.
    No JavaScript: each one is a radio button.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>rating</code> wraps radio buttons of the same <code>name</code>. The checked one fills itself and all those before it; under the pointer, the row shows what a click would give. Give each one an <code>aria-label</code>.`),
        ex(
          `<div class="rating" role="radiogroup" aria-label="Difficulty">
  <input type="radio" name="rating-level" aria-label="1 heart" />
  <input type="radio" name="rating-level" aria-label="2 hearts" />
  <input type="radio" name="rating-level" aria-label="3 hearts" checked />
  <input type="radio" name="rating-level" aria-label="4 hearts" />
  <input type="radio" name="rating-level" aria-label="5 hearts" />
</div>`,
        ),
      ],
    },
    {
      id: 'looks',
      title: 'Stars, sizes and colors',
      items: [
        p(`<code>rating-star</code> changes the shape. One pixel of the shape is 3px: <code>rating-sm</code> makes it 2px, <code>rating-lg</code> 4px, and <code>--pix-rating-pixel</code> any size. <code>rating-{color}</code> is the color; an empty one is the same color, fainter.`),
        ex(
          `<div class="rating rating-star rating-[#E15F40] rating-lg" role="radiogroup" aria-label="Stars">
  <input type="radio" name="rating-stars" aria-label="1 star" />
  <input type="radio" name="rating-stars" aria-label="2 stars" />
  <input type="radio" name="rating-stars" aria-label="3 stars" />
  <input type="radio" name="rating-stars" aria-label="4 stars" checked />
  <input type="radio" name="rating-stars" aria-label="5 stars" />
</div>
<div class="rating rating-sm rating-[#3c8527]" role="radiogroup" aria-label="Small hearts">
  <input type="radio" name="rating-small" aria-label="1" checked />
  <input type="radio" name="rating-small" aria-label="2" />
  <input type="radio" name="rating-small" aria-label="3" />
</div>
<div class="rating rating-[#421220] [--pix-rating-pixel:6px]" role="radiogroup" aria-label="Big hearts">
  <input type="radio" name="rating-big" aria-label="1" />
  <input type="radio" name="rating-big" aria-label="2" checked />
  <input type="radio" name="rating-big" aria-label="3" />
</div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'zero',
      title: 'Back to zero',
      items: [
        p(`A radio button cannot be unchecked. To allow "none", start with one that has no heart: <code>rating-hidden</code>. It takes a little room at the start of the row and stays reachable with the keyboard.`),
        ex(
          `<div class="rating rating-star rating-[#421220]" role="radiogroup" aria-label="Your note">
  <input type="radio" name="rating-zero" class="rating-hidden" aria-label="No star" checked />
  <input type="radio" name="rating-zero" aria-label="1 star" />
  <input type="radio" name="rating-zero" aria-label="2 stars" />
  <input type="radio" name="rating-zero" aria-label="3 stars" />
</div>`,
        ),
      ],
    },
    {
      id: 'static',
      title: 'Showing a score',
      items: [
        p(`To show a score that cannot be changed, no form is needed: any child of a <code>rating</code> is a heart, full with <code>rating-on</code>. It makes a good life bar.`),
        ex(
          `<div class="rating" role="img" aria-label="3 lives out of 5">
  <span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span></span><span></span>
</div>
<div class="rating rating-star rating-sm rating-[#421220]" role="img" aria-label="4 out of 5">
  <span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span class="rating-on"></span><span></span>
</div>`,
          { stage: 'flex-col' },
        ),
        note(`The focus ring goes around the whole row: a ring around one heart would be cut to its shape.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['rating', 'the row'],
            ['rating-star', 'stars'],
            ['rating-sm / rating-md / rating-lg', 'one pixel of the shape: 2px, 3px, 4px'],
            ['rating-{color}', 'the color'],
            ['rating-on', 'on a child that is not a radio button: full'],
            ['rating-hidden', 'on the first radio button: the value "none", without a heart'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-rating-value', 'red-500', 'the color, set by <code>rating-{color}</code>'],
            ['--pix-rating-empty', 'the color, 28%', 'an empty heart'],
            ['--pix-rating-pixel', '--pix-border-size', 'one pixel of the shape'],
            ['--pix-rating-shape', 'a heart', 'the shape: an SVG in a <code>url()</code>, used as a mask. <code>rating-star</code> sets another one'],
            ['--pix-rating-columns / --pix-rating-rows', '9 / 8', 'width and height of the shape, in pixels of the drawing'],
          ],
        ),
      ],
    },
  ],
};

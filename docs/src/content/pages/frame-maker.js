import { p, note, list, table, frameMaker } from '../helpers';

export default {
  slug: 'frame-maker',
  title: 'Frame maker',
  lead: `<p>Turn a small pixel-art picture into a frame: place four cut lines, try
    the result on a panel, copy the CSS. Everything happens in your browser, the
    picture is not sent anywhere.</p>`,
  sections: [
    {
      id: 'tool',
      title: 'The tool',
      items: [frameMaker()],
    },
    {
      id: 'picture',
      title: 'The picture to start from',
      items: [
        p(`Draw or generate a hollow frame: four bars around an empty, transparent middle. The picture is cut in nine pieces: four corners that never change size, four edges that stretch or repeat when the panel grows, and a middle that is not drawn.`),
        list([
          `<strong>A PNG with a transparent background.</strong> The empty margins around the frame are removed for you.`,
          `<strong>One picture pixel for one pixel of the drawing.</strong> Pixel art saved 4 or 8 times bigger is detected and brought back. If the guess is wrong, change it under the picture.`,
          `<strong>Small.</strong> 256 pixels a side at most, and 24 to 96 is the usual size. The picture is embedded in your CSS, color by color: a frame with few colors and plain edges weighs 1 KB, a detailed one 10 KB or more.`,
          `<strong>Few stray pixels.</strong> A pixel-art generator often leaves gray pixels where it removed the background. Clean them in your editor first.`,
        ]),
      ],
    },
    {
      id: 'cutting',
      title: 'Cutting well',
      items: [
        p(`The four lines decide everything. Put them so that each corner holds its whole ornament, then look at what is left between them: that piece is the edge.`),
        table(
          ['Setting', 'What it does', 'Use it when'],
          [
            ['Corners: as drawn', 'the four corners of the picture are kept', 'the frame is meant to be different on each side'],
            ['Corners: left half mirrored', 'the two left corners and the left edge are copied on the right', 'the picture is almost symmetric, with small differences you do not want'],
            ['Corners: one corner, four times', 'the top left corner and its two edges are copied everywhere', 'you want a perfectly regular frame and the smallest picture'],
            ['Edges: as drawn', 'the piece between the lines is the edge', 'the edge is a pattern that already repeats: move the lines until it joins itself'],
            ['Edges: mirrored', 'the piece is followed by its mirror', 'the edge has a texture (wood, stone) that does not repeat: mirrored, it never shows a seam'],
            ['Edges: one line', 'only the most common line of the piece is kept', 'the edge is plain: the picture becomes tiny and stretches cleanly'],
          ],
          { plain: true },
        ),
        p(`Then choose what happens when the panel grows. <code>round</code> repeats the edge a whole number of times, and stretches it a little to fit. <code>repeat</code> never stretches it but can cut it at the corners. <code>stretch</code> pulls one copy over the whole side: right for a plain edge, wrong for a pattern.`),
        note(`A corner cannot be smaller than what it holds. A panel narrower than its two corners squeezes them: the tool shows the frame on a small square so you can see it happen.`),
      ],
    },
    {
      id: 'using',
      title: 'Using the CSS',
      items: [
        p(`With PIX CSS, paste the <code>@utility</code> block in your stylesheet, after the import of the library. Your frame then works like the ones of the <a href="/docs/frames">Frames</a> page: <code>border-custom</code>, then <code>border-custom-</code> and its name. It follows <code>--pix-frame-scale</code>.`),
        p(`Without PIX CSS, choose "plain CSS": one class that draws the frame on any element, with its sizes written in pixels.`),
        note(`The frame sticks out of the element by its thickness, minus the pixels that cover the panel. That part is not counted in the layout: leave a margin around the element.`),
      ],
    },
  ],
};

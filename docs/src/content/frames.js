/*
 * The frames of the library, for the explorer of /docs/frames.
 * Every class is written in full so Tailwind finds it when it scans this file.
 *
 *   kind   simple (lines and plain bars), soft (flat shapes, a few colors) or detailed (illustrated)
 *   frame  the class of the frame
 *   about  what it looks like
 *   kb     weight of the frame in the stylesheet
 *   fill   background of the panel behind the frame (optional)
 *   small  what makes the frame fit a small square: one screen pixel per pixel
 *          for the pixel-art frames, a thinner image for the three others
 *   fixed  true when the frame does not follow --pix-frame-scale
 */
const one = '[--pix-frame-scale:1]';

export const frames = [
  { name: 'golden', kind: 'simple', frame: 'border-custom-golden', about: 'gold ornament', kb: 1, small: 'before:border-image-width-[30px] before:border-image-outset-[6px]', fixed: true },
  { name: 'diamonds', kind: 'simple', frame: 'border-custom-diamonds', about: 'thin grey line with a diamond knot in each corner', kb: 1, small: 'before:border-image-width-[32px]', fixed: true },
  { name: 'planks', kind: 'simple', frame: 'border-custom-planks', about: 'crossed wooden planks', kb: 4, small: 'before:border-image-width-[30px] before:border-image-outset-[6px]', fixed: true },
  // line ornaments: a thin line and a small motif in each corner
  { name: 'cross', kind: 'simple', frame: 'border-custom-cross', about: 'two lines that cross and run past each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'loop', kind: 'simple', frame: 'border-custom-loop', about: 'the line makes a square loop round each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'rhomb', kind: 'simple', frame: 'border-custom-rhomb', about: 'a lozenge on each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'ring', kind: 'simple', frame: 'border-custom-ring', about: 'a ring on each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'sparkle', kind: 'simple', frame: 'border-custom-sparkle', about: 'a four-point star on each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'lattice', kind: 'simple', frame: 'border-custom-lattice', about: 'double line woven into a grid at each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'knot', kind: 'simple', frame: 'border-custom-knot', about: 'two woven squares on each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'fret', kind: 'simple', frame: 'border-custom-fret', about: 'the line winds into a square spiral in each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'notch', kind: 'simple', frame: 'border-custom-notch', about: 'inner rule with a square notch and a small cross in each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'arc', kind: 'simple', frame: 'border-custom-arc', about: 'inner rule with a scooped corner and a small cross in it', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'steps', kind: 'simple', frame: 'border-custom-steps', about: 'double inner rule with stepped corners', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'greek', kind: 'simple', frame: 'border-custom-greek', about: 'Greek key with a square in each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'beads', kind: 'simple', frame: 'border-custom-beads', about: 'a line threaded with small lozenges', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'zigzag', kind: 'simple', frame: 'border-custom-zigzag', about: 'zigzag line with a block in each corner', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'wood', kind: 'detailed', frame: 'border-custom-wood', about: 'wooden planks with an iron nail in each corner', kb: 8, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'parchment', kind: 'detailed', frame: 'border-custom-parchment', about: 'torn parchment, the thinnest', kb: 10, fill: 'bg-[#f1dfb5]', small: one },
  { name: 'stone', kind: 'detailed', frame: 'border-custom-stone', about: 'carved stone blocks', kb: 16, fill: 'bg-[#d9d4c7]', small: one },
  { name: 'vines', kind: 'detailed', frame: 'border-custom-vines', about: 'vines and pink flowers', kb: 28, fill: 'bg-[#e6efd2]', small: one },
  { name: 'olive', kind: 'soft', frame: 'border-custom-olive', about: 'retro olive green, plain edges', kb: 3, fill: 'bg-[#e9e6c4]', small: one },
  { name: 'pastel', kind: 'soft', frame: 'border-custom-pastel', about: 'pastel pink and mint with hearts, plain edges', kb: 7, fill: 'bg-[#fff3f6]', small: one },
  { name: 'ice', kind: 'detailed', frame: 'border-custom-ice', about: 'ice with icicles on the top edge', kb: 13, fill: 'bg-[#e4f4fb]', small: one },
  { name: 'glass', kind: 'simple', frame: 'border-custom-glass', about: 'thin glass pane', kb: 1, fill: 'bg-white/40', small: one },
  { name: 'blue', kind: 'soft', frame: 'border-custom-blue', about: 'thin blue metal bars with a block in each corner', kb: 2, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'navy', kind: 'simple', frame: 'border-custom-navy', about: 'plain navy blue', kb: 1, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'cobalt', kind: 'simple', frame: 'border-custom-cobalt', about: 'plain cobalt blue', kb: 1, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'azure', kind: 'soft', frame: 'border-custom-azure', about: 'light blue tube with rounded corners', kb: 3, fill: 'bg-[#eef9fe]', small: one },
  { name: 'rivet', kind: 'soft', frame: 'border-custom-rivet', about: 'light blue bars with a riveted bracket in each corner', kb: 4, fill: 'bg-[#eef9fe]', small: one },
  { name: 'bolt', kind: 'soft', frame: 'border-custom-bolt', about: 'light blue bars with a bolted plate in each corner', kb: 5, fill: 'bg-[#eef9fe]', small: one },
  { name: 'royal', kind: 'detailed', frame: 'border-custom-royal', about: 'purple and gold', kb: 14, fill: 'bg-[#2a1f4a] text-white', small: one },
  { name: 'gothic', kind: 'detailed', frame: 'border-custom-gothic', about: 'dark iron and skulls', kb: 21, fill: 'bg-[#221a26] text-white', small: one },
  { name: 'lava', kind: 'detailed', frame: 'border-custom-lava', about: 'dark rock and lava', kb: 15, fill: 'bg-[#2b1512] text-white', small: one },
  { name: 'timber', kind: 'detailed', frame: 'border-custom-timber', about: 'crossed planks with a nail in each corner', kb: 7, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'chest', kind: 'soft', frame: 'border-custom-chest', about: 'light wood with iron corner brackets', kb: 3, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'studs', kind: 'soft', frame: 'border-custom-studs', about: 'thin wood with nails all around', kb: 2, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'hull', kind: 'detailed', frame: 'border-custom-hull', about: 'dark ship planks with iron nails, mitred corners', kb: 5, fill: 'bg-[#e9dcc6]', small: one },
  { name: 'bamboo', kind: 'detailed', frame: 'border-custom-bamboo', about: 'green bamboo canes tied in a cross', kb: 8, fill: 'bg-[#eef3d6]', small: one },
  { name: 'rope', kind: 'detailed', frame: 'border-custom-rope', about: 'twisted rope with a knot in each corner', kb: 9, fill: 'bg-[#f6ead2]', small: one },
  { name: 'straw', kind: 'detailed', frame: 'border-custom-straw', about: 'tied bundle of straw', kb: 11, fill: 'bg-[#fbf0c9]', small: one },
  { name: 'sunflower', kind: 'detailed', frame: 'border-custom-sunflower', about: 'wooden bars with a sunflower in each corner', kb: 10, fill: 'bg-[#fdf3c4]', small: one },
  { name: 'carrot', kind: 'detailed', frame: 'border-custom-carrot', about: 'carrot tops above, carrots below; at least 77 pixels wide at scale 1', kb: 12, fill: 'bg-[#fdf0d5]', small: one },
  { name: 'leaves', kind: 'detailed', frame: 'border-custom-leaves', about: 'thin jade bars with leaves in each corner', kb: 9, fill: 'bg-[#e2f6ec]', small: one },
  { name: 'jade', kind: 'soft', frame: 'border-custom-jade', about: 'veined jade with a gold stud in each corner', kb: 5, fill: 'bg-[#e2f6ec]', small: one },
  { name: 'moss', kind: 'soft', frame: 'border-custom-moss', about: 'stone with moss in the corners', kb: 4, fill: 'bg-[#e3e8d8]', small: one },
  { name: 'carved', kind: 'detailed', frame: 'border-custom-carved', about: 'dark carved stone', kb: 6, fill: 'bg-[#d5d7dc]', small: one },
  { name: 'chain', kind: 'detailed', frame: 'border-custom-chain', about: 'iron chain', kb: 5, fill: 'bg-[#dcdde2]', small: one },
  { name: 'spikes', kind: 'detailed', frame: 'border-custom-spikes', about: 'iron band with spikes pointing out', kb: 7, fill: 'bg-[#d9d6d0]', small: one },
  { name: 'steel', kind: 'soft', frame: 'border-custom-steel', about: 'dark steel with an orange light in each corner', kb: 4, fill: 'bg-[#e0e1e6]', small: one },
  { name: 'plate', kind: 'soft', frame: 'border-custom-plate', about: 'riveted metal plate', kb: 3, fill: 'bg-[#eceded]', small: one },
  { name: 'pipes', kind: 'detailed', frame: 'border-custom-pipes', about: 'teal coolant pipes with brass valves', kb: 9, fill: 'bg-[#dff3f1]', small: one },
  { name: 'neon', kind: 'soft', frame: 'border-custom-neon', about: 'glowing cyan tube', kb: 4, fill: 'bg-[#0e1b2c] text-white', small: one },
  { name: 'hazard', kind: 'soft', frame: 'border-custom-hazard', about: 'yellow and black warning stripes', kb: 5, fill: 'bg-[#2a2c33] text-white', small: one },
  { name: 'bones', kind: 'detailed', frame: 'border-custom-bones', about: 'bones with a skull in each corner', kb: 6, fill: 'bg-[#2a2530] text-white', small: one },
  { name: 'cobweb', kind: 'detailed', frame: 'border-custom-cobweb', about: 'dark beam with a cobweb in each corner', kb: 10, fill: 'bg-[#2b2422] text-white', small: one },
  { name: 'map', kind: 'detailed', frame: 'border-custom-map', about: 'wooden frame with a torn treasure map on its right side; at least 61 by 60 pixels at scale 1', kb: 10, fill: 'bg-[#f4e3c1]', small: one + ' -translate-x-[9px]' },
  { name: 'coins', kind: 'soft', frame: 'border-custom-coins', about: 'wooden bars with a pile of gold coins in each corner', kb: 4, fill: 'bg-[#f6e7c8]', small: one },
  { name: 'bevel', kind: 'soft', frame: 'border-custom-bevel', about: 'bevelled gold', kb: 2, fill: 'bg-[#fff6d6]', small: one },
  { name: 'lacquer', kind: 'soft', frame: 'border-custom-lacquer', about: 'dark red lacquer with gold corner brackets', kb: 2, fill: 'bg-[#f8e6e2]', small: one },
  { name: 'crimson', kind: 'soft', frame: 'border-custom-crimson', about: 'red lacquer with a light inner line', kb: 2, fill: 'bg-[#fbe9e4]', small: one },
  { name: 'crystal', kind: 'soft', frame: 'border-custom-crystal', about: 'purple crystal with spikes pointing out', kb: 2, fill: 'bg-[#efe6fb]', small: one },
  { name: 'brackets', kind: 'simple', frame: 'border-custom-brackets', about: 'four purple corner brackets, no edges', kb: 2, fill: 'bg-[#efe6fb]', small: one },
  { name: 'candy', kind: 'soft', frame: 'border-custom-candy', about: 'pink candy, darker corners', kb: 4, fill: 'bg-[#ffeaf3]', small: one },
  // small frames drawn pixel by pixel: a few colors, a few pixels thick
  { name: 'brick', kind: 'soft', frame: 'border-custom-brick', about: 'red brick wall', kb: 2, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'stitch', kind: 'soft', frame: 'border-custom-stitch', about: 'leather strap with a stitched thread', kb: 1, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'checker', kind: 'soft', frame: 'border-custom-checker', about: 'black and white checkered flag', kb: 1, fill: 'bg-white', small: one },
  { name: 'film', kind: 'soft', frame: 'border-custom-film', about: 'film strip, the box shows through the holes', kb: 1, fill: 'bg-[#e8e4da]', small: one },
  { name: 'stamp', kind: 'soft', frame: 'border-custom-stamp', about: 'postage stamp with a perforated edge, for a cream box', kb: 1, fill: 'bg-[#fbf5e6]', small: one },
  { name: 'hearts', kind: 'soft', frame: 'border-custom-hearts', about: 'a row of hearts, like a life bar', kb: 3, fill: 'bg-[#ffe9ec]', small: one },
  { name: 'dialog', kind: 'simple', frame: 'border-custom-dialog', about: 'white line of a role-playing game text box', kb: 1, fill: 'bg-[#24348f] text-white', small: one },
  { name: 'terminal', kind: 'simple', frame: 'border-custom-terminal', about: 'green double line of a text terminal', kb: 1, fill: 'bg-[#06170c] text-[#3dff7e]', small: one },
  { name: 'selection', kind: 'simple', frame: 'border-custom-selection', about: 'black and white dashes of a selection tool, one pixel thick', kb: 1, fill: 'bg-white/40', small: one },
  { name: 'circuit', kind: 'soft', frame: 'border-custom-circuit', about: 'printed circuit with a solder pad in each corner', kb: 1, fill: 'bg-[#0b2416] text-white', small: one },
  { name: 'slime', kind: 'soft', frame: 'border-custom-slime', about: 'green slime dripping from the top edge', kb: 1, fill: 'bg-[#1f2937] text-white', small: one },
  { name: 'cloud', kind: 'soft', frame: 'border-custom-cloud', about: 'puffy cloud, for a white box', kb: 2, fill: 'bg-white', small: one },
];

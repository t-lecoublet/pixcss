/*
 * The frames of the library, for the explorer of /docs/frames.
 * Every class is written in full so Tailwind finds it when it scans this file.
 *
 *   frame  the class of the frame
 *   about  what it looks like
 *   kb     weight of the frame in the stylesheet
 *   fill   background of the panel behind the frame (optional)
 *   small  what makes the frame fit a small square: one screen pixel per pixel
 *          for the pixel-art frames, a thinner image for the two others
 *   fixed  true when the frame does not follow --pix-frame-scale
 */
const one = '[--pix-frame-scale:1]';

export const frames = [
  { name: 'golden', frame: 'border-custom-golden', about: 'gold ornament', kb: 1, small: 'before:border-image-width-[30px] before:border-image-outset-[6px]', fixed: true },
  { name: 'planks', frame: 'border-custom-planks', about: 'crossed wooden planks', kb: 4, small: 'before:border-image-width-[30px] before:border-image-outset-[6px]', fixed: true },
  { name: 'wood', frame: 'border-custom-wood', about: 'wooden planks with an iron nail in each corner', kb: 8, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'parchment', frame: 'border-custom-parchment', about: 'torn parchment, the thinnest', kb: 10, fill: 'bg-[#f1dfb5]', small: one },
  { name: 'stone', frame: 'border-custom-stone', about: 'carved stone blocks', kb: 16, fill: 'bg-[#d9d4c7]', small: one },
  { name: 'vines', frame: 'border-custom-vines', about: 'vines and pink flowers', kb: 28, fill: 'bg-[#e6efd2]', small: one },
  { name: 'olive', frame: 'border-custom-olive', about: 'retro olive green, plain edges', kb: 3, fill: 'bg-[#e9e6c4]', small: one },
  { name: 'pastel', frame: 'border-custom-pastel', about: 'pastel pink and mint with hearts, plain edges', kb: 7, fill: 'bg-[#fff3f6]', small: one },
  { name: 'ice', frame: 'border-custom-ice', about: 'ice with icicles on the top edge', kb: 13, fill: 'bg-[#e4f4fb]', small: one },
  { name: 'glass', frame: 'border-custom-glass', about: 'thin glass pane', kb: 1, fill: 'bg-white/40', small: one },
  { name: 'blue', frame: 'border-custom-blue', about: 'thin blue metal bars with a block in each corner', kb: 2, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'navy', frame: 'border-custom-navy', about: 'plain navy blue', kb: 1, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'cobalt', frame: 'border-custom-cobalt', about: 'plain cobalt blue', kb: 1, fill: 'bg-[#dfe8f7]', small: one },
  { name: 'azure', frame: 'border-custom-azure', about: 'light blue tube with rounded corners', kb: 3, fill: 'bg-[#eef9fe]', small: one },
  { name: 'rivet', frame: 'border-custom-rivet', about: 'light blue bars with a riveted bracket in each corner', kb: 4, fill: 'bg-[#eef9fe]', small: one },
  { name: 'bolt', frame: 'border-custom-bolt', about: 'light blue bars with a bolted plate in each corner', kb: 5, fill: 'bg-[#eef9fe]', small: one },
  { name: 'royal', frame: 'border-custom-royal', about: 'purple and gold', kb: 14, fill: 'bg-[#2a1f4a] text-white', small: one },
  { name: 'gothic', frame: 'border-custom-gothic', about: 'dark iron and skulls', kb: 21, fill: 'bg-[#221a26] text-white', small: one },
  { name: 'lava', frame: 'border-custom-lava', about: 'dark rock and lava', kb: 15, fill: 'bg-[#2b1512] text-white', small: one },
  { name: 'timber', frame: 'border-custom-timber', about: 'crossed planks with a nail in each corner', kb: 7, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'chest', frame: 'border-custom-chest', about: 'light wood with iron corner brackets', kb: 3, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'studs', frame: 'border-custom-studs', about: 'thin wood with nails all around', kb: 2, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'hull', frame: 'border-custom-hull', about: 'dark ship planks with iron nails, mitred corners', kb: 5, fill: 'bg-[#e9dcc6]', small: one },
  { name: 'bamboo', frame: 'border-custom-bamboo', about: 'green bamboo canes tied in a cross', kb: 8, fill: 'bg-[#eef3d6]', small: one },
  { name: 'rope', frame: 'border-custom-rope', about: 'twisted rope with a knot in each corner', kb: 9, fill: 'bg-[#f6ead2]', small: one },
  { name: 'straw', frame: 'border-custom-straw', about: 'tied bundle of straw', kb: 11, fill: 'bg-[#fbf0c9]', small: one },
  { name: 'sunflower', frame: 'border-custom-sunflower', about: 'wooden bars with a sunflower in each corner', kb: 10, fill: 'bg-[#fdf3c4]', small: one },
  { name: 'carrot', frame: 'border-custom-carrot', about: 'carrot tops above, carrots below; at least 77 pixels wide at scale 1', kb: 12, fill: 'bg-[#fdf0d5]', small: one },
  { name: 'leaves', frame: 'border-custom-leaves', about: 'thin jade bars with leaves in each corner', kb: 9, fill: 'bg-[#e2f6ec]', small: one },
  { name: 'jade', frame: 'border-custom-jade', about: 'veined jade with a gold stud in each corner', kb: 5, fill: 'bg-[#e2f6ec]', small: one },
  { name: 'moss', frame: 'border-custom-moss', about: 'stone with moss in the corners', kb: 4, fill: 'bg-[#e3e8d8]', small: one },
  { name: 'carved', frame: 'border-custom-carved', about: 'dark carved stone', kb: 6, fill: 'bg-[#d5d7dc]', small: one },
  { name: 'chain', frame: 'border-custom-chain', about: 'iron chain', kb: 5, fill: 'bg-[#dcdde2]', small: one },
  { name: 'spikes', frame: 'border-custom-spikes', about: 'iron band with spikes pointing out', kb: 7, fill: 'bg-[#d9d6d0]', small: one },
  { name: 'steel', frame: 'border-custom-steel', about: 'dark steel with an orange light in each corner', kb: 4, fill: 'bg-[#e0e1e6]', small: one },
  { name: 'plate', frame: 'border-custom-plate', about: 'riveted metal plate', kb: 3, fill: 'bg-[#eceded]', small: one },
  { name: 'pipes', frame: 'border-custom-pipes', about: 'teal coolant pipes with brass valves', kb: 9, fill: 'bg-[#dff3f1]', small: one },
  { name: 'neon', frame: 'border-custom-neon', about: 'glowing cyan tube', kb: 4, fill: 'bg-[#0e1b2c] text-white', small: one },
  { name: 'hazard', frame: 'border-custom-hazard', about: 'yellow and black warning stripes', kb: 5, fill: 'bg-[#2a2c33] text-white', small: one },
  { name: 'bones', frame: 'border-custom-bones', about: 'bones with a skull in each corner', kb: 6, fill: 'bg-[#2a2530] text-white', small: one },
  { name: 'cobweb', frame: 'border-custom-cobweb', about: 'dark beam with a cobweb in each corner', kb: 10, fill: 'bg-[#2b2422] text-white', small: one },
  { name: 'map', frame: 'border-custom-map', about: 'wooden frame with a torn treasure map on its right side; at least 61 by 60 pixels at scale 1', kb: 10, fill: 'bg-[#f4e3c1]', small: one },
  { name: 'coins', frame: 'border-custom-coins', about: 'wooden bars with a pile of gold coins in each corner', kb: 4, fill: 'bg-[#f6e7c8]', small: one },
  { name: 'bevel', frame: 'border-custom-bevel', about: 'bevelled gold', kb: 2, fill: 'bg-[#fff6d6]', small: one },
  { name: 'lacquer', frame: 'border-custom-lacquer', about: 'dark red lacquer with gold corner brackets', kb: 2, fill: 'bg-[#f8e6e2]', small: one },
  { name: 'crimson', frame: 'border-custom-crimson', about: 'red lacquer with a light inner line', kb: 2, fill: 'bg-[#fbe9e4]', small: one },
  { name: 'crystal', frame: 'border-custom-crystal', about: 'purple crystal with spikes pointing out', kb: 2, fill: 'bg-[#efe6fb]', small: one },
  { name: 'brackets', frame: 'border-custom-brackets', about: 'four purple corner brackets, no edges', kb: 2, fill: 'bg-[#efe6fb]', small: one },
  { name: 'candy', frame: 'border-custom-candy', about: 'pink candy, darker corners', kb: 4, fill: 'bg-[#ffeaf3]', small: one },
];

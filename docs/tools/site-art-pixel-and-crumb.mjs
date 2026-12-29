// The pictures added to the Pixel & Crumb example site: what the counter was
// missing (a rye loaf, a brioche, the drinks), a basket for the order button
// and the round faces of the baker and of three neighbors.
//
//   node tools/site-art-pixel-and-crumb.mjs
import { sprite, recolor, write } from './site-art-kit.mjs';

const K = '#4a2c1a';

const rye = sprite([
  '................',
  '................',
  '................',
  '....kkkkkkkk....',
  '..kkrrrrrrrrkk..',
  '.krrsrrlrrsrrrk.',
  '.krrrlrrrlrrsrk.',
  'krrsrrrlrrrlrrrk',
  'krrrrlrrrsrrrlrk',
  'kdrrsrrrlrrrsrdk',
  '.kddrrrrrrrrddk.',
  '.kkddddddddddkk.',
  '...kkkkkkkkkk...',
  '................',
  '................',
  '................',
], { k: K, r: '#8a5a34', d: '#6b4326', l: '#c79a6b', s: '#f4e3c1' });

const brioche = sprite([
  '................',
  '................',
  '......kkkk......',
  '.....kggggk.....',
  '....kgghhggk....',
  '...kkggggggkk...',
  '..kggkkkkkkggk..',
  '.kgghggggggghgk.',
  '.kggggggggggggk.',
  '.kdggggggggggdk.',
  '..kddggggggddk..',
  '..kkddddddddkk..',
  '...kkkkkkkkkk...',
  '................',
  '................',
  '................',
], { k: K, g: '#e0a040', h: '#f9d98a', d: '#b97a2a' });

const mugRows = [
  '.....t....t.....',
  '....t....t......',
  '.....t....t.....',
  '..kkkkkkkkkk....',
  '.kffffffffffk...',
  '.kwwwwwwwwwwkkk.',
  '.kwwwwwwwwwwk.k.',
  '.kwwwwwwwwwwk.k.',
  '.kwwwwwwwwwwkkk.',
  '.kswwwwwwwwsk...',
  '..kswwwwwwsk....',
  '..kkkkkkkkkk....',
  '.kkkkkkkkkkkk...',
  '................',
  '................',
  '................',
];
const flatWhite = sprite(mugRows, { k: K, t: '#d9c8b8', f: '#f1dcc0', w: '#ffffff', s: '#e6ddd0' });
const cocoa = recolor(flatWhite, { '#f1dcc0': '#7a4a2c', '#ffffff': '#c8553d', '#e6ddd0': '#a8432f' });

const mint = sprite([
  '................',
  '.......ll.......',
  '......lLl.......',
  '...kkkkkkkkkk...',
  '...kggggggggk...',
  '...kgglggggwk...',
  '...kgggglggwk...',
  '...kgglggggwk...',
  '...kggggglgwk...',
  '...kgggggggwk...',
  '...kgggggggwk...',
  '....kggggggk....',
  '....kkkkkkkk....',
  '................',
  '................',
  '................',
], { k: K, g: '#c4e09a', l: '#5d9c57', L: '#7aa874', w: '#eef8dc' });

const juice = sprite([
  '................',
  '.........rr.....',
  '........rr......',
  '...kkkkkkkkkk...',
  '...kjjjjrjjjk...',
  '...kjjjrjjjwk...',
  '...kjjbjjjjwk...',
  '...kjjjjjbjwk...',
  '...kjbjjjjjwk...',
  '...kjjjjjjjwk...',
  '...kjjjjbjjwk...',
  '....kjjjjjjk....',
  '....kkkkkkkk....',
  '................',
  '................',
  '................',
], { k: K, j: '#f4c95d', b: '#fbe6a6', w: '#fdf0c4', r: '#c8553d' });

const basket = sprite([
  '................',
  '.....kkkkkk.....',
  '....kk....kk....',
  '...kk......kk...',
  '...k........k...',
  '.kkkkkkkkkkkkkk.',
  '.kababababababk.',
  '.kkkkkkkkkkkkkk.',
  '..k' + 'bababababa' + 'k..',
  '..k' + 'ababababab' + 'k..',
  '..k' + 'bababababa' + 'k..',
  '...kababababk...',
  '...kkkkkkkkkk...',
  '................',
  '................',
  '................',
], { k: K, a: '#e0b070', b: '#b97a2a' });

// round faces, 12 by 12
const face = (rows, palette) => sprite(rows, { k: K, c: '#f0a59a', m: '#a8432f', ...palette });

const maud = face([
  '...wwwwww...',
  '..wwwwwwww..',
  '..wwwwwwww..',
  '.hhsssssshh.',
  '.hssssssssh.',
  '.sskssssKss.',
  '.ssssssssss.',
  '.scsssssscs.',
  '..sssmmsss..',
  '..ssssssss..',
  '...ssssss...',
  '............',
], { w: '#ffffff', h: '#8a5a34', s: '#f1c79b', K });

const odile = face([
  '.....hh.....',
  '...hhhhhh...',
  '..hhhhhhhh..',
  '.hhsssssshh.',
  '.hssssssssh.',
  '.sskssssKss.',
  '.ssssssssss.',
  '.scsssssscs.',
  '..sssmmsss..',
  '..ssssssss..',
  '...ssssss...',
  '............',
], { h: '#b8b0a8', s: '#f4d3b0', K });

const karim = face([
  '....hhhh....',
  '..hhhhhhhh..',
  '.hhhhhhhhhh.',
  '.hhsssssshh.',
  '.hssssssssh.',
  '.sskssssKss.',
  '.ssssssssss.',
  '.sbssssssbs.',
  '..bbbmmbbb..',
  '..bbbbbbbb..',
  '...bbbbbb...',
  '............',
], { h: '#2f2420', b: '#2f2420', s: '#c98f63', K });

const abernathy = face([
  '....hhhh....',
  '..hhhhhhhh..',
  '.hhhhhhhhhh.',
  '.hhsssssshh.',
  '.hssssssssh.',
  '.sgkgssgKgs.',
  '.ssggssggss.',
  '.scsssssscs.',
  '..sssmmsss..',
  '..ssssssss..',
  '...ssssss...',
  '............',
], { h: '#f3efe6', g: '#7aa874', s: '#f1c8a8', K });

write({
  'pixel-and-crumb-rye': rye,
  'pixel-and-crumb-brioche': brioche,
  'pixel-and-crumb-flat-white': flatWhite,
  'pixel-and-crumb-cocoa': cocoa,
  'pixel-and-crumb-mint': mint,
  'pixel-and-crumb-juice': juice,
  'pixel-and-crumb-basket': basket,
  'pixel-and-crumb-maud': maud,
  'pixel-and-crumb-odile': odile,
  'pixel-and-crumb-karim': karim,
  'pixel-and-crumb-abernathy': abernathy,
});

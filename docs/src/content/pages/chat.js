import { p, ex, note, table } from '../helpers';

export default {
  slug: 'chat',
  title: 'Chat bubble',
  lead: `<p>A speech bubble with a pixel outline and a tail, for a
    conversation or for what a character says.</p>`,
  sections: [
    {
      id: 'basic',
      title: 'Basic',
      items: [
        p(`<code>chat</code> is one message, <code>chat-bubble</code> the bubble. <code>chat-start</code> puts the tail at the left, <code>chat-end</code> at the right.`),
        ex(
          `<div class="chat chat-start w-full max-w-md">
  <div class="chat-bubble">Anyone seen my pickaxe?</div>
</div>
<div class="chat chat-end w-full max-w-md">
  <div class="chat-bubble">In the chest, as always.</div>
</div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'parts',
      title: 'Avatar, header and footer',
      items: [
        p(`Three optional parts: <code>chat-avatar</code> (a picture, or any block), <code>chat-header</code> over the bubble and <code>chat-footer</code> under it. The avatar stands at the foot of the bubble, next to the tail.`),
        ex(
          `<div class="chat chat-start w-full max-w-md">
  <div class="chat-avatar bg-[#3c8527] corner-full corner-[#421220]" role="img" aria-label="Ada"></div>
  <div class="chat-header">Ada <time class="opacity-60">12:45</time></div>
  <div class="chat-bubble">I found diamonds under the old mine. Bring torches, it is darker than it looks down there.</div>
  <div class="chat-footer">Seen</div>
</div>
<div class="chat chat-end chat-[#421220] w-full max-w-md">
  <div class="chat-avatar bg-[#E15F40] corner-full corner-[#421220]" role="img" aria-label="You"></div>
  <div class="chat-header">You <time class="opacity-60">12:46</time></div>
  <div class="chat-bubble">On my way.</div>
</div>`,
          { stage: 'flex-col' },
        ),
      ],
    },
    {
      id: 'colors',
      title: 'Colors',
      items: [
        p(`<code>chat-{color}</code>, on the chat, is the fill of the bubble. The text turns black or white; the outline stays black, and turns white on a very dark bubble. <code>--pix-chat-pixel</code> is the thickness of the outline.`),
        ex(
          `<div class="chat chat-start chat-[#E15F40] w-full max-w-md"><div class="chat-bubble">Orange</div></div>
<div class="chat chat-end chat-[#FFC565] w-full max-w-md"><div class="chat-bubble">Yellow</div></div>
<div class="chat chat-start chat-black w-full max-w-md"><div class="chat-bubble font-cube">Black, with a white outline</div></div>
<div class="chat chat-end chat-[#3c8527] [--pix-chat-pixel:2px] w-full max-w-md"><div class="chat-bubble">A thinner outline</div></div>`,
          { stage: 'flex-col' },
        ),
        note(`Put the color class on the <code>chat</code>, not on the bubble: the text and outline colors are computed there. For a conversation that updates by itself, wrap the messages in a block with <code>role="log"</code>.`),
      ],
    },
    {
      id: 'reference',
      title: 'Reference',
      items: [
        table(
          ['Class', 'Role'],
          [
            ['chat', 'one message'],
            ['chat-start / chat-end', 'tail and avatar at the left / at the right'],
            ['chat-bubble', 'the bubble'],
            ['chat-avatar', 'picture next to the bubble'],
            ['chat-header / chat-footer', 'small text over / under the bubble'],
            ['chat-{color}', 'fill of the bubble'],
          ],
        ),
        table(
          ['Variable', 'Default', 'Role'],
          [
            ['--pix-chat-value', 'white', 'fill of the bubble, set by <code>chat-{color}</code>'],
            ['--pix-chat-fg', 'black or white', 'text of the bubble'],
            ['--pix-chat-border', 'black, or white on a dark bubble', 'outline'],
            ['--pix-chat-pixel', '--pix-border-size', 'thickness of the outline, size of the tail'],
          ],
        ),
      ],
    },
  ],
};

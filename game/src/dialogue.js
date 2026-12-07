// Dialogue: one line at a time in a parchment box, speaker named, typewriter-paced but skippable.
// A click advances; the box is also where every puzzle answer lands, so nothing is ever silent.

const CHARS_PER_SECOND = 55;

export function currentLine(state) {
  return state.dialogue.length > 0 ? state.dialogue[0] : null;
}

export function advanceDialogue(state) {
  if (state.dialogue.length === 0) return false;
  const [speaker, text] = state.dialogue[0];
  const elapsed = (performance.now() - state.dialogueShownAt) / 1000;
  if (elapsed * CHARS_PER_SECOND < text.length) {
    state.dialogueShownAt = performance.now() - (text.length / CHARS_PER_SECOND) * 1000;
    return true;
  }
  state.dialogue.shift();
  state.dialogueShownAt = performance.now();
  return true;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) { lines.push(line); line = word; }
    else line = trial;
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogue(ctx, state) {
  const line = currentLine(state);
  if (!line) return;
  const [speaker, text] = line;
  const elapsed = (performance.now() - state.dialogueShownAt) / 1000;
  const shown = text.slice(0, Math.floor(elapsed * CHARS_PER_SECOND));
  const x = 70; const y = 502; const w = 1140; const h = 98;
  ctx.save();
  ctx.fillStyle = 'rgba(12,14,24,0.88)';
  ctx.strokeStyle = '#c9a24b'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  // speaker tag
  ctx.font = '700 19px Georgia, serif';
  const tagW = ctx.measureText(speaker).width + 26;
  ctx.fillStyle = speaker === 'Mara' ? '#e8b93b' : speaker === 'Tomás' ? '#7fb069' : '#8fa3c7';
  ctx.beginPath(); ctx.roundRect(x + 16, y - 14, tagW, 28, 8); ctx.fill();
  ctx.fillStyle = '#14161f';
  ctx.fillText(speaker, x + 29, y + 6);
  // the line itself
  ctx.font = '24px Georgia, serif';
  ctx.fillStyle = '#f3ead2';
  const lines = wrapText(ctx, shown, w - 56);
  lines.slice(0, 2).forEach((ln, i) => ctx.fillText(ln, x + 28, y + 42 + i * 30));
  if (shown.length >= text.length) {
    ctx.fillStyle = '#c9a24b';
    ctx.font = '16px Georgia, serif';
    ctx.fillText(state.dialogue.length > 1 ? 'click ▸' : 'click to close ▸', x + w - 150, y + h - 12);
  }
  ctx.restore();
}

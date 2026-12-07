// Sound with no assets: soft WebAudio clicks, pickups, a match strike, the lamp's low hum,
// and a filtered-noise sea that breathes under everything. Starts on the first click.

export function createAudio() {
  let ctx = null;
  let master = null;
  let seaStarted = false;

  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0.5;
      master.connect(ctx.destination);
      startSea();
      return true;
    } catch { return false; }
  }

  function tone(freq, dur, type = 'sine', gain = 0.12, slideTo = null) {
    if (!ensure()) return;
    const t0 = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g); g.connect(master);
    osc.start(t0); osc.stop(t0 + dur + 0.02);
  }

  function noiseBurst(dur, freq, gain = 0.1) {
    if (!ensure()) return;
    const t0 = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource(); src.buffer = buffer;
    const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start(t0);
  }

  function startSea() {
    if (seaStarted || !ctx) return;
    seaStarted = true;
    const len = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; data[i] = last * 3.2; }
    const src = ctx.createBufferSource(); src.buffer = buffer; src.loop = true;
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 420;
    const g = ctx.createGain(); g.gain.value = 0.05;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain(); lfoGain.gain.value = 0.025;
    lfo.connect(lfoGain); lfoGain.connect(g.gain);
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start(); lfo.start();
  }

  return {
    unlockAudio: ensure,
    click: () => tone(620, 0.06, 'triangle', 0.06),
    pickup: () => { tone(520, 0.1, 'triangle', 0.1); setTimeout(() => tone(780, 0.14, 'triangle', 0.09), 60); },
    talk: () => tone(300, 0.09, 'sine', 0.07, 380),
    light: () => { noiseBurst(0.18, 2400, 0.14); setTimeout(() => tone(440, 0.3, 'sine', 0.06, 660), 90); },
    unlock: () => { tone(180, 0.12, 'square', 0.05); setTimeout(() => tone(240, 0.16, 'square', 0.05), 90); },
    lamp: () => { tone(98, 1.6, 'sine', 0.14); tone(196, 1.6, 'sine', 0.07); setTimeout(() => tone(523, 0.8, 'triangle', 0.08), 300); },
  };
}

type ClickVariant = "tap" | "pop" | "social" | "copy";

let context: AudioContext | null = null;

function getContext() {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  context ??= new Ctor();
  if (context.state === "suspended") void context.resume();
  return context;
}

let noiseBuffer: AudioBuffer | null = null;

function noise(ctx: AudioContext) {
  if (!noiseBuffer || noiseBuffer.sampleRate !== ctx.sampleRate) {
    noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.05), ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = noiseBuffer;
  return source;
}

function tone(
  ctx: AudioContext,
  out: AudioNode,
  {
    type,
    from,
    to,
    start,
    duration,
    gain,
  }: {
    type: OscillatorType;
    from: number;
    to: number;
    start: number;
    duration: number;
    gain: number;
  },
) {
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(from, start);
  osc.frequency.exponentialRampToValueAtTime(to, start + duration);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + 0.004);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(out);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function transient(ctx: AudioContext, out: AudioNode, start: number, freq: number, gain: number) {
  const src = noise(ctx);
  const filter = ctx.createBiquadFilter();
  const amp = ctx.createGain();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  filter.Q.value = 1.4;
  amp.gain.setValueAtTime(gain, start);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.025);
  src.connect(filter).connect(amp).connect(out);
  src.start(start);
  src.stop(start + 0.04);
}

function playClick(variant: ClickVariant) {
  const ctx = getContext();
  if (!ctx) return;

  const master = ctx.createGain();
  master.gain.value = 0.5;
  master.connect(ctx.destination);
  const t = ctx.currentTime + 0.005;

  switch (variant) {
    case "tap":
      transient(ctx, master, t, 3800, 0.18);
      tone(ctx, master, {
        type: "sine",
        from: 1500,
        to: 650,
        start: t,
        duration: 0.045,
        gain: 0.16,
      });
      break;
    case "pop":
      transient(ctx, master, t, 2600, 0.12);
      tone(ctx, master, { type: "sine", from: 420, to: 880, start: t, duration: 0.09, gain: 0.22 });
      tone(ctx, master, {
        type: "triangle",
        from: 880,
        to: 1320,
        start: t + 0.05,
        duration: 0.1,
        gain: 0.08,
      });
      break;
    case "social":
      transient(ctx, master, t, 5200, 0.08);
      tone(ctx, master, {
        type: "sine",
        from: 1320,
        to: 1300,
        start: t,
        duration: 0.12,
        gain: 0.14,
      });
      tone(ctx, master, {
        type: "sine",
        from: 1980,
        to: 1960,
        start: t + 0.06,
        duration: 0.18,
        gain: 0.1,
      });
      tone(ctx, master, {
        type: "triangle",
        from: 2640,
        to: 2600,
        start: t + 0.06,
        duration: 0.08,
        gain: 0.03,
      });
      break;
    case "copy":
      transient(ctx, master, t, 4200, 0.14);
      transient(ctx, master, t + 0.05, 5200, 0.1);
      tone(ctx, master, {
        type: "square",
        from: 700,
        to: 1400,
        start: t + 0.05,
        duration: 0.07,
        gain: 0.035,
      });
      tone(ctx, master, {
        type: "sine",
        from: 1760,
        to: 1760,
        start: t + 0.1,
        duration: 0.12,
        gain: 0.09,
      });
      break;
  }
}

const CLICKABLE = 'a[href], button, [role="button"], [role="tab"], summary';
const SOCIAL = '[data-sound="social"]';
const PRIMARY = '.hero-cta, .nav-cta, .contact-cta, [data-sound="pop"]';

function variantFor(target: EventTarget | null): ClickVariant | null {
  if (!(target instanceof Element)) return null;
  const el = target.closest(CLICKABLE);
  if (!el || el.closest('[data-sound="none"]')) return null;
  if (el.matches(":disabled") || el.getAttribute("aria-disabled") === "true") return null;
  if (el.closest(SOCIAL)) return "social";
  if (el.closest('[data-sound="copy"]')) return "copy";
  return el.matches(PRIMARY) || el.closest(PRIMARY) ? "pop" : "tap";
}

export function installClickSounds() {
  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    const variant = variantFor(event.target);
    if (variant) playClick(variant);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.repeat || (event.key !== "Enter" && event.key !== " ")) return;
    const variant = variantFor(event.target);
    if (variant) playClick(variant);
  };
  document.addEventListener("pointerdown", onPointerDown, true);
  document.addEventListener("keydown", onKeyDown, true);
  return () => {
    document.removeEventListener("pointerdown", onPointerDown, true);
    document.removeEventListener("keydown", onKeyDown, true);
  };
}

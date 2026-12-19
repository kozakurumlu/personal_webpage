import { useEffect, useRef, useState } from "react";
import { AudioLines } from "lucide-react";

// Filtered wind with slow gusts. Nothing loads or plays before the first click.
function wind() {
  const ctx = new AudioContext();
  const buffer = ctx.createBuffer(2, ctx.sampleRate * 8, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const channel = buffer.getChannelData(c);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 570;
  const gust = ctx.createOscillator();
  gust.frequency.value = 0.085;
  const depth = ctx.createGain();
  depth.gain.value = 220;
  gust.connect(depth).connect(filter.frequency);
  const volume = ctx.createGain();
  volume.gain.value = 0;
  volume.gain.linearRampToValueAtTime(0.34, ctx.currentTime + 1.5);
  source.connect(filter).connect(volume).connect(ctx.destination);
  gust.start();
  source.start();
  return ctx;
}

export default function TrailSound() {
  const audio = useRef<AudioContext>();
  const [on, setOn] = useState(false);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );

  async function toggle() {
    const ctx = (audio.current ??= wind());
    if (on) await ctx.suspend();
    else await ctx.resume();
    setOn(ctx.state === "running");
  }

  return (
    <button onClick={toggle} aria-pressed={on} aria-label="Wind sounds">
      <AudioLines size={22} strokeWidth={1.6} /> Sound {on ? "on" : "off"}
    </button>
  );
}

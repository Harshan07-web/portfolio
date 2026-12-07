import { useEffect, useRef, useState } from "react";
import { MediaIcon } from "../Icons";

const PLAYLIST = [
  {
    title: "Rain over Chennai",
    subtitle: "Fmaj7 - Em7 - Dm9 · 72 BPM",
    chords: [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 329.63],
      [130.81, 164.81, 196.0, 246.94],
    ],
    tempoMs: 2400,
  },
  {
    title: "Late Night Compile",
    subtitle: "Cmaj9 - Am7 - Fmaj7 · 68 BPM",
    chords: [
      [130.81, 196.0, 246.94, 293.66],
      [110.0, 164.81, 196.0, 261.63],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
    ],
    tempoMs: 2600,
  },
  {
    title: "Extra-Time Focus",
    subtitle: "Dmaj7 - Bm7 - Gmaj7 · 76 BPM",
    chords: [
      [146.83, 220.0, 277.18, 369.99],
      [123.47, 185.0, 220.0, 293.66],
      [196.0, 246.94, 293.66, 369.99],
      [164.81, 196.0, 246.94, 329.63],
    ],
    tempoMs: 2200,
  },
];

export default function LofiPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.45);
  const [rainOn, setRainOn] = useState(true);
  const [barHeights, setBarHeights] = useState([28, 48, 36, 62, 42, 30]);

  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const rainGainRef = useRef(null);
  const chordStepRef = useRef(0);

  const track = PLAYLIST[trackIndex];

  const stopAudio = () => {
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
      masterGainRef.current = null;
      rainGainRef.current = null;
    }
  };

  useEffect(() => {
    return () => stopAudio();
  }, []);

  useEffect(() => {
    if (masterGainRef.current && ctxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(volume * 0.28, ctxRef.current.currentTime, 0.08);
    }
  }, [volume]);

  useEffect(() => {
    if (rainGainRef.current && ctxRef.current) {
      rainGainRef.current.gain.setTargetAtTime(rainOn ? 0.09 : 0, ctxRef.current.currentTime, 0.2);
    }
  }, [rainOn]);

  useEffect(() => {
    if (!isPlaying) {
      setBarHeights([20, 28, 22, 30, 24, 18]);
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    const master = ctx.createGain();
    master.gain.value = volume * 0.28;
    masterGainRef.current = master;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.connect(master);
    master.connect(ctx.destination);

    // Subtle rain texture using filtered noise buffer
    const bufferSize = ctx.sampleRate * 2;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.04 * white) / 1.04;
      lastOut = output[i];
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = "bandpass";
    rainFilter.frequency.value = 950;
    rainFilter.Q.value = 0.7;

    const rainGain = ctx.createGain();
    rainGain.gain.value = rainOn ? 0.09 : 0;
    rainGainRef.current = rainGain;

    noise.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);
    noise.start();

    const playChord = () => {
      if (!ctxRef.current || ctxRef.current.state !== "running") return;
      const chord = track.chords[chordStepRef.current % track.chords.length];
      chordStepRef.current += 1;
      const now = ctx.currentTime;
      const dur = track.tempoMs / 1000;

      chord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now);
        // Gentle warm detune
        osc.detune.setValueAtTime((idx - 1.5) * 4, now);

        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.24 : 0.14, now + 0.12);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.95);

        osc.connect(noteGain);
        noteGain.connect(filter);
        osc.start(now + idx * 0.035);
        osc.stop(now + dur);
      });
    };

    chordStepRef.current = 0;
    playChord();
    const chordTimer = setInterval(playChord, track.tempoMs);
    const vizTimer = setInterval(() => {
      setBarHeights(
        Array.from({ length: 6 }, () => 22 + Math.floor(Math.random() * 68))
      );
    }, 260);

    return () => {
      clearInterval(chordTimer);
      clearInterval(vizTimer);
      stopAudio();
    };
  }, [isPlaying, trackIndex]);

  const prevTrack = () => setTrackIndex((i) => (i - 1 + PLAYLIST.length) % PLAYLIST.length);
  const nextTrack = () => setTrackIndex((i) => (i + 1) % PLAYLIST.length);

  return (
    <div className="flex flex-col items-center justify-center h-full gap-4">
      <div
        className={`relative w-24 h-24 rounded-full bg-[#1F2E3B] flex items-center justify-center shadow-lg transition-transform ${
          isPlaying ? "animate-[spin_6s_linear_infinite]" : ""
        }`}
      >
        <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center">
          <div className="w-6 h-6 rounded-full bg-[#EAF4FB]" />
        </div>
      </div>

      {/* Audio Bars */}
      <div className="flex items-end gap-1 h-6">
        {barHeights.map((h, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full bg-[#3E8ED9] transition-all duration-200"
            style={{ height: `${h}%`, opacity: isPlaying ? 0.85 : 0.3 }}
          />
        ))}
      </div>

      <div className="text-center">
        <div className="text-sm font-medium text-[#1F2E3B]">{track.title}</div>
        <div className="text-[11px] text-[#3E8ED9] mt-0.5">{track.subtitle}</div>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={prevTrack}
          className="p-2 rounded-full text-[#1F2E3B] hover:text-[#3E8ED9] hover:bg-[#E8F3FC] transition-colors cursor-pointer"
          aria-label="Previous track"
        >
          <MediaIcon kind="prev" className="w-4 h-4" />
        </button>
        <button
          onClick={() => setIsPlaying((p) => !p)}
          className="p-3 rounded-full bg-[#3E8ED9] text-white hover:bg-[#2E7AC2] transition-colors cursor-pointer"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <MediaIcon kind={isPlaying ? "pause" : "play"} className="w-4 h-4" />
        </button>
        <button
          onClick={nextTrack}
          className="p-2 rounded-full text-[#1F2E3B] hover:text-[#3E8ED9] hover:bg-[#E8F3FC] transition-colors cursor-pointer"
          aria-label="Next track"
        >
          <MediaIcon kind="next" className="w-4 h-4" />
        </button>
      </div>

      {/* Volume + Rain Texture */}
      <div className="flex items-center gap-3 w-full max-w-[230px]">
        <button
          onClick={() => setVolume((v) => (v === 0 ? 0.45 : 0))}
          className="text-[#6E8CA0] hover:text-[#3E8ED9] cursor-pointer"
          aria-label={volume === 0 ? "Unmute" : "Mute"}
        >
          <MediaIcon kind={volume === 0 ? "mute" : "volume"} className="w-3.5 h-3.5" />
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          aria-label="Volume"
          className="flex-1 h-1 bg-[#CFE3F2] rounded-lg appearance-none cursor-pointer accent-[#3E8ED9]"
        />
        <button
          onClick={() => setRainOn((r) => !r)}
          title="Toggle ambient rain texture"
          className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] border transition-colors cursor-pointer ${
            rainOn
              ? "border-[#3E8ED9] bg-[#E8F3FC] text-[#3E8ED9]"
              : "border-[#CFE3F2] text-[#7E97AC]"
          }`}
        >
          <MediaIcon kind="rain" className="w-3 h-3" />
          Rain
        </button>
      </div>
    </div>
  );
}

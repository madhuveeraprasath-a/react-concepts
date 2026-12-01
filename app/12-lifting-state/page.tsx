"use client";
import { useState } from "react";
import Link from "next/link";

function TemperatureInput({ scale, value, onChange }: { scale: "C" | "F"; value: string; onChange: (v: string) => void }) {
  return (
    <div className="p-4 bg-slate-700 rounded-xl">
      <label className="block text-slate-400 text-xs mb-2 font-semibold uppercase tracking-wider">
        Temperature in °{scale}
      </label>
      <input
        type="number"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Enter temperature..."
        className="w-full px-4 py-2 bg-slate-600 border border-slate-500 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500"
      />
    </div>
  );
}

function BoilingVerdict({ celsius }: { celsius: number }) {
  if (isNaN(celsius)) return null;
  return (
    <div className={`p-3 rounded-lg text-sm font-semibold text-center ${celsius >= 100 ? "bg-red-900/40 text-red-400 border border-red-700" : "bg-blue-900/40 text-blue-400 border border-blue-700"}`}>
      {celsius >= 100 ? "🔥 Water would boil!" : "💧 Water would NOT boil."}
    </div>
  );
}

function ColorMixer({ color, onChange, label }: { color: number; onChange: (v: number) => void; label: string; }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-slate-400 mb-1">
        <span>{label}</span><span>{color}</span>
      </div>
      <input type="range" min={0} max={255} value={color} onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-blue-500" />
    </div>
  );
}

export default function LiftingStatePage() {
  // Temperature converter — state lifted to parent
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleCelsius = (v: string) => { setCelsius(v); setFahrenheit(v === "" ? "" : String(Math.round(parseFloat(v) * 9 / 5 + 32))); };
  const handleFahrenheit = (v: string) => { setFahrenheit(v); setCelsius(v === "" ? "" : String(Math.round((parseFloat(v) - 32) * 5 / 9))); };

  // Color mixer — shared color state lifted to parent
  const [r, setR] = useState(100);
  const [g, setG] = useState(150);
  const [b, setB] = useState(200);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">⬆️ Lifting State Up</h1>
        <p className="text-slate-400 mt-1">Move state to the closest common ancestor so siblings can share it.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">Temperature Converter</h2>
          <p className="text-slate-500 text-xs mb-4">Both inputs share state lifted to their parent. Edit either one.</p>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <TemperatureInput scale="C" value={celsius} onChange={handleCelsius} />
            <TemperatureInput scale="F" value={fahrenheit} onChange={handleFahrenheit} />
          </div>
          <BoilingVerdict celsius={parseFloat(celsius)} />
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">RGB Color Mixer</h2>
          <p className="text-slate-500 text-xs mb-4">Three sibling sliders share RGB state from parent</p>
          <div className="space-y-3 mb-4">
            <ColorMixer color={r} onChange={setR} label="Red" />
            <ColorMixer color={g} onChange={setG} label="Green" />
            <ColorMixer color={b} onChange={setB} label="Blue" />
          </div>
          <div className="h-20 rounded-xl border border-slate-600 transition-colors" style={{ background: `rgb(${r},${g},${b})` }} />
          <p className="text-center text-slate-400 font-mono text-xs mt-2">rgb({r}, {g}, {b})</p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> When two components need to share state, lift it to their nearest common ancestor and pass down via props. This is React&apos;s single source of truth principle.
        </p>
      </div>
    </div>
  );
}

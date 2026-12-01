"use client";
import { useState } from "react";
import Link from "next/link";

export default function UseStatePage() {
  const [count, setCount] = useState(0);
  const [isOn, setIsOn] = useState(false);
  const [name, setName] = useState("");

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔢 useState</h1>
        <p className="text-slate-400 mt-1">Manages local component state. Re-renders the component when state changes.</p>
      </div>

      <div className="grid gap-6">
        {/* Counter */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">1. Counter</h2>
          <div className="flex items-center gap-4">
            <button onClick={() => setCount(c => c - 1)} className="px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 text-white font-bold">−</button>
            <span className="text-4xl font-bold text-blue-400 w-16 text-center">{count}</span>
            <button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 text-white font-bold">+</button>
            <button onClick={() => setCount(0)} className="px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 text-slate-400 text-sm">Reset</button>
          </div>
        </div>

        {/* Toggle */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">2. Toggle</h2>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsOn(v => !v)}
              className={`w-14 h-7 rounded-full transition-colors relative ${isOn ? "bg-blue-500" : "bg-slate-600"}`}
            >
              <span className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow transition-all ${isOn ? "left-7" : "left-0.5"}`} />
            </button>
            <span className="text-slate-300">{isOn ? "ON 🟢" : "OFF 🔴"}</span>
          </div>
        </div>

        {/* Form input */}
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">3. Form Input</h2>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Type your name..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          {name && <p className="mt-3 text-blue-400 font-semibold">Hello, {name}! 👋</p>}
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Always use the functional updater <code className="text-green-400">setState(prev =&gt; prev + 1)</code> when new state depends on old state — avoids stale closure bugs.
        </p>
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

function usePrevious<T>(value: T) {
  const ref = useRef<T>(undefined);
  useEffect(() => { ref.current = value; });
  return ref.current;
}

export default function UseRefPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [count, setCount] = useState(0);
  const prev = usePrevious(count);
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">📌 useRef</h1>
        <p className="text-slate-400 mt-1">Persists a mutable value across renders without causing re-renders.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">1. DOM Reference — Focus input</h2>
          <div className="flex gap-3">
            <input ref={inputRef} placeholder="Click the button to focus me"
              className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" />
            <button onClick={() => inputRef.current?.focus()}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold">
              Focus
            </button>
          </div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">2. Previous Value</h2>
          <div className="flex items-center gap-4 mb-3">
            <button onClick={() => setCount(c => c + 1)}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white">
              Increment
            </button>
          </div>
          <div className="text-sm space-y-1">
            <p><span className="text-slate-400">Current:</span> <span className="text-blue-400 font-bold">{count}</span></p>
            <p><span className="text-slate-400">Previous:</span> <span className="text-purple-400 font-bold">{prev ?? "—"}</span></p>
          </div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">3. Render Count (no re-render)</h2>
          <p className="text-slate-400 text-sm mb-3">useRef stores value without triggering re-renders</p>
          <p className="text-green-400 font-mono">This component has rendered <strong>{renderCount.current}</strong> times</p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">useRef</code> does NOT cause re-renders when mutated. Use it for DOM refs, timers, previous values, and storing values that shouldn&apos;t trigger UI updates.
        </p>
      </div>
    </div>
  );
}

"use client";
import { useState, useRef } from "react";
import Link from "next/link";

export default function ControlledUncontrolledPage() {
  const [controlled, setControlled] = useState("");
  const [submitted, setSubmitted] = useState("");
  const uncontrolledRef = useRef<HTMLInputElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState("");

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🎛️ Controlled vs Uncontrolled</h1>
        <p className="text-slate-400 mt-1">Two ways to handle form inputs in React.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-blue-900 text-blue-300 text-xs rounded-full font-semibold">Controlled</span>
            <h2 className="font-semibold text-white">React owns the state</h2>
          </div>
          <p className="text-slate-500 text-xs mb-4">Value is always driven by React state via <code className="text-green-400">value</code> + <code className="text-green-400">onChange</code></p>
          <input
            value={controlled}
            onChange={e => setControlled(e.target.value)}
            placeholder="Controlled input..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
          <div className="mt-3 flex items-center gap-3">
            <span className="text-slate-400 text-sm">Live value:</span>
            <span className="text-blue-400 font-mono text-sm">{controlled || "—"}</span>
            <button onClick={() => setControlled("")} className="ml-auto px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded text-xs text-slate-300">Clear</button>
          </div>
          <div className="mt-2 text-green-400 text-xs">✓ Can validate, transform, or block input instantly</div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 bg-orange-900 text-orange-300 text-xs rounded-full font-semibold">Uncontrolled</span>
            <h2 className="font-semibold text-white">DOM owns the state</h2>
          </div>
          <p className="text-slate-500 text-xs mb-4">Value stored in DOM. Access via <code className="text-green-400">ref.current.value</code> only when needed.</p>
          <input
            ref={uncontrolledRef}
            defaultValue=""
            placeholder="Uncontrolled input..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => setUncontrolledValue(uncontrolledRef.current?.value ?? "")}
              className="px-4 py-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-white text-sm font-semibold"
            >
              Read Value
            </button>
            {uncontrolledValue && <span className="text-orange-400 font-mono text-sm">{uncontrolledValue}</span>}
          </div>
          <div className="mt-2 text-orange-400 text-xs">⚠ Cannot react to changes without additional handlers</div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">When to use which?</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-blue-400 font-semibold mb-2">Controlled ✓</p>
              <ul className="text-slate-400 space-y-1 text-xs">
                <li>• Instant validation</li>
                <li>• Conditional rendering based on input</li>
                <li>• Dynamic form fields</li>
                <li>• Format/mask input</li>
              </ul>
            </div>
            <div>
              <p className="text-orange-400 font-semibold mb-2">Uncontrolled ✓</p>
              <ul className="text-slate-400 space-y-1 text-xs">
                <li>• Simple forms / file inputs</li>
                <li>• Integrating non-React code</li>
                <li>• Performance critical inputs</li>
                <li>• Quick prototypes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Prefer <code className="text-green-400">controlled</code> components in most cases — they give React full control. Uncontrolled is simpler but harder to sync with other state.
        </p>
      </div>
    </div>
  );
}

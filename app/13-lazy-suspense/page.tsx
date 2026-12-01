"use client";
import { useState, Suspense, lazy } from "react";
import Link from "next/link";

// Simulated heavy component loaded lazily
const HeavyChart = lazy(() =>
  new Promise<{ default: React.ComponentType }>(resolve =>
    setTimeout(() => resolve({
      default: function Chart() {
        return (
          <div className="p-6 bg-slate-700 rounded-xl border border-slate-600">
            <h3 className="font-semibold text-white mb-4">📊 Heavy Chart Component</h3>
            <div className="flex items-end gap-2 h-32">
              {[40, 70, 50, 90, 60, 80, 45, 75].map((h, i) => (
                <div key={i} className="flex-1 bg-blue-500 rounded-t-sm opacity-80 hover:opacity-100 transition-all"
                  style={{ height: `${h}%` }} />
              ))}
            </div>
            <p className="text-slate-400 text-xs mt-3 text-center">Loaded after 1.5s simulated delay</p>
          </div>
        );
      }
    }), 1500)
  )
);

function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center justify-center p-10 gap-3">
      <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
      <span className="text-slate-400 text-sm">Loading component...</span>
    </div>
  );
}

export default function LazySuspensePage() {
  const [show, setShow] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">💤 Lazy & Suspense</h1>
        <p className="text-slate-400 mt-1">Code-split components and load them only when needed.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-2">Lazy loaded component</h2>
        <p className="text-slate-500 text-xs mb-4">The chart component is NOT downloaded until you click the button</p>

        <button onClick={() => setShow(true)} disabled={show}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg text-white font-semibold text-sm mb-4">
          {show ? "Loading..." : "Load Heavy Component"}
        </button>

        {show && (
          <Suspense fallback={<LoadingSpinner />}>
            <HeavyChart />
          </Suspense>
        )}
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">How it works</h2>
        <div className="space-y-2 text-sm text-slate-400">
          <p>1. <code className="text-green-400">lazy(() =&gt; import('./Component'))</code> — creates a lazy component</p>
          <p>2. <code className="text-green-400">&lt;Suspense fallback=&#123;&lt;Spinner /&gt;&#125;&gt;</code> — shows fallback while loading</p>
          <p>3. Bundle is split at the lazy boundary — component JS loads on demand</p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">When to use</h2>
        <div className="grid grid-cols-2 gap-3 text-xs text-slate-400">
          <div className="p-3 bg-slate-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">✓ Good for</p>
            <ul className="space-y-1"><li>• Route-level splitting</li><li>• Heavy libraries (charts, editors)</li><li>• Below-the-fold content</li></ul>
          </div>
          <div className="p-3 bg-slate-700 rounded-lg">
            <p className="text-red-400 font-semibold mb-1">✗ Avoid for</p>
            <ul className="space-y-1"><li>• Small components</li><li>• Above-the-fold content</li><li>• Components used immediately</li></ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">React.lazy</code> + <code className="text-green-400">Suspense</code> reduce initial bundle size. In Next.js, use <code className="text-green-400">dynamic()</code> instead for SSR support.
        </p>
      </div>
    </div>
  );
}

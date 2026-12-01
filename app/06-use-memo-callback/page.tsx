"use client";
import { useState, useMemo, useCallback, memo } from "react";
import Link from "next/link";

const ExpensiveChild = memo(({ onClick, label }: { onClick: () => void; label: string }) => {
  const renders = useState(0)[1];
  // track renders via ref trick
  const count = { current: 0 };
  count.current++;
  return (
    <div className="p-3 bg-slate-700 rounded-lg flex items-center justify-between">
      <span className="text-slate-300 text-sm">{label}</span>
      <button onClick={onClick} className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white text-xs">Click</button>
    </div>
  );
});
ExpensiveChild.displayName = "ExpensiveChild";

export default function UseMemoCallbackPage() {
  const [numbers] = useState(() => Array.from({ length: 10000 }, (_, i) => i + 1));
  const [filter, setFilter] = useState("even");
  const [count, setCount] = useState(0);
  const [cbCount, setCbCount] = useState(0);

  // useMemo — recomputes only when filter changes
  const filtered = useMemo(() => {
    return filter === "even" ? numbers.filter(n => n % 2 === 0).length : numbers.filter(n => n % 2 !== 0).length;
  }, [numbers, filter]);

  // useCallback — stable reference, won't cause child re-render
  const stableCallback = useCallback(() => setCbCount(c => c + 1), []);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">⚡ useMemo & useCallback</h1>
        <p className="text-slate-400 mt-1">Optimize performance by memoizing computed values and function references.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-2">useMemo — expensive computation</h2>
          <p className="text-slate-500 text-xs mb-4">Counts even/odd from 10,000 numbers. Only recomputes when filter changes.</p>
          <div className="flex gap-2 mb-4">
            {["even", "odd"].map(f => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize ${filter === f ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300"}`}>
                {f}
              </button>
            ))}
            <button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
              Unrelated re-render ({count})
            </button>
          </div>
          <p className="text-green-400 font-mono text-sm">
            {filter} numbers count: <strong>{filtered.toLocaleString()}</strong>
          </p>
          <p className="text-slate-500 text-xs mt-1">Clicking &quot;Unrelated re-render&quot; does NOT recompute the expensive filter</p>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-2">useCallback — stable function reference</h2>
          <p className="text-slate-500 text-xs mb-4">Wrapped in <code className="text-green-400">memo()</code>, child only re-renders if props change. Callback clicked: <span className="text-blue-400 font-bold">{cbCount}</span></p>
          <ExpensiveChild onClick={stableCallback} label="Child with useCallback (stable ref)" />
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">useMemo</code> = memoize a value. <code className="text-green-400">useCallback</code> = memoize a function. Both only help when used with <code className="text-green-400">React.memo</code> or as effect dependencies.
        </p>
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

// Render Props pattern
function MouseTracker({ render }: { render: (pos: { x: number; y: number }) => React.ReactNode }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  return (
    <div
      className="h-48 bg-slate-700 rounded-xl cursor-crosshair relative overflow-hidden border border-slate-600"
      onMouseMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPos({ x: Math.round(e.clientX - rect.left), y: Math.round(e.clientY - rect.top) });
      }}
    >
      {render(pos)}
    </div>
  );
}

function DataProvider<T>({ url, render }: { url: string; render: (data: T | null, loading: boolean) => React.ReactNode }) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch(url).then(r => r.json()).then(d => { setData(d); setLoading(false); });
  }, [url]);
  return <>{render(data, loading)}</>;
}

type User = { name: string; email: string; phone: string };

export default function RenderPropsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🖱️ Render Props</h1>
        <p className="text-slate-400 mt-1">Share logic by passing a function as a prop that returns JSX.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">MouseTracker — move your cursor inside the box</h2>
        <MouseTracker render={({ x, y }) => (
          <>
            <div className="absolute top-3 left-3 font-mono text-xs text-slate-400">
              x: <span className="text-blue-400">{x}</span> y: <span className="text-green-400">{y}</span>
            </div>
            <div className="absolute w-4 h-4 rounded-full bg-blue-400 opacity-75 pointer-events-none -translate-x-2 -translate-y-2 transition-none"
              style={{ left: x, top: y }} />
            <div className="absolute w-16 h-16 rounded-full border border-blue-400 opacity-30 pointer-events-none -translate-x-8 -translate-y-8"
              style={{ left: x, top: y }} />
            <p className="absolute bottom-3 left-0 right-0 text-center text-slate-500 text-xs">Move cursor here</p>
          </>
        )} />
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">DataProvider — reusable fetching logic</h2>
        <DataProvider<User>
          url="https://jsonplaceholder.typicode.com/users/1"
          render={(user, loading) => loading ? (
            <div className="text-slate-400 animate-pulse text-sm">Loading...</div>
          ) : (
            <div className="text-slate-300 text-sm space-y-1">
              <p><span className="text-slate-500">Name:</span> {user?.name}</p>
              <p><span className="text-slate-500">Email:</span> {user?.email}</p>
              <p><span className="text-slate-500">Phone:</span> {user?.phone}</p>
            </div>
          )}
        />
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Render props invert control — the parent decides HOW to render. Modern alternative: custom hooks. But render props still appear in many libraries like React Router, Formik.
        </p>
      </div>
    </div>
  );
}

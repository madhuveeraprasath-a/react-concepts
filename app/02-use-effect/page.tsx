"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function UseEffectPage() {
  const [count, setCount] = useState(0);
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  // Effect with cleanup — window resize listener
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handler = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler); // cleanup
  }, []);

  // Effect with dependency — fetch on userId change
  useEffect(() => {
    setLoading(true);
    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(r => r.json())
      .then(d => { setUser(d); setLoading(false); });
  }, [userId]);

  // Effect on every render (no dep array)
  useEffect(() => {
    document.title = `Count: ${count}`;
  });

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">⚡ useEffect</h1>
        <p className="text-slate-400 mt-1">Runs side effects after render. Cleanup prevents memory leaks.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">1. No dependency array — runs every render</h2>
          <p className="text-slate-500 text-xs mb-4">Watch the browser tab title change</p>
          <div className="flex items-center gap-4">
            <button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white">
              Increment ({count})
            </button>
            <span className="text-slate-400 text-sm">Tab title updates on each click</span>
          </div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">2. With dependency — fetch when userId changes</h2>
          <p className="text-slate-500 text-xs mb-4">Only re-runs when userId changes</p>
          <div className="flex gap-2 mb-4 flex-wrap">
            {[1, 2, 3, 4, 5].map(id => (
              <button key={id} onClick={() => setUserId(id)}
                className={`px-3 py-1 rounded-lg text-sm font-semibold ${userId === id ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
                User {id}
              </button>
            ))}
          </div>
          {loading ? (
            <div className="text-slate-400 animate-pulse">Fetching...</div>
          ) : user ? (
            <div className="text-slate-300 text-sm space-y-1">
              <div><span className="text-slate-500">Name:</span> {user.name}</div>
              <div><span className="text-slate-500">Email:</span> {user.email}</div>
            </div>
          ) : null}
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">3. Empty dependency [] + cleanup</h2>
          <p className="text-slate-500 text-xs mb-3">Runs once on mount, cleanup on unmount</p>
          <p className="text-blue-400 font-mono text-sm">Window width: {windowWidth}px</p>
          <p className="text-slate-500 text-xs mt-1">Resize the window to see it update</p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">[]</code> = run once, <code className="text-green-400">[dep]</code> = run on change, no array = run every render. Always return cleanup for subscriptions/timers.
        </p>
      </div>
    </div>
  );
}

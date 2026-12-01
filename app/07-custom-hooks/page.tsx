"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

// Custom hook 1: useFetch
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setLoading(true);
    fetch(url).then(r => r.json()).then(setData).catch(e => setError(e.message)).finally(() => setLoading(false));
  }, [url]);
  return { data, loading, error };
}

// Custom hook 2: useLocalStorage
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initial;
    try { return JSON.parse(localStorage.getItem(key) ?? JSON.stringify(initial)); } catch { return initial; }
  });
  const set = (v: T) => { setValue(v); localStorage.setItem(key, JSON.stringify(v)); };
  return [value, set] as const;
}

// Custom hook 3: useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

type Post = { id: number; title: string };

export default function CustomHooksPage() {
  const { data, loading } = useFetch<Post[]>("https://jsonplaceholder.typicode.com/posts?_limit=3");
  const [name, setName] = useLocalStorage("custom-hook-name", "");
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search, 500);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🪝 Custom Hooks</h1>
        <p className="text-slate-400 mt-1">Extract and reuse stateful logic across components.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">useFetch(url)</h2>
          <p className="text-slate-500 text-xs mb-4">Returns data, loading, error — reusable anywhere</p>
          {loading ? <div className="text-slate-400 animate-pulse text-sm">Loading posts...</div> : (
            <div className="space-y-2">
              {data?.map(p => <div key={p.id} className="text-slate-300 text-sm p-2 bg-slate-700 rounded-lg truncate">{p.id}. {p.title}</div>)}
            </div>
          )}
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">useLocalStorage(key, initial)</h2>
          <p className="text-slate-500 text-xs mb-4">Persists state to localStorage automatically</p>
          <input value={name} onChange={e => setName(e.target.value)} placeholder="Type your name..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" />
          {name && <p className="text-green-400 text-sm mt-2">Saved! Refresh the page — it persists ✓</p>}
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-1">useDebounce(value, delay)</h2>
          <p className="text-slate-500 text-xs mb-4">Delays updating value until user stops typing (500ms)</p>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Type to search..."
            className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500" />
          <div className="mt-3 text-sm space-y-1">
            <p><span className="text-slate-400">Typed:</span> <span className="text-orange-400">{search || "—"}</span></p>
            <p><span className="text-slate-400">Debounced:</span> <span className="text-green-400">{debounced || "—"}</span></p>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Custom hooks must start with <code className="text-green-400">use</code>. They let you share stateful logic — not UI — between components.
        </p>
      </div>
    </div>
  );
}

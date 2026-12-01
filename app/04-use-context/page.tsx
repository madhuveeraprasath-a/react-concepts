"use client";
import { createContext, useContext, useState } from "react";
import Link from "next/link";

type Theme = "light" | "dark" | "blue";
const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void }>({
  theme: "dark", setTheme: () => {},
});

function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

function ThemedCard() {
  const { theme } = useContext(ThemeContext);
  const styles: Record<Theme, string> = {
    dark: "bg-slate-700 text-white border-slate-600",
    light: "bg-white text-slate-900 border-gray-200",
    blue: "bg-blue-700 text-white border-blue-500",
  };
  return (
    <div className={`p-4 rounded-xl border ${styles[theme]}`}>
      <p className="font-semibold">I am a themed card!</p>
      <p className="text-sm opacity-70">Current theme: <strong>{theme}</strong></p>
    </div>
  );
}

function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <div className="flex gap-2">
      {(["dark", "light", "blue"] as Theme[]).map(t => (
        <button key={t} onClick={() => setTheme(t)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold capitalize transition ${theme === t ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300 hover:bg-slate-600"}`}>
          {t}
        </button>
      ))}
    </div>
  );
}

export default function UseContextPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🌐 useContext</h1>
        <p className="text-slate-400 mt-1">Share state across the component tree without prop drilling.</p>
      </div>

      <ThemeProvider>
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700 space-y-4">
          <h2 className="font-semibold text-white">Theme Switcher Demo</h2>
          <p className="text-slate-400 text-sm">Both components below read from the same context — no props passed!</p>
          <ThemeSwitcher />
          <ThemedCard />
        </div>
      </ThemeProvider>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">How it works</h2>
        <div className="space-y-2 text-sm text-slate-400">
          <p>1. <code className="text-green-400">createContext()</code> — creates the context object</p>
          <p>2. <code className="text-green-400">{"<Context.Provider value={{...}}>"}</code> — wraps the tree and provides value</p>
          <p>3. <code className="text-green-400">useContext(Context)</code> — any child reads the value directly</p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Context re-renders ALL consumers when value changes. For performance, split contexts by concern or use memoization.
        </p>
      </div>
    </div>
  );
}

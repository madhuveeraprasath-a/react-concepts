import Link from "next/link";

const concepts = [
  { id: "01-use-state", title: "useState", tag: "Core", desc: "Counter, toggle, form input management", emoji: "🔢" },
  { id: "02-use-effect", title: "useEffect", tag: "Core", desc: "Data fetch, cleanup, dependency array", emoji: "⚡" },
  { id: "03-use-ref", title: "useRef", tag: "Core", desc: "DOM focus, previous value, skip re-render", emoji: "📌" },
  { id: "04-use-context", title: "useContext", tag: "Core", desc: "Theme switcher, global state sharing", emoji: "🌐" },
  { id: "05-use-reducer", title: "useReducer", tag: "Core", desc: "Cart & todo with reducer pattern", emoji: "🔄" },
  { id: "06-use-memo-callback", title: "useMemo & useCallback", tag: "Core", desc: "Performance optimization demos", emoji: "⚡" },
  { id: "07-custom-hooks", title: "Custom Hooks", tag: "Core", desc: "useFetch, useLocalStorage, useDebounce", emoji: "🪝" },
  { id: "08-compound-components", title: "Compound Components", tag: "Pattern", desc: "Tabs and Accordion pattern", emoji: "🧩" },
  { id: "09-render-props", title: "Render Props", tag: "Pattern", desc: "Mouse tracker with render prop", emoji: "🖱️" },
  { id: "10-hoc", title: "Higher Order Components", tag: "Pattern", desc: "withAuth, withLoading wrapper", emoji: "🔝" },
  { id: "11-controlled-uncontrolled", title: "Controlled vs Uncontrolled", tag: "Pattern", desc: "Form input comparison", emoji: "🎛️" },
  { id: "12-lifting-state", title: "Lifting State Up", tag: "Pattern", desc: "Sibling component communication", emoji: "⬆️" },
  { id: "13-lazy-suspense", title: "Lazy & Suspense", tag: "Advanced", desc: "Code splitting with loading fallback", emoji: "💤" },
  { id: "14-error-boundary", title: "Error Boundary", tag: "Advanced", desc: "Graceful error UI with class component", emoji: "🛡️" },
  { id: "15-portals", title: "Portals", tag: "Advanced", desc: "Render modal outside root DOM node", emoji: "🚪" },
  { id: "16-forwarding-refs", title: "Forwarding Refs", tag: "Advanced", desc: "Parent controlling child component", emoji: "🔗" },
];

const tagColor: Record<string, string> = {
  Core: "bg-blue-900 text-blue-300",
  Pattern: "bg-purple-900 text-purple-300",
  Advanced: "bg-orange-900 text-orange-300",
};

export default function Home() {
  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white mb-2">⚛️ React Concepts</h1>
        <p className="text-slate-400 text-lg">16 essential React concepts with live demos — built for interview prep.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {concepts.map((c, i) => (
          <Link
            key={c.id}
            href={`/${c.id}`}
            className="group block p-5 rounded-xl border border-slate-700 bg-slate-800 hover:border-blue-500 hover:bg-slate-750 transition-all"
          >
            <div className="flex items-start gap-3">
              <span className="text-2xl">{c.emoji}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-slate-400 text-xs font-mono">#{String(i + 1).padStart(2, "0")}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${tagColor[c.tag]}`}>{c.tag}</span>
                </div>
                <div className="font-bold text-white group-hover:text-blue-400 transition-colors">{c.title}</div>
                <div className="text-slate-400 text-sm mt-0.5">{c.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 text-center text-slate-600 text-sm">
        Built with Next.js · App Router · TypeScript · Tailwind CSS
      </div>
    </div>
  );
}

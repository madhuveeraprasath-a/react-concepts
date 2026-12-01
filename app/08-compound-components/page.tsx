"use client";
import { createContext, useContext, useState } from "react";
import Link from "next/link";

// Tabs compound component
const TabsCtx = createContext<{ active: string; setActive: (s: string) => void }>({ active: "", setActive: () => {} });

function Tabs({ children, defaultTab }: { children: React.ReactNode; defaultTab: string }) {
  const [active, setActive] = useState(defaultTab);
  return <TabsCtx.Provider value={{ active, setActive }}><div>{children}</div></TabsCtx.Provider>;
}
function TabList({ children }: { children: React.ReactNode }) {
  return <div className="flex border-b border-slate-600 mb-4">{children}</div>;
}
function Tab({ id, children }: { id: string; children: React.ReactNode }) {
  const { active, setActive } = useContext(TabsCtx);
  return (
    <button onClick={() => setActive(id)}
      className={`px-4 py-2 text-sm font-semibold border-b-2 transition ${active === id ? "border-blue-500 text-blue-400" : "border-transparent text-slate-400 hover:text-slate-300"}`}>
      {children}
    </button>
  );
}
function TabPanel({ id, children }: { id: string; children: React.ReactNode }) {
  const { active } = useContext(TabsCtx);
  return active === id ? <div className="text-slate-300 text-sm">{children}</div> : null;
}

// Accordion compound component
const AccordionCtx = createContext<{ open: string | null; toggle: (s: string) => void }>({ open: null, toggle: () => {} });

function Accordion({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setOpen(prev => prev === id ? null : id);
  return <AccordionCtx.Provider value={{ open, toggle }}><div className="space-y-2">{children}</div></AccordionCtx.Provider>;
}
function AccordionItem({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const { open, toggle } = useContext(AccordionCtx);
  const isOpen = open === id;
  return (
    <div className="border border-slate-600 rounded-lg overflow-hidden">
      <button onClick={() => toggle(id)} className="w-full flex justify-between items-center px-4 py-3 bg-slate-700 hover:bg-slate-600 text-left">
        <span className="font-semibold text-slate-200 text-sm">{title}</span>
        <span className={`text-slate-400 transition-transform ${isOpen ? "rotate-180" : ""}`}>▾</span>
      </button>
      {isOpen && <div className="px-4 py-3 text-slate-400 text-sm">{children}</div>}
    </div>
  );
}

export default function CompoundComponentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🧩 Compound Components</h1>
        <p className="text-slate-400 mt-1">Share implicit state between parent and child components via context.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Tabs</h2>
        <Tabs defaultTab="react">
          <TabList>
            <Tab id="react">React</Tab>
            <Tab id="vue">Vue</Tab>
            <Tab id="angular">Angular</Tab>
          </TabList>
          <TabPanel id="react">⚛️ React is a UI library by Meta. Uses JSX and virtual DOM.</TabPanel>
          <TabPanel id="vue">💚 Vue is a progressive framework. Known for its gentle learning curve.</TabPanel>
          <TabPanel id="angular">🔴 Angular is a full framework by Google. TypeScript first.</TabPanel>
        </Tabs>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Accordion</h2>
        <Accordion>
          <AccordionItem id="q1" title="What is React?">A declarative, component-based JavaScript library for building UIs.</AccordionItem>
          <AccordionItem id="q2" title="What is the Virtual DOM?">A lightweight copy of the real DOM. React diffs it to minimize actual DOM updates.</AccordionItem>
          <AccordionItem id="q3" title="What are React hooks?">Functions that let you use state and lifecycle features in functional components.</AccordionItem>
        </Accordion>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Compound components use context to share state implicitly. The API is expressive: <code className="text-green-400">&lt;Tabs&gt;&lt;Tab&gt;&lt;TabPanel&gt;</code> — consumers control composition.
        </p>
      </div>
    </div>
  );
}

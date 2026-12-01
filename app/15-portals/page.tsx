"use client";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

function Modal({ onClose, title, children }: { onClose: () => void; title: string; children: React.ReactNode }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      {/* Modal */}
      <div className="relative z-10 w-full max-w-md mx-4 bg-slate-800 border border-slate-600 rounded-2xl shadow-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-700">
          <h3 className="font-bold text-white text-lg">{title}</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-700 text-slate-400 hover:text-white transition">✕</button>
        </div>
        <div className="p-5">{children}</div>
        <div className="flex justify-end gap-3 p-5 border-t border-slate-700">
          <button onClick={onClose} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">Cancel</button>
          <button onClick={onClose} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-semibold">Confirm</button>
        </div>
      </div>
    </div>,
    document.body
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  return createPortal(
    <div className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-green-700 text-white rounded-xl shadow-lg flex items-center gap-3 animate-bounce">
      <span>✅</span>
      <span className="text-sm font-semibold">{message}</span>
      <button onClick={onClose} className="text-green-300 hover:text-white text-xs">✕</button>
    </div>,
    document.body
  );
}

export default function PortalsPage() {
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🚪 Portals</h1>
        <p className="text-slate-400 mt-1">Render children into a DOM node outside the parent component.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Live Demos</h2>
        <div className="flex gap-3 flex-wrap">
          <button onClick={() => setShowModal(true)}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-semibold text-sm">
            🚪 Open Modal (Portal)
          </button>
          <button onClick={() => setShowToast(true)}
            className="px-5 py-2.5 bg-green-700 hover:bg-green-600 rounded-lg text-white font-semibold text-sm">
            🔔 Show Toast (Portal)
          </button>
        </div>
        <p className="text-slate-500 text-xs mt-4">Both render into <code className="text-green-400">document.body</code> — outside this div — avoiding overflow/z-index issues</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Why portals?</h2>
        <div className="space-y-2 text-sm text-slate-400">
          <p>• <span className="text-slate-300">Modals & dialogs</span> — escape <code className="text-green-400">overflow: hidden</code> parent</p>
          <p>• <span className="text-slate-300">Tooltips</span> — avoid z-index stacking context issues</p>
          <p>• <span className="text-slate-300">Toasts / notifications</span> — always visible at top of DOM</p>
          <p>• Events still bubble up through React tree (not DOM tree) ✓</p>
        </div>
      </div>

      {showModal && (
        <Modal title="Portal Modal" onClose={() => setShowModal(false)}>
          <p className="text-slate-400 text-sm leading-relaxed">
            This modal is rendered via <code className="text-green-400">createPortal()</code> directly into <code className="text-green-400">document.body</code>,
            but React events still work normally. Press <kbd className="px-1 py-0.5 bg-slate-700 rounded text-xs">Esc</kbd> to close.
          </p>
        </Modal>
      )}

      {showToast && <Toast message="Action completed successfully!" onClose={() => setShowToast(false)} />}

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">createPortal(children, domNode)</code> renders outside the React tree in the DOM, but stays inside the React tree for events and context.
        </p>
      </div>
    </div>
  );
}

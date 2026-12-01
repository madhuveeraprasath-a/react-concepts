"use client";
import React, { forwardRef, useRef, useState, useImperativeHandle } from "react";
import Link from "next/link";

// Basic forwardRef
const FancyInput = forwardRef<HTMLInputElement, { placeholder?: string; label: string }>(
  ({ placeholder, label }, ref) => (
    <div>
      <label className="block text-slate-400 text-xs mb-1 font-semibold uppercase tracking-wider">{label}</label>
      <input
        ref={ref}
        placeholder={placeholder}
        className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
      />
    </div>
  )
);
FancyInput.displayName = "FancyInput";

// useImperativeHandle — expose custom methods
interface VideoHandle {
  play: () => void;
  pause: () => void;
  reset: () => void;
}

const FakeVideo = forwardRef<VideoHandle, object>((_props, ref) => {
  const [state, setState] = useState<"idle" | "playing" | "paused">("idle");

  useImperativeHandle(ref, () => ({
    play: () => setState("playing"),
    pause: () => setState("paused"),
    reset: () => setState("idle"),
  }));

  return (
    <div className={`p-6 rounded-xl border-2 flex flex-col items-center justify-center gap-2 h-32 transition-colors ${
      state === "playing" ? "bg-green-900/30 border-green-600" :
      state === "paused" ? "bg-yellow-900/30 border-yellow-600" :
      "bg-slate-700 border-slate-600"
    }`}>
      <div className="text-4xl">
        {state === "playing" ? "▶️" : state === "paused" ? "⏸️" : "🎬"}
      </div>
      <span className={`text-sm font-semibold capitalize ${
        state === "playing" ? "text-green-400" : state === "paused" ? "text-yellow-400" : "text-slate-400"
      }`}>{state === "idle" ? "Ready" : state}</span>
    </div>
  );
});
FakeVideo.displayName = "FakeVideo";

export default function ForwardingRefsPage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const secondRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<VideoHandle>(null);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔗 Forwarding Refs</h1>
        <p className="text-slate-400 mt-1">Pass refs through components to access child DOM nodes or expose imperative methods.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">1. forwardRef — parent controls child DOM</h2>
          <div className="space-y-3 mb-4">
            <FancyInput ref={inputRef} label="First Name" placeholder="Focus me with button..." />
            <FancyInput ref={secondRef} label="Last Name" placeholder="Or focus me..." />
          </div>
          <div className="flex gap-2">
            <button onClick={() => inputRef.current?.focus()}
              className="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm">Focus First</button>
            <button onClick={() => secondRef.current?.focus()}
              className="px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-white text-sm">Focus Last</button>
          </div>
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-2">2. useImperativeHandle — expose custom API</h2>
          <p className="text-slate-500 text-xs mb-4">Parent controls the child via custom methods, not direct DOM access</p>
          <FakeVideo ref={videoRef as React.RefObject<VideoHandle>} />
          <div className="flex gap-2 mt-4">
            <button onClick={() => videoRef.current?.play()}
              className="flex-1 py-2 bg-green-700 hover:bg-green-600 rounded-lg text-white text-sm font-semibold">▶ Play</button>
            <button onClick={() => videoRef.current?.pause()}
              className="flex-1 py-2 bg-yellow-700 hover:bg-yellow-600 rounded-lg text-white text-sm font-semibold">⏸ Pause</button>
            <button onClick={() => videoRef.current?.reset()}
              className="flex-1 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm font-semibold">↺ Reset</button>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> <code className="text-green-400">forwardRef</code> passes refs down. <code className="text-green-400">useImperativeHandle</code> lets you control WHAT the parent can access — a safer, explicit API.
        </p>
      </div>
    </div>
  );
}

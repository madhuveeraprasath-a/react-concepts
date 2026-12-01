"use client";
import { Component, useState } from "react";
import Link from "next/link";

// Error Boundary must be a class component
class ErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // In production: send to error reporting service
    console.error("Caught by ErrorBoundary:", error, info);
  }

  reset() { this.setState({ hasError: false, error: null }); }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-5 bg-red-900/30 border border-red-700 rounded-xl">
          <div className="text-red-400 font-bold mb-2">🛡️ Something went wrong</div>
          <p className="text-red-300 text-sm mb-4 font-mono">{this.state.error?.message}</p>
          <button onClick={() => this.reset()}
            className="px-4 py-2 bg-red-700 hover:bg-red-600 rounded-lg text-white text-sm font-semibold">
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function BuggyComponent({ shouldCrash }: { shouldCrash: boolean }) {
  if (shouldCrash) throw new Error("💥 This component crashed intentionally!");
  return (
    <div className="p-4 bg-green-900/30 border border-green-700 rounded-xl">
      <p className="text-green-400 font-semibold">✅ Component rendered successfully!</p>
      <p className="text-slate-400 text-sm mt-1">Click the button to simulate a crash</p>
    </div>
  );
}

export default function ErrorBoundaryPage() {
  const [shouldCrash, setShouldCrash] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🛡️ Error Boundary</h1>
        <p className="text-slate-400 mt-1">Catch JavaScript errors in component tree and show a fallback UI.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Live Demo</h2>
        <button
          onClick={() => setShouldCrash(c => !c)}
          className="mb-4 px-4 py-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-white text-sm font-semibold"
        >
          {shouldCrash ? "Reset" : "💥 Crash the Component"}
        </button>

        <ErrorBoundary>
          <BuggyComponent shouldCrash={shouldCrash} />
        </ErrorBoundary>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Key lifecycle methods</h2>
        <div className="space-y-3 text-sm text-slate-400">
          <div className="p-3 bg-slate-700 rounded-lg">
            <code className="text-green-400">static getDerivedStateFromError(error)</code>
            <p className="mt-1 text-xs">Called during render. Update state to show fallback UI.</p>
          </div>
          <div className="p-3 bg-slate-700 rounded-lg">
            <code className="text-green-400">componentDidCatch(error, info)</code>
            <p className="mt-1 text-xs">Called after render. Use for logging to error services (Sentry, etc.).</p>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">What errors are NOT caught?</h2>
        <ul className="text-slate-400 text-sm space-y-1">
          <li>• Event handlers (use try/catch there)</li>
          <li>• Async code (setTimeout, fetch)</li>
          <li>• Server-side rendering errors</li>
          <li>• Errors in the boundary itself</li>
        </ul>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Error boundaries must be class components. Libraries like <code className="text-green-400">react-error-boundary</code> provide a hook-friendly wrapper.
        </p>
      </div>
    </div>
  );
}

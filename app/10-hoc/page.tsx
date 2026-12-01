"use client";
import { useState, ComponentType } from "react";
import Link from "next/link";

// HOC 1: withLoading
function withLoading<P extends object>(Component: ComponentType<P>) {
  return function WithLoadingWrapper({ isLoading, ...props }: P & { isLoading: boolean }) {
    if (isLoading) return (
      <div className="flex items-center gap-2 text-slate-400 p-4">
        <div className="w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm">Loading...</span>
      </div>
    );
    return <Component {...(props as P)} />;
  };
}

// HOC 2: withAuth
function withAuth<P extends object>(Component: ComponentType<P>) {
  return function WithAuthWrapper({ isAuthenticated, ...props }: P & { isAuthenticated: boolean }) {
    if (!isAuthenticated) return (
      <div className="p-4 bg-red-900/30 border border-red-700 rounded-lg text-red-400 text-sm">
        🔒 Access denied. Please log in to view this content.
      </div>
    );
    return <Component {...(props as P)} />;
  };
}

// Base components
function UserProfile({ name, email }: { name: string; email: string }) {
  return (
    <div className="p-4 bg-slate-700 rounded-lg">
      <p className="font-semibold text-white">{name}</p>
      <p className="text-slate-400 text-sm">{email}</p>
    </div>
  );
}

function SecretDashboard() {
  return (
    <div className="p-4 bg-green-900/30 border border-green-700 rounded-lg">
      <p className="text-green-400 font-semibold">🎉 Welcome to the secret dashboard!</p>
      <p className="text-slate-400 text-sm mt-1">You have access because you are authenticated.</p>
    </div>
  );
}

const UserProfileWithLoading = withLoading(UserProfile);
const SecretDashboardWithAuth = withAuth(SecretDashboard);

export default function HOCPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔝 Higher Order Components</h1>
        <p className="text-slate-400 mt-1">A function that takes a component and returns an enhanced component.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">withLoading HOC</h2>
          <div className="flex gap-3 mb-4">
            <button onClick={() => setIsLoading(true)} className={`px-3 py-1.5 rounded-lg text-sm ${isLoading ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300"}`}>Loading</button>
            <button onClick={() => setIsLoading(false)} className={`px-3 py-1.5 rounded-lg text-sm ${!isLoading ? "bg-blue-600 text-white" : "bg-slate-700 text-slate-300"}`}>Loaded</button>
          </div>
          <UserProfileWithLoading isLoading={isLoading} name="Madhu Veera" email="madhu@example.com" />
        </div>

        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">withAuth HOC</h2>
          <div className="flex gap-3 mb-4">
            <button onClick={() => setIsAuthenticated(false)} className={`px-3 py-1.5 rounded-lg text-sm ${!isAuthenticated ? "bg-red-700 text-white" : "bg-slate-700 text-slate-300"}`}>Logged Out</button>
            <button onClick={() => setIsAuthenticated(true)} className={`px-3 py-1.5 rounded-lg text-sm ${isAuthenticated ? "bg-green-700 text-white" : "bg-slate-700 text-slate-300"}`}>Logged In</button>
          </div>
          <SecretDashboardWithAuth isAuthenticated={isAuthenticated} />
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> HOCs add cross-cutting concerns (auth, logging, loading) without modifying the base component. Modern alternative: custom hooks + composition.
        </p>
      </div>
    </div>
  );
}

"use client";
import { useReducer } from "react";
import Link from "next/link";

type Item = { id: number; name: string; qty: number };
type State = { items: Item[] };
type Action =
  | { type: "ADD"; name: string }
  | { type: "INCREMENT"; id: number }
  | { type: "DECREMENT"; id: number }
  | { type: "REMOVE"; id: number };

function cartReducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD":
      const existing = state.items.find(i => i.name === action.name);
      if (existing) return { items: state.items.map(i => i.id === existing.id ? { ...i, qty: i.qty + 1 } : i) };
      return { items: [...state.items, { id: Date.now(), name: action.name, qty: 1 }] };
    case "INCREMENT":
      return { items: state.items.map(i => i.id === action.id ? { ...i, qty: i.qty + 1 } : i) };
    case "DECREMENT":
      return { items: state.items.map(i => i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i) };
    case "REMOVE":
      return { items: state.items.filter(i => i.id !== action.id) };
    default:
      return state;
  }
}

const products = ["🍎 Apple", "🥦 Broccoli", "🥛 Milk", "🧀 Cheese", "🍞 Bread"];

export default function UseReducerPage() {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });
  const total = state.items.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-blue-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔄 useReducer</h1>
        <p className="text-slate-400 mt-1">Manages complex state logic with actions and a reducer function.</p>
      </div>

      <div className="grid gap-6">
        <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
          <h2 className="font-semibold text-white mb-4">Shopping Cart Demo</h2>
          <div className="flex flex-wrap gap-2 mb-6">
            {products.map(p => (
              <button key={p} onClick={() => dispatch({ type: "ADD", name: p })}
                className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-sm text-slate-200">
                + {p}
              </button>
            ))}
          </div>

          {state.items.length === 0 ? (
            <p className="text-slate-500 text-sm">Cart is empty. Add items above.</p>
          ) : (
            <div className="space-y-2">
              {state.items.map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 bg-slate-700 rounded-lg">
                  <span className="text-slate-200 text-sm">{item.name}</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => dispatch({ type: "DECREMENT", id: item.id })}
                      className="w-7 h-7 bg-slate-600 hover:bg-slate-500 rounded text-white font-bold">−</button>
                    <span className="text-white font-bold w-6 text-center">{item.qty}</span>
                    <button onClick={() => dispatch({ type: "INCREMENT", id: item.id })}
                      className="w-7 h-7 bg-slate-600 hover:bg-slate-500 rounded text-white font-bold">+</button>
                    <button onClick={() => dispatch({ type: "REMOVE", id: item.id })}
                      className="w-7 h-7 bg-red-900 hover:bg-red-800 rounded text-red-300 text-xs">✕</button>
                  </div>
                </div>
              ))}
              <div className="pt-2 text-right text-slate-400 text-sm">
                Total items: <span className="text-white font-bold">{total}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700">
        <p className="text-slate-400 text-sm font-mono">
          <span className="text-blue-400">Key point:</span> Use <code className="text-green-400">useReducer</code> over <code className="text-green-400">useState</code> when state has multiple sub-values or next state depends on previous state in complex ways.
        </p>
      </div>
    </div>
  );
}

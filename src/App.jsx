import { useState } from "react";

const CATEGORIES = [
  { name: "Food", color: "bg-orange-500" },
  { name: "Travel", color: "bg-blue-500" },
  { name: "Bills", color: "bg-violet-500" },
  { name: "Shopping", color: "bg-pink-500" },
  { name: "Other", color: "bg-emerald-500" },
];

const getCat = (name) => CATEGORIES.find((c) => c.name === name) || CATEGORIES[4];

function DonutChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.total, 0);
  if (total === 0) return null;

  const colors = {
    "bg-orange-500": "#f97316",
    "bg-blue-500": "#3b82f6",
    "bg-violet-500": "#8b5cf6",
    "bg-pink-500": "#ec4899",
    "bg-emerald-500": "#10b981",
  };

  let cumulative = 0;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative w-36 h-36 mx-auto">
      <svg viewBox="0 0 160 160" className="w-36 h-36 -rotate-90">
        <circle cx="80" cy="80" r={radius} fill="none" stroke="#1e293b" strokeWidth="18" />
        {data.map((d) => {
          const fraction = d.total / total;
          const dash = fraction * circumference;
          const offset = cumulative * circumference;
          cumulative += fraction;
          return (
            <circle
              key={d.name}
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={colors[d.color]}
              strokeWidth="18"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
              className="transition-all duration-700 ease-out"
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-slate-400 font-medium">Total</span>
        <span className="text-lg font-bold text-white">₹{total.toLocaleString()}</span>
      </div>
    </div>
  );
}

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-slate-50">
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #e2e8f0 1px, transparent 1px), linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-[-10%] left-[-5%] w-[450px] h-[450px] rounded-full bg-gradient-to-br from-violet-300/40 to-blue-300/30 blur-3xl animate-[drift1_18s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-15%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-pink-300/30 to-orange-200/30 blur-3xl animate-[drift2_22s_ease-in-out_infinite]" />
      <div className="absolute top-[30%] right-[15%] w-[300px] h-[300px] rounded-full bg-gradient-to-br from-emerald-200/30 to-teal-200/20 blur-3xl animate-[drift3_25s_ease-in-out_infinite]" />
    </div>
  );
}

export default function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Groceries", amount: 450, category: "Food" },
    { id: 2, title: "Bus pass", amount: 200, category: "Travel" },
    { id: 3, title: "Electricity bill", amount: 1200, category: "Bills" },
  ]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [removingId, setRemovingId] = useState(null);

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const addExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    setExpenses([{ id: Date.now(), title, amount: Number(amount), category }, ...expenses]);
    setTitle("");
    setAmount("");
  };

  const deleteExpense = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      setExpenses((prev) => prev.filter((e) => e.id !== id));
      setRemovingId(null);
    }, 200);
  };

  const totalsByCategory = CATEGORIES.map((c) => ({
    ...c,
    total: expenses.filter((e) => e.category === c.name).reduce((s, e) => s + e.amount, 0),
  })).filter((c) => c.total > 0);

  const maxCatTotal = Math.max(...totalsByCategory.map((c) => c.total), 1);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative">
      <AnimatedBackground />

      <div className="text-center mb-8 animate-[fadeIn_0.4s_ease-out]">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">Personal Finance</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Pulse<span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">Ledger</span>
        </h1>
        <p className="text-sm text-slate-500 mt-1">Track every rupee, see every pattern.</p>
      </div>

      <div className="w-full max-w-4xl grid md:grid-cols-5 gap-6">

        {/* Left panel — summary */}
        <div className="md:col-span-2 bg-slate-900 rounded-2xl p-7 text-white flex flex-col justify-between shadow-xl shadow-slate-900/10 animate-[fadeIn_0.4s_ease-out]">
          <div>
            <p className="text-sm text-slate-400 font-medium mb-1">Total Spent</p>
            <p className="text-4xl font-bold tracking-tight mb-6">₹{total.toLocaleString()}</p>

            <DonutChart data={totalsByCategory} />

            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold mb-3 mt-6">Breakdown</p>
            <div className="flex flex-col gap-3">
              {totalsByCategory.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-200">{c.name}</span>
                    <span className="text-slate-400 font-medium">₹{c.total}</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${c.color} rounded-full transition-all duration-700 ease-out`}
                      style={{ width: `${(c.total / maxCatTotal) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
              {totalsByCategory.length === 0 && (
                <p className="text-sm text-slate-500">No data yet</p>
              )}
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-8">{expenses.length} transaction{expenses.length !== 1 ? "s" : ""} recorded</p>
        </div>

        {/* Right panel — form + list */}
        <div className="md:col-span-3 bg-white/90 backdrop-blur-sm rounded-2xl p-7 shadow-xl shadow-slate-200 animate-[fadeIn_0.5s_ease-out]">
          <h2 className="text-lg font-semibold text-slate-900 mb-5">Add a transaction</h2>

          <form onSubmit={addExpense} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 mb-3">
            <input
              className="border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all sm:col-span-2"
              placeholder="Title — e.g. Lunch with client"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <input
              type="number"
              className="border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all"
              placeholder="₹ Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            <select
              className="border border-slate-200 rounded-lg px-3 py-2.5 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400 transition-all bg-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {CATEGORIES.map((c) => (
                <option key={c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
            <button
              type="submit"
              className="sm:col-span-2 bg-slate-900 text-white rounded-lg py-2.5 text-sm font-medium hover:bg-slate-800 active:scale-[0.99] transition-all duration-150"
            >
              Add Expense
            </button>
          </form>

          <div className="border-t border-slate-100 pt-4 mt-4">
            <div className="flex flex-col gap-1.5 max-h-80 overflow-y-auto">
              {expenses.length === 0 && (
                <p className="text-center text-slate-400 text-sm py-10">No transactions yet.</p>
              )}
              {expenses.map((e) => {
                const cat = getCat(e.category);
                return (
                  <div
                    key={e.id}
                    className={`group flex items-center justify-between px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-all duration-200 ${
                      removingId === e.id ? "opacity-0 -translate-x-2" : "opacity-100 translate-x-0"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${cat.color}`} />
                      <div>
                        <p className="text-sm font-medium text-slate-800">{e.title}</p>
                        <p className="text-xs text-slate-400">{e.category}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-slate-800">₹{e.amount}</span>
                      <button
                        onClick={() => deleteExpense(e.id)}
                        className="opacity-0 group-hover:opacity-100 text-xs text-slate-400 hover:text-red-500 transition-all duration-150"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
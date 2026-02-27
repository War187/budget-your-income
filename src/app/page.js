"use client";
import { useState, useEffect } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const [name, setName] = useState("");
  const [income, setIncome] = useState("");
  const [extraIncome, setExtraIncome] = useState("");
  const [expenses, setExpenses] = useState([{ description: "", amount: "" }]);
  const [savingsExpense, setSavingsExpense] = useState("");
  const [extraSavings, setExtraSavings] = useState("");

  const router = useRouter();

useEffect(() => {
  const unsubscribe = onAuthStateChanged(auth, (user) => {
    if (!user) {
      router.push("/login");
    }
  });

  return () => unsubscribe();
}, [router]);

  // 🔹 LOAD saved data when page opens
  useEffect(() => {
    const savedData = localStorage.getItem("budgetData");
    if (savedData) {
      const data = JSON.parse(savedData);
      setName(data.name || "");
      setIncome(data.income || "");
      setExtraIncome(data.extraIncome || "");
      setExpenses(data.expenses || [{ description: "", amount: "" }]);
      setSavingsExpense(data.savingsExpense || "");
      setExtraSavings(data.extraSavings || "");
    }
  }, []);

  // 🔹 SAVE automatically when any value changes
  useEffect(() => {
    const data = {
      name,
      income,
      extraIncome,
      expenses,
      savingsExpense,
      extraSavings,
    };
    localStorage.setItem("budgetData", JSON.stringify(data));
  }, [name, income, extraIncome, expenses, savingsExpense, extraSavings]);

  const handleExpenseChange = (index, field, value) => {
    const updated = [...expenses];
    updated[index][field] = value;
    setExpenses(updated);
  };

  const addExpenseRow = () => {
    setExpenses([...expenses, { description: "", amount: "" }]);
  };

  const totalIncome = Number(income) + Number(extraIncome);

  const totalExpenses =
    expenses.reduce(
      (acc, item) => acc + Number(item.amount || 0),
      0
    ) + Number(savingsExpense || 0);

  const surplus = totalIncome - totalExpenses;

  const totalSavings =
    Number(savingsExpense || 0) + Number(extraSavings || 0);

  return (
    <main className="min-h-screen bg-slate-900 text-slate-900 print:bg-white print:p-0">

      {/* HEADER */}
      <div className="bg-white shadow-lg p-6 flex justify-between items-center print:shadow-none">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white font-bold text-xl px-4 py-2 rounded-xl print:bg-black">
            BYI
          </div>
          <h1 className="text-3xl font-bold text-slate-800">
            Budget Your Income
          </h1>
        </div>

        <div className="text-lg font-semibold text-slate-600">
          {name ? `Budget for: ${name}` : ""}
        </div>
      </div>

      {/* PRINT BUTTON */}
      <div className="p-6 print:hidden">
        <button
          onClick={() => window.print()}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Print Budget
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-10 grid grid-cols-2 gap-10 print:grid-cols-1 print:p-6">

        {/* LEFT SIDE */}
        <div className="bg-white p-8 rounded-2xl shadow-xl print:shadow-none">

          <h2 className="text-2xl font-bold mb-6 text-slate-800">
            Profile & Income
          </h2>

          <label className="block font-semibold mb-2 text-slate-700">
            Your Name
          </label>
          <input
            className="w-full p-3 mb-6 border-2 border-slate-300 rounded-lg text-black text-lg"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="block font-semibold mb-2 text-slate-700">
            Income
          </label>
          <input
            type="number"
            className="w-full p-3 mb-6 border-2 border-slate-300 rounded-lg text-black text-lg"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />

          <label className="block font-semibold mb-2 text-slate-700">
            Extra Income
          </label>
          <input
            type="number"
            className="w-full p-3 border-2 border-slate-300 rounded-lg text-black text-lg"
            value={extraIncome}
            onChange={(e) => setExtraIncome(e.target.value)}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white p-8 rounded-2xl shadow-xl print:shadow-none">

          <h2 className="text-2xl font-bold mb-6 text-slate-800">
            Expenses
          </h2>

          {expenses.map((expense, index) => (
            <div key={index} className="grid grid-cols-3 gap-4 mb-4">
              <input
                className="col-span-2 p-3 border-2 border-slate-300 rounded-lg text-black text-lg"
                placeholder="Expense description"
                value={expense.description}
                onChange={(e) =>
                  handleExpenseChange(index, "description", e.target.value)
                }
              />
              <input
                type="number"
                className="p-3 border-2 border-slate-300 rounded-lg text-black text-lg"
                placeholder="Amount"
                value={expense.amount}
                onChange={(e) =>
                  handleExpenseChange(index, "amount", e.target.value)
                }
              />
            </div>
          ))}

          <button
            onClick={addExpenseRow}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg mb-6 hover:bg-blue-700 print:hidden"
          >
            + Add Expense
          </button>

          <label className="block font-semibold mb-2 text-slate-700">
            Savings (Part of Budget)
          </label>
          <input
            type="number"
            className="w-full p-3 border-2 border-slate-300 rounded-lg text-black text-lg"
            value={savingsExpense}
            onChange={(e) => setSavingsExpense(e.target.value)}
          />
        </div>

      </div>

      {/* SUMMARY */}
      <div className="p-10 grid grid-cols-3 gap-8 print:grid-cols-1 print:p-6">

        <div className="bg-white p-6 rounded-2xl shadow-lg print:shadow-none">
          <h3 className="font-bold text-xl mb-2 text-slate-700">
            Total Income
          </h3>
          <p className="text-2xl font-bold text-green-600">
            N$ {totalIncome}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg print:shadow-none">
          <h3 className="font-bold text-xl mb-2 text-slate-700">
            Total Expenses
          </h3>
          <p className="text-2xl font-bold text-red-600">
            N$ {totalExpenses}
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-lg print:shadow-none">
          <h3 className="font-bold text-xl mb-2 text-slate-700">
            Surplus
          </h3>
          <p className={`text-2xl font-bold ${surplus < 0 ? "text-red-600" : "text-blue-600"}`}>
            N$ {surplus}
          </p>
        </div>

      </div>

      {/* EXTRA SAVINGS */}
      <div className="px-10 pb-10 print:px-6">
        <div className="bg-white p-6 rounded-2xl shadow-lg print:shadow-none">
          <h3 className="font-bold text-xl mb-4 text-slate-700">
            Extra Savings (Not part of Budget)
          </h3>

          <input
            type="number"
            className="w-full p-3 border-2 border-slate-300 rounded-lg text-black text-lg mb-4"
            value={extraSavings}
            onChange={(e) => setExtraSavings(e.target.value)}
          />

          <h4 className="text-lg font-semibold text-slate-700">
            Total Savings (Budget + Extra):
          </h4>
          <p className="text-2xl font-bold text-green-700">
            N$ {totalSavings}
          </p>
        </div>
      </div>

    </main>
  );
}
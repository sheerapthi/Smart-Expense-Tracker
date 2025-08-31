// src/components/BarChartComp.jsx
import { BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import React, { useEffect, useState } from "react";

export default function BarChartComp() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch expenses directly from API
  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await fetch(
          "https://68b32b7ec28940c9e69e5591.mockapi.io/api/Smartexpense/Expense"
        );
        const data = await res.json();
        setExpenses(data);
      } catch (err) {
        console.error("Error fetching expenses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchExpenses();
  }, []);

  // ✅ Prepare chart data (group by category)
  const data = Object.entries(
    expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount }));

  // ✅ Dynamic colors based on amount
  const getColor = (amount) => {
    if (amount < 100) return "#4CAF50"; // green
    if (amount < 300) return "#FF9800"; // orange
    return "#F44336"; // red
  };

  if (loading) {
    return <div className="text-center text-gray-600">Loading chart...</div>;
  }

  return (
    <div className="flex justify-center items-center p-4 bg-gradient-to-r from-purple-100 via-pink-100 to-yellow-100 rounded-2xl shadow-xl">
      <BarChart width={450} height={320} data={data}>
        <XAxis dataKey="category" tick={{ fill: "#333", fontWeight: 600 }} />
        <YAxis tick={{ fill: "#333" }} />
        <Tooltip
          contentStyle={{
            background: "white",
            borderRadius: "10px",
            border: "1px solid #ccc",
          }}
        />
        <Bar dataKey="amount" radius={[10, 10, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getColor(entry.amount)} />
          ))}
        </Bar>
      </BarChart>
    </div>
  );
}

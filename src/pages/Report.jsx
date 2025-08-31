// src/pages/Reports.jsx
import React, { useEffect, useState } from "react";
import PieChartComp from "../components/PieChartComp";
import BarChartComp from "../components/BarChartComp";

export default function Reports() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch expenses from MockAPI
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

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading reports...</div>;
  }

  return (
    <div>
      {/* Charts Section */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-lg p-4">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Category Distribution</h3>
          <PieChartComp expenses={expenses} />
        </div>

        <div className="rounded-2xl shadow-lg bg-white/80 backdrop-blur-lg p-4">
          <h3 className="text-lg font-semibold mb-3 text-gray-700">Category by Amount</h3>
          <BarChartComp expenses={expenses} />
        </div>
      </div>
    </div>
  );
}

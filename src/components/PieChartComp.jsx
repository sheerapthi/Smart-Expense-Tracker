// src/components/PieChartComp.jsx
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import React, { useEffect, useState } from "react";

export default function PieChartComp() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch API Data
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

  // ✅ Transform data for Pie chart (group by category)
  const data = Object.entries(
    expenses.reduce((acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + Number(e.amount);
      return acc;
    }, {})
  ).map(([category, amount]) => ({ category, amount }));

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A28EFF", "#FF6F61"];

  // ✅ Custom Labels
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, index }) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        style={{ fontSize: "12px", fontWeight: "bold" }}
      >
        {`${data[index].category} (${data[index].amount})`}
      </text>
    );
  };

  if (loading) {
    return <div className="text-center text-gray-600">Loading chart...</div>;
  }

  return (
    <div className="bg-gradient-to-br from-purple-100 to-pink-100 shadow-md rounded-xl p-4 flex justify-center items-center">
      <PieChart width={380} height={320}>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          outerRadius={120}
          label={renderCustomizedLabel}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}

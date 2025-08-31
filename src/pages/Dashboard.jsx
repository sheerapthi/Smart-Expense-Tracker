import React, { useMemo } from "react";

export default function Dashboard({ expenses }) {
  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount), 0),
    [expenses]
  );

  const totalsByCategory = useMemo(() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + Number(e.amount);
    });
    return map;
  }, [expenses]);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">📊 Dashboard</h2>

      {/* Overview Section */}
      <div className="mb-8 rounded-2xl shadow-lg bg-white/80 backdrop-blur-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Overview</h3>
        <p className="font-medium mb-4">
          💰 Total Expenses: <span className="font-bold">₹{total}</span>
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Category</th>
                <th className="px-6 py-3 text-left">Amount</th>
                <th className="px-6 py-3 text-left">Latest Date</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(totalsByCategory).map(([cat, amt]) => {
                // get latest date for category
                const latest = expenses
                  .filter((e) => e.category === cat)
                  .map((e) => new Date(e.date))
                  .sort((a, b) => b - a)[0];

                return (
                  <tr
                    key={cat}
                    className="hover:bg-purple-50 transition duration-200"
                  >
                    <td className="px-6 py-3 font-medium text-gray-800">{cat}</td>
                    <td className="px-6 py-3 text-gray-700">₹{amt}</td>
                    <td className="px-6 py-3 text-gray-600">
                      {latest ? latest.toLocaleDateString() : "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

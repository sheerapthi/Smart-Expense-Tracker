import React, { useState, useEffect } from "react";
import { useNavigate ,useLocation} from "react-router-dom";
import Swal from "sweetalert2";

export default function ViewExpense() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation(); 
  const [filters, setFilters] = useState({
    category: "",
    startDate: "",
    endDate: "",
    minAmount: "",
    maxAmount: "",
  });

  // ✅ Fetch expenses from API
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
  }, [location]);

  // ✅ Handle filter changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  // ✅ Reset filters
  const resetFilters = () => {
    setFilters({
      category: "",
      startDate: "",
      endDate: "",
      minAmount: "",
      maxAmount: "",
    });
  };

  // ✅ Apply filters
  const filteredExpenses = expenses.filter((exp) => {
    const categoryMatch = filters.category
      ? exp.category.toLowerCase().includes(filters.category.toLowerCase())
      : true;

    const startDateMatch = filters.startDate
      ? new Date(exp.date) >= new Date(filters.startDate)
      : true;

    const endDateMatch = filters.endDate
      ? new Date(exp.date) <= new Date(filters.endDate)
      : true;

    const minAmountMatch = filters.minAmount
      ? exp.amount >= parseFloat(filters.minAmount)
      : true;

    const maxAmountMatch = filters.maxAmount
      ? exp.amount <= parseFloat(filters.maxAmount)
      : true;

    return categoryMatch && startDateMatch && endDateMatch && minAmountMatch && maxAmountMatch;
  });

  // ✅ Category badge colors
  const categoryColors = {
    Food: "bg-red-100 text-red-800",
    Transport: "bg-green-100 text-green-800",
    Shopping: "bg-yellow-100 text-yellow-800",
    Bills: "bg-blue-100 text-blue-800",
    Other: "bg-gray-100 text-gray-800",
  };

  // ✅ Delete handler (API call)
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This expense will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await fetch(
            `https://68b32b7ec28940c9e69e5591.mockapi.io/api/Smartexpense/Expense/${id}`,
            { method: "DELETE" }
          );
          setExpenses(expenses.filter((exp) => exp.id !== id));
          Swal.fire("Deleted!", "Your expense has been deleted.", "success");
        } catch (err) {
          console.error("Error deleting expense:", err);
          Swal.fire("Error!", "Failed to delete expense.", "error");
        }
      }
    });
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Loading expenses...</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">📊 View Expenses</h2>

      {/* Filters */}
      <div className="d-flex gap-2 mb-3 flex-wrap align-items-center">
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={filters.category}
          onChange={handleChange}
          className="form-control form-control-sm"
          style={{ maxWidth: "150px" }}
        />
        <input
          type="date"
          name="startDate"
          value={filters.startDate}
          onChange={handleChange}
          className="form-control form-control-sm"
          style={{ maxWidth: "170px" }}
        />
        <input
          type="date"
          name="endDate"
          value={filters.endDate}
          onChange={handleChange}
          className="form-control form-control-sm"
          style={{ maxWidth: "170px" }}
        />
        <input
          type="number"
          name="minAmount"
          placeholder="Min ₹"
          value={filters.minAmount}
          onChange={handleChange}
          className="form-control form-control-sm"
          style={{ maxWidth: "120px" }}
        />
        <input
          type="number"
          name="maxAmount"
          placeholder="Max ₹"
          value={filters.maxAmount}
          onChange={handleChange}
          className="form-control form-control-sm"
          style={{ maxWidth: "120px" }}
        />
        {/* Reset Button */}
        <button
          className="ml-2 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-sm text-sm"
          onClick={resetFilters}
        >
          Reset
        </button>
      </div>

      {/* Expenses Table */}
      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-200">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
              <th className="p-3">Title</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Category</th>
              <th className="p-3">Date</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredExpenses.length > 0 ? (
              filteredExpenses.map((exp, idx) => (
                <tr
                  key={exp.id}
                  className={`${idx % 2 === 0 ? "bg-gray-50" : "bg-white"} hover:bg-purple-50`}
                >
                  <td className="p-3">{exp.title}</td>
                  <td className="p-3 text-green-600 font-semibold">₹{exp.amount}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        categoryColors[exp.category] || categoryColors.Other
                      }`}
                    >
                      {exp.category}
                    </span>
                  </td>
                  <td className="p-3">{exp.date}</td>
                  <td className="p-3 text-center flex justify-center gap-2">
                    <button
                      onClick={() => navigate(`/edit-expense/${exp.id}`, { state: exp })}
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(exp.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-6 text-gray-500 italic">
                  No expenses found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

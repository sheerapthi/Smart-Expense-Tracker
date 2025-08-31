import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import "@fontsource/poppins";

export default function AddExpense() {
  const navigate = useNavigate();
  const location = useLocation();
  const editingExpense = location.state; // If coming from edit

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    note: "",
  });

  // Pre-fill form if editing
  useEffect(() => {
    if (editingExpense) {
      setForm({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date,
        note: editingExpense.note || "",
      });
    }
  }, [editingExpense]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, amount, category, date, note } = form;

    if (!title || !amount || !category || !date) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Please fill all required fields!",
      });
      return;
    }

    try {
      if (editingExpense) {
        // ✅ Update existing expense (PUT)
        await fetch(
          `https://68b32b7ec28940c9e69e5591.mockapi.io/api/Smartexpense/Expense/${editingExpense.id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, amount: parseFloat(amount) }),
          }
        );

        Swal.fire({
          icon: "success",
          title: "Updated!",
          text: `${title} expense has been updated successfully!`,
          timer: 1500,
          showConfirmButton: false,
        }).then(() => navigate("/view-expense"));
      } else {
        // ✅ Add new expense (POST)
        await fetch(
          "https://68b32b7ec28940c9e69e5591.mockapi.io/api/Smartexpense/Expense",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, amount: parseFloat(amount) }),
          }
        );

        Swal.fire({
          icon: "success",
          title: "Added!",
          text: `${title} expense has been added successfully!`,
          timer: 1500,
          showConfirmButton: false,
        }).then(() => navigate("/view-expense"));
      }
    } catch (error) {
      console.error("Error saving expense:", error);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Something went wrong while saving expense.",
      });
    }

    // Reset form
    setForm({ title: "", amount: "", category: "", date: "", note: "" });
  };

  const categoryColors = {
    Food: "bg-red-100 text-red-800",
    Transport: "bg-green-100 text-green-800",
    Shopping: "bg-yellow-100 text-yellow-800",
    Bills: "bg-blue-100 text-blue-800",
    Other: "bg-gray-100 text-gray-800",
  };

  return (
    <div className="min-h-screen font-poppins flex flex-col items-center justify-start py-12 bg-gradient-to-b from-purple-50 to-pink-50">
      <div className="max-w-md w-full rounded-3xl shadow-xl p-8 border border-gray-200 bg-transparent">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-900">
          {editingExpense ? "Edit Expense" : "Add Expense"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Title*</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Expense title"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-transparent text-gray-800"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Amount*</label>
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="₹0.00"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-transparent text-gray-800"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Category*</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-transparent text-gray-800"
            >
              <option value="">Select category</option>
              {Object.keys(categoryColors).map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Date*</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 bg-transparent text-gray-800"
            />
          </div>

          {/* Note */}
          <div>
            <label className="block font-medium text-gray-700 mb-1">Note (Optional)</label>
            <textarea
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Any additional details..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none bg-transparent text-gray-800"
              rows={3}
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg font-semibold transition shadow-lg"
          >
            {editingExpense ? "Update Expense" : "Add Expense"}
          </button>
        </form>
      </div>
    </div>
  );
}

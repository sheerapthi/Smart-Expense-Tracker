// src/App.jsx
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import ViewExpense from "./pages/ViewExpense";
import Report from "./pages/Report";

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  // ✅ Centralized expenses state (fetched from API)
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
    return <div className="flex items-center justify-center h-screen text-xl">Loading...</div>;
  }

  return (
    <BrowserRouter>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />

        {/* Main Content */}
        <div
          className={`flex-1 transition-all duration-300 p-4 ${
            isOpen ? "ml-64" : "ml-16"
          }`}
        >
          <Routes>
            <Route path="/" element={<Dashboard expenses={expenses} setExpenses={setExpenses}/>} />
            <Route
              path="/add-expense"
              element={<AddExpense expenses={expenses} setExpenses={setExpenses} />}
            />
            <Route
              path="/edit-expense/:id"
              element={<AddExpense expenses={expenses} setExpenses={setExpenses} />}
            />
            <Route
              path="/reports"
              element={<Report expenses={expenses} />}
            />
            <Route
              path="/view-expense"
              element={<ViewExpense expenses={expenses} setExpenses={setExpenses} />}
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

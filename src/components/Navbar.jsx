import React from "react"; 
import { Link } from "react-router-dom";
import { HiMenu, HiX, HiViewGrid, HiPlusCircle, HiChartPie, HiOutlineDocumentText } from "react-icons/hi";

export default function Navbar({ isOpen, setIsOpen }) {
  return (
    <div
      className={`fixed top-0 left-0 h-full bg-gradient-to-b from-purple-500 to-pink-500 text-white shadow-lg transition-all duration-300 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4">
        {isOpen && <h1 className="font-bold text-xl">💰 Expense Tracker</h1>}
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
        </button>
      </div>

      {/* Links */}
      <nav className="mt-10 flex flex-col space-y-4">
        <Link
          to="/"
          className={`py-2 px-4 rounded hover:bg-white hover:text-purple-500 transition flex items-center gap-2 ${
            !isOpen && "justify-center"
          }`}
        >
          <HiViewGrid size={24} />
          {isOpen && "Dashboard"}
        </Link>
        <Link
          to="/add-expense"
          className={`py-2 px-4 rounded hover:bg-white hover:text-purple-500 transition flex items-center gap-2 ${
            !isOpen && "justify-center"
          }`}
        >
          <HiPlusCircle size={24} />
          {isOpen && "Add Expense"}
        </Link>
        <Link
          to="/reports"
          className={`py-2 px-4 rounded hover:bg-white hover:text-purple-500 transition flex items-center gap-2 ${
            !isOpen && "justify-center"
          }`}
        >
          <HiChartPie size={24} />
          {isOpen && "Report"}
        </Link>
        <Link
          to="/view-expense"
          className={`py-2 px-4 rounded hover:bg-white hover:text-purple-500 transition flex items-center gap-2 ${
            !isOpen && "justify-center"
          }`}
        >
          <HiOutlineDocumentText size={24} />
          {isOpen && "View Expense"}
        </Link>
      </nav>
    </div>
  );
}

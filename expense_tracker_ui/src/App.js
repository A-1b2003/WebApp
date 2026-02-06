import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import AddExpense from "./pages/AddExpense";
import AllExpenses from "./pages/AllExpenses";
import Settings from "./pages/Settings";
import './App.css';

function App() {
  return (
    <div className="app-container">
      
      {/* HEADER */}
      <header className="header">
        <h1>Personal Expense Tracker</h1>

        {/* NAVIGATION TABS (use your nav-tabs class) */}
        <nav className="nav-tabs">
          <NavLink
            to="/"
            end
            className={({ isActive }) => isActive ? "active-tab" : ""}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/add"
            className={({ isActive }) => isActive ? "active-tab" : ""}
          >
            Add Expense
          </NavLink>

          <NavLink
            to="/all"
            className={({ isActive }) => isActive ? "active-tab" : ""}
          >
            All Expenses
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) => isActive ? "active-tab" : ""}
          >
            Settings
          </NavLink>
        </nav>
      </header>

      {/* PAGE CONTENT */}
      <div className="page-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddExpense />} />
          <Route path="/all" element={<AllExpenses />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;

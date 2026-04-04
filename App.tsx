import { Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MonthlyView from "./pages/MonthlyView";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <h1>Office Hydration</h1>
        <p>MANAGEMENT PORTAL</p>

        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active" : ""}>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to="/monthly" className={({ isActive }) => isActive ? "active" : ""}>
              Monthly View
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings" className={({ isActive }) => isActive ? "active" : ""}>
              Settings
            </NavLink>
          </li>
        </ul>
      </aside>

      {/* Pages */}
      <main className="main">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/monthly" element={<MonthlyView />} />
          <Route path="/settings" element={<Settings />} />

          {/* Default route */}
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>

    </div>
  );
}
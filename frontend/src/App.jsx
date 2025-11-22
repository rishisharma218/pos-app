import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Billing from "./pages/Billing.jsx";
import Inventory from "./pages/Inventory.jsx";
import Items from "./pages/Items.jsx";
import Reports from "./pages/Reports.jsx";
import Purchases from "./pages/Purchases.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", height: "100vh" }}>
        <aside style={{ width: "220px", padding: 20, borderRight: "1px solid #ddd" }}>
          <h2>POS System</h2>
          <nav>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li><NavLink to="/">Billing</NavLink></li>
              <li><NavLink to="/inventory">Inventory</NavLink></li>
              <li><NavLink to="/items">Items</NavLink></li>
              <li><NavLink to="/reports">Reports</NavLink></li>
              <li><NavLink to="/purchases">Purchases</NavLink></li>
            </ul>
          </nav>
        </aside>

        <main style={{ flex: 1, padding: 20 }}>
          <Routes>
            <Route path="/" element={<Billing />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/items" element={<Items />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/purchases" element={<Purchases />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

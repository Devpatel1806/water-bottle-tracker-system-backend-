import { useState, useEffect } from "react";

const Settings = () => {
  const [price, setPrice] = useState("5.50");
  const [history, setHistory] = useState([]);
  const [toast, setToast] = useState(null);

  // Load from localStorage on first render
  useEffect(() => {
    const savedHistory = localStorage.getItem("priceHistory");
    const savedPrice = localStorage.getItem("currentPrice");

    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    } else {
      const initialHistory = [
        { id: 1, date: "May 12, 2024", price: "5.50", status: "active" },
        { id: 2, date: "Jan 01, 2024", price: "5.25", status: "archived" },
        { id: 3, date: "Aug 15, 2023", price: "4.95", status: "archived" },
      ];
      setHistory(initialHistory);
    }

    if (savedPrice) {
      setPrice(savedPrice);
    }
  }, []);

  // Save to localStorage whenever history or price changes
  useEffect(() => {
    localStorage.setItem("priceHistory", JSON.stringify(history));
    localStorage.setItem("currentPrice", price);
  }, [history, price]);

  const handleUpdate = () => {
    const parsed = parseFloat(price);
    if (isNaN(parsed) || parsed <= 0) {
      showToast("❌ Please enter a valid price");
      return;
    }

    const formatted = parsed.toFixed(2);
    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    setHistory((prev) => [
      { id: Date.now(), date: today, price: formatted, status: "active" },
      ...prev.map((h) => ({ ...h, status: "archived" })),
    ]);

    setPrice(formatted);
    showToast("✓ Price updated successfully");
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <>
      <div className="main">
        <div className="settings-root">
          <div className="settings-container">

            {/* Header */}
            <div className="settings-header">
              <h1>Settings</h1>
              <p>Manage global system configurations and pricing logic.</p>
            </div>

            {/* Price Settings Card */}
            <div className="card" style={{ padding: "20px 24px", marginTop: 20 }}>
              <div className="price-settings-grid">
                <div>
                  <div className="card-label">Price Settings</div>
                  <p className="card-desc">
                    Define the standard cost per bottle of water. This value is
                    used to calculate total expenditures across the entire
                    department.
                  </p>
                </div>

                <div className="price-right">
                  <div className="price-input-label">Price per Bottle (₹)</div>
                  <div className="price-input-wrapper">
                    <span className="price-symbol">₹</span>
                    <input
                      className="price-input"
                      type="number"
                      step="0.01"
                      min="0"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                  <button className="btn-primary" onClick={handleUpdate}>
                    ↻ Update Price
                  </button>
                </div>
              </div>
            </div>

            {/* Price History Card */}
            <div className="card" style={{ padding: "20px 24px", marginTop: 20 }}>
              <div className="section-title">Price History</div>
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Effective Date</th>
                    <th>Price per Bottle</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((row) => (
                    <tr key={row.id}>
                      <td>{row.date}</td>
                      <td>₹{row.price}</td>
                      <td>
                        <span
                          className={`badge ${
                            row.status === "active"
                              ? "badge-active"
                              : "badge-archived"
                          }`}
                        >
                          {row.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Stats Row */}
            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-label">Total Changes</div>
                <div className="stat-value">{history.length}</div>
              </div>
              <div className="stat-item">
                <div className="stat-label">Last Update</div>
                <div className="stat-value">{history[0]?.date}</div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
};

export default Settings;
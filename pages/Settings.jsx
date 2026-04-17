import { useState, useEffect } from "react";
import API from "../api";
import { GiMoneyStack } from "react-icons/gi";


const Settings = () => {
  const [price, setPrice] = useState("");
  const [history, setHistory] = useState([]);
  const [showAll, setShowAll] = useState(false); // <-- new state
  const [toast, setToast] = useState(null);

  // 🔹 FETCH CURRENT PRICE & HISTORY
  const fetchPrice = async () => {
    try {
      const currentRes = await API.get("/price/current");
      const historyRes = await API.get("/price/history");

      setPrice(currentRes.data.price?.toString() || "");

      // Normalize status & add stable _id
      const sorted = (historyRes.data || [])
        .map((row, index) => ({
          ...row,
          _id: row._id || row.id || `price-${row.date}-${index}`,
          date: row.date || new Date().toISOString(),
          status: row.status ? row.status.toLowerCase() : "archived", // normalize
        }))
        .sort((a, b) => new Date(b.date) - new Date(a.date));

      setHistory(sorted);
    } catch (err) {
      console.log("Fetch Error:", err.response?.data || err.message);
      showToast("❌ Failed to fetch price data");
    }
  };

  useEffect(() => {
    fetchPrice();
  }, []);

  // 🔹 FORMAT DATE HELPER
  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // 🔹 UPDATE PRICE
  const handleUpdate = async () => {
    const parsed = parseFloat(price);
    if (isNaN(parsed) || parsed <= 0) {
      showToast("❌ Please enter a valid price");
      return;
    }

    try {
      await API.post("/price/set", { price: parsed });
      showToast("✅ Price updated successfully");

      const newEntry = {
        _id: `price-${Date.now()}`,
        price: parsed,
        date: new Date().toISOString(),
        status: "active",
      };

      const updatedHistory = history.map((row) =>
        row.status === "active" ? { ...row, status: "archived" } : row
      );

      setHistory([newEntry, ...updatedHistory]);
    } catch (err) {
      console.log("Update Error:", err.response?.data || err.message);
      showToast("❌ Update failed");
    }
  };

  // 🔹 TOAST
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  // 🔹 VISIBLE HISTORY
  const visibleHistory = showAll ? history : history.slice(0, 4);

  return (
    <>
      <div className="main">
        {/* <div className="settings-root">
          <div className="settings-container"> */}

        {/* HEADER */}
        <div className="settings-header">
          <h1>Settings</h1>
          <p>Manage global system configurations and pricing logic.</p>
        </div>

        {/* PRICE CARD */}
        <div className="card" style={{ padding: "20px 24px", marginTop: 40 }}>
          <div className="price-settings-grid">
            <div className="label-desc">
              <div className="card-label"><GiMoneyStack style={{ color: 'blue', fontSize: '25px' }} />Price Settings</div>
              <p className="card-desc">Define the standard cost per bottle of water. This value is <br /> used to calculate total expenditures across the entire <br />department.</p>
            </div>

            <div className="price-right">
              <div className="price-input-label">Price per Bottle (₹)</div>
              <div className="price-input-wrapper">
                <span className="price-symbol">₹</span>
                <input
                  className="price-input"
                  type="number"
                  step="0.01"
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

        {/* HISTORY */}
        <div className="card" style={{ marginTop: 60 }}>
          <div className="section-title">Price History</div>

          <table className="history-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {visibleHistory.length === 0 ? (
                <tr>
                  <td colSpan="3">No Data</td>
                </tr>
              ) : (
                visibleHistory.map((row) => {
                  const isActive = row.status === "active";
                  return (
                    <tr key={row._id}>
                      <td>{formatDate(row.date)}</td>
                      <td>₹{row.price}</td>
                      <td>
                        <span
                          className={`badge ${isActive ? "badge-Active" : "badge-Archived"}`}
                          style={{
                            backgroundColor: isActive ? "#3498db" : "#ccc",
                            color: "#fff",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            fontSize: "0.85rem",
                          }}
                        >
                          {isActive ? "Active" : "Archived"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>

          {/* VIEW ALL BUTTON */}
          {history.length > 5 && (
            <p className="view-all" onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show Less" : "View All Transaction History"}
            </p>
          )}
        </div>

        {/* STATS */}
        <div className="stats-row">
          <div className="stat-item">
            <div className="stat-label">Total Changes</div>
            <div className="stat-value">{history.length}</div>
          </div>
          <div className="stat-item">
            <div className="stat-label">Last Update</div>
            <div className="stat-value">
              {history[0] ? formatDate(history[0].date) : "-"}
            </div>
          </div>
        </div>

      </div>


      {/* TOAST */}
      {toast && <div className="toast">{toast}</div>}
    </>
  );
};

export default Settings;
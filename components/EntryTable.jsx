import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

const EntryTable = ({ data = [], onEdit, onDelete }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? data : data.slice(0, 4);

  const lastSync = new Date().toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      <div className="table-header">
        <h2>Recent Activity</h2>
      </div>
      <div className="cards" style={{ marginBottom: "80px" }}>
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Bottles</th>
              <th>Price</th>
              <th>Total Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {visibleData.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center" }}>
                  No Data Found
                </td>
              </tr>
            ) : (
              visibleData.map((item, i) => (
                <tr key={i}>
                  <td className="det">
                    {new Date(item.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </td>
                  <td>
                    <span className="badge">{item.bottle_count}</span>
                  </td>
                  <td className="prices">₹{Number(item.price_per_bottle).toFixed(2)}</td>
                  <td className="amount">₹{Number(item.amount).toFixed(2)}</td>
                  <td className="action-buttons">
                    <button className="btn-edit" onClick={() => onEdit(item)}>
                      <FaEdit />
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => onDelete(item._id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {data.length > 4 && (
          <p className="view-all" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "View All Transaction History"}
          </p>
        )}
      </div>

      {/* FIXED FOOTER */}
      <footer>
        <div className="fixed-footer">
          <span>Last Sync: {lastSync}</span>
        </div>
      </footer>
    </>
  );
};

export default EntryTable;
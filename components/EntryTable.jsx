import { useState } from "react";

const EntryTable = ({ data = [] }) => {
  const [showAll, setShowAll] = useState(false);

  const visibleData = showAll ? data : data.slice(0, 4);

  return (
    <div className="card">
      <div className="table-header">
        <h3>Recent Activity</h3>
      </div>

      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Bottles</th>
            <th>Price</th>
            <th>Total Amount</th>
            
          </tr>
        </thead>
        <tbody>
          {visibleData.length === 0 ? (
            <tr>
              <td colSpan="4">No Data</td>
            </tr>
          ) : (
            visibleData.map((item, i) => (
              <tr key={i}>
                <td>
                  {new Date(item.date).toLocaleDateString("en-US", {
                    month: "long",
                    day: "2-digit",
                    year: "numeric",
                  })}
                </td>
                <td>
                  <span className="badge">{item.bottle_count}</span>
                </td>
                <td>₹{Number(item.price_per_bottle).toFixed(2)}</td>
                <td>
                  <strong>₹{Number(item.amount).toFixed(2)}</strong>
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
  );
};

export default EntryTable;
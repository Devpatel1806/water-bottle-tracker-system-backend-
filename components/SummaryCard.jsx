import { useEffect, useState } from "react";

const SummaryCard = ({ totalBottles, totalAmount, days, price }) => {
  const [currentMonth, setCurrentMonth] = useState("");

  const getMonth = () =>
    new Date().toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });

  useEffect(() => {
    setCurrentMonth(getMonth());
    const interval = setInterval(() => {
      setCurrentMonth(getMonth());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="analytics-wrapper">
      <p className="para">MONTHLY ANALYTICS</p>
      <div className="analytics-card">
        <div className="analytics-cell">
          <p>CURRENT  <br /> MONTH</p>
          <h3>{currentMonth}</h3>
        </div>

        <div className="analytics-cell">
          <p>Total <br /> Bottles</p>
          <h3>{totalBottles}</h3>
        </div>

        <div className="analytics-cell">
          <p>Delivery <br /> Days</p>
          <h3>{days}</h3>
        </div>

        <div className="analytics-cell">
          <p>Price / <br /> Bottle</p>
          <h3>₹{price ?? "N/A"}</h3> 
        </div>

        <div className="analytics-cell">
          <p>Total <br /> Amount</p>
          <h3>₹{totalAmount.toFixed(2)}</h3>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
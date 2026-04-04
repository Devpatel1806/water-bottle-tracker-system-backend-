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
    const interval = setInterval(() => setCurrentMonth(getMonth()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <p className="analytics-title">MONTHLY ANALYTICS</p>
      <div className="analytics">
        <div className="stat">
          <p>CURRENT MONTH</p>
          <h3>{currentMonth}</h3>
        </div>
        <div className="stat">
          <p>TOTAL BOTTLES</p>
          <h3>{totalBottles}</h3>
        </div>
        <div className="stat">
          <p>DELIVERY DAYS</p>
          <h3>{days}</h3>
        </div>
        <div className="stat">
          <p>PRICE / BOTTLE</p>
          <h3>₹{Number(price).toFixed(2)}</h3>
        </div>
        <div className="stat highlight">
          <p>TOTAL AMOUNT</p>
          <h3>₹{Number(totalAmount).toFixed(2)}</h3>
        </div>
      </div>
    </>
  );
};

export default SummaryCard;
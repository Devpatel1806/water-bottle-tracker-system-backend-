import { useEffect, useState } from "react";
import API from "../api.js"
import EntryForm from "../components/EntryForm";
import SummaryCard from "../components/SummaryCard";
import EntryTable from "../components/EntryTable";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState({
    total_bottles: 0,
    total_amount: 0,
    delivery_days: 0,
  });

  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();

  // Read current price from localStorage (set by Settings page)
  const getPrice = () => {
    const saved = localStorage.getItem("currentPrice");
    return saved ? parseFloat(saved) : 5.5;
  };

  const fetchData = async () => {
    try {
      const res = await API.get(`/entries/month?month=${month}&year=${year}`);
      setData(res.data.entries);
      setSummary(res.data.summary);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (entry) => {
    try {
      await API.post("/entries/add", entry);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving entry");
    }
  };

  return (
    <div className="main">
      <div className="header">
        <div>
          <h1>Water Bottle Tracker</h1>
          <p>Monitor and manage hydration logistics for the office.</p>
        </div>
      </div>

      <EntryForm onSave={handleSave} />

      <SummaryCard
        totalBottles={summary.total_bottles}
        totalAmount={summary.total_amount}
        days={summary.delivery_days}
        price={getPrice()}
      />

      <EntryTable data={data} />
    </div>
  );
};

export default Dashboard;
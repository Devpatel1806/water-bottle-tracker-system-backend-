import { useEffect, useState } from "react";
import API from "../api";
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
  const [editItem, setEditItem] = useState(null);
  const [price, setPrice] = useState(0);

  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();

  //  Price fetch from API
  const fetchPrice = async () => {
    try {
      const res = await API.get("/price/current");
      setPrice(res.data.price || 0);
    } catch (err) {
      console.log("Price fetch error:", err.message);
    }
  };

  //  Price update to API
  const handlePriceChange = async (newPrice) => {
    try {
      await API.post("/price/set", { price: newPrice });
      setPrice(newPrice);
    } catch (err) {
      alert("Price update failed");
    }
  };

  // FETCH DATA
  const fetchData = async () => {
    try {
      const res = await API.get(`/entries/month?month=${month}&year=${year}`);
      setData(res.data.entries || []);
      setSummary(res.data.summary || {});
    } catch (err) {
      console.log("Fetch Error:", err.message);
    }
  };

  useEffect(() => {
    fetchData();
    fetchPrice();
  }, []);

  // ADD / UPDATE ENTRY
  const handleSave = async (entry) => {
    try {
      const payload = {
        ...entry,
        price_per_bottle: price,
        amount: entry.bottle_count * price,
      };

      if (editItem) {
        await API.put(`/entries/update/${editItem._id}`, payload);
        setEditItem(null);
      } else {
        await API.post("/entries/add", payload);
      }

      fetchData();
    } catch (err) {
      alert("Error saving entry");
    }
  };

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    try {
      await API.delete(`/entries/delete/${id}`);
      fetchData();
    } catch (err) {
      alert("Delete failed");
    }
  };

  // EDIT
  const handleEdit = (item) => {
    setEditItem(item);
  };

  return (
    <div className="main">
      <div className="main-hading">
        <h1>Water Bottle Tracker</h1>
        <p>Monitor and manage hydration logistics for the office.</p>
      </div>

      <EntryForm onSave={handleSave} editItem={editItem} />

      <SummaryCard
        totalBottles={summary.total_bottles || 0}
        totalAmount={summary.total_amount || 0}
        days={summary.delivery_days || 0}
        price={price}
        onPriceChange={handlePriceChange}
      />

      <EntryTable
        data={data}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Dashboard;
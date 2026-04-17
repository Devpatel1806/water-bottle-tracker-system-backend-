import { useState, useEffect } from "react";
import { IoWater } from "react-icons/io5";

const EntryForm = ({ onSave, editItem }) => {
  const [date, setDate] = useState("");
  const [count, setCount] = useState("");

  const getTodayDate = () => {
    return new Date().toISOString().split("T")[0];
  };


  useEffect(() => {
    if (editItem) {
      setDate(editItem.date?.substring(0, 10));
      setCount(editItem.bottle_count);
    } else {
      setDate(getTodayDate());
      setCount("");
    }
  }, [editItem]);

  const handleSubmit = () => {
    if (!date || !count) return alert("Fill all fields");

    onSave({
      date,
      bottle_count: Number(count),
    });

    setDate(getTodayDate());
    setCount("");
  };

  return (

  
      <div className="card form">
        <h3>
          <IoWater style={{ color: "blue", fontSize: "20px" }} /> Log Daily Delivery
        </h3>

        <div className="form-row">
          <div className="form-group">
            <p>DELIVERY DATE</p>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <p>BOTTLE COUNT</p>
            <input
              type="number"
              placeholder="Bottle Count"
              value={count}
              onChange={(e) => setCount(e.target.value)}
            />
          </div>

          <button className="save-btn" onClick={handleSubmit}>
            {editItem ? "Update" : "Save Entry"}
          </button>
        </div>
      </div>

  );
};

export default EntryForm;
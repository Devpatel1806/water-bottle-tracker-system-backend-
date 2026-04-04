import { useState } from "react";

const EntryForm = ({ onSave }) => {
  const [date, setDate] = useState("");
  const [count, setCount] = useState("");

  const handleSubmit = () => {
    if (!date || !count) {
      alert("Fill all fields");
      return;
    }
    onSave({ date, bottle_count: Number(count) });
    setDate("");
    setCount("");
  };

  return (
    <div className="card form">
      <h3>Log Daily Delivery</h3>
      <div className="form-row">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="number"
          placeholder="Bottle Count"
          value={count}
          onChange={(e) => setCount(e.target.value)}
        />
        <button onClick={handleSubmit}>Save Entry</button>
      </div>
    </div>
  );
};

export default EntryForm;
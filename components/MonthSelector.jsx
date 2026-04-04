const MonthSelector = ({ month, year, onChange }) => {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const handleChange = (e) => {
    const [m, y] = e.target.value.split("-");
    onChange(Number(m), Number(y));
  };

  return (
    <select
      value={`${month}-${year}`}
      onChange={handleChange}
      style={{
        padding: "8px 12px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        fontSize: "14px",
        cursor: "pointer",
      }}
    >
      {years.map((y) =>
        months.map((name, idx) => {
          const m = idx + 1;
          return (
            <option key={`${m}-${y}`} value={`${m}-${y}`}>
              {name} {y}
            </option>
          );
        })
      )}
    </select>
  );
};

export default MonthSelector;
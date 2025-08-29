import React, { useState } from "react";

const Dashboard = () => {
  const [income, setIncome] = useState(50000);
  const [expenses, setExpenses] = useState(20000);
  const [savings, setSavings] = useState(income - expenses);

  const updateExpenses = (e) => {
    const newExpenses = parseInt(e.target.value || 0);
    setExpenses(newExpenses);
    setSavings(income - newExpenses);
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc", width: "300px", margin: "auto" }}>
      <h2>Monthly Summary</h2>
      <p><strong>Income:</strong> ₹{income}</p>
      <p>
        <strong>Expenses:</strong> ₹
        <input type="number" value={expenses} onChange={updateExpenses} />
      </p>
      <p><strong>Savings:</strong> ₹{savings}</p>
    </div>
  );
};

export default Dashboard;

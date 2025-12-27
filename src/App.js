import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import TotalExpense from "./components/TotalExpense";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [budget, setBudget] = useState("");

  const addExpenseHandler = (expense) => {
    setExpenses((prevExpenses) => [expense, ...prevExpenses]);
  };

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const balance = budget ? budget - totalSpent : 0;

  return (
    <div className="app">
      <h1>💰 Budget Tracker</h1>

      {/* Budget Input */}
      <input
        type="number"
        placeholder="Enter Monthly Budget"
        value={budget}
        onChange={(e) => setBudget(+e.target.value)}
      />

      {/* Summary Cards */}
      <div className="summary">
        <div className="card budget-card">
          <p>Budget</p>
          <h2>₹{budget || 0}</h2>
        </div>

        <div className="card spent-card">
          <p>Spent</p>
          <h2>₹{totalSpent}</h2>
        </div>

        <div className="card balance-card">
          <p>Balance</p>
          <h2>₹{balance}</h2>
        </div>
      </div>

      <ExpenseForm onAddExpense={addExpenseHandler} />
      <TotalExpense expenses={expenses} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;

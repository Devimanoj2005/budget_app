import { useState } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import TotalExpense from "./components/TotalExpense";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpenseHandler = (expense) => {
    setExpenses((prev) => [expense, ...prev]);
  };

  return (
    <div className="app">
      <h1>Budget Tracker 💰</h1>
      <ExpenseForm onAddExpense={addExpenseHandler} />
      <TotalExpense expenses={expenses} />
      <ExpenseList expenses={expenses} />
    </div>
  );
}

export default App;

import ExpenseItem from "./ExpenseItem";

function ExpenseList({ expenses }) {
  return (
    <ul>
      {expenses.map((exp) => (
        <ExpenseItem
          key={exp.id}
          title={exp.title}
          amount={exp.amount}
        />
      ))}
    </ul>
  );
}

export default ExpenseList;

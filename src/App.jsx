import "./App.css"
import { useState, useEffect } from "react"
import Header from "./components/Header"
import Summary from "./components/Summary"
import Expense from "./components/Expense"

function App() {

  const [expenses,setExpenses] = useState(() => {
  const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });
  const [income, setIncome] = useState(() => {
  const savedIncome = localStorage.getItem("income");
    return savedIncome ? Number(savedIncome) : 0;
  });

  useEffect(() => {
      localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("income", income);
  }, [income]);

  return (

    <>
      <Header />
      <Summary expenses={expenses}
                income={income}
                setIncome={setIncome} />
      <Expense expenses={expenses} setExpenses={setExpenses} />
    </>

  );
}

export default App
import "../App.css"
import { useState } from "react"

function Expense({ expenses, setExpenses }) {

    const [amount,setAmount] = useState("");
    const [describe,setDescribe] = useState("");
    const [category,setCategory] = useState("");
    const [date,setDate] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if(!amount || !category || !date || !describe) {
            alert("Please fill all fields!");
            return;
        }

        if(Number(amount) <= 0) {
            alert("Invalid amount!");
            return;
        }

        const newExpense = {
                    amount:amount,
                    category:category,
                    date:date,
                    describe:describe};

        setExpenses([...expenses,newExpense]);

        setAmount("");
        setCategory("");
        setDate("");
        setDescribe("");

        console.log(expenses);
    }

    function handleDelete(index) {

        setExpenses(expenses.filter((item, i) => i !== index));

    }

    return (

        <>
        
            <section className="expense">

                <h2>Add new expense</h2>

                <form 
                    className="form" 
                    onSubmit={handleSubmit}>

                    <label htmlFor="amount">Amount</label>
                    <input
                        id="amount"
                        type="number"
                        placeholder="Amount (UGX)"
                        onChange={(e)=>setAmount(e.target.value)}
                        value={amount}
                    />

                    <label htmlFor="category">Category</label>
                    <select 
                        id="category" 
                        onChange={(e)=>setCategory(e.target.value)}
                        value={category}>
                        <option value="">Select Category</option>
                        <option value="Food">Food</option>
                        <option value="Transport">Transport</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Bill">Bill</option>
                        <option value="Other">Other</option>
                    </select>

                    <label htmlFor="date">Date</label>
                    <input 
                        type="date"
                        id="date"
                        placeholder="Select date"
                        onChange={(e)=>setDate(e.target.value)}
                        value={date}
                    />

                    <label htmlFor="describe">Description</label>
                    <input 
                        type="text"
                        id="describe"
                        placeholder="What did you spend on?"
                        onChange={(e)=>setDescribe(e.target.value)}
                        value={describe}
                    />

                    <input 
                        type="submit"
                        id="submit"
                        value="Add expense"
                    />
                    
                </form>

            </section>

                <div className="expense-display">
                    <h1>Your Expenses</h1>
                    <div >
                    {expenses.map((item, index) => (
                        <div className="expense-display-inner" key={index}>
                            <div className="expense-display-top">
                                <p className="expense-display-p1">{item.category}</p>
                                <p className="expense-display-p2">UGX {item.amount}</p>
                            </div>
                            
                            <hr />
                            <div className="expense-display-bottom">
                                <p className="expense-display-p1">Description: {item.describe}</p>
                                <p className="expense-display-p2">Date: {item.date}</p> 
                                <button onClick={()=>handleDelete(index)}>Delete</button>                 
                            </div>
                            
                            
                        </div>
                    
                    ))}
                    </div>
                </div>
        
        </>
    );
}

export default Expense
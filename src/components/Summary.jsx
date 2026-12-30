import "../App.css"

function Summary({expenses, income, setIncome}) {

    const totalExpenses = expenses.reduce((total, item) => {
        return total + Number(item.amount);
    }, 0);

    const balance = Number(income) - totalExpenses;

    return (

        <>
            <section className="summary">

                <div className="summary1">
                    <div>
                        <h3>Total Income</h3>
                        <input
                            type="number"
                            value={income}
                            onChange={(e) => setIncome(e.target.value)}
                        />
                    </div>

                    <div>
                        <h3>Total Expenses</h3>
                        <p>UGX {totalExpenses.toLocaleString()}</p>
                    </div>

                    <div id="summary2">
                        <h3>Balance</h3>
                        <p>UGX {balance.toLocaleString()}</p>
                    </div>

                </div>

            </section>
        </>
    );
}

export default Summary
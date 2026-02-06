function AddExpense() {
  return (
    <div>
      <h3>Add Expense</h3>

      <div className="card">
        <form className="expense-form">
          <label>Amount</label>
          <input type="number" placeholder="Enter amount" />

          <label>Category</label>
          <select>
            <option>Food</option>
            <option>Transport</option>
            <option>Education</option>
            <option>Other</option>
          </select>

          <label>Date</label>
          <input type="date" />

          <label>Description</label>
          <input type="text" placeholder="Description" />

          <button className="primary-btn">Add Expense</button>
        </form>
      </div>
    </div>
  );
}

export default AddExpense;

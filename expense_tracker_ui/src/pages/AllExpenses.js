function AllExpenses() {
  return (
    <div>
      <h3>All Expenses</h3>

      <select className="month-filter">
        <option>Filter by Month</option>
        <option>January</option>
        <option>February</option>
      </select>

      <div className="card">
        <div className="transaction-row">
          <div>
            <strong>Food</strong>
            <div className="date-text">2024-01-10</div>
          </div>
          <div className="amount-text">Rs. 100</div>
        </div>

        <div className="transaction-row">
          <div>
            <strong>Transport</strong>
            <div className="date-text">2024-01-12</div>
          </div>
          <div className="amount-text">Rs. 50</div>
        </div>

        <div className="transaction-row">
          <div>
            <strong>Education</strong>
            <div className="date-text">2024-01-15</div>
          </div>
          <div className="amount-text">Rs. 300</div>
        </div>
      </div>
    </div>
  );
}

export default AllExpenses;

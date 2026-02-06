function Home() {
  return (
    <div>
      {/* Summary Card */}
      <div className="card summary-card">
        <div className="summary-box-container">
          <div className="summary-box">
            <p className="summary-title">Income</p>
            <p className="summary-amount">Rs. 5000</p>
          </div>

          <div className="summary-box">
            <p className="summary-title">Spend</p>
            <p className="summary-amount">Rs. 3000</p>
          </div>
        </div>

        <p className="balance-text">
          Available Balance : <strong>Rs. 2000</strong>
        </p>
      </div>

      {/* Recent Transactions */}
      <h3>Recent Transactions</h3>

      <div className="card">
        <div className="transaction-row">
          <div>
            <strong>A</strong>
            <div className="date-text">Date</div>
          </div>
          <div className="amount-text">Rs. 10</div>
        </div>

        <div className="transaction-row">
          <div>
            <strong>B</strong>
            <div className="date-text">Date</div>
          </div>
          <div className="amount-text">Rs. 20</div>
        </div>

        <div className="transaction-row">
          <div>
            <strong>C</strong>
            <div className="date-text">Date</div>
          </div>
          <div className="amount-text">Rs. 30</div>
        </div>
      </div>
    </div>
  );
}

export default Home;

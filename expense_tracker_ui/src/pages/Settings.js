import { useState, useEffect } from "react";

function Settings() {
  const [name, setName] = useState("");
  const [currency, setCurrency] = useState("LKR");
  const [budget, setBudget] = useState("");

  // Load saved settings
  useEffect(() => {
    setName(localStorage.getItem("name") || "");
    setCurrency(localStorage.getItem("currency") || "LKR");
    setBudget(localStorage.getItem("budget") || "");
  }, []);

  // Save settings
  const saveSettings = () => {
    localStorage.setItem("name", name);
    localStorage.setItem("currency", currency);
    localStorage.setItem("budget", budget);
    alert("Settings saved");
  };

  return (
    <div>
      {/* Profile */}
      <div className="card">
        <h3>Profile</h3>

        <input
          placeholder="Your Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <select
          value={currency}
          onChange={e => setCurrency(e.target.value)}
        >
          <option value="LKR">LKR</option>
          <option value="INR">INR</option>
          <option value="USD">USD</option>
        </select>
      </div>

      {/* Budget */}
      <div className="card">
        <h3>Budget Settings</h3>

        <input
          type="number"
          placeholder="Monthly Budget"
          value={budget}
          onChange={e => setBudget(e.target.value)}
        />
      </div>

      {/* Save */}
      <div className="card">
        <button onClick={saveSettings}>Save Settings</button>
      </div>
    </div>
  );
}

export default Settings;

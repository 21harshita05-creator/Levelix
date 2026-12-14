import React, { useState } from "react";
import "./Settings.css";

function Settings() {
  const [interest, setInterest] = useState("Web Development");
  const [goal, setGoal] = useState("1 Hour");
  const [message, setMessage] = useState("");

  function saveSettings(e) {
    e.preventDefault();
    setMessage("Settings saved successfully!");
  }

  return (
    <div className="settings">
      <h1>Account Settings</h1>
      <p>Choose your learning preferences.</p>

      <form onSubmit={saveSettings}>
        <label>Your Interest</label>
        <select value={interest} onChange={(e) => setInterest(e.target.value)}>
          <option>Web Development</option>
          <option>AI and ML</option>
          <option>Cybersecurity</option>
        </select>

        <label>Daily Study Goal</label>
        <select value={goal} onChange={(e) => setGoal(e.target.value)}>
          <option>30 Minutes</option>
          <option>1 Hour</option>
          <option>2 Hours</option>
        </select>

        <button type="submit">Save</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Settings;
import React, { useState } from "react";
import "./Feedback.css";

function Feedback() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5 Stars");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  function submitFeedback(e) {
    e.preventDefault();

    if (name === "" || feedback === "") {
      setMessage("Please fill all the fields!");
    } else {
      setMessage("Thank you for your feedback! ♡");
      setName("");
      setFeedback("");
      setRating("5 Stars");
    }
  }

  return (
    <div className="feedback-page">

      <div className="feedback-header">
        <span>LEVELIX COMMUNITY</span>
        <h1>Your Voice Matters ♡</h1>
        <p>Tell us about your learning experience.</p>
      </div>

      <div className="feedback-card">
        <h2>Share Your Thoughts</h2>
        <p className="subtext">We would love to hear from you!</p>

        <form onSubmit={submitFeedback}>

          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>How was your experience?</label>
          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option>5 Stars</option>
            <option>4 Stars</option>
            <option>3 Stars</option>
            <option>2 Stars</option>
            <option>1 Star</option>
          </select>

          <label>Your Feedback</label>
          <textarea
            placeholder="Write something for us..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button type="submit">Send Feedback ♡</button>

        </form>

        {message && <div className="feedback-message">{message}</div>}
      </div>

      <p className="feedback-footer">Learn. Grow. Achieve. ✨</p>

    </div>
  );
}

export default Feedback;
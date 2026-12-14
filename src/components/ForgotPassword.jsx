import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword({ onBack, onResetPassword }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (typeof onResetPassword !== "function") {
      setError("Password reset service is currently unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      await onResetPassword(cleanEmail);

      setSuccess("Password reset instructions have been sent to your email.");
      setEmail("");
    } catch (err) {
      setError(
        err?.message || "Unable to send reset instructions. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="forgot-password-page">
      <nav className="forgot-password-navbar">
        <Link to="/" className="forgot-password-logo">
          <img src="/logo.png" alt="Levelix Logo" />
          <span>Levelix</span>
        </Link>
      </nav>

      <main className="forgot-password-container">
        <div className="forgot-password-card">
          <button
            type="button"
            className="forgot-password-back"
            onClick={handleBack}
          >
            ← Back to Login
          </button>

          <div className="forgot-password-header">
            <h1>Forgot Password?</h1>
            <p>
              No worries! Enter your registered email address and we'll send
              you instructions to reset your password.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="forgot-password-field">
              <label htmlFor="reset-email">Email Address</label>

              <input
                id="reset-email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={submitting}
                autoComplete="email"
              />
            </div>

            {error && (
              <p className="forgot-password-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="forgot-password-success" role="status">
                {success}
              </p>
            )}

            <button
              type="submit"
              className="forgot-password-submit"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send Reset Instructions"}
            </button>
          </form>

          <p className="forgot-password-footer">
            Remember your password?{" "}
            <button type="button" onClick={handleBack}>
              Login
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}

export default ForgotPassword;
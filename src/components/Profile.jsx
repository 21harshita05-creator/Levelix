import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile({ user, onUpdateProfile, onLogout, onBack }) {
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (!cleanName || !cleanEmail) {
      setError("Name and email are required.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (typeof onUpdateProfile !== "function") {
      setError("Profile update service is unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      await onUpdateProfile({
        name: cleanName,
        email: cleanEmail,
        bio: bio.trim(),
      });

      setSuccess("Profile updated successfully.");
    } catch (err) {
      setError(err?.message || "Unable to update profile. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleBack = () => {
    if (typeof onBack === "function") {
      onBack();
    } else {
      navigate("/dashboard");
    }
  };

  const handleLogout = () => {
    if (typeof onLogout === "function") {
      onLogout();
    } else {
      navigate("/");
    }
  };

  return (
    <div className="profile-page">
      <nav className="profile-navbar">
        <button className="profile-back" onClick={handleBack}>
          ← Back
        </button>

        <h2>Levelix</h2>

        <button className="profile-logout" onClick={handleLogout}>
          Logout
        </button>
      </nav>

      <main className="profile-container">
        <section className="profile-card">
          <div className="profile-avatar">
            {name.trim().charAt(0).toUpperCase() || "U"}
          </div>

          <h1>My Profile</h1>
          <p className="profile-subtitle">
            Manage your personal information
          </p>

          <form onSubmit={handleSubmit}>
            <div className="profile-field">
              <label htmlFor="profile-name">Full Name</label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                disabled={submitting}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profile-email">Email Address</label>
              <input
                id="profile-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                disabled={submitting}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="profile-bio">Bio</label>
              <textarea
                id="profile-bio"
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                placeholder="Tell us something about yourself"
                rows={4}
                disabled={submitting}
              />
            </div>

            {error && (
              <p className="profile-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="profile-success" role="status">
                {success}
              </p>
            )}

            <button
              type="submit"
              className="profile-save"
              disabled={submitting}
            >
              {submitting ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default Profile;
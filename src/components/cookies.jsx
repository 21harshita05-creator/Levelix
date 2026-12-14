import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import "./cookies.css";

function CookiePage() {
  const [activeTab, setActiveTab] = useState("preferences");
  const [analytics, setAnalytics] = useState(false);
  const [functional, setFunctional] = useState(false);
  const [message, setMessage] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  const renderCount = useRef(0);
  renderCount.current++;

  const cookieTypes = useMemo(() => [
    ["Necessary Cookies", "Required for the basic working of the website."],
    ["Analytics Cookies", "Help us understand website usage."],
    ["Functional Cookies", "Remember your preferences and settings."]
  ], []);

  useEffect(() => {
    if (import.meta.env.DEV) {
      console.log("CookiePage rendered:", renderCount.current);
    }
  });

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cookiePreferences"));

      if (saved) {
        setAnalytics(saved.analytics);
        setFunctional(saved.functional);
      }
    } catch (error) {
      console.error("Unable to load preferences:", error);
    }
  }, []);

  const saveData = useCallback(data => {
    try {
      localStorage.setItem("cookiePreferences", JSON.stringify(data));
      setAnalytics(data.analytics);
      setFunctional(data.functional);
      setMessage("Your preferences have been saved!");
      setShowModal(false);
    } catch (error) {
      console.error("Cookie saving error:", error);
      setMessage("Unable to save preferences. Please try again.");
    }
  }, []);

  function savePreferences() {
    setLoading(true);

    try {
      saveData({
        necessary: true,
        analytics,
        functional
      });
    } finally {
      setLoading(false);
    }
  }

  function acceptAll() {
    saveData({
      necessary: true,
      analytics: true,
      functional: true
    });
  }

  function rejectAll() {
    saveData({
      necessary: true,
      analytics: false,
      functional: false
    });
  }

  return (
    <div className="cookie-page">
      <nav className="cookie-navbar">
        <Link to="/help">Levelix</Link>

        <div>
          <Link to="/help">Home</Link>
          <Link to="/privacy">Privacy</Link>
        </div>
      </nav>

      <header className="cookie-hero">
        <div className="cookie-icon">🍪</div>
        <h1>Your Cookie Preferences</h1>
        <p>
          Manage how cookies are used to improve your
          learning experience on Levelix.
        </p>
      </header>

      <main className="cookie-container">
        <section className="cookie-card">
          <h2>We Value Your Privacy</h2>
          <p>
            Cookies help us remember your preferences
            and improve your experience while using
            our learning platform.
          </p>

          <div className="cookie-buttons">
            <button onClick={acceptAll}>Accept All</button>
            <button onClick={rejectAll}>Reject Optional Cookies</button>
          </div>
        </section>

        <section className="cookie-card">
          <h2>What Are Cookies?</h2>
          <p>
            Cookies are small text files stored in
            your browser. They help websites remember
            information about your visit.
          </p>
        </section>

        <section className="cookie-card">
          <h2>Manage Your Preferences</h2>

          <div className="cookie-tabs">
            <button
              className={activeTab === "preferences" ? "active" : ""}
              onClick={() => setActiveTab("preferences")}
            >
              Preferences
            </button>

            <button
              className={activeTab === "details" ? "active" : ""}
              onClick={() => setActiveTab("details")}
            >
              Cookie Details
            </button>
          </div>

          {activeTab === "preferences" && (
            <div className="cookie-options">
              <div className="cookie-option">
                <div>
                  <h3>{cookieTypes[0][0]}</h3>
                  <p>{cookieTypes[0][1]}</p>
                </div>
                <input type="checkbox" checked disabled />
              </div>

              <div className="cookie-option">
                <div>
                  <h3>{cookieTypes[1][0]}</h3>
                  <p>{cookieTypes[1][1]}</p>
                </div>
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={() => setAnalytics(!analytics)}
                />
              </div>

              <div className="cookie-option">
                <div>
                  <h3>{cookieTypes[2][0]}</h3>
                  <p>{cookieTypes[2][1]}</p>
                </div>
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={() => setFunctional(!functional)}
                />
              </div>
            </div>
          )}

          {activeTab === "details" && (
            <div className="cookie-details">
              {cookieTypes.map(([title, description]) => (
                <div key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          )}

          <button
            className="save-cookie-button"
            onClick={savePreferences}
            disabled={loading}
          >
            {loading ? "Saving..." : "Save Preferences"}
          </button>

          {message && <p role="status">{message}</p>}
        </section>

        <section className="cookie-card">
          <h2>Your Choice Matters</h2>
          <p>
            You can change your cookie preferences
            whenever you want.
          </p>

          <button onClick={() => setShowModal(true)}>
            Review Preferences
          </button>
        </section>

        <section className="cookie-card">
          <h2>Website Configuration</h2>
          <p>
            Application mode: {import.meta.env.MODE}
          </p>
          <p>
            Application status: {import.meta.env.PROD ? "Production" : "Development"}
          </p>
        </section>
      </main>

      {showModal && (
        <div className="cookie-modal">
          <div className="cookie-modal-content">
            <h2>Cookie Preferences</h2>
            <p>Do you want to review your cookie settings?</p>

            <button onClick={() => setShowModal(false)}>
              Close
            </button>

            <button
              onClick={() => {
                setShowModal(false);
                setActiveTab("preferences");
              }}
            >
              Review Settings
            </button>
          </div>
        </div>
      )}

      <footer className="cookie-footer">
        <h3>Levelix</h3>
        <p>Learn. Practise. Build. Achieve.</p>
        <Link to="/privacy">Privacy Policy</Link>
        <p>©️ 2026 Levelix</p>
      </footer>
    </div>
  );
}

export default CookiePage;
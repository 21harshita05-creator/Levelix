import React, { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import { useHelp } from "./HelpContent";
import { useDispatch, useSelector } from "react-redux";
import { toggleSavedCategory } from "./helpSlice";
import "./privacy.css";

const sections = [
  {
    title: "What information do we collect?",
    text: "We may collect basic information such as your name, email address, learning progress, completed challenges, certificates, and projects you create on the platform."
  },
  {
    title: "How do we use your information?",
    text: "Your information helps us provide learning paths, track your progress, recommend useful content, provide certificates, and improve your learning experience."
  },
  {
    title: "Is my information safe?",
    text: "We take reasonable steps to protect your personal information from unauthorized access, misuse, or loss. We only use information when it is needed to provide our services."
  },
  {
    title: "Do we use cookies?",
    text: "Yes, cookies may be used to remember your preferences and improve your experience. You can manage cookies through your browser settings."
  },
  {
    title: "Can I control my information?",
    text: "Yes. You can review and update your account information. You can also contact us if you want help with your personal data."
  }
];

function Privacy() {
  const [open, setOpen] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [feedback, setFeedback] = useState("");
  const [formError, setFormError] = useState(false);

  const { searchQuery, setSearchQuery } = useHelp();
  const dispatch = useDispatch();
  const saved = useSelector(state => state.help.savedCategories);

  const filteredSections = useMemo(() =>
    sections.filter(section =>
      `${section.title} ${section.text}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
    ),
    [searchQuery]
  );

  const updateField = useCallback(e => {
    setFormData(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setFormError(true);
      setFeedback("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setFormError(true);
      setFeedback("Please enter a valid email address.");
      return;
    }

    setFormError(false);
    setFeedback("Your message has been submitted successfully!");

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <div className="privacy-page">
      <nav className="privacy-navbar">
        <div className="privacy-logo">
          <Link to="/help">
            <img src="/logo.png" alt="Levelix Logo" />
            <span>Levelix</span>
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/help" className="privacy-home-button">
            Home
          </Link>

          <Link to="/profile" className="privacy-home-button">
            Profile
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? "show" : ""}`}>
        {[
          ["Home", "/help"],
          ["Privacy Policy", "/privacy"],
          ["Profile", "/profile"]
        ].map(([name, path]) => (
          <Link
            key={path}
            to={path}
            onClick={() => setMobileMenuOpen(false)}
          >
            {name}
          </Link>
        ))}
      </div>

      <header className="privacy-header">
        <div className="privacy-lock">🔒</div>
        <h1>Your Privacy Matters</h1>
        <p>
          We respect your privacy and want you to feel
          safe while learning, practising and building
          your skills.
        </p>
      </header>

      <main className="privacy-container">
        <section className="privacy-intro-card">
          <h2>Privacy Policy</h2>
          <p>
            Our platform is designed to help learners
            build real-world skills in one place.
            This Privacy Policy explains how we collect,
            use and protect your information when you
            use our website.
          </p>
          <p className="privacy-updated">Last updated: August 2026</p>
        </section>

        <section className="privacy-info-cards">
          {[
            ["📚", "Learning Data", "We use your learning activity to track your progress and improve your learning journey."],
            ["🛡️", "Data Protection", "We take steps to keep your personal information protected and secure."],
            ["👤", "Your Control", "You can review and update your account information whenever needed."]
          ].map(([icon, title, text]) => (
            <div className="privacy-info-card" key={title}>
              <div className="privacy-card-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </section>

        <section className="privacy-details">
          <h2>Privacy Information</h2>

          <input
            className="privacy-search"
            type="text"
            placeholder="🔍 Search privacy information..."
            value={searchQuery}
            onChange={e => {
              setSearchQuery(e.target.value);
              setOpen(null);
            }}
          />

          <p className="privacy-saved-count">
            ♥️ Saved Sections: {saved.length}
          </p>

          {filteredSections.map(section => {
            const index = sections.indexOf(section);
            const isOpen = open === index;
            const isSaved = saved.includes(section.title);

            return (
              <div className="privacy-section" key={section.title}>
                <button
                  className="privacy-section-button"
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span>{section.title}</span>
                  <span className="privacy-arrow">{isOpen ? "−" : "+"}</span>
                </button>

                {isOpen && (
                  <div className="privacy-section-text">
                    <p>{section.text}</p>

                    <button
                      type="button"
                      className="privacy-save-button"
                      onClick={() => dispatch(toggleSavedCategory(section.title))}
                    >
                      {isSaved ? "♥️ Saved" : "♡ Save Section"}
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {filteredSections.length === 0 && (
            <p className="privacy-no-results">
              No matching privacy information found.
            </p>
          )}
        </section>

        <section className="privacy-contact-card">
          <div>
            <h2>Have a privacy question?</h2>
            <p>
              If you have questions about your information
              or our privacy practices, feel free to
              contact us.
            </p>
          </div>

          <button
            type="button"
            className="privacy-contact-button"
            onClick={() => {
              setShowForm(!showForm);
              setFeedback("");
            }}
          >
            {showForm ? "Close Form" : "Contact Us"}
          </button>
        </section>

        {showForm && (
          <form
            className="privacy-contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            {[
              ["name", "Full Name", "Enter your name"],
              ["email", "Email Address", "Enter your email"],
              ["message", "Your Message", "Describe your privacy question..."]
            ].map(([name, label, placeholder]) => (
              <React.Fragment key={name}>
                <label htmlFor={`privacy-${name}`}>{label}</label>

                {name === "message" ? (
                  <textarea
                    id={`privacy-${name}`}
                    name={name}
                    rows="4"
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={updateField}
                  />
                ) : (
                  <input
                    id={`privacy-${name}`}
                    name={name}
                    type={name === "email" ? 
                      "email" : "text"}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={updateField}
                  />
                )}
              </React.Fragment>
            ))}

            <button type="submit" className="privacy-contact-button">
              Submit Message
            </button>

            {feedback && (
              <p
                className={formError ? "privacy-form-error" : "privacy-form-success"}
                role="status"
              >
                {feedback}
              </p>
            )}
          </form>
        )}

        <section className="privacy-intro-card">
          <h2>Project Quality and Code Review</h2>
          <p>
            A good project should have clear components,
            reusable code, meaningful names and organized files.
            Code review helps identify duplication and improve
            readability.
          </p>
          <p>
            Debugging helps find and fix errors. Final polishing
            improves the design, performance and user experience.
          </p>
        </section>

        <section className="privacy-intro-card">
          <h2>Application Configuration</h2>
          <p>Application mode: {import.meta.env.MODE}</p>
          <p>
            Current environment: {import.meta.env.PROD ? "Production" : "Development"}
          </p>
        </section>
      </main>

      <footer className="privacy-footer">
        <b>Learn. Practise. Build. Achieve.</b>

        <div className="privacy-footer-links">
          <Link to="/help">Help</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/profile">Profile</Link>
        </div>

        <p>©️ 2026 Levelix</p>
      </footer>
    </div>
  );
}

export default Privacy;
import React, { useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { useHelp } from "./HelpContent";
import { useDispatch, useSelector } from "react-redux";
import { toggleSavedCategory } from "./helpSlice";
import "./help.css";

const categories = [
  ["📚", "Learning Paths"],
  ["💻", "Coding Practice"],
  ["🚀", "Projects"],
  ["🤖", "AI Mentor"],
  ["🏆", "Certificates"],
  ["👥", "Community"]
];

const faqs = [
  ["How do I start learning?", "Choose a learning path and start your lessons."],
  ["How does coding practice work?", "Solve coding challenges and improve your skills."],
  ["What is the AI Mentor?", "The AI Mentor gives you personalized learning guidance."],
  ["How can I build my portfolio?", "Complete projects and showcase your work."],
  ["How do I earn certificates?", "Complete eligible activities to earn certificates."]
];

const navLinks = [
  ["Home", "/help"],
  ["Privacy Policy", "/privacy"],
  ["Profile", "/profile"]
];

const fields = [
  ["name", "Full Name", "Enter your name"],
  ["email", "Email Address", "Enter your email"],
  ["message", "Your Message", "Describe your issue..."]
];

const dashboardItems = [
  ["📚", "Learning Progress", "Track your learning activities."],
  ["💻", "Coding Practice", "Improve your programming skills."],
  ["🚀", "Projects", "Build and manage your projects."]
];

function HelpPage() {
  const [open, setOpen] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [formMessage, setFormMessage] = useState("");
  const [formError, setFormError] = useState(false);

  const { searchQuery, setSearchQuery } = useHelp();
  const dispatch = useDispatch();
  const saved = useSelector(state => state.help.savedCategories);

  const search = searchQuery.toLowerCase();

  const filteredCategories = useMemo(() =>
    categories.filter(([, name]) => name.toLowerCase().includes(search)),
    [search]
  );

  const filteredFaqs = useMemo(() =>
    faqs.filter(faq =>
      faq.some(text => text.toLowerCase().includes(search))
    ),
    [search]
  );

  const updateField = useCallback(e => {
    setFormData(previous => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }, []);

  const handleSave = useCallback(name => {
    dispatch(toggleSavedCategory(name));
  }, [dispatch]);

  function handleSubmit(e) {
    e.preventDefault();

    const { name, email, message } = formData;

    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormError(true);
      setFormMessage("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(true);
      setFormMessage("Please enter a valid email address.");
      return;
    }

    setFormError(false);
    setFormMessage("Your support request has been submitted successfully!");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <div className="help-page">
      <nav className="levelix-navbar">
        <div className="levelix-logo">
          <Link to="/help">
            <img src="/logo.png.jpeg" alt="Levelix Logo" />
            <span>Levelix</span>
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/help" className="levelix-btn levelix-btn-primary">
            Home
          </Link>
        </div>

        <button
          className="mobile-menu-button"
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? "show" : ""}`}>
        {navLinks.map(([name, path]) => (
          <Link key={path} to={path} onClick={() => setMobileMenuOpen(false)}>
            {name}
          </Link>
        ))}
      </div>

      <header className="help-hero">
        <p className="help-tag">✦ HELP CENTER</p>
        <h1>How can we <span>help?</span></h1>
        <p className="help-text">
          Find answers and get the support you need for your learning journey.
        </p>

        <input
          className="help-search"
          placeholder="🔍 Search for help..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </header>

      <section className="help-section">
        <h2>What do you need help with?</h2>
        <p className="help-gray">
          Explore different areas of your learning experience.
        </p>
        <p className="help-gray">♥️ Saved Categories: {saved.length}</p>

        <div className="help-cards">
          {filteredCategories.map(([icon, name]) => (
            <div className="help-card" key={name}>
              <div className="help-icon">{icon}</div>
              <h3>{name}</h3>
              <p className="help-gray">
                Get help with {name.toLowerCase()}.
              </p>

              <button
                className="help-button"
                onClick={() => setSearchQuery(name)}
              >
                Learn More →
              </button>

              <button
                className="help-button"
                style={{ marginTop: 10 }}
                onClick={() => handleSave(name)}
              >
                {saved.includes(name) ? "♥️ Saved" : "♡ Save Category"}
              </button>
            </div>
          ))}
        </div>

        {!filteredCategories.length && (
          <p className="help-gray">No categories found.</p>
        )}
      </section>

      <section className="help-faq">
        <h2>Frequently Asked Questions</h2>
        <p className="help-gray">Quick answers to common questions.</p>

        <div className="help-questions">
          {filteredFaqs.map(([question, answer]) => {
            const index = faqs.findIndex(faq => faq[0] === question);

            return (
              <div className="help-question" key={question}>
                <button
                  className="help-question-button"
                  onClick={() => setOpen(open === index ? null : index)}
                  aria-expanded={open === index}
                >
                  {question}
                  <span>{open === index ? "−" : "+"}</span>
                </button>

                {open === index && <p>{answer}</p>}
              </div>
            );
          })}
        </div>

        {!filteredFaqs.length && (
          <p className="help-gray">No matching questions found.</p>
        )}
      </section>

      <section className="help-section">
        <h2>Learning Dashboard</h2>
        <p className="help-gray">Your learning activities in one place.</p>

        <div className="help-cards">
          {dashboardItems.map(([icon, title, description]) => (
            <div className="help-card" key={title}>
              <div className="help-icon">{icon}</div>
              <h3>{title}</h3>
              <p className="help-gray">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="help-support">
        <div>
          <h2>Still need help?</h2>
          <p className="help-gray">
            Our support team is here to help you.
          </p>

          <button
            className="help-button"
            onClick={() => {
              setShowForm(!showForm);
              setFormMessage("");
            }}
          >
            {showForm ? "Close Form" : "Contact Support →"}
          </button>
        </div>

        {showForm && (
          <form className="support-form" onSubmit={handleSubmit} noValidate>
            {fields.map(([name, label, placeholder]) => (
              <React.Fragment key={name}>
                <label htmlFor={`support-${name}`}>{label}</label>

                {name === "message" ? (
                  <textarea
                    id={`support-${name}`}
                    name={name}
                    rows="4"
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={updateField}
                  />
                ) : (
                  <input
                    id={`support-${name}`}
                    name={name}
                    type={name === "email" ? "email" : "text"}
                    placeholder={placeholder}
                    value={formData[name]}
                    onChange={updateField}
                  />
                )}
              </React.Fragment>
            ))}

            <button className="help-button" type="submit">
              Submit Request
            </button>

            {formMessage && (
              <p
                role="status"
                style={{
                  color: formError ? "#8B2635" : "#67434F",
                  fontWeight: "bold"
                }}
              >
                {formMessage}
              </p>
            )}
          </form>
        )}
      </section>

      <section className="help-section">
        <h2>Capstone Project Guide</h2>
        <p className="help-gray">
          Plan, build and improve your final project.
        </p>

        <div className="help-cards">
          <div className="help-card">
            <h3>1. Planning</h3>
            <p>Define the problem, features and project goals.</p>
          </div>
          <div className="help-card">
            <h3>2. Development</h3>
            <p>Build components and connect the application logic.</p>
          </div>
          <div className="help-card">
            <h3>3. Code Review</h3>
            <p>Check code readability and remove duplication.</p>
          </div>
          <div className="help-card">
            <h3>4. Debugging</h3>
            <p>Find errors and improve the project.</p>
          </div>
          <div className="help-card">
            <h3>5. Polishing</h3>
            <p>Improve the interface and user experience.</p>
          </div>
        </div>
      </section>

      <footer className="help-footer">
        <b>Learn. Practice. Build. Achieve.</b>

        <div className="help-footer-links">
          {navLinks.map(([name, path]) => (
            <Link key={path} to={path}>
              {name === "Home" ? "Help" : name}
            </Link>
          ))}
        </div>

        <span>©️ 2026</span>
      </footer>
    </div>
  );
}

export default HelpPage;
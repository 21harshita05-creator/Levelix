import React, { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
import "./TechBlog.css";

const articles = [
  {
    id: 1,
    icon: "🤖",
    category: "AI & ML",
    title: "Discover the World of Artificial Intelligence",
    description: "Explore how AI is changing our everyday lives."
  },
  {
    id: 2,
    icon: "💻",
    category: "Web Development",
    title: "Your Beginner's Guide to React",
    description: "Learn components, props, and state in React."
  },
  {
    id: 3,
    icon: "🔐",
    category: "Cybersecurity",
    title: "Stay Safe in the Digital World",
    description: "Discover essential cybersecurity concepts."
  },
  {
    id: 4,
    icon: "🚀",
    category: "Projects",
    title: "Build Projects That Showcase Your Skills",
    description: "Turn your coding knowledge into real projects."
  }
];

const ArticleCard = React.memo(function ArticleCard({
  article,
  saved,
  onSave
}) {
  return (
    <article>
      <div className="icon">{article.icon}</div>
      <small>{article.category}</small>
      <h3>{article.title}</h3>
      <p>{article.description}</p>

      <div className="actions">
        <Link to="/techblog">Read more ↗️</Link>
        <button onClick={() => onSave(article.id)}>
          {saved.includes(article.id) ? "♥️ Saved" : "♡ Save"}
        </button>
      </div>
    </article>
  );
});

export default function TechBlog() {
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState([]);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const renderCount = useRef(0);
  renderCount.current++;

  useEffect(() => {
    document.title = "Levelix TechBlog";
  }, []);

  const filtered = useMemo(() => {
    return articles.filter(article =>
      (article.title + article.category)
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  const handleSave = useCallback(id => {
    setSaved(previous =>
      previous.includes(id)
        ? previous.filter(item => item !== id)
        : [...previous, id]
    );
  }, []);

  function handleSubmit(e) {
    e.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("You're subscribed! 🎉");
    setEmail("");
  }

  return (
    <div className="techblog">
      <nav>
        <h2>Levelix<span>.</span></h2>

        <div>
          <a href="#home">Home</a>
          <a href="#articles">Articles</a>
          <a href="#newsletter">Newsletter</a>
        </div>

        <span>♡ {saved.length} Saved</span>
      </nav>

      <header id="home">
        <p className="tag">✦ THE LEVELIX TECH JOURNAL</p>

        <h1>
          Learn something
          <br />
          <span>extraordinary.</span>
        </h1>

        <p>
          Discover technology, develop new skills, and turn ideas into reality.
        </p>

        <a href="#articles" className="button">
          Explore Articles ↗️
        </a>
      </header>

      <section id="articles">
        <h2>
          Explore the <span>Tech World.</span>
        </h2>

        <p>Ideas, knowledge, and inspiration for curious minds.</p>

        <form onSubmit={e => e.preventDefault()}>
          <input
            type="search"
            placeholder="Search articles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </form>

        <div className="grid">
          {filtered.map(article => (
            <ArticleCard
              key={article.id}
              article={article}
              saved={saved}
              onSave={handleSave}
            />
          ))}
        </div>

        {filtered.length === 0 && <p>No articles found.</p>}
      </section>

      <section id="newsletter" className="newsletter">
        <h2>
          Stay Curious. <span>Keep Growing.</span>
        </h2>

        <p>Get inspired to learn something new.</p>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={e => {
              setEmail(e.target.value);
              setMessage("");
            }}
            required
          />

          <button type="submit">Subscribe ↗️</button>
        </form>

        {message && <p role="status">{message}</p>}
      </section>

      <section>
        <h2>Capstone Project Workflow</h2>
        <p>Build a project step by step.</p>

        <div className="grid">
          <article>
            <h3>Project Planning</h3>
            <p>Define the problem, goals and features.</p>
          </article>

          <article>
            <h3>Project Execution</h3>
            <p>Create components and connect the functionality.</p>
          </article>

          <article>
            <h3>Code Review</h3>
            <p>Improve readability and remove repeated code.</p>
          </article>

          <article>
            <h3>Debugging</h3>
            <p>Find and fix errors in the application.</p>
          </article>

          <article>
            <h3>Polishing</h3>
            <p>Improve the design and user experience.</p>
          </article>
        </div>
      </section>

      <section>
        <h2>Project Build Information</h2>
        <p>Current mode: {import.meta.env.MODE}</p>
        <p>
          Build environment: {import.meta.env.PROD ? "Production" : "Development"}
        </p>
      </section>

      <footer>
        <h3>Levelix<span>.</span></h3>
        <p>Learn. Practise. Build. Become.</p>
        <small>©️ 2026 Levelix TechBlog</small>
      </footer>
    </div>
  );
}
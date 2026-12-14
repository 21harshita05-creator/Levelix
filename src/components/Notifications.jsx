
import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  useRef
} from "react";
import { Link } from "react-router-dom";
import "./Notifications.css";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const cardRef = useRef(null);

  const getNotifications = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
      );

      if (!response.ok) {
        throw new Error("Unable to load notifications.");
      }

      const data = await response.json();

      const englishUpdates = [
        {
          title: "New Learning Path Available",
          body: "Explore a new learning path and improve your skills."
        },
        {
          title: "New Course Available",
          body: "Discover exciting courses and continue your learning journey."
        },
        {
          title: "Achievement Unlocked",
          body: "Congratulations! Keep learning and achieve more milestones."
        },
        {
          title: "Daily Coding Challenge",
          body: "Practice coding today and improve your programming skills."
        },
        {
          title: "Learning Progress Update",
          body: "Keep going! You are making great progress."
        }
      ];

      setNotifications(
        data.map((item, index) => ({
          ...item,
          title: englishUpdates[index % englishUpdates.length].title,
          body: englishUpdates[index % englishUpdates.length].body
        }))
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getNotifications();
  }, [getNotifications]);

  const totalNotifications = useMemo(() => {
    return notifications.length;
  }, [notifications]);

  const showMessage = useCallback((text) => {
  setMessage(text);

  if (cardRef.current?.scrollIntoView) {
    cardRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }
}, []);

  const clearMessage = useCallback(() => {
    setMessage("");
  }, []);

  return (
    <div className="notification-page">

      <nav className="notification-nav">
        <h2>Levelix.</h2>
        <Link to="/help">Home</Link>
      </nav>

      <header className="notification-header">
        <p>STAY UPDATED ✨</p>
        <h1>Your Notifications</h1>
        <p>Stay connected with your learning journey.</p>
      </header>

      <main>
        <section className="notification-card" ref={cardRef}>

          <h2>Latest Updates 🔔</h2>

          {!loading && !error && (
            <p className="notification-count">
              {totalNotifications} notifications available
            </p>
          )}

          {loading && (
            <p className="notification-status" role="status">
              Loading notifications...
            </p>
          )}

          {error && (
            <div className="notification-status" role="alert">
              <p>{error}</p>

              <button onClick={getNotifications}>
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && notifications.length === 0 && (
            <p className="notification-status">
              No notifications available right now.
            </p>
          )}

          {!loading && !error && notifications.map(
            ({ id, title, body }) => (
              <article className="notification-box" key={id}>
                <h3>📚 {title}</h3>

                <p>{body}</p>

                <button
                  onClick={() =>
                    showMessage("You opened this update! ✨")
                  }
                >
                  View Update
                </button>
              </article>
            )
          )}

          {message && (
            <div className="toast" role="status">
              <span>{message}</span>

              <button
                onClick={clearMessage}
                aria-label="Close message"
              >
                ✕
              </button>
            </div>
          )}

        </section>
      </main>

      <footer>
        Learn. Practise. Build. Achieve.
      </footer>

    </div>
  );
}

export default Notifications;

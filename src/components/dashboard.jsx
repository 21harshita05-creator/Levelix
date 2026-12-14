
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useAuth } from "./AuthContext";
import FrontendDevelopment from "./FrontendDevelopment";
import "./dashboard.css";

const DASHBOARD_KEY = "levelix_dashboard_stats";

const getSavedStats = () => {
  try {
    const saved = localStorage.getItem(DASHBOARD_KEY);

    return saved
      ? JSON.parse(saved)
      : {
          xp: 2990,
          streak: 7,
          completedChallenges: [],
        };
  } catch {
    return {
      xp: 2990,
      streak: 7,
      completedChallenges: [],
    };
  }
};

const learningPaths = [
  {
    icon: "🎨",
    title: "Frontend Development",
    description:
      "HTML, CSS, JavaScript, React and modern frontend development.",
    level: "Beginner",
    hours: "15 Hours",
    totalModules: 8,
    defaultProgress: 68,
    route: "/frontend",
  },
  {
    icon: "🖥️",
    title: "Backend Development",
    description:
      "APIs, databases, authentication, servers and backend concepts.",
    level: "Intermediate",
    hours: "18 Hours",
    totalModules: 8,
    defaultProgress: 0,
    route: "/roadmap",
  },
  {
    icon: "🔗",
    title: "Full Stack Development",
    description:
      "Frontend and backend development for complete web applications.",
    level: "Advanced",
    hours: "20 Hours",
    totalModules: 10,
    defaultProgress: 0,
    route: "/roadmap",
  },
  {
    icon: "🧩",
    title: "Data Structures & Algorithms",
    description:
      "Arrays, strings, trees, graphs, recursion and algorithms.",
    level: "Intermediate",
    hours: "14 Hours",
    totalModules: 7,
    defaultProgress: 35,
    route: "/practice",
  },
  {
    icon: "🧠",
    title: "AI & Machine Learning",
    description:
      "Machine learning, neural networks, AI algorithms and applications.",
    level: "Advanced",
    hours: "20 Hours",
    totalModules: 9,
    defaultProgress: 0,
    route: "/roadmap",
  },
  {
    icon: "🐍",
    title: "Python Programming",
    description:
      "Python fundamentals, functions, OOP, modules and problem solving.",
    level: "Beginner",
    hours: "12 Hours",
    totalModules: 6,
    defaultProgress: 100,
    route: "/courses",
  },
  {
    icon: "☕",
    title: "Java Development",
    description:
      "Java programming, OOP, collections and application development.",
    level: "Intermediate",
    hours: "16 Hours",
    totalModules: 8,
    defaultProgress: 0,
    route: "/courses",
  },
  {
    icon: "🛡️",
    title: "Cyber Security",
    description:
      "Security fundamentals, networks, vulnerabilities and defense.",
    level: "Advanced",
    hours: "18 Hours",
    totalModules: 18,
    defaultProgress: 0,
    route: "/roadmap",
  },
  {
    icon: "☁️",
    title: "Cloud Computing",
    description:
      "Cloud platforms, deployment, virtual machines and architecture.",
    level: "Intermediate",
    hours: "14 Hours",
    totalModules: 7,
    defaultProgress: 0,
    route: "/roadmap",
  },
];

const challenges = [
  {
    icon: "⚡",
    title: "JavaScript Arrays",
    difficulty: "Easy",
    xp: 50,
  },
  {
    icon: "🧠",
    title: "Python Logic Challenge",
    difficulty: "Medium",
    xp: 75,
  },
  {
    icon: "💻",
    title: "CSS Flexbox Challenge",
    difficulty: "Easy",
    xp: 50,
  },
];

const skills = [
  { name: "JavaScript", percentage: 82 },
  { name: "React", percentage: 68 },
  { name: "CSS", percentage: 91 },
  { name: "DSA", percentage: 54 },
];

function Dashboard({ onLogout }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, logout } = useAuth();

  // Read learning progress from Redux
  const reduxProgress = useSelector(
    (state) => state.learning.progress
  );

  const reduxCompletedPaths = useSelector(
    (state) => state.learning.completedPaths
  );

  // Restore dashboard data after refresh
  const [stats, setStats] = useState(getSavedStats);

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [showFrontend, setShowFrontend] = useState(false);

  const name = user?.name || "Learner";
  const firstLetter = name.charAt(0).toUpperCase();

  const xp = stats.xp;
  const level = Math.floor(xp / 500) + 1;
  const currentLevelXP = xp % 500;
  const nextLevelXP = 500;
  const xpPercentage = (currentLevelXP / nextLevelXP) * 100;

  const completedChallenges = stats.completedChallenges || [];

  // Save dashboard information
  useEffect(() => {
    try {
      localStorage.setItem(DASHBOARD_KEY, JSON.stringify(stats));
    } catch (error) {
      console.error("Unable to save dashboard progress:", error);
    }
  }, [stats]);

  // Restore saved XP into Redux when the dashboard loads
  useEffect(() => {
    dispatch({
      type: "learning/addXP",
      payload: stats.xp,
    });
    // Initial hydration only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      logout();
      navigate("/", { replace: true });
    }
  };

  const handleChallenge = (challenge) => {
    if (completedChallenges.includes(challenge.title)) {
      return;
    }

    setStats((previous) => ({
      ...previous,
      xp: previous.xp + challenge.xp,
      completedChallenges: [
        ...previous.completedChallenges,
        challenge.title,
      ],
    }));

    // Update Redux learning state
    dispatch({
      type: "learning/addXP",
      payload: challenge.xp,
    });
  };

  const getPathProgress = (path) => {
    if (reduxCompletedPaths.includes(path.title)) {
      return 100;
    }

    const savedProgress = reduxProgress[path.title];

    if (typeof savedProgress === "number") {
      return Math.max(0, Math.min(100, savedProgress));
    }

    return path.defaultProgress;
  };

  const handlePathAction = (path) => {
    const progress = getPathProgress(path);

    if (path.title === "Frontend Development") {
      setShowFrontend(true);
      return;
    }

    if (progress === 100) {
      window.alert(`${path.title} is already completed!`);
    }

    navigate(path.route);
  };

  const handleProfileNavigation = (path) => {
    setProfileOpen(false);
    navigate(path);
  };

  const handleFrontendBack = () => {
    setShowFrontend(false);
  };

  if (showFrontend) {
    return (
      <div className="frontend-page-wrapper">
        <FrontendDevelopment onBack={handleFrontendBack} />
      </div>
    );
  }

  return (
    <div className="dashboard-page">

      {/* NAVBAR */}

      <nav className="dashboard-navbar">
        <div
          className="dashboard-logo"
          onClick={() => navigate("/dashboard")}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              navigate("/dashboard");
            }
          }}
        >
          <img src="/logo.png" alt="Levelix Logo" />
          <span>Levelix</span>
        </div>

        <div className="dashboard-nav-links">
          <a href="#dashboard" className="active">Dashboard</a>
          <a href="#learning">Learning Paths</a>
          <a href="#challenges">Challenges</a>
          <a href="#practice">Practice</a>
        </div>

        <div className="dashboard-nav-right">

          <div className="nav-stat">
            <span className="nav-stat-icon">🔥</span>
            <div>
              <span className="nav-stat-value">{stats.streak}</span>
              <span className="nav-stat-label">Day Streak</span>
            </div>
          </div>

          <div className="nav-stat">
            <span className="nav-stat-icon">⚡</span>
            <div>
              <span className="nav-stat-value">
                {xp.toLocaleString()}
              </span>
              <span className="nav-stat-label">XP</span>
            </div>
          </div>

          <div className="nav-level">
            <span>Level</span>
            <strong>{level}</strong>
          </div>

          {/* NOTIFICATIONS */}

          <div className="notification-wrapper">
            <button
              className="notification-button"
              aria-label="Toggle notifications"
              aria-expanded={notificationsOpen}
              onClick={() => {
                setNotificationsOpen(!notificationsOpen);
                setProfileOpen(false);
              }}
            >
              🔔
              <span className="notification-dot"></span>
            </button>

            {notificationsOpen && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <h4>Notifications</h4>
                  <span>3 New</span>
                </div>

                <div className="notification-item">
                  <span>🔥</span>
                  <div>
                    <strong>Keep your streak alive!</strong>
                    <p>Complete today's challenge.</p>
                  </div>
                </div>

                <div className="notification-item">
                  <span>🏆</span>
                  <div>
                    <strong>New achievement unlocked</strong>
                    <p>Keep earning XP to unlock achievements.</p>
                  </div>
                </div>

                <div className="notification-item">
                  <span>⚡</span>
                  <div>
                    <strong>Daily challenge ready</strong>
                    <p>Earn XP by practicing today.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* PROFILE */}

          <div className="profile-wrapper">
            <button
              className="profile-button"
              aria-expanded={profileOpen}
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationsOpen(false);
              }}
            >
              <div className="profile-avatar">{firstLetter}</div>
              <div className="profile-name">
                <span>{name}</span>
              </div>
              <span className="profile-arrow">⌄</span>
            </button>

            {profileOpen && (
              <div className="profile-dropdown">
                <div className="profile-dropdown-user">
                  <div className="profile-large-avatar">
                    {firstLetter}
                  </div>
                  <div>
                    <strong>{name}</strong>
                    <span>Level {level} Learner</span>
                  </div>
                </div>

                <div className="dropdown-divider"></div>

                <button
                  onClick={() => handleProfileNavigation("/profile")}
                >
                  👤 Profile
                </button>

                <button
                  onClick={() => handleProfileNavigation("/settings")}
                >
                  ⚙️ Settings
                </button>

                <button
                  onClick={() => {
                    setProfileOpen(false);
                    document
                      .getElementById("practice")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  🎯 My Progress
                </button>

                <div className="dropdown-divider"></div>

                <button
                  className="logout-button"
                  onClick={handleLogout}
                >
                  🚪 Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}

      <main id="dashboard" className="dashboard-content">

        {/* WELCOME */}

        <section className="dashboard-welcome">
          <div className="welcome-copy">
            <span className="welcome-label">👋 WELCOME BACK</span>
            <h1>Ready to level up your skills, {name}?</h1>
            <p>
              Continue learning, complete challenges and keep
              building your skills every day.
            </p>

            <button
              className="welcome-cta"
              onClick={() => setShowFrontend(true)}
            >
              Continue Learning <span>→</span>
            </button>
          </div>

          <div className="welcome-streak">
            <div className="big-streak">🔥</div>
            <div>
              <strong>{stats.streak} Days</strong>
              <span>Current Streak</span>
            </div>
          </div>

          <span className="welcome-decoration">✦</span>
        </section>

        {/* OVERVIEW */}

        <section className="overview-grid">

          <div className="overview-card xp-overview">
            <div className="overview-card-top">
              <div>
                <span className="overview-label">TOTAL XP</span>
                <h2>{xp.toLocaleString()}</h2>
              </div>
              <div className="overview-icon">⚡</div>
            </div>

            <div className="xp-progress-info">
              <span>Level {level} Progress</span>
              <span>
                {currentLevelXP} / {nextLevelXP} XP
              </span>
            </div>

            <div className="dashboard-progress">
              <div
                className="dashboard-progress-fill"
                style={{ width: `${xpPercentage}%` }}
              ></div>
            </div>

            <span className="progress-hint">
              {nextLevelXP - currentLevelXP} XP until Level {level + 1}
            </span>
          </div>

          <div className="overview-card">
            <div className="overview-card-top">
              <div>
                <span className="overview-label">CURRENT STREAK</span>
                <h2>{stats.streak} Days</h2>
              </div>
              <div className="overview-icon streak-icon">🔥</div>
            </div>

            <div className="streak-days">
              {["M", "T", "W", "T", "F", "S", "S"].map(
                (day, index) => (
                  <span
                    className={index === 6 ? "today" : "completed"}
                    key={`${day}-${index}`}
                  >
                    {day}
                  </span>
                )
              )}
            </div>

            <span className="progress-hint">
              Keep going! Don't break your streak.
            </span>
          </div>

          <div className="overview-card">
            <div className="overview-card-top">
              <div>
                <span className="overview-label">CURRENT LEVEL</span>
                <h2>Level {level}</h2>
              </div>
              <div className="level-circle">{level}</div>
            </div>

            <div className="level-stats">
              <div>
                <span>Completed</span>
                <strong>{reduxCompletedPaths.length}</strong>
              </div>
              <div>
                <span>Challenges</span>
                <strong>{completedChallenges.length}</strong>
              </div>
              <div>
                <span>Projects</span>
                <strong>4</strong>
              </div>
            </div>
          </div>
        </section>

        {/* CONTINUE LEARNING AND DAILY CHALLENGE */}

        <section className="dashboard-main-grid">
          <div className="dashboard-section continue-section">
            <div className="section-title-row">
              <h2>Continue Learning</h2>

              <button
                className="view-all-button"
                onClick={() =>
                  document
                    .getElementById("learning")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View All →
              </button>
            </div>

            <div className="continue-card">
              <div className="continue-icon">🎨</div>

              <div className="continue-details">
                <span className="continue-tag">CURRENT PATH</span>
                <h3>Frontend Development</h3>
                <p>
                  HTML, CSS, JavaScript, React and modern
                  frontend development.
                </p>

                <div className="continue-progress-info">
                  <span>
                    {getPathProgress(learningPaths[0])}% Complete
                  </span>
                  <span>Frontend Development</span>
                </div>

                <div className="dashboard-progress">
                  <div
                    className="dashboard-progress-fill"
                    style={{
                      width: `${getPathProgress(learningPaths[0])}%`,
                    }}
                  ></div>
                </div>
              </div>

              <button
                className="continue-button"
                onClick={() => setShowFrontend(true)}
              >
                Continue →
              </button>
            </div>
          </div>

          <div className="dashboard-section challenge-card-section">
            <div className="section-title-row">
              <h2>Today's Challenge</h2>
              <span className="challenge-xp">+50 XP</span>
            </div>

            <div className="daily-challenge-card">
              <div className="daily-challenge-icon">⚡</div>
              <span className="challenge-difficulty">EASY</span>
              <h3>Practice JavaScript Arrays</h3>
              <p>
                Test your understanding of arrays and solve a
                quick coding problem.
              </p>

              <button
                className="challenge-button"
                onClick={() => navigate("/games")}
              >
                Start Challenge →
              </button>
            </div>
          </div>
        </section>

        {/* LEARNING PATHS */}

        <section id="learning" className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="section-eyebrow">YOUR NEXT ADVENTURE</span>
              <h2>Learning Paths</h2>
            </div>

            <button
              className="view-all-button"
              onClick={() => navigate("/roadmap")}
            >
              Explore Paths →
            </button>
          </div>

          <div className="dashboard-path-grid">
            {learningPaths.map((path) => {
              const progress = getPathProgress(path);
              const completedModules = Math.round(
                (progress / 100) * path.totalModules
              );

              return (
                <article
                  className="dashboard-path-card"
                  key={path.title}
                >
                  <div className="dashboard-path-top">
                    <div className="dashboard-path-icon">
                      {path.icon}
                    </div>
                    <span className="dashboard-path-level">
                      {path.level}
                    </span>
                  </div>

                  <h3>{path.title}</h3>
                  <p>{path.description}</p>

                  <div className="dashboard-path-meta">
                    <span>🕒 {path.hours}</span>
                    <span>📚 {path.totalModules} Modules</span>
                  </div>

                  <div className="path-progress-info">
                    <span>{progress}%</span>
                    <span>
                      {completedModules} / {path.totalModules} Modules
                    </span>
                  </div>

                  <div className="dashboard-progress">
                    <div
                      className="dashboard-progress-fill"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>

                  {progress === 100 && (
                    <span className="completed-badge">
                      ✓ Completed
                    </span>
                  )}

                  <button
                    className={`path-action-button ${
                      progress === 100 ? "completed-action" : ""
                    }`}
                    onClick={() => handlePathAction(path)}
                  >
                    {progress === 100
                      ? "Review Path"
                      : progress > 0
                      ? "Continue →"
                      : "Start Learning →"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* RECENT CHALLENGES */}

        <section id="challenges" className="dashboard-section">
          <div className="section-title-row">
            <div>
              <span className="section-eyebrow">PRACTICE EVERY DAY</span>
              <h2>Recent Challenges</h2>
            </div>

            <button
              className="view-all-button"
              onClick={() => navigate("/games")}
            >
              View Challenges →
            </button>
          </div>

          <div className="challenge-list">
            {challenges.map((challenge) => {
              const completed = completedChallenges.includes(
                challenge.title
              );

              return (
                <div
                  className={`challenge-list-item ${
                    completed ? "challenge-is-completed" : ""
                  }`}
                  key={challenge.title}
                >
                  <div className="challenge-list-icon">
                    {challenge.icon}
                  </div>

                  <div className="challenge-list-details">
                    <h3>{challenge.title}</h3>
                    <span>{challenge.difficulty}</span>
                  </div>

                  <strong className="challenge-list-xp">
                    +{challenge.xp} XP
                  </strong>

                  <button
                    className="challenge-small-button"
                    disabled={completed}
                    onClick={() => handleChallenge(challenge)}
                  >
                    {completed ? "✓ Completed" : "Complete"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* SKILLS AND ACHIEVEMENTS */}

        <section id="practice" className="dashboard-bottom-grid">
          <div className="dashboard-section skills-section">
            <div className="section-title-row">
              <div>
                <span className="section-eyebrow">YOUR GROWTH</span>
                <h2>Your Skills</h2>
              </div>
            </div>

            <div className="skills-list">
              {skills.map((skill) => (
                <div className="dashboard-skill" key={skill.name}>
                  <div className="skill-header">
                    <span>{skill.name}</span>
                    <strong>{skill.percentage}%</strong>
                  </div>

                  <div className="dashboard-progress">
                    <div
                      className="dashboard-progress-fill"
                      style={{ width: `${skill.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-section achievements-section">
            <div className="section-title-row">
              <div>
                <span className="section-eyebrow">
                  CELEBRATE YOUR WINS
                </span>
                <h2>Achievements</h2>
              </div>
            </div>

            <div className="achievement-grid">
              <div className="achievement-card">
                <div className="achievement-icon">🔥</div>
                <div>
                  <h3>7 Day Streak</h3>
                  <p>Learned for 7 days in a row</p>
                </div>
              </div>

              <div className="achievement-card">
                <div className="achievement-icon">⚡</div>
                <div>
                  <h3>XP Hunter</h3>
                  <p>Earned 2,000+ XP</p>
                </div>
              </div>

              <div className="achievement-card">
                <div className="achievement-icon">
                  {completedChallenges.length > 0 ? "🏆" : "🔒"}
                </div>
                <div>
                  <h3>First Challenge</h3>
                  <p>
                    {completedChallenges.length > 0
                      ? "Completed your first challenge"
                      : "Complete a challenge to unlock"}
                  </p>
                </div>
              </div>

              <div className="achievement-card">
                <div className="achievement-icon">
                  {completedChallenges.length >= 3 ? "🎯" : "🔒"}
                </div>
                <div>
                  <h3>Focused Learner</h3>
                  <p>
                    {completedChallenges.length >= 3
                      ? "Completed 3 challenges"
                      : "Complete 3 challenges to unlock"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="dashboard-final-cta">
          <div>
            <span>🚀 KEEP GOING</span>
            <h2>Your next level is closer than you think.</h2>
            <p>
              Complete today's challenge and keep your streak alive.
            </p>
          </div>

          <button onClick={() => navigate("/games")}>
            Start Today's Challenge →
          </button>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="dashboard-footer">
        <div className="dashboard-footer-container">
          <div className="dashboard-footer-brand">
            <div className="dashboard-logo">
              <img src="/logo.png" alt="Levelix Logo" />
              <span>Levelix</span>
            </div>
            <p>Learn. Practice. Build. Level Up.</p>
          </div>

          <div className="dashboard-footer-links">
            <div className="footer-column">
              <h4>Learn</h4>
              <button onClick={() => navigate("/roadmap")}>
                Learning Paths
              </button>
              <button onClick={() => navigate("/games")}>
                Challenges
              </button>
              <button onClick={() => navigate("/practice")}>
                Practice
              </button>
            </div>

            <div className="footer-column">
              <h4>Levelix</h4>
              <button onClick={() => navigate("/about")}>
                About Us
              </button>
              <button onClick={() => navigate("/contact")}>
                Contact
              </button>
              <button onClick={() => navigate("/help")}>
                Help Center
              </button>
            </div>

            <div className="footer-column">
              <h4>Legal</h4>
              <button onClick={() => navigate("/privacy")}>
                Privacy Policy
              </button>
              <button onClick={() => navigate("/")}>
                Terms & Conditions
              </button>
              <button onClick={() => navigate("/cookies")}>
                Cookie Policy
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-footer-bottom">
          <span>
            © {new Date().getFullYear()} Levelix. All rights reserved.
          </span>
          <span>Made for learners who want to level up 🚀</span>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;

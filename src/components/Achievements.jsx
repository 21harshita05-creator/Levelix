import React from "react";
import { useSelector } from "react-redux";
import "./Achievements.css";

const defaultBadges = [
  { id: 1, title: "First Step", description: "Start your learning journey", icon: "🌱", requirement: 1, type: "xp" },
  { id: 2, title: "Consistent Learner", description: "Reach 7 days of learning", icon: "🔥", requirement: 7, type: "days" },
  { id: 3, title: "Roadmap Explorer", description: "Complete a learning path", icon: "🗺️", requirement: 1, type: "paths" },
  { id: 4, title: "XP Collector", description: "Earn 500 XP", icon: "⭐", requirement: 500, type: "xp" },
  { id: 5, title: "Skill Master", description: "Earn 1000 XP", icon: "🏆", requirement: 1000, type: "xp" },
  { id: 6, title: "Path Champion", description: "Complete 3 learning paths", icon: "👑", requirement: 3, type: "paths" }
];

export default function Achievements({ badges = defaultBadges, xp: xpProp, completedPaths: pathsProp = [], learningDays = 0 }) {
  const reduxXp = useSelector((state) => state.learning?.xp ?? 0);
  const reduxPaths = useSelector((state) => state.learning?.completedPaths ?? []);
  const xp = Number(xpProp ?? reduxXp);
  const completedPaths = pathsProp.length ? pathsProp : reduxPaths;

  const isUnlocked = (badge) => {
    if (badge.type === "xp") return xp >= badge.requirement;
    if (badge.type === "paths") return completedPaths.length >= badge.requirement;
    if (badge.type === "days") return learningDays >= badge.requirement;
    return false;
  };

  const unlockedCount = badges.filter(isUnlocked).length;

  return (
    <section className="lx-achievements">
      <div className="lx-achievements-heading">
        <div>
          <span className="lx-eyebrow">YOUR MILESTONES</span>
          <h2>Achievements</h2>
          <p>Every small step deserves to be celebrated.</p>
        </div>
        <div className="lx-achievement-count"><strong>{unlockedCount}/{badges.length}</strong><span>Unlocked</span></div>
      </div>
      <div className="lx-achievement-progress"><span style={{ width: `${badges.length ? (unlockedCount / badges.length) * 100 : 0}%` }} /></div>
      <div className="lx-achievement-grid">
        {badges.map((badge) => {
          const unlocked = isUnlocked(badge);
          return (
            <article className={`lx-achievement-card ${unlocked ? "is-unlocked" : "is-locked"}`} key={badge.id}>
              <div className="lx-achievement-icon" aria-hidden="true">{unlocked ? badge.icon : "🔒"}</div>
              <div className="lx-achievement-info">
                <span className="lx-achievement-status">{unlocked ? "UNLOCKED" : "LOCKED"}</span>
                <h3>{badge.title}</h3>
                <p>{badge.description}</p>
              </div>
              {unlocked && <span className="lx-achievement-check" aria-label="Earned">✓</span>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
